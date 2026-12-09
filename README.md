# KuroCat Skills（官方开源技能库）

> **官方网站**：[https://kurocat.org/skills/](https://kurocat.org/skills/)（谨防仿冒站 `kurocat.net`）
> **客户端主仓库**：[https://github.com/qianyiai/KuroCat](https://github.com/qianyiai/KuroCat)
> **国内加速镜像（腾讯云 CNB）**：[https://cnb.cool/kurocat/KuroCat/-/tree/skills-mirror](https://cnb.cool/kurocat/KuroCat/-/tree/skills-mirror)

这里是 **KuroCat 桌面小黑猫** 的官方开放技能仓库。所有上架技能均 **100% 源码公开、可审计、默认纯离线沙箱运行**。

## 安全与隐私承诺

1. **强沙箱隔离**：技能运行在独立 `<iframe sandbox="allow-scripts">`（无 `allow-same-origin`）中，无法访问主程序上下文、Tauri IPC 或用户磁盘。
2. **默认零外网**：宿主强制注入 `connect-src 'none'` CSP，且 CI 自动扫描拦截 `fetch`、`XMLHttpRequest`、`WebSocket`、`eval`、`new Function` 等危险调用。
3. **零按键内容记录**：统计类技能只能读取 Rust 内核脱敏后的每小时数字聚合，**绝不接触任何按键字符、密码框或窗口标题**。
4. **SHA-256 强校验 + 多源加速**：客户端安装技能码（如 `KCS-DAILY-STATS`）时自动按 `kurocat.org → 腾讯云 CNB 国内镜像 → GitHub Raw` 容灾拉取，并校验 `registry.json` 中的 SHA-256 哈希。

## 已收录技能

| 技能 | 技能码 | 说明 | 支持平台 | 源码 |
| --- | --- | --- | --- | --- |
| 📊 今日打字战绩 (`daily-typing-report`) | `KCS-DAILY-STATS` | 24 小时键鼠效率曲线 + 你的专属猫咪累瘫战绩图，支持个人历史榜、自定义下班时间提醒与手动下班打卡 | Windows / macOS / Linux | [skills/daily-typing-report](skills/daily-typing-report) |

## 如何使用

1. 将 KuroCat 更新至 **`v5.2.3+`**；
2. 打开 [kurocat.org/skills](https://kurocat.org/skills/) 复制任意技能码（例如 `KCS-DAILY-STATS`）；
3. 右键桌面小猫 → 切换到 **「互动」** 标签 → 点击 **`+ 添加技能`** → 粘贴技能码一键安装；
4. 打开技能开关即可持续运行，随时点击查看或生成高清战绩图。

## 提交你的开源技能（PR 指南）

1. 在 `skills/<your-skill-id>/` 下创建 `manifest.json`、`icon.svg`、`index.html`、`style.css`、`skill.js`、`README.md`；
2. 运行 `node scripts/build-skills.mjs` 进行安全扫描与打包校验；
3. 提交 Pull Request，审核通过合入 `main` 后会自动同步至官网 `/skills/` 与腾讯云 CNB 国内镜像。
