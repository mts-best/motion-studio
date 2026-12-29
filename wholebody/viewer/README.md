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

## 可选静帧

`node wholebody/viewer/bake.mjs build/dense61 raise 46` 调用实际三维重定向与蒙皮，输出两套网格。下列命令用 Blender 5.3 渲染带角色图例的同帧侧平举预览。默认中文字体为 Windows 微软雅黑。其他系统请先在脚本中指定可用的中文字体。

```powershell
$OutputEncoding = [Text.UTF8Encoding]::new($false)
Get-Content -Raw -Encoding utf8 wholebody/viewer/render.py | blender -b -t 7 --factory-startup --python-exit-code 1 --python-expr "import sys; exec(sys.stdin.buffer.read().decode('utf-8-sig'))"
```

预览是独立渲染，使用与交互回放相同的肌骨网格、重定向、动画帧和肌群分区。材质、光照与摄影机由 Blender 设置。
