# RTMW 全身 133 点，真人杠铃深蹲

此页是最初的内置深蹲实验。批量试验见[61 段对照结果](../docs/dense-results.md)、[实验设计](../docs/dense-method.md)和[本地回放打包](viewer/README.md)。

[逐帧坐标 dense.json](dense.json) · [6 帧叠加预览](review.jpg) · [原画抽帧](review-init.jpg) · [推理脚本](run.py)

输入为项目自带的 [squat.mp4](../public/assets/squat.mp4)，来源是 Goulart 在 wger 发布的 [Squats 145](https://wger.de/api/v2/video/145/)，署名和原文件见 [来源记录](https://wger.de/api/v2/exerciseinfo/615/)。样本由原片剪短、裁切和转码，预览另做抽帧、缩放及点位叠加。视频衍生素材按 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.zh-hans) 提供。

## 测试结果

输入视频是 600 × 720 的 291 帧恒帧率视频，每秒 30 帧。FFmpeg 选择第 0、2、4、…、290 帧。已验证输出 146 帧的时间与 [squat-record.json](../public/assets/squat-record.json) 逐一相等，时间单位为秒，`t = i/15`。共 19,418 个点，全部有限且落在输入图内。画面左上为坐标原点，x 向右、y 向下，单位为原片像素。每帧 `pts[k]` 包含 `[x, y, score]`，索引与 `labels[k]` 相同。

本片从后侧拍摄。上臂、杠铃、握持姿势和脸的朝向产生遮挡。只要模型得出一个峰值就会生成一个点，所以 **输出 133 个坐标并不代表看见了 133 个部位**。在第 145 帧，右手附近可能出现偏向肩背的散点。背对相机的人脸也有高分点，不能据此判断眼口表情或面部朝向。没有逐帧人工真值、深度、肌电或外力测量，无法从这里验证绝对三维位置、肌肉受力或识别准确率。

`score` 是本项目定义的定位集中度。ONNX 的 X、Y 两个 SimCC 输出为未归一化响应。每轴分别计算 softmax，取本轴峰值左右各 6 个离散格（含峰值共 13 格，相当于模型输入图上的 ±3 像素）内的质量之和，再取两轴较小值。分数为 0–1，未做可见度概率校准。此定义不同于原始峰高，也不同于 MediaPipe visibility。全部原始预测坐标都保留，未对低分点补值。显示阈值 0.30 仅用于本次检查，调高会减少显示点，无法排除高分误判。

| 分组 | 点数 | 集中度中位数 | 达到 0.30 的次数 / 总次数 |
| --- | ---: | ---: | ---: |
| 身体与五官粗点 | 17 | 0.378 | 1608 / 2482 |
| 双脚 | 6 | 0.507 | 765 / 876 |
| 脸部 | 68 | 0.461 | 9684 / 9928 |
| 左手 | 21 | 0.470 | 2885 / 3066 |
| 右手 | 21 | 0.394 | 1890 / 3066 |

预览依次为第 0、24、46、72、108、145 帧，青色表示身体和脚，黄色为脸，红色为双手。仅绘制达到 0.30 的点。建议界面允许按部位隐藏面部和手指，保留查看原片对照的入口。

## 点号

从 0 起编，左右均取被摄者自身方向。依照 [MMPose COCO-WholeBody 定义](https://github.com/open-mmlab/mmpose/blob/main/configs/_base_/datasets/coco_wholebody.py) 和 [数据集的标注图](https://github.com/jin-s13/COCO-WholeBody/blob/master/data_format.md)。每个具体英文名称见 JSON 中的 labels。

| 编号 | 部位 |
| --- | --- |
| 0 | 鼻 |
| 1、2 | 左眼、右眼 |
| 3、4 | 左耳、右耳 |
| 5、6 | 左肩、右肩 |
| 7、8 | 左肘、右肘 |
| 9、10 | 左腕、右腕 |
| 11、12 | 左髋、右髋 |
| 13、14 | 左膝、右膝 |
| 15、16 | 左踝、右踝 |
| 17、18、19 | 左脚大趾、小趾、足跟 |
| 20、21、22 | 右脚大趾、小趾、足跟 |
| 23–39 | 面部轮廓 face-0 至 face-16 |
| 40–44、45–49 | 右眉、左眉 |
| 50–53、54–58 | 鼻梁、鼻底 |
| 59–64、65–70 | 右眼轮廓、左眼轮廓 |
| 71–82、83–90 | 外唇、内唇 |
| 91、112 | 左手根部、右手根部。与身体腕部编号 9、10 独立预测 |
| 92–95、113–116 | 左右拇指 |
| 96–99、117–120 | 左右食指 |
| 100–103、121–124 | 左右中指 |
| 104–107、125–128 | 左右无名指 |
| 108–111、129–132 | 左右小指 |

面部编号 k 对应 `face-(k-23)`。每指四点从近掌端向指尖依次排列，最后一点为指尖。

## 模型与复现

使用 RTMPose 系列的 RTMW（全身版），对应 [RTMLib Wholebody 的 performance 模式](https://github.com/Tau-J/rtmlib/blob/main/rtmlib/tools/solution/wholebody.py) 推荐的 [OpenMMLab ONNX 发布包](https://download.openmmlab.com/mmpose/v1/projects/rtmw/onnx_sdk/rtmw-dw-x-l_simcc-cocktail14_270e-384x288_20231122.zip)。这里直接调用 ONNX Runtime CPU，未使用 RTMLib 的人体检测器或 PyTorch。参考 [RTMW 133 点配置](https://github.com/open-mmlab/mmpose/blob/main/projects/rtmpose/rtmpose/wholebody_2d_keypoint/rtmw-x_8xb320-270e_cocktail14-384x288.py)。[MMPose 源代码许可](https://github.com/open-mmlab/mmpose/blob/main/LICENSE) 为 Apache 2.0。模型包在本机作为推理依赖使用，不放入浏览器发布目录。

现有 33 点数据只用来确定单人的裁剪范围。将包围框向上扩展原高度 13%、向下扩展 2.5%，再以 1.25 倍留边并保持 3∶4 比例。以连续 5 帧的权重 1、4、6、4、1 平滑裁剪框，输出关键点本身不做平滑。图像按 RGB 标准化后输入模型。发布包的部分预处理元数据写成 192 × 256，脚本使用已核对的实际 ONNX 输入形状 [N,3,384,288]，输出 [N,133,576]、[N,133,768]。各轴取最大响应处格号除以 2，再还原到原片像素。没有把旧的 33 点坐标替换到输出中。

已在本机现有的 Python 3.12、NumPy 2.5.2、Pillow 12.3.0、ONNX Runtime 1.32.0、FFmpeg 与 FFprobe 环境运行，未修改系统环境。保持目录结构和模型包即可离线复算。在项目根目录运行以下命令，输出将刷新本目录的 dense.json 和 review.jpg。

```powershell
python -B .\wholebody\run.py
```

缺少模型时，将上文链接的原始 ZIP 下载到 `wholebody/rtmw-x-384x288.zip`。脚本在加载前校验模型。以下是本次输入的 SHA-256。

- rtmw-x-384x288.zip `a87e1af41a0a067776dba7d46e1c21c8f6e9f18e247e0e606718dd1f31e96ffd`
- squat.mp4 `c9ffad7cb671e67cf5c2c8b23a4cf692c4852e36a82028154664cdf6579c28d5`
- squat-record.json `234058f11e6848ff64e196c675744b1800aa4af5eac43c93d118cf186e116c13`
