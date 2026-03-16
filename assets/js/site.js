(function () {
  const data = window.SITE_DATA;

  if (!data) {
    return;
  }

  const page = document.body.dataset.page || "home";
  const app = document.getElementById("app");
  const header = document.getElementById("site-header");
  const footer = document.getElementById("site-footer");
  const themeKey = "personal-universe-theme";

  const state = {
    mapSelected: data.nodes[0].slug,
    mapType: "all",
    mapStage: "all",
    mapTheme: "all",
    archiveType: "all",
    archiveStage: "all",
    archiveTheme: "all",
  };

  initTheme();
  renderShell();
  renderPage();

  function initTheme() {
    const savedTheme = window.localStorage.getItem(themeKey);
    const preferred =
      savedTheme ||
      (window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: light)").matches
        ? "light"
        : "dark");

    document.documentElement.dataset.theme = preferred;
  }

  function toggleTheme() {
    const nextTheme =
      document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem(themeKey, nextTheme);
    const button = document.getElementById("theme-toggle");
    if (button) {
      button.textContent = nextTheme === "light" ? "切到夜空" : "切到纸面";
    }
  }

  function renderShell() {
    header.innerHTML = `
      <div class="site-header">
        <div class="nav-shell">
          <a class="brand-block" href="index.html" aria-label="${data.site.owner}">
            <span class="brand-kicker">Personal Universe</span>
            <span class="brand-name">${data.site.owner}</span>
          </a>
          <nav class="nav-links" aria-label="主导航">
            ${data.navigation
              .map(
                (item) => `
                  <a class="nav-link" href="${item.href}" ${
                    page === item.id ? 'aria-current="page"' : ""
                  }>${item.label}</a>
                `,
              )
              .join("")}
          </nav>
          <div class="nav-actions">
            <a class="small-button" href="connect.html">发起连接</a>
            <button class="theme-toggle" id="theme-toggle" type="button">
              ${document.documentElement.dataset.theme === "light" ? "切到夜空" : "切到纸面"}
            </button>
          </div>
        </div>
      </div>
    `;

    footer.innerHTML = `
      <div class="footer">
        <div class="footer-shell">
          <div>
            <div class="kicker-line">默认阅读逻辑</div>
            <div>问题 → 一句话回答 → 深入内容 → 关联节点 → 思考路径 → 继续探索</div>
          </div>
          <div class="footer-links">
            <a href="${data.site.xiaohongshu.href}" target="_blank" rel="noreferrer">小红书</a>
            <a href="${data.site.podcast.href}" target="_blank" rel="noreferrer">播客样本</a>
            <a href="mailto:${data.site.email}">${data.site.email}</a>
          </div>
        </div>
      </div>
    `;

    const themeButton = document.getElementById("theme-toggle");
    if (themeButton) {
      themeButton.addEventListener("click", toggleTheme);
    }
  }

  function renderPage() {
    const renderers = {
      home: renderHomePage,
      now: renderNowPage,
      map: renderMapPage,
      archive: renderArchivePage,
      trails: renderTrailsPage,
      about: renderAboutPage,
      connect: renderConnectPage,
      node: renderNodePage,
    };

    const render = renderers[page] || renderHomePage;
    app.className = "page-main";
    render();
  }

  function renderHomePage() {
    const questionNodes = data.homeQuestionSlugs
      .map((slug) => data.nodeIndex[slug])
      .filter(Boolean);
    const featuredNodes = data.nodes.filter((node) => node.featured).slice(0, 6);
    const previewNodes = data.nodes.slice(0, 5);

    app.innerHTML = `
      <section class="page-hero">
        <div class="hero-grid">
          <div class="hero-copy">
            <span class="eyebrow">可导航的个人思考宇宙</span>
            <h1>把我的内容、项目、研究与人生经验，放回同一张可探索的图里。</h1>
            <p class="page-lead">
              这里不是传统博客，也不是履历页。它更像一张会继续生长的星图，让你先理解我在回答什么问题，再决定从哪里进入、往哪里继续走。
            </p>
            <div class="hero-kv">
              <span class="meta-pill"><strong>我是谁</strong>张夏宁 / Shining</span>
              <span class="meta-pill"><strong>最近主轴</strong>内容关系、现场设计、判断依据</span>
              <span class="meta-pill"><strong>入口建议</strong>先看 Now 或我的星图</span>
            </div>
            <div class="cta-row">
              <a class="button-primary" href="map.html">进入我的星图</a>
              <a class="button-secondary" href="now.html">看我最近在探索什么</a>
            </div>
          </div>
          <aside class="portrait-card">
            <div class="portrait-frame">
              <img src="assets/avatar-cutout.png" alt="张夏宁头像剪影" />
            </div>
            <div class="portrait-note">
              <div class="kicker-line">Now Snapshot</div>
              <h3>我正在把不同形式的内容统一成节点系统。</h3>
              <p>目标不是堆内容，而是让文章、音频、项目、生活实验彼此可见、可跳转、可继续。</p>
              <a class="small-button" href="about.html">先认识我</a>
            </div>
          </aside>
        </div>
      </section>

      <section class="section-block">
        <div class="section-heading">
          <span class="eyebrow">问题入口</span>
          <h2>如果你第一次来，先从这些问题开始。</h2>
          <p>每张卡都先告诉你它在回答什么，以及一句话回答是什么。</p>
        </div>
        <div class="grid-2">
          ${questionNodes.map((node) => createNodeCard(node)).join("")}
        </div>
      </section>

      <section class="section-block">
        <div class="section-heading">
          <span class="eyebrow">Now</span>
          <h2>最近在推进的，不是“更新频率”，而是这几条问题线。</h2>
          <p>${data.now.summary}</p>
        </div>
        <div class="page-split">
          <div class="callout-card">
            <div class="kicker-line">${data.now.updatedAt}</div>
            <div class="stack-list">
              ${data.now.questions
                .slice(0, 3)
                .map(
                  (item) => `
                    <div class="list-item">
                      <strong>${item.title}</strong>
                      <p>${item.detail}</p>
                    </div>
                  `,
                )
                .join("")}
            </div>
          </div>
          <div class="grid-2">
            <div class="detail-card">
              <h3>最近在用的资料 / 信源</h3>
              <ul class="compact-list">
                ${data.now.materials.slice(0, 4).map((item) => `<li>${item}</li>`).join("")}
              </ul>
            </div>
            <div class="detail-card">
              <h3>最近在用的工具 / 方法</h3>
              <ul class="compact-list">
                ${data.now.tools.slice(0, 4).map((item) => `<li>${item}</li>`).join("")}
              </ul>
            </div>
          </div>
        </div>
        <div class="section-actions">
          <a class="button-secondary" href="now.html">进入完整 Now 页面</a>
        </div>
      </section>

      <section class="section-block">
        <div class="section-heading">
          <span class="eyebrow">精选节点</span>
          <h2>不同形式的内容，都先回到统一节点结构。</h2>
          <p>文章、音频、项目、人生记录与研究笔记共用同一套入口逻辑。</p>
        </div>
        <div class="grid-3">
          ${featuredNodes.map((node) => createNodeCard(node, true)).join("")}
        </div>
      </section>

      <section class="section-block">
        <div class="section-heading">
          <span class="eyebrow">关系预览</span>
          <h2>这里的内容不是孤岛，而是彼此牵引。</h2>
          <p>完整版在星图页。首页只先给你看一眼这种“可以沿关系继续读”的感觉。</p>
        </div>
        <div class="map-layout">
          <div class="map-canvas desktop-map">
            ${createMapSvg(previewNodes)}
            ${previewNodes.map((node) => createMapNode(node, false)).join("")}
          </div>
          <div class="map-detail">
            <div class="card-meta-row">
              <span class="tone-teal">关系可见</span>
              <span class="stage-tag">简化预览</span>
            </div>
            <h3>从问题跳到关系，再跳到路径。</h3>
            <p>在这个网站里，一条内容至少会连接 2 到 5 个其他节点。你不会停在一篇文章里，而是能沿着“来源、延伸、方法、前史、后续”继续走。</p>
            <div class="stack-list">
              ${previewNodes
                .slice(0, 3)
                .map(
                  (node) => `
                    <div class="list-item">
                      <small>${data.contentTypes[node.contentType].label}</small>
                      <strong>${node.title}</strong>
                      <p>${node.relatedNodes.slice(0, 2).map((item) => `${data.relationTypes[item.type].label}：${data.nodeIndex[item.slug].title}`).join("；")}</p>
                    </div>
                  `,
                )
                .join("")}
            </div>
            <a class="button-primary" href="map.html">看完整星图</a>
          </div>
        </div>
      </section>

      <section class="section-block">
        <div class="section-heading">
          <span class="eyebrow">连接入口</span>
          <h2>如果你想补充、回应、合作，这里不是一句邮箱就结束。</h2>
          <p>我把不同的连接意图拆开了，这样你可以更自然地找到合适入口。</p>
        </div>
        <div class="grid-3">
          ${data.connect.intents
            .slice(0, 3)
            .map(
              (item) => `
                <article class="intent-card">
                  <div class="kicker-line">Connect</div>
                  <h3>${item.title}</h3>
                  <p>${item.description}</p>
                  <a class="small-button" href="${item.href}">${item.actionLabel}</a>
                </article>
              `,
            )
            .join("")}
        </div>
        <div class="section-actions">
          <a class="button-secondary" href="connect.html">打开完整连接页</a>
        </div>
      </section>
    `;
  }

  function renderNowPage() {
    const currentNodes = [
      data.nodeIndex["open-question-atlas"],
      data.nodeIndex["hosting-small-gatherings"],
      data.nodeIndex["recommendation-writing"],
      data.nodeIndex["signals-before-collaboration"],
    ];

    app.innerHTML = `
      <section class="page-hero">
        <span class="eyebrow">Now / 现在</span>
        <h1>这是我最近真正还在追的问题，不是简单的最近更新列表。</h1>
        <p class="page-lead">${data.now.summary}</p>
        <div class="hero-kv">
          <span class="meta-pill"><strong>${data.now.updatedAt}</strong></span>
          <span class="meta-pill"><strong>当前探索主题</strong>${data.now.themes[0]}</span>
          <span class="meta-pill"><strong>合作方向</strong>${data.now.collaboration[0]}</span>
        </div>
      </section>

      <section class="section-block">
        <div class="section-heading">
          <span class="eyebrow">当前问题</span>
          <h2>最近主要在想这四件事。</h2>
          <p>它们分别指向网站结构、线下现场、推荐写作和合作判断。</p>
        </div>
        <div class="grid-2">
          ${data.now.questions
            .map(
              (item) => `
                <article class="callout-card">
                  <div class="question-label">Question</div>
                  <h3>${item.title}</h3>
                  <p>${item.detail}</p>
                </article>
              `,
            )
            .join("")}
        </div>
      </section>

      <section class="section-block">
        <div class="section-heading">
          <span class="eyebrow">状态面板</span>
          <h2>资料、工具、讨论与合作方向，同时推进。</h2>
          <p>Now 页更像工作台，而不是归档页。</p>
        </div>
        <div class="now-panels">
          <article class="detail-card">
            <h3>最近看的资料 / 信源</h3>
            <ul class="compact-list">
              ${data.now.materials.map((item) => `<li>${item}</li>`).join("")}
            </ul>
          </article>
          <article class="detail-card">
            <h3>最近在用的工具 / 方法</h3>
            <ul class="compact-list">
              ${data.now.tools.map((item) => `<li>${item}</li>`).join("")}
            </ul>
          </article>
          <article class="detail-card">
            <h3>最近开放讨论的话题</h3>
            <ul class="compact-list">
              ${data.now.openTopics.map((item) => `<li>${item}</li>`).join("")}
            </ul>
          </article>
          <article class="detail-card">
            <h3>最近合作方向</h3>
            <ul class="compact-list">
              ${data.now.collaboration.map((item) => `<li>${item}</li>`).join("")}
            </ul>
          </article>
        </div>
      </section>

      <section class="section-block">
        <div class="section-heading">
          <span class="eyebrow">相关节点</span>
          <h2>这些内容节点最能代表我现在的推进状态。</h2>
          <p>如果你想跟进我的近况，从这些节点继续读会比从时间线更快。</p>
        </div>
        <div class="grid-2">
          ${currentNodes.map((node) => createNodeCard(node)).join("")}
        </div>
      </section>
    `;
  }

  function renderMapPage() {
    app.innerHTML = `
      <section class="page-hero">
        <span class="eyebrow">Map / 我的星图</span>
        <h1>按关系浏览，而不是按时间滑过去。</h1>
        <p class="page-lead">
          节点大小表示当前权重或成熟度，颜色表示内容类型，连线表示关系存在。手机端会降级成路径式卡片流。
        </p>
      </section>

      <section class="section-block">
        <div class="section-heading">
          <span class="eyebrow">筛选方式</span>
          <h2>可以按内容形式、思考阶段和主题缩小这张图。</h2>
        </div>
        <div class="filters">
          <div class="filter-group">
            <select class="filter-select" id="map-type-filter">
              <option value="all">全部内容形式</option>
              ${Object.entries(data.contentTypes)
                .map(([key, item]) => `<option value="${key}">${item.label}</option>`)
                .join("")}
            </select>
            <select class="filter-select" id="map-stage-filter">
              <option value="all">全部阶段</option>
              ${Object.entries(data.stages)
                .map(([key, item]) => `<option value="${key}">${item.label}</option>`)
                .join("")}
            </select>
            <select class="filter-select" id="map-theme-filter">
              <option value="all">全部主题</option>
              ${uniqueThemes()
                .map((theme) => `<option value="${theme}">${theme}</option>`)
                .join("")}
            </select>
          </div>
          <button class="filter-button" id="map-reset" type="button">重置筛选</button>
        </div>
        <div class="map-layout">
          <div>
            <div class="map-canvas desktop-map" id="map-canvas"></div>
            <div class="mobile-map-list" id="mobile-map-list"></div>
          </div>
          <aside class="map-detail" id="map-detail"></aside>
        </div>
      </section>
    `;

    bindMapControls();
    renderMap();
  }

  function renderArchivePage() {
    app.innerHTML = `
      <section class="page-hero">
        <span class="eyebrow">Archive / 归档</span>
        <h1>稳定、清晰、可筛选的内容入口。</h1>
        <p class="page-lead">这里不是传统博客时间流。每条卡片都保留一句话回答、主主题、阶段和关联节点预览。</p>
      </section>

      <section class="section-block">
        <div class="archive-toolbar">
          <div class="filters">
            <select class="filter-select" id="archive-type-filter">
              <option value="all">全部内容形式</option>
              ${Object.entries(data.contentTypes)
                .map(([key, item]) => `<option value="${key}">${item.label}</option>`)
                .join("")}
            </select>
            <select class="filter-select" id="archive-stage-filter">
              <option value="all">全部阶段</option>
              ${Object.entries(data.stages)
                .map(([key, item]) => `<option value="${key}">${item.label}</option>`)
                .join("")}
            </select>
            <select class="filter-select" id="archive-theme-filter">
              <option value="all">全部主题</option>
              ${uniqueThemes()
                .map((theme) => `<option value="${theme}">${theme}</option>`)
                .join("")}
            </select>
          </div>
          <button class="filter-button" id="archive-reset" type="button">清空筛选</button>
        </div>
        <div class="results-meta" id="archive-results-meta"></div>
        <div class="grid-3" id="archive-grid"></div>
      </section>
    `;

    bindArchiveControls();
    renderArchive();
  }

  function renderTrailsPage() {
    const nodes = data.nodes.slice().sort((a, b) => b.importance - a.importance);

    app.innerHTML = `
      <section class="page-hero">
        <span class="eyebrow">Trails / 思考路径</span>
        <h1>我不只想展示结论，也想让生成路径变得可见。</h1>
        <p class="page-lead">每条核心内容都尽量保留：起点问题、触发材料、参考线索、使用工具和仍未解决的问题。</p>
      </section>

      <section class="section-block">
        <div class="section-heading">
          <span class="eyebrow">研究路径</span>
          <h2>这些卡片更像“研究现场”，不是文献页。</h2>
          <p>如果你想理解一条内容是怎样长出来的，这一页是最快入口。</p>
        </div>
        <div class="grid-2">
          ${nodes.map((node) => createTrailCard(node)).join("")}
        </div>
      </section>
    `;
  }

  function renderAboutPage() {
    app.innerHTML = `
      <section class="page-hero">
        <span class="eyebrow">About / 关于我</span>
        <h1>这不是简历页，而是一份关于我如何思考、如何工作、为何这样组织内容的说明。</h1>
        <p class="page-lead">${data.about.intro}</p>
      </section>

      <section class="section-block">
        <div class="about-layout">
          <aside class="portrait-card">
            <div class="portrait-frame">
              <img src="assets/avatar-cutout.png" alt="张夏宁头像剪影" />
            </div>
            <div class="portrait-note">
              <div class="kicker-line">Identity</div>
              <h3>活力四射的探索者，长期处理“现场、关系与表达”这三件事。</h3>
              <p>我关心的不只是做出内容，而是做出一种能让人继续靠近、继续讨论、继续共创的组织方式。</p>
            </div>
          </aside>
          <div class="grid-2">
            ${data.about.qa
              .map(
                (item) => `
                  <article class="qa-card">
                    <div class="question-label">${item.question}</div>
                    <h3>${item.shortAnswer}</h3>
                    <p>${item.answer}</p>
                  </article>
                `,
              )
              .join("")}
          </div>
        </div>
      </section>

      <section class="section-block">
        <div class="grid-2">
          <article class="detail-card">
            <div class="kicker-line">原则</div>
            <h3>我组织网站与内容时遵循的原则</h3>
            <ul class="compact-list">
              ${data.about.principles.map((item) => `<li>${item}</li>`).join("")}
            </ul>
          </article>
          <article class="detail-card">
            <div class="kicker-line">工作流</div>
            <h3>我通常怎样学习、工作与创作</h3>
            <ul class="compact-list">
              ${data.about.workflow.map((item) => `<li>${item}</li>`).join("")}
            </ul>
          </article>
        </div>
      </section>
    `;
  }

  function renderConnectPage() {
    app.innerHTML = `
      <section class="page-hero">
        <span class="eyebrow">Connect / 连接</span>
        <h1>如果你想补充、讨论、推荐路径或合作，我希望入口是清晰的。</h1>
        <p class="page-lead">我把不同联系目的拆开，是为了减少模糊寒暄，让真正有价值的连接更容易发生。</p>
      </section>

      <section class="section-block">
        <div class="section-heading">
          <span class="eyebrow">连接动作</span>
          <h2>请选择最接近你的意图。</h2>
        </div>
        <div class="connect-layout">
          ${data.connect.intents
            .map(
              (item) => `
                <article class="intent-card">
                  <div class="kicker-line">Intent</div>
                  <h3>${item.title}</h3>
                  <p>${item.description}</p>
                  <p class="copy-note">${item.note}</p>
                  <a class="button-primary" href="${item.href}">${item.actionLabel}</a>
                </article>
              `,
            )
            .join("")}
        </div>
      </section>

      <section class="section-block">
        <div class="grid-2">
          <article class="detail-card">
            <div class="kicker-line">直接入口</div>
            <h3>公开联系与内容渠道</h3>
            <ul class="compact-list">
              <li><a class="inline-link" href="mailto:${data.site.email}">${data.site.email}</a></li>
              <li><a class="inline-link" href="${data.site.xiaohongshu.href}" target="_blank" rel="noreferrer">${data.site.xiaohongshu.label}</a></li>
              <li><a class="inline-link" href="${data.site.podcast.href}" target="_blank" rel="noreferrer">${data.site.podcast.label}</a></li>
            </ul>
          </article>
          <article class="detail-card">
            <div class="kicker-line">连接说明</div>
            <h3>为了更快对上频率，我默认看这几件事</h3>
            <ul class="compact-list">
              ${data.connect.contactNotes.map((item) => `<li>${item}</li>`).join("")}
            </ul>
          </article>
        </div>
      </section>
    `;
  }

  function renderNodePage() {
    const slug = new URLSearchParams(window.location.search).get("slug");
    const node = data.nodeIndex[slug];

    if (!node) {
      app.innerHTML = `
        <section class="section-block">
          <div class="empty-state">
            没找到这个节点。你可以先回到 <a class="inline-link" href="archive.html">归档</a> 或 <a class="inline-link" href="map.html">我的星图</a>。
          </div>
        </section>
      `;
      return;
    }

    document.title = `${node.title} | 张夏宁 Shining Zhang`;
    updateMetaDescription(node.shortAnswer);

    const related = node.relatedNodes.map((item) => ({
      relation: data.relationTypes[item.type].label,
      note: item.note,
      node: data.nodeIndex[item.slug],
    }));

    app.innerHTML = `
      <section class="page-hero">
        <div class="detail-heading">
          <span class="eyebrow">${data.contentTypes[node.contentType].label} / ${node.theme}</span>
          <h1>${node.title}</h1>
          <p class="detail-lead">${node.excerpt}</p>
        </div>
      </section>

      <section class="detail-layout">
        <div class="detail-main">
          <article class="detail-card">
            <div class="question-block">
              <div class="question-label">这条内容在回答什么问题</div>
              <h3>${node.question}</h3>
            </div>
            <div class="answer-callout">
              <strong>一句话回答</strong>
              <div>${node.shortAnswer}</div>
            </div>
          </article>

          <article class="detail-card">
            <div class="kicker-line">深入内容</div>
            <div class="detail-rich">
              ${node.body
                .map(
                  (section) => `
                    <section>
                      <h2>${section.heading}</h2>
                      ${section.paragraphs.map((paragraph) => `<p>${paragraph}</p>`).join("")}
                    </section>
                  `,
                )
                .join("")}
            </div>
          </article>

          ${
            node.externalLinks.length
              ? `
                <article class="detail-card">
                  <div class="kicker-line">外部样本</div>
                  <h3>如果你想看这条内容关联的真实作品或发布样本</h3>
                  <div class="stack-list">
                    ${node.externalLinks
                      .map(
                        (link) => `
                          <a class="list-item inline-link" href="${link.href}" target="_blank" rel="noreferrer">
                            <strong>${link.label}</strong>
                            <span>${link.href}</span>
                          </a>
                        `,
                      )
                      .join("")}
                  </div>
                </article>
              `
              : ""
          }
        </div>

        <aside class="detail-side">
          <article class="detail-card">
            <div class="kicker-line">节点信息</div>
            <div class="card-meta-row">
              ${createTone(data.contentTypes[node.contentType].tone, data.contentTypes[node.contentType].label)}
              <span class="stage-tag">${data.stages[node.stage].label}</span>
              <span class="stage-tag">${node.theme}</span>
            </div>
            <p>创建于 ${node.createdAt}，最近更新于 ${node.updatedAt}。</p>
          </article>

          <article class="detail-card">
            <div class="kicker-line">关联节点</div>
            <h3>继续探索</h3>
            <div class="relation-list">
              ${related
                .map(
                  (item) => `
                    <a class="relation-item" href="node.html?slug=${item.node.slug}">
                      <small>${item.relation}</small>
                      <strong>${item.node.title}</strong>
                      <p>${item.note}</p>
                    </a>
                  `,
                )
                .join("")}
            </div>
          </article>

          <article class="detail-card">
            <div class="kicker-line">思考路径</div>
            <div class="trail-list">
              <div class="trail-line">
                <small>起点问题</small>
                <strong>${node.sourceTrail.originQuestion}</strong>
              </div>
              <div class="trail-line">
                <small>触发材料</small>
                <p>${node.sourceTrail.triggers.join("；")}</p>
              </div>
              <div class="trail-line">
                <small>工具 / 方法</small>
                <p>${node.sourceTrail.tools.join("、")}</p>
              </div>
              <div class="trail-line">
                <small>仍未解决</small>
                <p>${node.sourceTrail.openQuestions.join("；")}</p>
              </div>
            </div>
          </article>

          <article class="detail-card">
            <div class="kicker-line">下一步入口</div>
            <h3>${node.nextStep}</h3>
            <a class="button-secondary" href="connect.html">补充资料 / 发起讨论 / 合作</a>
          </article>
        </aside>
      </section>
    `;
  }

  function createNodeCard(node, compact) {
    const relatedPreview = node.relatedNodes
      .slice(0, compact ? 2 : 3)
      .map((item) => data.nodeIndex[item.slug]?.title)
      .filter(Boolean)
      .join(" / ");

    return `
      <article class="node-card">
        <div class="node-card-top">
          ${createTone(data.contentTypes[node.contentType].tone, data.contentTypes[node.contentType].label)}
          <span class="stage-tag">${data.stages[node.stage].label}</span>
        </div>
        <h3>${node.title}</h3>
        <div class="question-block">
          <div class="question-label">问题</div>
          <div>${node.question}</div>
        </div>
        <div class="answer-callout">
          <strong>一句话回答</strong>
          <div>${node.shortAnswer}</div>
        </div>
        <p>${node.excerpt}</p>
        <div class="relation-list">
          <div class="relation-item">
            <small>主主题 / 关联预览</small>
            <strong>${node.theme}</strong>
            <p>${relatedPreview}</p>
          </div>
        </div>
        <a class="small-button" href="node.html?slug=${node.slug}">进入节点</a>
      </article>
    `;
  }

  function createTrailCard(node) {
    return `
      <article class="trail-card">
        <div class="card-meta-row">
          ${createTone(data.contentTypes[node.contentType].tone, data.contentTypes[node.contentType].label)}
          <span class="stage-tag">${node.theme}</span>
        </div>
        <h3>${node.title}</h3>
        <div class="trail-list">
          <div class="trail-line">
            <small>起点问题</small>
            <strong>${node.sourceTrail.originQuestion}</strong>
          </div>
          <div class="trail-line">
            <small>触发材料</small>
            <p>${node.sourceTrail.triggers.join("；")}</p>
          </div>
          <div class="trail-line">
            <small>参考 / 信源</small>
            <p>${node.sourceTrail.references.map((item) => item.label).join("；") || "待补充"}</p>
          </div>
          <div class="trail-line">
            <small>工具 / 方法</small>
            <p>${node.sourceTrail.tools.join("、")}</p>
          </div>
          <div class="trail-line">
            <small>未解决的问题</small>
            <p>${node.sourceTrail.openQuestions.join("；")}</p>
          </div>
        </div>
        <a class="small-button" href="node.html?slug=${node.slug}">查看节点详情</a>
      </article>
    `;
  }

  function createMapSvg(nodes) {
    const pairs = getRelationPairs(nodes);

    return `
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        ${pairs
          .map(
            ([from, to]) => `
              <line
                class="graph-line"
                x1="${from.map.x}"
                y1="${from.map.y}"
                x2="${to.map.x}"
                y2="${to.map.y}"
              ></line>
            `,
          )
          .join("")}
      </svg>
    `;
  }

  function createMapNode(node, interactive) {
    const attrs = interactive
      ? `class="graph-node" data-slug="${node.slug}" type="button"`
      : `class="graph-node" type="button" tabindex="-1" aria-hidden="true"`;
    const pressed = interactive && state.mapSelected === node.slug ? 'aria-pressed="true"' : "";

    return `
      <button
        ${attrs}
        ${pressed}
        style="left:${node.map.x}%; top:${node.map.y}%; --node-size:${node.map.size}px"
      >
        <span>${node.title}</span>
      </button>
    `;
  }

  function renderMap() {
    const filtered = filterNodes(state.mapType, state.mapStage, state.mapTheme);
    const selected = filtered.find((node) => node.slug === state.mapSelected) || filtered[0];
    state.mapSelected = selected ? selected.slug : "";

    const canvas = document.getElementById("map-canvas");
    const detail = document.getElementById("map-detail");
    const mobileList = document.getElementById("mobile-map-list");

    if (!filtered.length) {
      if (canvas) {
        canvas.innerHTML = `<div class="empty-state">当前筛选下没有节点。</div>`;
      }
      if (detail) {
        detail.innerHTML = `<div class="empty-state">换个筛选试试，或者重置到全部。</div>`;
      }
      if (mobileList) {
        mobileList.innerHTML = "";
      }
      return;
    }

    if (canvas) {
      canvas.innerHTML = `${createMapSvg(filtered)}${filtered
        .map((node) => createMapNode(node, true))
        .join("")}`;

      canvas.querySelectorAll("[data-slug]").forEach((button) => {
        button.addEventListener("click", () => {
          state.mapSelected = button.dataset.slug;
          renderMap();
        });
      });
    }

    if (mobileList) {
      mobileList.innerHTML = filtered.map((node) => createNodeCard(node, true)).join("");
    }

    if (detail && selected) {
      detail.innerHTML = `
        <div class="card-meta-row">
          ${createTone(
            data.contentTypes[selected.contentType].tone,
            data.contentTypes[selected.contentType].label,
          )}
          <span class="stage-tag">${data.stages[selected.stage].label}</span>
          <span class="stage-tag">${selected.theme}</span>
        </div>
        <h3>${selected.title}</h3>
        <p>${selected.shortAnswer}</p>
        <div class="stack-list">
          <div class="list-item">
            <small>它在回答的问题</small>
            <strong>${selected.question}</strong>
          </div>
          <div class="list-item">
            <small>关系预览</small>
            <p>${selected.relatedNodes
              .slice(0, 3)
              .map(
                (item) =>
                  `${data.relationTypes[item.type].label}：${data.nodeIndex[item.slug].title}`,
              )
              .join("；")}</p>
          </div>
          <div class="list-item">
            <small>思考路径</small>
            <p>${selected.sourceTrail.originQuestion}</p>
          </div>
        </div>
        <div class="cta-row">
          <a class="button-primary" href="node.html?slug=${selected.slug}">查看节点详情</a>
          <a class="button-secondary" href="trails.html">看完整路径</a>
        </div>
      `;
    }
  }

  function bindMapControls() {
    const typeSelect = document.getElementById("map-type-filter");
    const stageSelect = document.getElementById("map-stage-filter");
    const themeSelect = document.getElementById("map-theme-filter");
    const resetButton = document.getElementById("map-reset");

    typeSelect.addEventListener("change", () => {
      state.mapType = typeSelect.value;
      renderMap();
    });
    stageSelect.addEventListener("change", () => {
      state.mapStage = stageSelect.value;
      renderMap();
    });
    themeSelect.addEventListener("change", () => {
      state.mapTheme = themeSelect.value;
      renderMap();
    });
    resetButton.addEventListener("click", () => {
      state.mapType = "all";
      state.mapStage = "all";
      state.mapTheme = "all";
      typeSelect.value = "all";
      stageSelect.value = "all";
      themeSelect.value = "all";
      renderMap();
    });
  }

  function renderArchive() {
    const filtered = filterNodes(state.archiveType, state.archiveStage, state.archiveTheme).sort(
      (left, right) => right.updatedAt.localeCompare(left.updatedAt),
    );
    const grid = document.getElementById("archive-grid");
    const meta = document.getElementById("archive-results-meta");

    meta.textContent = `共 ${filtered.length} 个节点，可按主题、形式、阶段继续缩小。`;

    if (!filtered.length) {
      grid.innerHTML = `<div class="empty-state">当前筛选下没有内容节点。</div>`;
      return;
    }

    grid.innerHTML = filtered.map((node) => createNodeCard(node, true)).join("");
  }

  function bindArchiveControls() {
    const typeSelect = document.getElementById("archive-type-filter");
    const stageSelect = document.getElementById("archive-stage-filter");
    const themeSelect = document.getElementById("archive-theme-filter");
    const resetButton = document.getElementById("archive-reset");

    typeSelect.addEventListener("change", () => {
      state.archiveType = typeSelect.value;
      renderArchive();
    });
    stageSelect.addEventListener("change", () => {
      state.archiveStage = stageSelect.value;
      renderArchive();
    });
    themeSelect.addEventListener("change", () => {
      state.archiveTheme = themeSelect.value;
      renderArchive();
    });
    resetButton.addEventListener("click", () => {
      state.archiveType = "all";
      state.archiveStage = "all";
      state.archiveTheme = "all";
      typeSelect.value = "all";
      stageSelect.value = "all";
      themeSelect.value = "all";
      renderArchive();
    });
  }

  function filterNodes(type, stage, theme) {
    return data.nodes.filter((node) => {
      const typeMatch = type === "all" || node.contentType === type;
      const stageMatch = stage === "all" || node.stage === stage;
      const themeMatch = theme === "all" || node.theme === theme;
      return typeMatch && stageMatch && themeMatch;
    });
  }

  function uniqueThemes() {
    return [...new Set(data.nodes.map((node) => node.theme))];
  }

  function getRelationPairs(nodes) {
    const visible = new Set(nodes.map((node) => node.slug));
    const seen = new Set();
    const pairs = [];

    nodes.forEach((node) => {
      node.relatedNodes.forEach((item) => {
        if (!visible.has(item.slug)) {
          return;
        }
        const key = [node.slug, item.slug].sort().join(":");
        if (seen.has(key)) {
          return;
        }
        seen.add(key);
        pairs.push([node, data.nodeIndex[item.slug]]);
      });
    });

    return pairs;
  }

  function createTone(tone, label) {
    return `<span class="tone-${tone}">${label}</span>`;
  }

  function updateMetaDescription(content) {
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute("content", content);
    }
  }
})();
