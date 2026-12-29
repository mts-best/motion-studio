# 姿势重定向检查

在仓库根目录运行。Node 脚本使用项目依赖与随附的 `public/assets/body.glb`，无需启动网页或安装 OpenSim。

```sh
npm ci
node test/retarget/check.cjs --save
node test/retarget/support.cjs public/assets/squat-record.json --bar --fixture
node test/retarget/support.cjs public/assets/curl-record.json --fixture
node test/retarget/support.cjs public/assets/raise-record.json --fixture
node test/retarget/backbar.cjs --preview
node test/retarget/backbar.cjs --synthetic
```

`check.cjs` 检验合成动作、遮挡和丢帧，`--save` 导出三套姿势。其余两个脚本默认读取随附的深蹲记录。`backbar.cjs` 使用 `biomechanics/ik.json`，可传入另一份与记录逐帧对齐的 IK 文件路径。`--synthetic` 改用测试角度。`--preview` 保存预览所需的姿势 JSON。

仅对仓库内三条已知记录使用 `--fixture`。该选项核对有效帧、阶段、完成次数、峰值角度和 CSV 列数，同时检查站姿补全下弯举和侧平举的回放角度差。回归阈值分别为 5° 和 2°，只用于发现这个版本的结果变化。见[上肢检查结果](../../docs/exercises.md#真人上肢片段的回放检查)。另运行 `node test/activity.mjs`，检查深蹲相对肌电模型不会用于弯举、侧平举和自由动作。

## 可选的离线预览

在 Python 3.10 或更高版本的独立环境中安装依赖。渲染需要 OpenGL 3.3。无显示器的 Linux 主机可在支持 EGL 时设置环境变量 `MOTION_GL_BACKEND=egl`。

```sh
python -m pip install numpy scipy "Pillow>=9.1" "moderngl>=5.9,<6"
python test/retarget/preview.py curl raise squat
python test/retarget/backbar_preview.py backbar
```

预览脚本直接读取上述 JSON 和仓库内的 GLB 骨架，生成本目录下的 `*-preview.jpg` 和 `*-montage.jpg`。杠杆几何检查抽样计算蒙皮顶点到杠轴的距离，不能用于推断接触力或杠铃重量。
