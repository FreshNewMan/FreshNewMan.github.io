// ============================================================
// 云居民实测工具箱 — 配置文件（只改这一个文件就行！）
// 使用方法：
// 1. 把每个工具里的 url 换成你自己在官网后台拿到的专属 AFF / 邀请链接
// 2. 还没开通链接的工具，可以把 enabled 改成 false，它就会暂时隐藏
// 3. 把你自己的真实使用感受写进 note 里（越真实，别人越愿意点）
// ============================================================

window.SITE_CONFIG = {
  brand: {
    name: "云居民探索",
    handle: "@yunjuminx",
    xUrl: "https://x.com/yunjuminx",
    tagline: "国内安稳用 AI · 美国保号 eSIM · 原生 IP 实测避坑清单",
    intro:
      "这里只收录我自己真金白银花钱买过、长期在用的海外工具与服务。不吹不黑，只写真实使用体验和踩过的坑。",
    updatedAt: "2026-11-30",
    disclosure:
      "透明说明：本页部分按钮包含官方推荐 / 返佣链接（Affiliate）。通过这些链接注册或购买不会增加你的任何费用（部分还自带官方立减或话费奖励），同时能支持我继续掏钱实测更多工具，感谢支持。"
  },

  // 自研免费工具展示位
  featuredTool: {
    enabled: true,
    badge: "作者自研 · 免费开源",
    version: "v1.0.1",
    name: "将心比心 for X（双向互动检测助手）",
    summary: "纯本地、零风控记录你与每个关注者的双向回复与互动，珍惜真正双向奔赴的人，一眼看出双向铁粉、宝藏回访与未回关账号。",
    highlights: [
      "100% 本地浏览器运行，明文无混淆、0 联网请求 / 0 私有接口",
      "支持纯净搜索极速采集、随时暂停与限流断点续采",
      "支持 X 官方存档 tweets.js 1 秒导入全量历史互动",
      "内置未回关连续核对队列，手动确认取关后自动跳下一位"
    ],
    downloadUrl: "./downloads/x-reciprocity-tracker-v1.0.zip",
    downloadText: "免费下载插件包 v1.0.1 (Chrome / Edge)",
    guideUrl: "https://x.com/yunjuminx/status/2126970282967728501",
    guideText: "查看图文安装教程 ↗",
    followText: "关注 @yunjuminx 获取更新 ↗"
  },

  categories: [
    {
      id: "esim",
      icon: "📱",
      title: "美国实体号 / eSIM 保号实测",
      subtitle: "主要用于注册海外 AI 账号、收银行/软件验证码、长期低成本保号",
      items: [
        {
          enabled: true,
          name: "Tello Mobile eSIM",
          badge: "主力在用 · 推荐",
          price: "$5/月起（可自选套餐）",
          tags: ["美国原生号", "支持 Wi-Fi Calling", "国内直连收短信"],
          pros: "支持国内 Wi-Fi Calling 直接收发美国短信，月费最低 $5 起步，无合约随时停，适合长期养美区账号和收验证码。",
          pitfall: "避坑提醒：激活时建议用干净的美国节点；用邀请链接注册双方一般各拿 $10 Tello Dollars 话费。",
          ctaText: "通过邀请链接领 $10 话费 ↗",
          // 👉 Tello 专属邀请链接
          url: "https://tello.com/account/register?_referral=P3R6KCR3"
        },
        {
          enabled: true,
          name: "Red Pocket Mobile eSIM（选 GSMA）",
          badge: "备用在用",
          price: "低成本年付保号",
          tags: ["务必选 GSMA", "美国运营商", "备用收码"],
          pros: "老牌美国虚拟运营商，有便宜年付套餐，我用来作为第二个美国备用号分担主力号风险。",
          pitfall: "关键避坑：下单一定要选 GSMA（不要选错其他网络），并且提前确认手机支持 eSIM。结账时填写邀请码可领官方推荐奖励。",
          ctaText: "前往 Red Pocket（选 GSMA）↗",
          referralCode: "8BF44A40D86626F6",
          url: "https://www.redpocket.com/"
        },
        {
          enabled: false,
          name: "RedteaGO eSIM",
          badge: "备选扩展",
          price: "按流量/地区灵活买",
          tags: ["临时境外流量", "支持支付宝/PayPal", "粉丝立减5%"],
          pros: "适合出境旅游或临时需要干净海外流量，官方伙伴链接自带粉丝 5% 折扣。",
          pitfall: "避坑提醒：开通 partner.redteago.com 后台后再把 enabled 改成 true 并填入链接。",
          ctaText: "领 5% 折扣查看套餐 ↗",
          url: "https://redteago.com/"
        }
      ]
    },
    {
      id: "vps",
      icon: "🖥️",
      title: "海外 VPS / 原生 IP 实测",
      subtitle: "我自己正在用的几家主机，重点看 IP 纯净度、线路稳定性和性价比",
      items: [
        {
          enabled: true,
          name: "六六云 (666clouds) · 美国原生 IP 三网 CN2 GIA",
          badge: "主力线路",
          price: "三网 CN2 GIA 大带宽",
          tags: ["美国原生 IP", "三网 CN2 GIA", "解锁 ChatGPT / TikTok / Netflix"],
          pros: "我目前的主力机就是这款「美国原生 IP 三网 CN2 GIA 大带宽」，三网晚高峰速度和带宽稳，原生全新 IP 段支持 ChatGPT、TikTok、Netflix 解锁，日常主力体验很省心。",
          pitfall: "实话实说：这款官方说明不保证 ISP 属性（谷歌防送中），如果你硬需求纯净家宽属性，建议搭配下面家宽机用。",
          ctaText: "查看六六云 CN2 GIA 机型 ↗",
          // 👉 六六云专属 AFF 链接
          url: "https://666clouds.com/aff.php?aff=5790"
        },
        {
          enabled: true,
          name: "干杯云 · 家宽 IP",
          badge: "高纯净度",
          price: "家宽 IP 属性",
          tags: ["家宽 IP", "IP 纯净度高", "防 AI / 账号风控"],
          pros: "主打家宽 IP，实测下来 IP 纯净度不错！正好跟六六云 CN2 GIA 互补：需要高纯净度环境（比如敏感海外账号注册、AI 防风控）时走这台更踏实。",
          pitfall: "避坑提醒：家宽机重点看 IP 纯净度和用途匹配，建议先月付实测再决定是否长期续费。",
          ctaText: "前往干杯云官网 ↗",
          // 👉 干杯云专属 AFF 链接
          url: "https://usvps24.com/r/OJDLK9JI"
        },
        {
          enabled: true,
          name: "hhost",
          badge: "备用在用",
          price: "高性价比备用机",
          tags: ["实测备用", "防主力断联", "性价比"],
          pros: "我目前拿来做备用机，主力机临时维护或线路波动时切过来兜底，不用担心关键时刻断联。",
          pitfall: "避坑提醒：作为备用机别一上来就买高配年付，挑便宜稳定款先月付测本地网络就行。",
          ctaText: "前往 hhost 官网 ↗",
          // 👉 hhost 专属 AFF 链接
          url: "https://members.hhost.com/aff/fW7fW7"
        },
        {
          enabled: false,
          name: "RackNerd 特价年付 VPS",
          badge: "备选扩展",
          price: "$10~$20/年",
          tags: ["超便宜年付", "适合新手练手", "PayPal 支付"],
          pros: "黑五/日常经常有 $11/年 左右的美国便宜机，适合拿来做学习测试机或轻量化部署。",
          pitfall: "避坑提醒：注册账号后后台直接开 Affiliate（15% 循环返佣），开通后再把 enabled 改成 true。",
          ctaText: "查看 RackNerd 年付特价 ↗",
          url: "https://www.racknerd.com/"
        }
      ]
    },
    {
      id: "finance",
      icon: "💳",
      title: "海外收款与基础设施（筹备中）",
      subtitle: "等账号全部实测跑通后再放真实体验，绝不云推荐",
      items: [
        {
          enabled: false,
          name: "Wise 多币种海外账户",
          badge: "激活实测后上线",
          price: "实时中间汇率",
          tags: ["海外收款", "低汇损", "云居民刚需"],
          pros: "等我自己激活跑通入金和提现全流程后，再把真实实测和免费转账邀请链接放上来。",
          pitfall: "避坑提醒：务必使用真实本人资料合规注册，切勿轻信代开。",
          ctaText: "通过邀请免首笔手续费 ↗",
          url: "https://wise.com/"
        },
        {
          enabled: false,
          name: "Namecheap 域名",
          badge: "备选扩展",
          price: "首年几美元起",
          tags: ["免费隐私保护", "支持 PayPal", "海外独立站"],
          pros: "老牌海外域名商，自带免费 WHOIS 隐私保护，支持 PayPal 付款。",
          pitfall: "避坑提醒：注意首年优惠价和次年续费价的区别。",
          ctaText: "去 Namecheap 查域名 ↗",
          url: "https://www.namecheap.com/"
        }
      ]
    }
  ],

  // 简短的原创避坑笔记（既能真正帮到访客，也能大幅提升 Impact / CJ / PartnerStack 的过审率！）
  notes: [
    {
      title: "1. Tello 和 Red Pocket 两个美国 eSIM 怎么选？",
      body:
        "第一次买美国实体号、主要用来注册海外 AI 和收短信，优先选 Tello（$5/月起、支持国内 Wi-Fi Calling、随时可调）。想多备一个低成本年付备用号防单点故障，可以配一个 Red Pocket——但下单千万记得选 GSMA！"
    },
    {
      title: "2. 为什么我同时用「六六云 + 干杯云 + hhost」三台机？",
      body:
        "每台定位不同：六六云的美国原生 IP 三网 CN2 GIA 大带宽负责日常主力速度和 ChatGPT/Netflix 解锁；干杯云主打家宽 IP、纯净度不错，专门伺候对风控敏感的账号和 AI 环境；hhost 留着当低成本备用机兜底，三台互补最稳。"
    },
    {
      title: "3. 新手云居民省钱铁律：先月付实测，绝不盲目囤年付",
      body:
        "任何 VPS 或海外工具，别人吹得再天花乱坠，也要先买 1 个月亲自测自己家宽带（电信/联通/移动）晚上高峰期的速度，确认稳定不丢包、能满足你的真实用途，再考虑长期续费。"
    }
  ]
};
