# 邀请协作者与第一次提交

[项目主页](https://github.com/mts-best/motion-studio) · [协作者管理，仅管理员可操作](https://github.com/mts-best/motion-studio/settings/access) · [任务列表](https://github.com/mts-best/motion-studio/issues) · [代码评审](https://github.com/mts-best/motion-studio/pulls)

[任务看板](work-board.md) · [需求与架构](requirements.md) · [AI 协作方式](ai-collaboration.md) · [复测与验收](verification.md)

## 给项目负责人

这是个人账号下的公开仓库。根据合作方式选择入口。

| 想让对方做什么 | 推荐方式 |
| --- | --- |
| 看演示、讨论方法、复现问题 | 分享项目链接，请对方在 Issues 描述问题。无需邀请 |
| 试做一次修改、提交一个算法或动作 | 对方 Fork 到自己的账号，从分支提交 Pull Request。无需开放主仓库写权限 |
| 长期共同开发，直接向主仓库推送分支 | 邀请可信任的 GitHub 账号为 Collaborator |

### 邀请有写入权限的成员

1. 向同伴确认 GitHub 用户名。使用仓库所有者账号进入 [Settings → Collaborators](https://github.com/mts-best/motion-studio/settings/access)。窄屏下 Settings 可能在顶部菜单中。
2. 在左侧 Access 区域选择 **Collaborators**，点击 **Add people**。若 GitHub 要求验证身份，按页面提示操作。
3. 输入用户名，核对头像和个人主页，选中正确账号后点 **Add 用户名 to motion-studio**。对方将收到邀请。
4. 对方用受邀账号接受后，回到协作者列表确认邀请已不再处于 Pending 状态。无需交换密码、访问令牌或 SSH 私钥。
5. 让对方推送一个短分支并开 Draft PR，核对 CI 结果、评审流程与权限。合作结束可在同一管理页移除访问权限。

个人仓库的 Collaborator 可写入仓库。建议团队约定主分支只通过 PR 合并。如果需要强制执行，负责人可以在 Settings → Rules → Rulesets 建立针对 main 的分支规则，要求拉取请求与持续集成通过后合并。是否启用由负责人决定。单人阶段先避免设置无法满足的审批人数。

参考 [GitHub 官方邀请流程](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/repository-access-and-collaboration/inviting-collaborators-to-a-personal-repository) 与 [个人仓库权限](https://docs.github.com/en/account-and-profile/reference/permission-levels-for-a-personal-account-repository)。

## 给新成员

安装 Git 和 Node.js 24。有写权限时可直接执行下列命令。采用 Fork 时，将 clone 地址的 mts-best 改成自己的 GitHub 用户名。

~~~sh
git clone https://github.com/mts-best/motion-studio.git
cd motion-studio
npm ci
npm run build
npm start
~~~

打开 [真人杠铃深蹲](http://127.0.0.1:8787/?demo=squat)。拖动时间轴到 3.40 秒，比较原片、模型和角度。打开新终端，进入同一项目目录。以下用改进点位说明为例。

~~~sh
git switch -c docs/landmark-guide
~~~

在编辑器中新建 docs/landmark-guide.md，解释一处遮挡及判定依据。保存后执行以下命令。

~~~sh
git status --short
git add docs/landmark-guide.md
git diff --cached
git commit -m "Document landmark visibility during the squat"
git push -u origin docs/landmark-guide
~~~

进入 [Pull Requests](https://github.com/mts-best/motion-studio/pulls)，点 **New pull request** 或 **Compare & pull request**。目标选 mts-best/motion-studio 的 main 分支，来源选刚推送的分支。若来自 Fork，使用 compare across forks。写明复现时间点、改动前后的区别、测试和限制，提交后请同伴评审。后续改动继续推到同一分支。

## 第一轮可以一起做的实验

先读[数据、模型与参考资源](resources.md)，打开下面的 Issue 查看验收条件。认领前先看评论和已有分支，在对应 Issue 留下计划和预计交付内容，避免重复劳动。

| 负责方向 | 适合领的第一个任务 | 可交付的验证 |
| --- | --- | --- |
| [#1 视频与计算机视觉](https://github.com/mts-best/motion-studio/issues/1) | 对同一片段标注两次蹲底以及左右肩、髋、膝、踝，比较两种检测器 | 提供脱敏的标注协议和逐点像素误差，遮挡帧单列 |
| [#2 生物力学](https://github.com/mts-best/motion-studio/issues/2) | 固定相同姿态，比较不同负重与足底力分配假设 | 报告峰值、关节力矩残差、达到肌力上限的帧数，标出无可靠结果的区间 |
| [#3 三维与交互](https://github.com/mts-best/motion-studio/issues/3) | 对照正侧背三个角度，检查杠铃和脚掌接触 | 在同一时刻保存截图，记录穿透或漂移的距离和时间 |
| [#4 运动科学](https://github.com/mts-best/motion-studio/issues/4) | 为一个新增动作定义完整周期、阶段和典型参与肌群 | 提供来源、正例、半程动作和遮挡反例，不用颜色推断个人肌电 |

一个任务建一个 Issue，分支名建议使用 feat/、fix/、docs/ 或 research/ 开头。PR 描述里用 Closes #编号 关联任务。仓库是公开的，未经授权的真人视频和个体姿态记录不要放在 Issue、PR 或提交历史里。

具体测试命令和模块入口见 [贡献指南](../CONTRIBUTING.md)。
