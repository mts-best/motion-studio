# 本地真人与肌骨对照

需要完整 Git 历史以生成[开发树](../../docs/development-tree.md)。先按[复测方法](../../docs/dense-method.md)准备本地片段、两路观测和完整结果。保持目录结构，从仓库根目录执行。

```powershell
npm ci
node wholebody/viewer/build.mjs build/dense61 ../outputs/motion-studio-v6
node test/dense-viewer.mjs ../outputs/motion-studio-v6
```

用支持 WebGL 2 和 DecompressionStream 的浏览器打开输出目录中的 `index.html`。不需要启动服务器。目录中包含本地原片、关节点序列、两份肌骨网格和来源许可清单。仅限有权使用这些素材的人在本地查看，不能把整个目录上传至仓库。公开协作使用[汇总 CSV](../../docs/dense-results.csv)。

- 左侧按模板或编号检索。筛选「由错转对」「由对转错」「读数有变化」看不同结果。右边可切换 33 点和 133 点辅助，比较原始二维点、重定向的三维模型与两条角度曲线。
- 左右方向键按 15 Hz 采样点步进，空格播放。点击曲线也能跳转。视频定位使用实际显示时间，连续播放按最近的采样点展示骨架。浏览器不提供视频帧回调时按媒体时钟近似同步。原片标签加回剪辑起点。
- 男、女模型可在同一时刻切换。拖动旋转，滚轮缩放。点肌群标签或人体着色区可突出相应部位。肌群按模板作用着色，角度或侧别无效时会隐藏部分提示。姿态可能使用相邻帧补全。低可信二维观测不参与纠偏，33 点深度原样保留。
- 可在地址末尾加 `?clip=pullup&model=female`。来源、采样条件和限制见 [61 段结果](../../docs/dense-results.md) 与[体型说明](../../docs/physiques.md)。

## 分侧回看与器材检查

完整本地包有以下直达入口。可在同一帧切换 33 点与 133 点辅助，观察角度和侧别判定是否变化。[适用范围和参考来源](../../docs/equipment.md)另列。导入自选录像时请从统一目录选择器材与具体练法。

| 文件 | 观察内容 |
| --- | --- |
| `side.html` | 单臂划船，左臂为主。辅助输入证据不足 |
| `hidden-arm.html` | 弯举，右臂全程缺测，不推断静止 |
| `single-leg.html` | 右侧单腿抬起，不能当作双腿动作 |
| `alternate.html` | 登山跑，左右交替候选 |
| `seat.html` | 坐姿腿屈伸，比较同一帧两路膝点偏移 |

## 背杠握姿与足底支撑

打开输出目录中的 `grip.html`，或访问 `index.html?clip=squat__d&frame=57&dots=body`。默认显示原片采样时刻 73.16 秒、133 点辅助和二维共同关节。点三维面板下方的「握杠约束」可在同一帧切换约束前后。切回原始重建可以看到被遮挡或深度跳变的手臂。左侧二维观测、曲线、计次和肌群着色依据始终不变。

仅 `squat__d` 和 `squat` 两条背杠片段由素材标注开启该选项。未识别杠轴、真实握距和握力。固定 72 cm 握距、对称站姿、预设握姿和上背杠位都属于模型假设。不能用它判断真人是否松手、杠倾斜或单侧抬脚。见[重定向说明](../../docs/retarget.md)和[验证记录](../../docs/verification.md)。

```powershell
node test/retarget/recorded-grip.mjs
# 已备齐本地数据时追加两段视频回归和同帧对照
node test/retarget/recorded-grip.mjs --local
node wholebody/viewer/grip-bake.mjs
$OutputEncoding = [Text.UTF8Encoding]::new($false)
$scene = Get-Content -Raw -Encoding utf8 wholebody/viewer/grip-render.py
$scene | blender -b --factory-startup --python-exit-code 1 --python-expr "import sys;exec(sys.stdin.buffer.read().decode('utf-8-sig'))"
$scene | blender -b --factory-startup --python-exit-code 1 --python-expr "import sys;exec(sys.stdin.buffer.read().decode('utf-8-sig'))" -- --views
```

两次渲染生成 `grip-comparison.png` 和 `grip-views.png`。三视图中侧面隐藏杠铃片，便于查看握姿。图像仅使用模型，保存在本地输出目录。

## 可选静帧

`node wholebody/viewer/bake.mjs build/dense61 raise 46` 调用实际三维重定向与蒙皮，输出两套网格。下列命令用 Blender 5.3 渲染带角色图例的同帧侧平举预览。默认中文字体为 Windows 微软雅黑。其他系统请先在脚本中指定可用的中文字体。

```powershell
$OutputEncoding = [Text.UTF8Encoding]::new($false)
Get-Content -Raw -Encoding utf8 wholebody/viewer/render.py | blender -b -t 7 --factory-startup --python-exit-code 1 --python-expr "import sys; exec(sys.stdin.buffer.read().decode('utf-8-sig'))"
```

预览是独立渲染，使用与交互回放相同的肌骨网格、重定向、动画帧和肌群分区。材质、光照与摄影机由 Blender 设置。
