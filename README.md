# loon-plugins

makemorelovefor 的自用 Loon 插件仓库，可直接远程订阅。

## 插件列表

| 插件 | 说明 | 订阅地址 |
| --- | --- | --- |
| 虎扑 | 去除虎扑开屏广告 mock 空广告，避免 REJECT 干等 | https://raw.githubusercontent.com/makemorelovefor/loon-plugins/main/Hupu.plugin |
| Telegram重定向 (Reza) | 将 t.me / telegram.me / telegram.dog 链接 302 跳转到 Reza 打开 | https://raw.githubusercontent.com/makemorelovefor/loon-plugins/main/Telegram-Reza.plugin |
| 波点音乐 | 会员调试 + 去广告 + 下载歌曲 + 付费专辑解锁 | https://raw.githubusercontent.com/makemorelovefor/loon-plugins/main/BodianMusic.plugin |
| Muse 全家桶 | Meta 全家桶规则集：Facebook、Instagram、Messenger、WhatsApp、Threads、Meta AI、Muse、Oculus 等流量走代理 | https://raw.githubusercontent.com/makemorelovefor/loon-plugins/main/Muse.plugin |
| 京东精简版 | 去京东/京东外卖广告与多余楼层，商品页去红包黄条与直播讲解（作者 v22 原生 Loon 版为底，加图标与直播讲解规则；脚本 v23 自托管，与上游字节一致） | https://raw.githubusercontent.com/makemorelovefor/loon-plugins/main/JDPure.plugin |
| Spotify Premium | 会员配置、首页与播放页去广告、歌词翻译（YuTalk 版，脚本自托管） | https://raw.githubusercontent.com/makemorelovefor/loon-plugins/main/Spotify.plugin |
| 招商银行 | 去招商银行开屏与首页横幅广告（fmz200/wool_scripts 掌上生活/招商银行拆分版之一，图标换成 App Store 官方图标） | https://raw.githubusercontent.com/makemorelovefor/loon-plugins/main/ChinaMerchantsBank.lpx |
| Skip Proxy And Real-IP Lists | 跳过部分应用的代理检测（mieqq 插件，Tartarus2014 版） | https://raw.githubusercontent.com/makemorelovefor/loon-plugins/main/skip-proxy.lpx |
| Fuck Telegram bad IPs | 将 Telegram 的垃圾 IP 转移到好的 IP 上 | https://raw.githubusercontent.com/makemorelovefor/loon-plugins/main/FKTG.lpx |
| 弹幕本地优先 | 本地网络直取爱优腾芒B弹幕，避开机房 IP 风控；无结果时可用自建 danmu_api 回源（脚本 danmu.js 自托管） | https://raw.githubusercontent.com/makemorelovefor/loon-plugins/main/danmu.lpx |
| 航旅纵横去广告 | 精简首页、精简我的页面（脚本 umetrip.js 自托管） | https://raw.githubusercontent.com/makemorelovefor/loon-plugins/main/umetrip.plugin |
| 得物去广告 | 去「我的」页、探索页、得物页、购买页等多处营销位与广告（脚本 Poizon.js 自托管） | https://raw.githubusercontent.com/makemorelovefor/loon-plugins/main/poizon.plugin |
| 飞猪去广告 | 移除开屏广告、首页猜你喜欢、推广位、我的页营销位等（脚本 Fliggy.js 自托管） | https://raw.githubusercontent.com/makemorelovefor/loon-plugins/main/fliggy.plugin |
| 淘宝去广告 | 移除开屏/弹窗广告、首页金刚区与信息流广告、消息页 AI 购物助手、搜索/商详/下单/订单页精简，带开关参数（脚本 Taobao.js、TaobaoBadge.js、TaobaoGlobal.js 自托管） | https://raw.githubusercontent.com/makemorelovefor/loon-plugins/main/Taobao.plugin |
| GitHub Private Access | 访问 GitHub 私有仓库 raw/gist 链接，可从私库下载资源（dcpengx 原版）；需在插件参数里填自己的用户名正则和 token | https://raw.githubusercontent.com/makemorelovefor/loon-plugins/main/GitHubPrivateAccess.lpx |
| YouTube | 去 YouTube App 广告（信息流/搜索/Shorts/播放器），可选后台播放、隐藏 Shorts、频道屏蔽、字幕翻译（devchristian1337 原版，脚本 youtube-request.min.js、youtube-response.min.js 自托管） | https://raw.githubusercontent.com/makemorelovefor/loon-plugins/main/YouTube.lpx |
| iRingo WeatherKit β | 解锁 Apple 天气全部功能，修改空气质量/下一小时降水/天气/天气预警数据（VirgilClyne 等原版 dev 版，2026-12-06；脚本 iRingo-WeatherKit-request.dev.bundle.js、iRingo-WeatherKit-response.dev.bundle.js 自托管） | https://raw.githubusercontent.com/makemorelovefor/loon-plugins/main/iRingo.WeatherKit.dev.plugin |

| 百度网盘 | 去开屏广告、启动弹窗、首页信息流、热搜、短剧、游戏广告与活动推广（墨鱼 ddgksf2013 脚本 V1.0.5，脚本 bdpan.ads.js 自托管，与上游字节一致） | https://raw.githubusercontent.com/makemorelovefor/loon-plugins/main/BaiduNetDisk.plugin |

| 节点检测刷新 | 定时检测指定节点，不通（直连正常）时经 Loon MCP 自动刷新对应订阅，适用于 IP4P 等端口动态变化的节点（chas0000 原版，脚本走上游；需在参数里填订阅名、节点名和 MCP Token） | https://raw.githubusercontent.com/makemorelovefor/loon-plugins/main/NodeCheckRefresh.lpx |

| IP 检测工具箱 Pro | 聚合 CleanIP、CheckMyIP、cdnping、IPPure、Net.Coffee、ping123、IPFinal 七站检测节点出口 IP 纯净度，另有解锁能力、入口落地、分流检测（RikkaSaiko1 原版 v1.0.0，脚本走上游） | https://raw.githubusercontent.com/makemorelovefor/loon-plugins/main/ip-toolbox.lpx |

在 Loon 里：插件 → 添加 → 粘贴订阅地址即可。
