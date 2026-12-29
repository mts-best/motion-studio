"""Download only audited MotionCoach code and metadata. No repository media or demo clips."""
from concurrent.futures import ThreadPoolExecutor
from hashlib import sha256
from pathlib import Path, PurePosixPath
from urllib.request import urlopen

REV = "6b00b3f2886d842f7bbc19f3accd4d39271a5e1c"
HERE = Path(__file__).resolve().parent
WORK = HERE.parents[1] / "build/bench-coach"
CODE = WORK / "source"


def entries():
    for line in (HERE/"upstream.sha256").read_text(encoding="utf8").splitlines():
        digest, name = line.split("  ", 1)
        path = PurePosixPath(name)
        if (path.is_absolute() or ".." in path.parts or "\\" in name or ":" in name
                or (path.suffix not in {".py", ".toml", ".yaml", ".md"} and name != "LICENSE")):
            raise ValueError(name)
        yield digest, name


def check_sources():
    for digest, name in entries():
        if sha256((CODE/name).read_bytes()).hexdigest() != digest:
            raise ValueError(f"Unexpected upstream content for {name}")


def download(entry):
    digest, name = entry
    target = CODE / name
    if target.exists():
        return
    url = f"https://raw.githubusercontent.com/BMProjects/MotionCoach/{REV}/{name}"
    with urlopen(url, timeout=40) as response:
        data = response.read()
    if sha256(data).hexdigest() != digest:
        raise ValueError(f"Unexpected upstream content for {name}")
    target.parent.mkdir(parents=True, exist_ok=True)
    with target.open("xb") as f:
        f.write(data)


if __name__ == "__main__":
    with ThreadPoolExecutor(6) as pool:
        list(pool.map(download, entries()))
    check_sources()
    print("Verified MotionCoach",REV,"in",CODE)
