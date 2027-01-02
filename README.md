# 测一测 · 小红书小工具

用几个轻量问题，给日常生活找点好玩的想法。这里整理可取得源码的测一测小工具、项目文档、最新上传包和展示素材，后续每天完成的新工具也会同步到这里。

| 项目 | 内容 | 小红书状态（最近核验） |
| --- | --- | --- |
| [小本神仙办事处](projects/little-gods) | 低预算守护神与生活小建议 | 已发布 |
| [理想好友·双人版](projects/friendship-duo) | 两人作答、答题相似度、相处说明书 | 本地完成，未上传 |
| [周末回血方式](projects/weekend-recharge) | 六题找到自己的休息安排 | 已发布 |
| [开工第一步](projects/first-step) | 六题找个容易开始的小动作 | 已发布 |
| [收拾一小角](projects/tidy-corner) | 选五分钟整理清单 | 仅网页版 |
| [百日小日历](projects/hundred-days) | 算出第 7、30、100 天 | 仅网页版 |
| [新年第一站](projects/new-year-walk) | 挑一条新年散步路线 | 仅网页版 |
| [跨年放映钟](projects/midnight-screening) | 倒推零点镜头的开场时间 | 仅网页版 |
| [年末手记第一句](projects/year-end-journal) | 找一句手记开头 | 仅网页版 |
| [年末相册片长](projects/album-runtime) | 估算照片短片时长 | 仅网页版 |
| [窗边挂饰尺](projects/window-spacing) | 算一排挂饰的间距 | 仅网页版 |
| [围炉开场白](projects/table-talk) | 挑一句聚餐开场白 | 仅网页版 |
| [纸边角变身](projects/paper-scraps) | 用剩余彩纸做手工 | 仅网页版 |
| [冬景留白尺](projects/photo-border) | 按纸张和照片比例计算留白 | 仅网页版 |
| [冬夜点歌](projects/winter-playlist) | 按音色和节奏挑歌单 | 仅网页版 |
| [沙发选片](projects/sofa-cinema) | 三个画面挑电影类型 | 仅网页版 |
| [冬夜闻香](projects/winter-scent) | 三道题挑冬夜香气 | 仅网页版 |
| [饺子分盘](projects/dumpling-plates) | 算一锅饺子怎么分盘 | 仅网页版 |
| [围巾起针尺](projects/scarf-gauge) | 按小样和花样算起针数 | 仅网页版 |
| [礼物包装纸尺](projects/gift-wrap) | 按盒子大小裁包装纸 | 仅网页版 |
| [出门倒计时](projects/leave-time) | 算出收拾和出门时间 | 仅网页版 |
| [烤盘换算](projects/cookie-tray) | 按饼干块数换算用料 | 仅网页版 |
| [冬日书签](projects/winter-bookmark) | 每天读到哪一页 | 仅网页版 |
| [冬日明信片](projects/winter-postcard) | 给惦记的人写张卡 | 仅网页版 |
| [冬日热饮签](projects/winter-mug) | 按口味挑一杯热饮 | 仅网页版 |
| [围巾接花](projects/scarf-pattern) | 看花纹，接下一针 | 仅网页版 |
| [冬夜找星](projects/winter-stars) | 找出角数不同的星星 | 仅网页版 |
| [雪窗记忆](projects/snow-window) | 雪花落在哪一格？ | 仅网页版 |
| [日历跳格](projects/calendar-hop) | 跳过几天，是周几？ | 仅网页版 |
| [零钱补齐](projects/coin-topup) | 还差几角满一元？ | 仅网页版 |
| [镜中箭头](projects/mirror-arrows) | 看箭头，猜倒影 | 仅网页版 |
| [一眼分丝带](projects/ribbon-cut) | 凭眼力分出指定比例的丝带 | 仅网页版 |
| [心里的秒表](projects/inner-stopwatch) | 凭感觉按停，测测时间差 | 仅网页版 |
| [今天的三色卡](projects/three-colors) | 三题搭配底色、字色和点缀色 | 仅网页版 |
| [周末打包单](projects/weekend-bag) | 三题生成可勾选的出行清单 | 仅网页版 |
| [今晚这碗汤](projects/soup-picker) | 三步选一碗汤 | 待登录送审 |
| [散步取景卡](projects/photo-walk) | 六题领一张街头拍摄任务卡 | 已部署，未送审 |
| [书架盲选](projects/bookshelf-pick) | 六题挑一个阅读方向 | 已发布 |
| [下班切换键](projects/evening-switch) | 六题挑一个下班过渡动作 | 已发布 |
| [你的冬日小仪式](projects/winter-ritual) | 冬日暖心点子与轻量动效 | 工具已发布，介绍笔记提交时审核中 |

原“理想型测试·友情向”单人版已在小红书发布，但当前工作区没有它的完整原始源码。本仓库收录的是独立双人版，不将其冒充为线上单人版。

## 文件怎么用

每个项目的 `README.md` 说明用途、状态及验证范围；`dist/` 是静态页面和本地资源；`release/tool.zip` 是当前归档上传包。日常项目的 `presentation/` 保存图标及封面。`manifest.json` 记录项目状态、AppID和ZIP校验值。

本地预览：`python3 -m http.server 8000 --directory projects/winter-ritual/dist`，打开 http://localhost:8000 。涉及小红书原生能力的功能仍需在平台模拟器及真机中验证。

## 重新打包

运行 `python3 scripts/package.py <项目目录名>`，例如 `python3 scripts/package.py winter-ritual`。脚本将dist中的静态文件压缩到release/tool.zip，入口index.html位于ZIP根目录，并更新校验值。提交平台前按最新官方小工具规范校验。

## 维护

每日新增项目先检查重复，再保存源码、文档、素材、包和验证结果；只把实际审核通过的工具记为已发布。不要加入账号凭据、用户作答记录、个人聊天、内部交接本或本机托管配置。历史备份包保留在本地，不作为当前版本上传。

这些是原创娱乐小测试，用来整理偏好和提供生活点子，不是专业心理量表。未在本仓库声明开源许可；公开展示不自动授予项目素材的商业使用许可。
