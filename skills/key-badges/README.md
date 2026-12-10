# 敲键成就徽章墙 · Typing Badge Wall

`KCS-KEY-BADGES` · KuroCat 互动技能 · MIT

## 它做什么

把宿主本地统计的键鼠汇总数字，换算成一墙成就徽章，每天自动刷新。

8 枚徽章：

| 徽章 | 条件 | 数据来源 |
| --- | --- | --- |
| 🐾 百键起步 | 今日击键 ≥ 100 | `activity.getDay` |
| ⌨️ 千键手速 | 今日击键 ≥ 1,000 | `activity.getDay` |
| ⚡ 五千耐力 | 今日击键 ≥ 5,000 | `activity.getDay` |
| 👑 万键之王 | 今日击键 ≥ 10,000 | `activity.getDay` |
| 🖱️ 鼠标狂人 | 今日点击 ≥ 1,000 | `activity.getDay` |
| 🔥 七日连击 | 连续 7 天有输入记录 | `activity.getHistory` |
| 🏆 十万累计 | 近 90 天累计击键 ≥ 100,000 | `activity.getHistory` |
| ☕ 周末打工 | 最近 30 天里有周末记录 | `activity.getHistory` |

已解锁的徽章彩色点亮，未解锁的灰度显示并带进度条；顶部有「下一枚」进度，告诉你差多少。

## 权限说明

| 权限 | 用途 | 是否必须 |
| --- | --- | --- |
| `activity.daily_stats` | 读取今日键鼠总次数与最近 90 天历史 | 是 |
| `pet.snapshot` | 徽章墙与导出图里展示你当前养的猫 | 是 |
| `pet.meta` | 取猫名与界面语言，做双语 | 是 |
| `storage.local` | 缓存展示偏好（≤ 64 KB） | 否 |
| `image.export` | 徽章墙保存 PNG / 复制到剪贴板 | 是 |

## 隐私

- 只读**汇总次数**，拿不到任何按键内容
- 100% 本地离线，零网络请求，无外链资源
- 不使用 `localStorage`、cookie 或任何 Web 存储
- 无广告、无付费

## 文件结构

```
key-badges/
├── manifest.json   9 语言元信息与权限声明
├── icon.svg        奖章图标，无脚本
├── index.html      页面骨架
├── style.css       暖米色卡片 + 金色徽章风格
├── skill.js        徽章规则、连续天数推算、Canvas 徽章墙绘制
└── README.md
```

## 本地校验

```bash
node scripts/build-skills.mjs --check --only=key-badges
```

## 计算细节

- **连续天数**：从今天往前逐日查历史，遇到没有记录的一天就停，最多回溯 400 天
- **累计击键**：今日 + 最近 90 天历史之和，避免重复计算今天
- **周末打工**：只在最近 30 天窗口里判断周六/周日是否有记录
- **实时刷新**：订阅宿主的 `activity-tick`，计数变化即时重绘，不用手动刷新

## License

MIT
