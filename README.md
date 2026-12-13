# Album Player UI（APUI）

GitHub: <https://github.com/harmonyosnews/album-player-ui>

**APUI 1.0.2 已发布。** 这是一个与 aplayer 同源的静态 SPA，替换 `/opt/aplayer/aplayer.html` 后由 aplayer 在 **7778** 端口提供；不新增服务/端口，不改音频引擎。兼容 **aplayer 2.19–2.22**，安装时自动识别并显示实际 aplayer 版本。

- 构建：Vite 7 + TypeScript；JS 86.7 KB（gzip 26.5 KB）、CSS 35.8 KB（gzip 7.5 KB）。
- 发布包：[release/apui-web-1.0.2.tar.gz](release/apui-web-1.0.2.tar.gz)（51,593 字节，约 50 KB），sha256 `2df7c1dabd313d120accec9026765faf60e9001b692d7ed22ba02b0b228ac655`（`sha256sum -c SHA256SUMS`）。
- 已验证：`.136`（x86_64 aplayer 2.22 接口契约）；`.137` 从 aplayer 2.17 升级到 **2.22**，实机 23 张专辑曲库、真实 FLAC 16/44.1 播放、DSF/DFF DoP（24bit/176.4kHz）、2.22 电台图片（GUI 实际加载 300×300）、Ctrl+F5 刷新恢复曲库、GBK/UTF-8 混合标签显示、桌面/移动端 GUI 回归。
- 验收记录：[docs/06-实施与验收记录.md](docs/06-实施与验收记录.md)。

---

## 功能

- 首页/正在播放、专辑/曲目/艺术家、全屏播放、底部播放条。
- 首页始终载入配置的根目录曲库；不再把上一次的当前播放列表当作首页。
- 播放条“当前播放队列”：按专辑展开曲目、当前曲目高亮、保存为 aplayer 播放列表、取消/Esc 关闭。
- 搜索、浅色/深色主题、移动端底部导航。
- 左侧导航仅保留“发现/我的音乐”；设置入口在右上角齿轮；独立“关于”页已合并到设置 About。
- 网络电台：点击左侧入口直接进入；离开自动恢复本地模式；电台数据与本地专辑完全分离。
- 播放列表：仅显示 aplayer 保存的 `aplayer.dat`/`.ap2`，不使用文件浏览；文件浏览独立保留。
- 设置：右上角齿轮进入；左侧无“系统/关于”；7 个主分页 + 常规 5 个子标签 + Decoder/DSP 子分页；参数中文化；底部单一操作行（导出/导入/保存），导入导出为完整配置。
- 离线提示、轮询退避、XSS 消毒、危险操作确认。

**不做**：队列编辑/重排、历史、歌词、标签、智能推荐、多房间、UPnP 7779（aplayer 无对应接口或超范围）。

---

## 界面截图

| 首页 | 播放 | 设置 | 移动端 |
|---|---|---|---|
| <img src="docs/screenshots/home.png" width="280" alt="首页"> | <img src="docs/screenshots/playing.png" width="280" alt="播放"> | <img src="docs/screenshots/settings.png" width="280" alt="设置"> | <img src="docs/screenshots/mobile.png" width="140" alt="移动端"> |

| 当前播放队列 | 移动端队列 |
|---|---|
| <img src="docs/screenshots/queue.png" width="420" alt="当前播放队列"> | <img src="docs/screenshots/queue-mobile.png" width="180" alt="移动端队列"> |

更多截图见 [docs/screenshots](docs/screenshots)。

## 文档索引

| 文档 | 内容 |
|---|---|
| [APUI 使用手册（PDF，1.0.0）](docs/APUI-1.0.0-使用手册.pdf) | 面向使用者的安装、播放、当前队列、电台、播放列表、设置、移动端与排障手册（1.0.0 里程碑） |
| [00-可行性分析.md](docs/00-可行性分析.md) | 现状、接口证据、方案比较、功能覆盖、风险、Go/No-Go |
| [01-实施方案.md](docs/01-实施方案.md) | 架构、技术选型、WBS、阶段计划、构建/部署、测试、回滚 |
| [02-项目书.md](docs/02-项目书.md) | 目标/范围、用户故事、需求规格、页面清单、组织/预算/风险/验收 |
| [03-开发手册.md](docs/03-开发手册.md) | 环境、构建、代码结构、API 客户端、配置安全、UI/测试/发布 |
| [04-程序接口文档.md](docs/04-程序接口文档.md) | aplayer 原生 HTTP 接口、101 个配置字段、错误/怪癖、前端适配层、二期 API |
| [05-实测证据与复现.md](docs/05-实测证据与复现.md) | 三台机器、HTTP 样本、静态白名单、配置回滚、tinylms 分析 |
| [06-实施与验收记录.md](docs/06-实施与验收记录.md) | 实现范围、部署路径、GUI/实机验收、已知问题、回滚 |

---

## 许可与法律

- **代码许可证：Apache License 2.0** — [LICENSE](LICENSE)。
- **版权人：Copyright 2026 harmonyosnews**。
- 归属/第三方声明：[NOTICE](NOTICE)、[THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md)。
- 使用前请阅读：[USER-AGREEMENT.md](USER-AGREEMENT.md) 与 [DISCLAIMER.md](DISCLAIMER.md)。
- APUI 发布包不包含 aplayer 二进制、TinyLMS 代码/资源或第三方专辑封面/电台图片；aplayer/TinyLMS 的权利归其各自权利人。
- 用户协议/免责声明是项目交付模板，不构成法律意见；正式对外发布前应由交付方/法务补充主体信息并审阅。

## 快速开始

### 构建

```bash
export PATH=/opt/node22/bin:$PATH   # .133 上 Node 在 /opt
cd web
npm ci
npm run build
npm run check
npm run package                     # 生成 release/apui-web-1.0.2.tar.gz
```

### 安装（热替换，无需重启 aplayer）

```bash
tar -xzf apui-web-1.0.2.tar.gz
cd apui-web-1.0.2
./install.sh /opt/aplayer
# 浏览器打开 http://<player>:7778/
```

安装脚本会备份原 `aplayer.html/js/css` 与 `config.dat` 到 `/opt/aplayer-ui-backup-<时间戳>/`，从原 `aplayer.html` 的 `<title>` 识别 aplayer 版本并写入 `ui/aplayer-version.json`，然后原子替换入口。页脚和关于页显示实际版本（2.19/2.22）；无法识别时显示“未知”。

### 回滚

```bash
./uninstall.sh /opt/aplayer-ui-backup-<时间戳> /opt/aplayer
```

已实测：`.133` 恢复厂商 UI 后可正常回装 APUI；热替换不需要重启 aplayer。

### 配置媒体库

设置 → 常规 → 音乐根目录，填写 aplayer 可访问的目录（不带首尾 `/`，例如 `opt/aplayer/music` 或 `mnt/samba/Test`）。保存后刷新；UI 在初始化/回到首页时会自动 `GetPlaylists` → `GetPlaylist` 载入该目录，确保首页展示整个曲库。若 aplayer 未立即按新根目录过滤目录列表，重启 aplayer 服务后再刷新。

---

## 目录结构

```
.
├── web/                          # 前端源码/构建/安装脚本
│   ├── src/                      # api/store/ui/views/styles.css
│   ├── scripts/                  # postbuild/check-dist/gui-*.mjs
│   ├── install.sh / uninstall.sh
│   ├── dist/                     # 构建产物
│   └── package.json
├── release/                      # 发布包 + sha256
├── fixtures/aplayer/             # .133 抓取的真实接口样本
├── gui-test-screenshots/         # 桌面/移动/实机截图
├── docs/                         # 七份文档
├── tools/fetch_remote.py         # 现场取证工具
└── work/                         # 现场原始文件（仅证据，不发布）
```

> `work/` 包含厂商前端/资源，不要打进发布包或对外再分发。

---

## 关键 API 事实（实测）

- `GetAlbums` 是**当前播放列表**视图；需先 `GetPlaylists`/`GetPlaylist` 载入目录，否则可能为空。
- `GetAlbums.Songs` 只含当前专辑；其它专辑用 `GetSongs&album=N`，并包含 `SongsLen`（ms）。
- `GetPlaylists&ind=N` 是展开/折叠**切换**，不是单向展开。
- `GetImage` 会重复发送 `Content-Type`（JSON + image），浏览器 `<img>` 可用。
- `SetConfig` 是**整包覆盖**：必须 `GetConfig` → 合并完整可写字段 → POST → 再校验。
- aplayer 会话后可能回写 `config.dat`；测试/部署前备份。
- `State.RadioTitle` 可能在 `GetRadio` 返回空对象时仍带当前曲目名；电台图片应以 `State.RadioTitle` 变化触发 `GetPictures`。
- 2.22 的 `GetAlbums`/`GetSongs` 可能返回**混合编码** JSON：多数 UTF-8，部分旧 WAV 标签是原始 GBK。按 UTF-8 直接解码会丢失信息；APUI 逐字节读取并逐字符串回退 GB18030。
- 2.22 的 `GetConfig` 仍为 101 字段；可写字段与 2.19 一致。`cue_mode`/`ch_scr` 的类型怪癖未变。
- 静态白名单：`.html/.js/.css/.json/.png`；`.svg/.woff*/.ttf/.webp/.mjs/.map/.txt` 404。
- 无 CORS、无鉴权；`OPTIONS` 501；仅同源部署、可信 LAN。

---

## 重要限制

- 接口来自随包前端 + 实测，不是厂商承诺；aplayer 升级前必须回归。
- `.137` 已验证 FLAC、DSF/DFF DoP 和电台图片；**SACD ISO/DSD256、声卡切换、电台/播放列表增删的完整 GUI 验收仍未完成**。
- `.136` 是 Euphony x86_64 aplayer 2.22，但**无声卡**（`Can't open default sound card!`），只用于接口/UI 契约验证。
- `.133` 是虚拟机（Ensoniq AudioPCI 虚拟声卡），只用于构建/UI 联调，不作为真机/DSD 验收。
- `.230` 当前声卡不可用；仅做静态资源/UI 冒烟。
- 仅可信 LAN；无登录；不要把 7778 暴露到公网。
- 发布前建议在 `.137` 维护窗口执行 [06-实施与验收记录.md](docs/06-实施与验收记录.md) §7 检查表。

---

## 后续

1. `.137` SACD ISO/DSD256、声卡切换、电台/播放列表增删验收。
2. Firefox/Safari、iOS/Android 真机验证。
3. 配置导入/导出 GUI 验收。
4. 根据实际音乐目录更新 `.133` 测试库。
5. 厂商 aplayer 升级后重跑 `install.sh` 与契约回归。

---

## 变更记录

| 版本 | 日期 | 变更 |
|---|---|---|
| 1.0.2 | 2026-12-13 | 适配 aplayer 2.19–2.22：安装时自动识别并显示版本；修复 Ctrl+F5 丢曲库/电台模式恢复；电台轮询 10s、按 `State.RadioTitle` 变化取图；修复 GBK/UTF-8 混合标签乱码；`catdate` 延迟刷新；`.137` 升级 2.22 并完成 FLAC/DSD DoP/电台图片/GUI 回归 |
| 1.0.1 | 2026-11-05 | 修复 WAV+CUE 分轨、文件浏览载入错目录、电台“返回分类”、Scream 桥勾选不保存；目录载入按 `State.Scanning` 等待扫描 |
| 1.0.0 | 2026-10-29 | 里程碑：统一设置/队列/英雄页/移动端；封面切换刷新；发布 1.0.0 使用手册与截图 |
| 0.2.21 | 2026-10-29 | 移动端专辑网格 3 列；底栏“设置”改为“文件”；三机部署 |
| 0.2.20 | 2026-10-29 | 移动端底栏加粗；播放按钮/图标居中；控制组精确居中 |
| 0.2.19 | 2026-10-29 | 移动端英雄页进度条全宽；底部播放按钮居中 |
| 0.2.18 | 2026-10-29 | 队列只显示当前专辑；清除队列非破坏式；队列/底部按钮统一 |
| 0.2.17 | 2026-10-29 | 清除队列按钮；英雄页进度/控制居中、队列按钮与左上角退出 |
| 0.2.16 | 2026-10-29 | 播放队列只加载当前播放专辑 |
| 0.2.15 | 2026-10-29 | 按原版逻辑：新选曲目前先 Stop 再 Play |
| 0.2.14 | 2026-10-29 | 修复暂停状态下选择专辑/曲目不恢复播放 |
| 0.2.13 | 2026-10-29 | 修复播放中刷新浏览器会停止播放；播放期间不重载根目录，停止后延迟恢复 |
| 0.2.12 | 2026-10-29 | 常规页拆为 5 个子标签（媒体库与输出/播放/音量/媒体库选项/ALSA）；三机部署 |
| 0.2.11 | 2026-10-29 | 设置页统一圆角卡片、内容左对齐；声卡页拆为“声卡/Scream 桥”两卡；三机部署 |
| 0.2.10 | 2026-10-29 | 设置页分组标题 17px/700；声卡“应用”按钮移到选择框右侧；三机部署 |
| 0.2.9 | 2026-10-29 | 设置页分组标题 15px（设置项 13.5px）；三机部署 |
| 0.2.8 | 2026-10-29 | 压缩设置页条目行距（常规行约 43px、开关行约 31px）；三机部署 |
| 0.2.7 | 2026-10-29 | 首页始终载入根目录曲库；播放栏新增当前播放队列（按专辑展开、保存为播放列表、Esc/取消关闭）；三机部署 |
| 0.2.6 | 2026-10-29 | 电台直接进入/离开自动退出、独立电台数据；播放列表只显示 aplayer 列表；三机部署 |
| 0.2.5 | 2026-10-29 | 移动端设置排布/开关行/控件全宽优化；顶部图标收紧 |
| 0.2.3 | 2026-10-29 | 底部操作合并一行、整包导入导出说明、播放进度条可见性修复；三机部署 |
| 0.2.2 | 2026-10-29 | 设置页收窄居中、行距压缩、字体加粗、输入框可见性提升 |
| 0.2.1 | 2026-10-29 | 左侧移除系统分栏；右上角设置入口；关于合并进设置；设置参数中文化；发布包 0.2.1 |
| 0.2.0 | 2026-10-29 | 设置页按官方 7 主分页 + Decoder/DSP 子分页重构；补齐 General/DSD/DVD-A/Radio/DSP/System/Card 参数 |
| 0.1.0 | 2026-10-29 | 首个可部署 MVP；三机部署；`.137` 实机播放通过；发布包/文档 |
| v1.0 文档 | 2026-10-29 | 可行性/方案/项目书/开发手册/接口/证据 |
