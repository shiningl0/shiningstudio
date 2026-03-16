window.SITE_DATA = (() => {
  const site = {
    name: "个人宇宙",
    owner: "张夏宁 Shining Zhang",
    title: "张夏宁 Shining Zhang 的个人宇宙",
    description:
      "一个可导航的个人思考宇宙，用问题节点承载文章、项目、音频、研究记录与人生经验。",
    tagline: "问题驱动、关系可见、路径展开。",
    email: "sharizhang1003@163.com",
    xiaohongshu: {
      label: "小红书 Shining",
      href: "https://www.xiaohongshu.com/discovery/item/690756240000000007020e9e?source=webshare&xhsshare=pc_web&xsec_token=ABy2-JJab4_i0W9scojzBADaTNw2URpklqL_iEkM7pzMI=&xsec_source=pc_share",
    },
    podcast: {
      label: "播客共创样本",
      href: "https://www.xiaoyuzhoufm.com/episode/694d186507f7c63e430fefff",
    },
    groupCode: "CA4379",
    groupUntil: "2026 年 4 月 6 日",
  };

  const navigation = [
    { id: "home", label: "首页", href: "index.html" },
    { id: "now", label: "Now", href: "now.html" },
    { id: "map", label: "星图", href: "map.html" },
    { id: "archive", label: "归档", href: "archive.html" },
    { id: "trails", label: "路径", href: "trails.html" },
    { id: "about", label: "关于", href: "about.html" },
    { id: "connect", label: "连接", href: "connect.html" },
  ];

  const contentTypes = {
    article: { label: "文章", tone: "copper" },
    video: { label: "视频", tone: "teal" },
    audio: { label: "音频", tone: "night" },
    project: { label: "项目", tone: "copper" },
    "life-record": { label: "人生记录", tone: "olive" },
    "research-note": { label: "研究记录", tone: "teal" },
  };

  const stages = {
    spark: { label: "Spark" },
    collecting: { label: "Collecting" },
    analyzing: { label: "Analyzing" },
    forming: { label: "Forming" },
    expressed: { label: "Expressed" },
    "to-extend": { label: "To Extend" },
  };

  const relationTypes = {
    extension: { label: "延伸" },
    source: { label: "来源" },
    prehistory: { label: "前史" },
    followup: { label: "后续" },
    method: { label: "方法" },
    association: { label: "启发 / 联想" },
  };

  const nodes = [
    {
      slug: "personal-universe-method",
      title: "把个人网站做成思考宇宙",
      question: "为什么个人网站不该只是时间流博客？",
      shortAnswer:
        "因为我更想让人看到问题如何彼此牵引，而不是只看到发布时间。",
      contentType: "article",
      theme: "网站方法",
      stage: "expressed",
      createdAt: "2026-03-01",
      updatedAt: "2026-03-14",
      importance: 5,
      featured: true,
      map: { x: 47, y: 19, size: 84 },
      excerpt:
        "这个网站把文章、项目、音频、人生记录统一为问题节点，让访客沿着关系而不是时间继续探索。",
      body: [
        {
          heading: "起点",
          paragraphs: [
            "传统博客擅长记录时间，但不擅长展示我真正关心的东西是如何互相生长的。一个项目会牵出一段人生记录，一次播客讨论会回到一篇研究笔记，一条美食推荐背后其实是对城市氛围的长期观察。",
            "所以我把这里定义为“个人思考宇宙”：每条内容先说明它在回答什么问题，再说明它与哪些问题相连。",
          ],
        },
        {
          heading: "结构",
          paragraphs: [
            "统一结构不是为了把内容变平，而是为了让不同媒介可以互译。文章、音频、项目、生活实验都共享同一套节点字段：问题、一句话回答、关联节点、思考路径、下一步入口。",
            "这样做之后，访客不会被迫按我发布的顺序阅读，而是可以按自己的好奇心导航。",
          ],
        },
        {
          heading: "对访客的意义",
          paragraphs: [
            "如果你是同频讨论者，你会更快找到对话入口；如果你是潜在合作方，你能更快看见我如何思考、如何组织材料、如何判断一件事是否值得继续。",
          ],
        },
      ],
      relatedNodes: [
        {
          slug: "open-question-atlas",
          type: "followup",
          note: "当前开放问题是这套网站结构的实时入口。",
        },
        {
          slug: "hosting-small-gatherings",
          type: "association",
          note: "网站与线下活动都在处理“如何让关系发生”。",
        },
        {
          slug: "recommendation-writing",
          type: "method",
          note: "推荐写作是把复杂体验压缩成清晰入口的练习。",
        },
      ],
      sourceTrail: {
        originQuestion: "如果别人第一次来到这里，怎样在 10 秒内明白我是谁、我在探索什么、该从哪里进入？",
        triggers: [
          "过去的主页更像自我介绍，不像可持续生长的内容基地。",
          "我希望文章、项目、人生记录与研究材料之间的关系可见。",
        ],
        references: [
          { label: "Derek Sivers 的清晰表达方式" },
          { label: "Robin Sloan 对内容组织和探索感的处理" },
        ],
        sources: [
          { label: "旧版主页的站点审计与内容梳理文档" },
          { label: "过去一年积累的个人观察、合作意向与创作碎片" },
        ],
        tools: ["内容节点模型", "静态站点结构", "关系图预览", "问题优先的详情模板"],
        openQuestions: [
          "未来怎样把访客补充与讨论痕迹也纳入宇宙地图，而不是变成普通评论区？",
        ],
      },
      nextStep: "先从开放问题入口进入，再决定你想沿主题、媒介还是阶段继续走。",
      externalLinks: [],
    },
    {
      slug: "hosting-small-gatherings",
      title: "把普通聚会变成真正会发生连接的现场",
      question: "怎样把普通聚会设计成真正会发生连接的现场？",
      shortAnswer:
        "先围绕一个共享问题设计节奏，再让空间、食物和提问互相服务。",
      contentType: "project",
      theme: "连接设计",
      stage: "forming",
      createdAt: "2026-02-12",
      updatedAt: "2026-03-10",
      importance: 5,
      featured: true,
      map: { x: 49, y: 51, size: 78 },
      excerpt:
        "线下活动的关键不只是流程，而是能否把“见面”变成带得走的关系与后续行动。",
      body: [
        {
          heading: "不是做活动，而是做共同注意力",
          paragraphs: [
            "很多局散得快，不是因为人不够热情，而是没有一个足够清晰的共同问题。没有共同问题，现场只会剩下礼貌、寒暄和尴尬的自由发挥。",
            "我更关心的是：这次相遇想让大家一起看见什么？",
          ],
        },
        {
          heading: "我会先设计三个层次",
          paragraphs: [
            "第一层是进入门槛，让人能快速知道自己为何而来；第二层是中段张力，让参与者能自然交换经验；第三层是收束出口，让这次相遇能留下下一步。",
            "食物、座位、话题顺序和记录方式，都只是在服务这三个层次。",
          ],
        },
        {
          heading: "我在寻找的不是热闹，而是可延续",
          paragraphs: [
            "一个好的小型聚会应该在结束后继续工作：留下新的问题、合作线索、或下一次见面的理由。",
          ],
        },
      ],
      relatedNodes: [
        {
          slug: "beer-scene-field-notes",
          type: "source",
          note: "对现场气氛的判断来自长期的啤酒与音乐现场观察。",
        },
        {
          slug: "signals-before-collaboration",
          type: "method",
          note: "合作信号会影响活动是否值得继续投入。",
        },
        {
          slug: "personal-universe-method",
          type: "association",
          note: "网站与聚会都在尝试让关系成为可导航的结构。",
        },
      ],
      sourceTrail: {
        originQuestion: "为什么有些聚会结束后会继续长出合作，而有些只剩热闹？",
        triggers: [
          "参与过不少音乐现场、啤酒活动和朋友自发聚会。",
          "发现真正让人记住的不是流程，而是被共同问题牵住的时刻。",
        ],
        references: [
          { label: "社群活动复盘笔记" },
          { label: "朋友间共创播客的录制经验" },
        ],
        sources: [{ label: "线下观察与口述复盘" }],
        tools: ["活动提纲", "空间动线观察", "参与者问题卡", "会后回访"],
        openQuestions: [
          "怎样让没有主持经验的人也能把小聚会带出结构感？",
        ],
      },
      nextStep: "从现场观察走到活动设计，再看合作信号如何决定一场活动能不能继续。",
      externalLinks: [],
    },
    {
      slug: "beer-scene-field-notes",
      title: "啤酒与音乐现场的气氛笔记",
      question: "啤酒与音乐现场为什么比一般社交场更容易让人卸下防备？",
      shortAnswer:
        "因为它们提供了共同注意力和恰到好处的身体参与。",
      contentType: "research-note",
      theme: "现场观察",
      stage: "analyzing",
      createdAt: "2026-01-20",
      updatedAt: "2026-03-08",
      importance: 4,
      featured: true,
      map: { x: 25, y: 34, size: 64 },
      excerpt:
        "我把啤酒与音乐现场当作社会感知实验室，观察情绪、节奏、空间与人群如何一起工作。",
      body: [
        {
          heading: "共同注意力会减轻社交表演",
          paragraphs: [
            "纯聊天场景里，人很容易把力气花在表现自己；但当大家一起看向舞台、酒单、声场或某个正在发生的细节时，关系会更自然地展开。",
          ],
        },
        {
          heading: "身体参与很关键",
          paragraphs: [
            "拿着杯子站立、跟着节奏点头、在不同区域来回移动，这些细小动作让互动变得不必全靠语言。",
          ],
        },
        {
          heading: "这也是我做活动与写推荐的底层材料",
          paragraphs: [
            "我对“值得去”的判断，通常不是先看名气，而是先看现场是否能让人自然进入状态。",
          ],
        },
      ],
      relatedNodes: [
        {
          slug: "hosting-small-gatherings",
          type: "followup",
          note: "这些观察会直接转化成活动设计规则。",
        },
        {
          slug: "shenzhen-late-night-food-map",
          type: "association",
          note: "城市食物地图同样在判断时段、人群与气氛是否匹配。",
        },
        {
          slug: "saving-social-life",
          type: "prehistory",
          note: "预算有限时，我更依赖对场域质量的判断。",
        },
      ],
      sourceTrail: {
        originQuestion: "什么样的场最容易让陌生人自然进入对话？",
        triggers: [
          "长期出没于啤酒馆、livehouse 与临时活动现场。",
          "对“为什么这里让人想留下来”这个问题反复着迷。",
        ],
        references: [{ label: "现场观察笔记与语音备忘" }],
        sources: [{ label: "啤酒与音乐现场的一手体验" }],
        tools: ["观察记录", "情绪切片", "空间动线分析"],
        openQuestions: [
          "这种判断能否被压缩成一个更易复用的“场域检查表”？",
        ],
      },
      nextStep: "你可以继续看它如何进入食物地图，也可以看它如何影响我做活动的方式。",
      externalLinks: [],
    },
    {
      slug: "shenzhen-late-night-food-map",
      title: "深圳深夜食物地图",
      question: "深圳的深夜食物地图里，什么样的店值得专程去？",
      shortAnswer:
        "值得专程去的不是单一高分店，而是能把味道、时段和人群气氛对齐的店。",
      contentType: "article",
      theme: "城市与食物",
      stage: "expressed",
      createdAt: "2026-02-05",
      updatedAt: "2026-03-09",
      importance: 4,
      featured: true,
      map: { x: 69, y: 77, size: 68 },
      excerpt:
        "我更在意食物和场景是否一起成立。好吃只是第一层，时段与气氛能否对上才决定值不值得推荐。",
      body: [
        {
          heading: "推荐不是列名单，而是给判断线索",
          paragraphs: [
            "真正有用的推荐，不该只说“好吃”，还要告诉你什么时候去、和谁去、你会在那里获得怎样的气氛。",
          ],
        },
        {
          heading: "深夜店尤其需要看时段",
          paragraphs: [
            "白天成立的店，深夜未必成立。深夜的食物地图考验的是味道、效率、灯光、人流与收尾情绪是否对齐。",
          ],
        },
        {
          heading: "我想把城市经验写得更可行动",
          paragraphs: [
            "我希望读完之后，你不是只收藏，而是能马上知道“今晚该不该去、去了该注意什么”。",
          ],
        },
      ],
      relatedNodes: [
        {
          slug: "recommendation-writing",
          type: "method",
          note: "写法决定这份地图是否能把判断依据说清楚。",
        },
        {
          slug: "beer-scene-field-notes",
          type: "source",
          note: "对现场气氛的敏感度来自长期观察。",
        },
        {
          slug: "saving-social-life",
          type: "association",
          note: "在有限预算里，选对地方比盲目消费更重要。",
        },
      ],
      sourceTrail: {
        originQuestion: "怎样推荐一家店，才能让别人真的少走弯路？",
        triggers: [
          "日常高频的深圳探店经验。",
          "看到太多只有情绪、没有判断依据的内容。",
        ],
        references: [
          {
            label: "现有小红书食物内容样本",
            href: "https://www.xiaohongshu.com/discovery/item/690756240000000007020e9e?source=webshare&xhsshare=pc_web&xsec_token=ABy2-JJab4_i0W9scojzBADaTNw2URpklqL_iEkM7pzMI=&xsec_source=pc_share",
          },
        ],
        sources: [{ label: "深圳本地夜间体验与复盘" }],
        tools: ["现场记录", "价格与时段对照", "推荐模板"],
        openQuestions: [
          "未来是否要把城市地图进一步做成“路径式推荐”，而不是单点推荐？",
        ],
      },
      nextStep: "从城市食物地图继续走，可以去看推荐写作的方法，或者回到更底层的现场观察。",
      externalLinks: [
        {
          label: "查看一条真实的小红书食物内容",
          href: "https://www.xiaohongshu.com/discovery/item/690756240000000007020e9e?source=webshare&xhsshare=pc_web&xsec_token=ABy2-JJab4_i0W9scojzBADaTNw2URpklqL_iEkM7pzMI=&xsec_source=pc_share",
        },
      ],
    },
    {
      slug: "podcast-with-friends",
      title: "和朋友一起做播客的结构练习",
      question: "和朋友一起做播客，怎样避免只剩聊天而没有结构？",
      shortAnswer:
        "把每期节目当成一个正在回答的问题，真实经验才会沉淀成可复听的内容。",
      contentType: "audio",
      theme: "内容共创",
      stage: "expressed",
      createdAt: "2026-01-28",
      updatedAt: "2026-03-07",
      importance: 4,
      featured: true,
      map: { x: 64, y: 38, size: 62 },
      excerpt:
        "播客不是把聊天录下来，而是把真实经验整理成别人也能跟进去的问题。",
      body: [
        {
          heading: "自由聊天不是问题，没有问题才是问题",
          paragraphs: [
            "我并不反对松弛感，但一段内容如果没有核心问题，听众很难判断自己为什么要继续听。",
          ],
        },
        {
          heading: "结构不是压制真实，而是帮助真实留下来",
          paragraphs: [
            "我会先确认这一期在回答什么，再决定哪些片段该展开，哪些片段适合留白。真实经验需要被组织，才会变成可复听的内容。",
          ],
        },
        {
          heading: "这也影响我做网站与写文章的方式",
          paragraphs: [
            "从播客到网站，我都在练习同一件事：让表达先回答问题，再展开细节。",
          ],
        },
      ],
      relatedNodes: [
        {
          slug: "recommendation-writing",
          type: "method",
          note: "如何压缩表达，是播客与写作共有的问题。",
        },
        {
          slug: "personal-universe-method",
          type: "association",
          note: "网站详情页沿用同样的问题驱动逻辑。",
        },
        {
          slug: "hosting-small-gatherings",
          type: "association",
          note: "线下对话与线上音频都在设计共同注意力。",
        },
      ],
      sourceTrail: {
        originQuestion: "什么样的对话值得留下来被重复收听？",
        triggers: [
          "与朋友一起进行播客共创。",
          "意识到‘真诚’并不会自动变成‘可传播’。",
        ],
        references: [
          {
            label: "已发布的播客样本",
            href: "https://www.xiaoyuzhoufm.com/episode/694d186507f7c63e430fefff",
          },
        ],
        sources: [{ label: "播客录制过程与节目录后复盘" }],
        tools: ["节目提纲", "问题切分", "语气与节奏复盘"],
        openQuestions: [
          "未来是否需要把播客与文字节点做成双向互链，而不只是单向引用？",
        ],
      },
      nextStep: "如果你更关心表达结构，可以继续走向推荐写作；如果更关心关系设计，可以回到聚会与现场。",
      externalLinks: [
        {
          label: "收听播客样本",
          href: "https://www.xiaoyuzhoufm.com/episode/694d186507f7c63e430fefff",
        },
      ],
    },
    {
      slug: "saving-social-life",
      title: "预算有限时，如何继续过有质量的社交生活",
      question: "预算有限的时候，怎样仍然保持有质量的社交生活？",
      shortAnswer:
        "关键不是压缩体验，而是设计更高密度的相处方式。",
      contentType: "life-record",
      theme: "生活实验",
      stage: "to-extend",
      createdAt: "2026-02-18",
      updatedAt: "2026-03-06",
      importance: 3,
      featured: false,
      map: { x: 37, y: 79, size: 54 },
      excerpt:
        "有限预算并不一定意味着乏味生活，它更像是在训练我更准确地判断什么值得花钱、什么值得花时间。",
      body: [
        {
          heading: "真正稀缺的往往不是钱，而是注意力",
          paragraphs: [
            "预算紧的时候，我反而更清楚地看见自己为什么想出门、想见谁、想留下什么。",
          ],
        },
        {
          heading: "相处方式比消费强度重要",
          paragraphs: [
            "把一次见面设计得更有主题、更有共同注意力，通常比不断堆高消费更有效。",
          ],
        },
        {
          heading: "这也是我的生活方法研究",
          paragraphs: [
            "我会把省钱、城市活动、食物选择和社交质量放在一起看，因为它们其实互相影响。",
          ],
        },
      ],
      relatedNodes: [
        {
          slug: "beer-scene-field-notes",
          type: "source",
          note: "对场域质量的判断能帮我少走花钱弯路。",
        },
        {
          slug: "shenzhen-late-night-food-map",
          type: "association",
          note: "选对地方比盲目追热点更重要。",
        },
        {
          slug: "hosting-small-gatherings",
          type: "extension",
          note: "有限预算也能设计出有质量的小聚会。",
        },
      ],
      sourceTrail: {
        originQuestion: "当资源有限时，什么样的生活方式仍然能保持丰盛感？",
        triggers: [
          "现实预算约束。",
          "不想把生活质量和高消费直接画等号。",
        ],
        references: [{ label: "个人支出记录与聚会复盘" }],
        sources: [{ label: "日常生活实验" }],
        tools: ["预算记录", "活动筛选", "场域判断"],
        openQuestions: [
          "如何把这套生活实验进一步整理成可公开分享的方法，而不变成空泛鸡汤？",
        ],
      },
      nextStep: "这条记录更像一个开放实验，适合与城市食物地图和小型聚会方法一起看。",
      externalLinks: [],
    },
    {
      slug: "recommendation-writing",
      title: "怎样写出让人愿意行动的推荐",
      question: "怎样写出让人愿意行动的推荐，而不是空泛种草？",
      shortAnswer:
        "先回答“为什么现在就该去”，再补足场景、代价与判断依据。",
      contentType: "research-note",
      theme: "表达方法",
      stage: "expressed",
      createdAt: "2026-02-02",
      updatedAt: "2026-03-12",
      importance: 4,
      featured: true,
      map: { x: 24, y: 63, size: 66 },
      excerpt:
        "推荐内容的价值不在于情绪浓度，而在于能否给读者足够明确的行动判断。",
      body: [
        {
          heading: "推荐是一种压缩能力",
          paragraphs: [
            "真正好的推荐，不是把体验写得夸张，而是把复杂现场压缩成读者能马上使用的判断。",
          ],
        },
        {
          heading: "我会优先写三件事",
          paragraphs: [
            "为什么现在去、适合谁去、有什么成本。这三件事写清楚，读者才知道自己该不该行动。",
          ],
        },
        {
          heading: "这也是我做内容合作的基础能力",
          paragraphs: [
            "无论是美食、活动还是城市观察，我都希望内容不是只让人觉得‘好像不错’，而是帮助人做决定。",
          ],
        },
      ],
      relatedNodes: [
        {
          slug: "shenzhen-late-night-food-map",
          type: "followup",
          note: "食物地图是这套方法的实际应用。",
        },
        {
          slug: "podcast-with-friends",
          type: "association",
          note: "音频表达也需要先压缩成问题与判断。",
        },
        {
          slug: "signals-before-collaboration",
          type: "method",
          note: "合作判断也需要类似的清晰度。",
        },
      ],
      sourceTrail: {
        originQuestion: "为什么很多推荐内容看起来热闹，却很难真正帮人决定？",
        triggers: [
          "高频写推荐、看推荐、被推荐。",
          "对“种草”与“判断依据”之间的差距越来越敏感。",
        ],
        references: [
          { label: "食物内容发布经验" },
          { label: "朋友间的推荐反馈" },
        ],
        sources: [{ label: "文本改写与读者反馈" }],
        tools: ["问题拆解", "场景描述", "成本标注"],
        openQuestions: [
          "这套方法如何迁移到视频或活动介绍，而不失去清晰度？",
        ],
      },
      nextStep: "如果你想看它如何落地，可以继续走向食物地图；如果你想看它怎样影响合作判断，也可以切到合作节点。",
      externalLinks: [],
    },
    {
      slug: "signals-before-collaboration",
      title: "合作之前，我先看哪些信号",
      question: "我判断一段合作是否值得投入，会先看哪些信号？",
      shortAnswer:
        "我先看问题是否真实、对方是否愿意共创，以及这件事能否留下长期价值。",
      contentType: "project",
      theme: "合作判断",
      stage: "forming",
      createdAt: "2026-03-03",
      updatedAt: "2026-03-13",
      importance: 3,
      featured: false,
      map: { x: 77, y: 59, size: 58 },
      excerpt:
        "不是每个机会都值得做。我更在意合作里是否有真实问题、清晰边界与可延续的东西。",
      body: [
        {
          heading: "真实问题比“资源很多”更重要",
          paragraphs: [
            "如果一段合作没有真实问题，只剩模糊期待和口头热情，最后往往会耗散在执行里。",
          ],
        },
        {
          heading: "我希望合作不是单向外包",
          paragraphs: [
            "我更喜欢对方也愿意一起想、一起判断，而不是只把需求抛出来等人接单。",
          ],
        },
        {
          heading: "长期价值决定我是否愿意深投入",
          paragraphs: [
            "哪怕是一次短合作，我也会看它会不会留下案例、方法、关系或新的问题。",
          ],
        },
      ],
      relatedNodes: [
        {
          slug: "hosting-small-gatherings",
          type: "association",
          note: "活动合作最能暴露共创关系是否真实。",
        },
        {
          slug: "recommendation-writing",
          type: "method",
          note: "表达清晰度与判断清晰度其实是一件事。",
        },
        {
          slug: "open-question-atlas",
          type: "followup",
          note: "现在开放讨论的主题也构成合作线索。",
        },
      ],
      sourceTrail: {
        originQuestion: "什么样的合作，会让我想认真投入而不是被动配合？",
        triggers: [
          "过往合作经验中的顺畅与卡顿。",
          "对“合作边界”和“是否共创”的敏感度越来越高。",
        ],
        references: [{ label: "合作复盘笔记" }],
        sources: [{ label: "项目沟通经验" }],
        tools: ["合作问题清单", "边界确认", "预期对齐"],
        openQuestions: [
          "未来是否需要把合作前沟通直接做成一份公开问答，提高筛选效率？",
        ],
      },
      nextStep: "如果你是潜在合作方，这个节点是理解我工作方式的快捷入口。",
      externalLinks: [],
    },
    {
      slug: "open-question-atlas",
      title: "当前开放问题图谱",
      question: "我现在最值得继续追踪的开放问题是什么？",
      shortAnswer:
        "我正集中追踪三类问题：内容关系如何变得可见、线下活动怎样留下后续、推荐写作怎样更有证据感。",
      contentType: "research-note",
      theme: "当前探索",
      stage: "collecting",
      createdAt: "2026-03-05",
      updatedAt: "2026-03-14",
      importance: 4,
      featured: false,
      map: { x: 71, y: 20, size: 60 },
      excerpt:
        "这个节点不是总结，而是我当下真正还在继续追的问题清单。",
      body: [
        {
          heading: "内容关系如何变得可见",
          paragraphs: [
            "我想让读者看到一条内容从哪里长出来，又会长向哪里，而不是只看到它独立存在。",
          ],
        },
        {
          heading: "线下活动怎样留下后续",
          paragraphs: [
            "我希望一场活动结束后还能留下下一次见面、下一次创作或下一次合作的理由。",
          ],
        },
        {
          heading: "推荐写作怎样更有证据感",
          paragraphs: [
            "我正在继续打磨：怎样让推荐更像帮助判断，而不是仅仅制造情绪。",
          ],
        },
      ],
      relatedNodes: [
        {
          slug: "personal-universe-method",
          type: "source",
          note: "它是网站结构的实时补充层。",
        },
        {
          slug: "hosting-small-gatherings",
          type: "extension",
          note: "活动节点承接了其中的“后续”问题。",
        },
        {
          slug: "recommendation-writing",
          type: "extension",
          note: "写作节点承接了“证据感”问题。",
        },
      ],
      sourceTrail: {
        originQuestion: "如果只能公开三个最想继续追的问题，我会选哪三个？",
        triggers: [
          "最近一轮网站重构。",
          "内容、活动、合作在现实中开始互相指向。",
        ],
        references: [{ label: "最近三个月的项目与笔记整理" }],
        sources: [{ label: "网站重构过程中的归纳" }],
        tools: ["问题清单", "节点连接复盘"],
        openQuestions: [
          "未来是否要把‘开放问题’做成一个更实时的订阅或回声层？",
        ],
      },
      nextStep: "这个节点最适合当入口。如果你不确定从哪里开始，就先从这里挑一个问题走。",
      externalLinks: [],
    },
  ];

  const nodeIndex = Object.fromEntries(nodes.map((node) => [node.slug, node]));

  const homeQuestionSlugs = [
    "personal-universe-method",
    "hosting-small-gatherings",
    "shenzhen-late-night-food-map",
    "recommendation-writing",
  ];

  const now = {
    updatedAt: "更新于 2026 年 3 月 14 日",
    summary:
      "最近的主轴不是“发了什么”，而是“我正在继续追什么”。我把注意力集中在内容关系、现场设计和判断依据三件事上。",
    questions: [
      {
        title: "如何让内容之间的关系更直观，而不是只靠标签？",
        detail: "我在把不同媒介的内容统一成节点，再用关系类型表达它们是如何相互生成的。",
      },
      {
        title: "一场小型聚会结束后，怎样自然长出下一步？",
        detail: "我在复盘现场中哪些环节能留下合作线索、讨论惯性或再见面的理由。",
      },
      {
        title: "推荐内容怎样更像判断工具，而不是情绪消费？",
        detail: "我在比较“种草感”与“判断依据”的比例，练习更可行动的写法。",
      },
      {
        title: "什么样的合作值得投入，而不是只看表面资源？",
        detail: "我把注意力放在问题真实性、共创意愿和长期价值三个信号上。",
      },
    ],
    themes: [
      "网站方法与内容节点系统",
      "连接设计与活动节奏",
      "深圳夜间生活与食物场景",
      "推荐写作与表达压缩",
    ],
    materials: [
      "旧版主页审计与内容盘点文档",
      "小红书食物内容与读者反馈",
      "播客录制样本与复盘",
      "线下现场观察与语音备忘",
    ],
    tools: [
      "内容节点模型",
      "静态站点多页结构",
      "问题卡与活动提纲",
      "观察记录与支出复盘",
    ],
    openTopics: [
      "如果把你的个人内容也做成节点系统，你会先公开哪三个问题？",
      "你经历过最自然发生连接的一次聚会，现场具备什么条件？",
      "你最信任的推荐内容，通常提供了哪些判断依据？",
    ],
    collaboration: [
      "城市生活方式 / 美食合作",
      "小型活动策划与共创",
      "播客或内容栏目共创",
      "围绕“问题驱动表达”的内容咨询与交流",
    ],
  };

  const about = {
    intro:
      "我把自己理解成一个持续观察现场、组织问题、把体验压缩成可行动表达的人。",
    qa: [
      {
        question: "我是谁？",
        shortAnswer: "我是张夏宁，也可以叫我 Shining。",
        answer:
          "我关心城市、人与现场之间是怎样发生真实连接的。我会写、会组织、会记录，也会把日常经验当成长期研究的一部分。",
      },
      {
        question: "我在持续探索什么？",
        shortAnswer: "我持续探索内容、关系和生活方式如何彼此牵引。",
        answer:
          "从美食、活动、播客、城市夜生活到合作判断，我更在意这些表面不同的东西背后是否有共同的方法和感知能力。",
      },
      {
        question: "我为什么做这个网站？",
        shortAnswer: "因为我需要一个能承载长期生长关系的基地。",
        answer:
          "我不想把自己切碎成博客、项目、简历、社交主页几个互不相通的版块。我希望它们在这里重新连起来。",
      },
      {
        question: "我关心什么问题？",
        shortAnswer: "我关心什么东西能让人想靠近、想继续、想共创。",
        answer:
          "这包括一场活动如何留下后续、一篇推荐如何真的帮人决定、一段合作为何值得投入，以及怎样在有限资源里过有质量的生活。",
      },
      {
        question: "我如何学习、工作与创作？",
        shortAnswer: "我通常先观察，再提炼问题，再做轻量实验。",
        answer:
          "我不太相信空泛方法论。我的判断大多来自现场经验、反复记录、以及把碎片放回更大的关系图里。",
      },
      {
        question: "我适合与什么样的人连接？",
        shortAnswer: "适合与愿意深聊、愿意共创、愿意认真对待问题的人连接。",
        answer:
          "如果你关心内容、城市生活、活动设计、合作方式，或者只是对“怎样把生活过得更有参与感”这件事有兴趣，我们大概率能聊得下去。",
      },
    ],
    principles: [
      "内容先回答问题，再谈形式。",
      "判断依据优先于标签堆砌。",
      "展示结论，也展示生成路径。",
      "清晰优先于炫技，但要保留探索感。",
    ],
    workflow: [
      "从一个真实问题开始，而不是从格式开始。",
      "收集触发材料、现场观察和参考线索。",
      "把它压缩成一句话回答，确认核心判断。",
      "再把它放回与其他节点的关系里，决定下一步。",
    ],
  };

  const connect = {
    intents: [
      {
        title: "我想补充一个资料 / 信源",
        description:
          "如果你知道一篇文章、一本书、一个案例或一个现场，恰好能推进某个节点，欢迎直接发来。",
        actionLabel: "邮件补充资料",
        href:
          "mailto:sharizhang1003@163.com?subject=%E8%A1%A5%E5%85%85%E8%B5%84%E6%96%99%20%7C%20%E4%B8%AA%E4%BA%BA%E5%AE%87%E5%AE%99&body=%E6%88%91%E6%83%B3%E8%A1%A5%E5%85%85%E7%9A%84%E8%8A%82%E7%82%B9%EF%BC%9A%0A%E8%B5%84%E6%96%99%20%2F%20%E4%BF%A1%E6%BA%90%EF%BC%9A%0A%E6%88%91%E8%A7%89%E5%BE%97%E5%AE%83%E4%B8%BA%E4%BB%80%E4%B9%88%E6%9C%89%E7%94%A8%EF%BC%9A",
        note: "适合发送文章、信源、案例、播客、地图、活动线索。",
      },
      {
        title: "我想回应某个问题",
        description:
          "如果某个节点里的问题刚好也是你在想的，可以直接带着你的答案、反例或补充视角来。",
        actionLabel: "发起问题回应",
        href:
          "mailto:sharizhang1003@163.com?subject=%E5%9B%9E%E5%BA%94%E6%9F%90%E4%B8%AA%E9%97%AE%E9%A2%98%20%7C%20%E4%B8%AA%E4%BA%BA%E5%AE%87%E5%AE%99&body=%E6%88%91%E6%83%B3%E5%9B%9E%E5%BA%94%E7%9A%84%E8%8A%82%E7%82%B9%EF%BC%9A%0A%E6%88%91%E7%9A%84%E8%A7%82%E7%82%B9%EF%BC%9A%0A%E6%88%91%E6%83%B3%E7%BB%A7%E7%BB%AD%E8%81%8A%E7%9A%84%E6%96%B9%E5%90%91%EF%BC%9A",
        note: "适合深聊、反驳、延展讨论，也适合继续把问题拆开。",
      },
      {
        title: "我想推荐一条关联路径",
        description:
          "如果你觉得两个节点之间还缺一条连接，或者建议另一种阅读顺序，我很想知道。",
        actionLabel: "推荐关联路径",
        href:
          "mailto:sharizhang1003@163.com?subject=%E6%8E%A8%E8%8D%90%E5%85%B3%E8%81%94%E8%B7%AF%E5%BE%84%20%7C%20%E4%B8%AA%E4%BA%BA%E5%AE%87%E5%AE%99&body=%E6%88%91%E8%A7%89%E5%BE%97%E5%8F%AF%E4%BB%A5%E8%BF%9E%E8%B5%B7%E6%9D%A5%E7%9A%84%E8%8A%82%E7%82%B9%EF%BC%9A%0A%E6%88%91%E5%BB%BA%E8%AE%AE%E7%9A%84%E5%85%B3%E7%B3%BB%E6%98%AF%EF%BC%9A%0A%E4%B8%BA%E4%BB%80%E4%B9%88%E8%BF%99%E6%9D%A1%E8%B7%AF%E5%BE%84%E6%9C%89%E6%84%8F%E4%B9%89%EF%BC%9A",
        note: "适合帮助我继续完善这张图，而不只是留下单点反馈。",
      },
      {
        title: "我想发起合作",
        description:
          "如果你想围绕内容共创、城市生活方式、美食合作、活动设计或其他相近议题发起合作，这里是最快入口。",
        actionLabel: "发起合作沟通",
        href:
          "mailto:sharizhang1003@163.com?subject=%E5%8F%91%E8%B5%B7%E5%90%88%E4%BD%9C%20%7C%20%E4%B8%AA%E4%BA%BA%E5%AE%87%E5%AE%99&body=%E5%90%88%E4%BD%9C%E4%B8%BB%E9%A2%98%EF%BC%9A%0A%E4%BD%A0%E4%BB%AC%E7%8E%B0%E5%9C%A8%E6%83%B3%E8%A7%A3%E5%86%B3%E7%9A%84%E7%9C%9F%E5%AE%9E%E9%97%AE%E9%A2%98%EF%BC%9A%0A%E6%88%91%E5%8F%AF%E8%83%BD%E5%8F%82%E4%B8%8E%E7%9A%84%E6%96%B9%E5%BC%8F%EF%BC%9A%0A%E9%A2%84%E8%AE%A1%E6%97%B6%E9%97%B4%E4%B8%8E%E8%BE%B9%E7%95%8C%EF%BC%9A",
        note: "如果你能直接说明真实问题、边界和预期，我会更快判断是否适配。",
      },
      {
        title: "我想邀请你参与项目 / 活动 / 讨论",
        description:
          "如果你希望我作为参与者、共创者、观察者或对谈对象加入某个项目，也欢迎直接描述场景。",
        actionLabel: "发出邀请",
        href:
          "mailto:sharizhang1003@163.com?subject=%E9%A1%B9%E7%9B%AE%E6%88%96%E6%B4%BB%E5%8A%A8%E9%82%80%E8%AF%B7%20%7C%20%E4%B8%AA%E4%BA%BA%E5%AE%87%E5%AE%99&body=%E9%82%80%E8%AF%B7%E7%9A%84%E9%A1%B9%E7%9B%AE%E6%88%96%E6%B4%BB%E5%8A%A8%EF%BC%9A%0A%E5%9C%BA%E6%99%AF%E4%B8%8E%E5%AF%B9%E8%B1%A1%EF%BC%9A%0A%E4%BD%A0%E5%B8%8C%E6%9C%9B%E6%88%91%E4%BB%A5%E4%BB%80%E4%B9%88%E8%BA%AB%E4%BB%BD%E5%8F%82%E4%B8%8E%EF%BC%9A%0A%E4%B8%BA%E4%BB%80%E4%B9%88%E8%A7%89%E5%BE%97%E8%BF%99%E4%BB%B6%E4%BA%8B%E9%80%82%E5%90%88%E6%88%91%EF%BC%9A",
        note: "适合对谈、节目、线下活动、共创实验或小范围讨论。",
      },
    ],
    contactNotes: [
      "常用入口是邮件；涉及公开内容也可以先从小红书靠近。",
      "小红书群口令：CA4379，有效期至 2026 年 4 月 6 日。",
      "如果你不是来“消费结果”，而是愿意一起把问题往前推，我们会更容易对上频率。",
    ],
  };

  return {
    site,
    navigation,
    contentTypes,
    stages,
    relationTypes,
    nodes,
    nodeIndex,
    homeQuestionSlugs,
    now,
    about,
    connect,
  };
})();
