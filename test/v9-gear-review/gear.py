"""Fixed synthetic equipment clips. Only rgb(name) is input to a tracker."""
import hashlib
import numpy as np

NAMES = ('clean', 'distractor', 'occlusion', 'release', 'duo', 'cut', 'rack', 'blank')
T, H, W, FPS = 30, 216, 384, 15
K = np.arange(T)


def _path(values):
    return np.rint(np.interp(K, [0, 5, 10, 15, 20, 25, 29], values)).astype(np.int16)


def _geometry(name):
    # Pixel centres. Define the scene before any rasterization.
    if name not in NAMES:
        raise ValueError(name)
    n = 0 if name in ('blank', 'rack') else 2 if name == 'duo' else 1
    axes = np.empty((T, n, 2, 2), dtype=np.int16)
    wrists = np.full((T, 2, 2), -1, dtype=np.int16)
    if n == 1:
        y = _path([148, 116, 74, 78, 124, 150, 135])
        tilt = 2 * _path([-4, 0, 4, 3, 0, -3, -4])
        x = np.full(T, 192, dtype=np.int16)
        if name == 'cut':
            x[15:] -= 22
            y[15:] = 220 - y[15:]
            tilt[15:] *= -1
        for j, s in enumerate((-1, 1)):
            axes[:, 0, j] = np.stack((x + s * 130, y + s * tilt), axis=1)
            wrists[:, j] = np.stack((x + s * 65, y + s * (tilt // 2)), axis=1)
        if name == 'release':
            wrists[10:20, 0, 1] -= [14, 28, 40, 40, 40, 40, 40, 40, 28, 14]
    if n == 2:
        for j, (x, heights) in enumerate([(105, [145, 92, 66, 110, 148, 114, 84]),
                                         (279, [126, 148, 135, 88, 64, 91, 140])]):
            y = _path(heights)
            wrists[:, j] = np.stack((np.full(T, x), y), axis=1)
            axes[:, j] = wrists[:, j, None] + [[-32, -3 + 6*j], [32, 3 - 6*j]]
    return axes, wrists


def truth(name):
    """Separate evaluation labels. Masks retain hidden centres without scoring them."""
    axes, wrists = _geometry(name)
    endpoints = np.ones(axes.shape[:-1], dtype=bool)
    visible = wrists[..., 0] >= 0
    contact = visible.copy()
    if name == 'release':
        contact[10:20, 0] = False
    if name == 'occlusion':
        endpoints[6:12] = False
        endpoints[15:21, 0, 1] = False
        visible[15:21, 1] = False
    return dict(pts=K / FPS, axes=axes, endpoint_visible=endpoints, wrists=wrists,
                wrist_visible=visible, contact=contact, cut=(K == 15) & (name == 'cut'))


def _disk(image, x, y, r, color):
    patch = image[y-r:y+r+1, x-r:x+r+1]
    a = np.arange(-r, r+1)
    patch[a[:, None]**2 + a**2 <= r*r] = color


def _weight(image, axis, small):
    (x0, y0), (x1, y1) = axis.astype(int)
    x = np.arange(x0, x1 + 1)
    y = np.rint(y0 + (y1-y0) * (x-x0) / (x1-x0)).astype(int)
    for d, shade in enumerate((35, 155, 240, 195, 111, 42)):
        image[y+d-3, x] = shade
    r = 11 if small else 20
    for x, y in axis.astype(int):
        for size, color in [(r, 22), (r-2, (65, 85, 96)), (r-4, 32), (5, 161), (2, 215)]:
            _disk(image, x, y, size, color)


def rgb(name):
    """Fresh uint8 RGB array, frame first. No detector inputs or pose hints required."""
    axes, wrists = _geometry(name)
    video = np.full((T, H, W, 3), 128, dtype=np.uint8)
    if name == 'blank':
        return video
    y, x = np.ogrid[:H, :W]
    wall = (136 + y // 6 + (5*x + 3*y) % 7).astype(np.uint8)
    for k, frame in enumerate(video):
        frame[:] = wall[..., None] - (38 if name == 'cut' and k >= 15 else 0)
        if name in ('distractor', 'rack'):
            for i in (23, 357):
                frame[:, i:i+5] = 62
            frame[106:113, 24:360] = 32
            frame[108:110, 24:360] = 249
        for axis in axes[k]:
            _weight(frame, axis, name == 'duo')
        for x0, y0 in wrists[k].astype(int):
            if x0 >= 0:
                _disk(frame, x0, y0, 8, 46)
                _disk(frame, x0, y0, 6, (222, 146, 89))
        if name == 'occlusion':
            if 6 <= k < 12:
                frame[:, :85] = frame[:, 300:] = 83
            if 15 <= k < 21:
                frame[:, 238:] = 83
    return video

def check():
    pixels, labels = hashlib.sha256(), hashlib.sha256()
    reference = truth('clean')['axes']
    counts = np.zeros(4, dtype=int)
    for name in NAMES:
        video, g = rgb(name), truth(name)
        axes, p = g['axes'], g['wrists']
        assert video.shape == (T, H, W, 3) and video.dtype == np.uint8
        assert np.array_equal(g['pts'], K / FPS)
        assert np.flatnonzero(g['cut']).tolist() == ([15] if name == 'cut' else [])
        pixels.update(video)
        for key in sorted(g):
            a = g[key]
            labels.update(a.astype(a.dtype.newbyteorder('<'), copy=False).tobytes())
        for centres, mask, color in [(axes, g['endpoint_visible'], 215),
                                    (p, g['wrist_visible'], [222, 146, 89])]:
            k, *rest = np.nonzero(centres[..., 0] >= 0)
            xy = centres[(k, *rest)]
            expected = np.where(mask[(k, *rest)][..., None], color, 83)
            assert np.all(video[k, xy[:, 1], xy[:, 0]] == expected)
        if name in ('blank', 'rack'):
            assert not axes.size and not g['contact'].any() and not g['wrist_visible'].any()
            assert np.all(video == video[0]) and (np.ptp(video) == 0) == (name == 'blank')
            continue
        if name == 'duo':
            assert np.argmin(p[..., 1], axis=0).tolist() == [10, 20]
        elif name == 'cut':
            assert np.array_equal(axes[:15], reference[:15])
            assert np.all(axes[15, 0, :, 1] - axes[14, 0, :, 1] > 40)
        else:
            assert np.array_equal(axes, reference)
        # Check contact independently by projecting each marker onto its own segment.
        a, b = axes.astype(float).transpose(2, 0, 1, 3)
        d = b - a
        t = ((p-a)*d).sum(-1) / (d*d).sum(-1)
        gap = np.linalg.norm(p - a - t[..., None]*d, axis=-1)
        assert np.all((0 < t) & (t < 1)) and np.array_equal(gap < 1e-6, g['contact'])
        assert np.all(gap[~g['contact']] > 13)
        counts += [g['endpoint_visible'].sum(), g['wrist_visible'].sum(),
                   (g['contact'] & g['wrist_visible']).sum(), (~g['contact']).sum()]
    assert counts.tolist() == [402, 354, 344, 10]
    print('Visible hubs, markers, visible contacts, releases:', *counts)
    print('RGB SHA-256', pixels.hexdigest())
    print('Truth SHA-256', labels.hexdigest())
    assert pixels.hexdigest() == '06c21fadef945d4f933349ba9aeca9b0c543b215a99358a6b5cc82e9c631a581'
    assert labels.hexdigest() == 'fc1036210f7a89f9d294c883cd815c5d47cfa2d9f3f3d5de5a26af1025de9185'


if __name__ == '__main__':
    check()
