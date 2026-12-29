# Free Exercise DB 离线动作目录

本仓库从 [yuhonas/free-exercise-db](https://github.com/yuhonas/free-exercise-db) 的 [固定版本 a304abf2](https://github.com/yuhonas/free-exercise-db/tree/a304abf2afcf2d2e89db658431f2a1ae52b5ebf1) 提取动作元数据。该版本有 897 个唯一动作 ID、17 种肌群标签、12 种器械标签（含自重和其他）及 3 个难度级别。

**目录条数仅反映可浏览的动作。** 识别、计次、肌电预测及 OpenSim 求解均需单独实现和验证。[当前动作分析说明](../docs/exercises.md)与[肌电模型的适用范围](../activity/README.md)分别列出支持情况。

| 原始分类 | 条目数 |
| --- | ---: |
| strength | 584 |
| stretching | 121 |
| plyometrics | 63 |
| powerlifting | 38 |
| cardio | 35 |
| olympic weightlifting | 35 |
| strongman | 21 |

## 数据与许可

- 上游在 [License & Attribution](https://github.com/yuhonas/free-exercise-db/blob/a304abf2afcf2d2e89db658431f2a1ae52b5ebf1/README.md#license--attribution) 明确将 JSON 数据以 [The Unlicense](https://github.com/yuhonas/free-exercise-db/blob/a304abf2afcf2d2e89db658431f2a1ae52b5ebf1/LICENSE) 发布，改编自 [wrkout/exercises.json](https://github.com/wrkout/exercises.json)。[许可副本](UNLICENSE.txt)随附于本目录。
- 上游提醒图像权属需另行核实。这里只收录动作元数据，未下载上游图片，生成的目录也不含图片路径、动作指引或训练建议。
- [目录文件](../public/assets/exercise-catalog.json)中的 `source` 记录出处、版本、许可和源文件 SHA-256。每个 `exercises` 元素保留上游的 `id`、`name`、`category`、`level`、`equipment`、`force`、`mechanic`、`primaryMuscles` 和 `secondaryMuscles`。跨模块关联时优先使用原始 ID。
- `force` 表示推、拉或静态分类，不能当作拉力数值。肌群是动作级标签，不能作为个人肌电或肌力真值。保留原始主辅肌群字段，有 7 条记录存在两列重合，例如 `Clean_and_Press`。按肌群汇总时可取两列并集以免重复。

## 复现

从仓库根目录使用 Node.js 24。应用随附投影后的轻量数据文件，浏览和自动测试都无需联网。下面的检查命令核对字段、分类、ID、内容摘要和异常输入。

```sh
node test/catalog.mjs
```

仅在维护数据时重建。以下两种方法任选其一。第一条从上游固定提交下载 [dist/exercises.json](https://raw.githubusercontent.com/yuhonas/free-exercise-db/a304abf2afcf2d2e89db658431f2a1ae52b5ebf1/dist/exercises.json)，第二条从本机读取同一份未经修改的文件。两者都会先检查原始字节的 SHA-256，再写入筛选后的目录。

```sh
node catalog/build.mjs
node catalog/build.mjs path/to/exercises.json
```

升级上游版本时先复核许可、标签和字段，再同步更新[提取脚本](build.mjs)中的固定提交与摘要、界面筛选项和[测试期望](../test/catalog.mjs)。
