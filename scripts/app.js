(function () {
  'use strict';

  const content = window.AI_GUIDE_DATA;
  const main = document.getElementById('app-main');
  const toastElement = document.getElementById('toast');

  if (!content || !main) {
    document.body.innerHTML = '<p style="padding:24px">内容加载失败，请重新生成 H5 数据。</p>';
    return;
  }

  const STORAGE = {
    favorites: 'ai-guide-h5:favorite-project-ids',
    completed: 'ai-guide-h5:completed-tutorial-ids',
    copied: 'ai-guide-h5:prompt-copied-counts',
    answers: 'ai-guide-h5:stage-test-answers',
    stageResult: 'ai-guide-h5:stage-test-result',
    toolbox: 'ai-guide-h5:toolbox-module'
  };

  const PROJECT_PAGE_SIZE = 18;
  const TUTORIAL_PAGE_SIZE = 12;
  const copyRegistry = new Map();
  let toastTimer = null;

  const state = {
    project: {
      keyword: '',
      mode: 'all',
      sort: 'default',
      filtersOpen: false,
      stage: '',
      type: '',
      difficulty: '',
      tool: '',
      visible: PROJECT_PAGE_SIZE
    },
    tutorial: {
      keyword: '',
      category: '全部',
      visible: TUTORIAL_PAGE_SIZE
    },
    toolboxModule: readText(STORAGE.toolbox, 'tools'),
    promptCategory: '全部',
    stageAnswers: readObject(STORAGE.answers),
    stageResult: null
  };

  const productRoutes = {
    '微信小程序': {
      projectIds: ['project-003', 'project-004', 'project-005', 'project-020'],
      tools: ['Trae', 'Cursor', 'Claude Code']
    },
    'H5/网页': {
      projectIds: ['project-001', 'project-002', 'project-006', 'project-008', 'project-010'],
      tools: ['Bolt', 'Cursor', 'Claude Code']
    },
    'Web 工具 / SaaS': {
      projectIds: ['project-015', 'project-014', 'project-019', 'project-013'],
      tools: ['Claude Code', 'OpenAI Codex', 'Supabase']
    },
    '浏览器插件': {
      projectIds: ['project-071', 'project-074', 'project-012'],
      tools: ['Claude Code', 'Cursor', 'OpenAI Codex']
    },
    '自动化助手': {
      projectIds: ['project-017', 'project-081', 'project-082', 'project-088'],
      tools: ['OpenClaw', 'Hermes Agent', 'Claude Code']
    }
  };

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function escapeAttr(value) {
    return escapeHtml(value).replace(/`/g, '&#096;');
  }

  function list(value) {
    return Array.isArray(value) ? value : [];
  }

  function unique(values) {
    return values.filter((value, index, all) => value && all.indexOf(value) === index);
  }

  function readJson(key, fallback) {
    try {
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) : fallback;
    } catch (error) {
      return fallback;
    }
  }

  function writeJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      showToast('浏览器未允许保存本地进度');
    }
  }

  function readList(key) {
    const value = readJson(key, []);
    return Array.isArray(value) ? value : [];
  }

  function readObject(key) {
    const value = readJson(key, {});
    return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  }

  function readText(key, fallback) {
    try {
      return localStorage.getItem(key) || fallback;
    } catch (error) {
      return fallback;
    }
  }

  function writeText(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (error) {
      showToast('浏览器未允许保存本地进度');
    }
  }

  function toggleStoredItem(key, id) {
    const items = readList(key);
    const selected = !items.includes(id);
    const next = selected ? items.concat(id) : items.filter((item) => item !== id);
    writeJson(key, next);
    return selected;
  }

  function getCopiedCounts() {
    return readObject(STORAGE.copied);
  }

  function getCopiedTotal() {
    return Object.values(getCopiedCounts()).reduce((total, count) => total + Number(count || 0), 0);
  }

  function incrementCopied(id) {
    const counts = getCopiedCounts();
    counts[id] = Number(counts[id] || 0) + 1;
    writeJson(STORAGE.copied, counts);
    return counts[id];
  }

  function showToast(message) {
    if (!toastElement) return;
    window.clearTimeout(toastTimer);
    toastElement.textContent = message;
    toastElement.classList.add('is-visible');
    toastTimer = window.setTimeout(() => {
      toastElement.classList.remove('is-visible');
    }, 2200);
  }

  function routeTo(path) {
    const target = path.startsWith('/') ? path : `/${path}`;
    if (window.location.hash === `#${target}`) {
      renderCurrentRoute(true);
      return;
    }
    window.location.hash = target;
  }

  function getRoute() {
    const raw = decodeURIComponent(window.location.hash.replace(/^#/, '')) || '/home';
    const parts = raw.split('/').filter(Boolean);
    const name = parts[0] || 'home';

    if (name === 'project') return { name: 'project', id: parts[1] || '' };
    if (name === 'tutorial') return { name: 'tutorial', id: parts[1] || '' };
    if (name === 'toolbox') return { name: 'toolbox', module: parts[1] || 'tools' };
    if (['home', 'projects', 'tutorials', 'progress'].includes(name)) return { name };
    return { name: 'not-found' };
  }

  function pageMeta(route) {
    const map = {
      home: ['首页', 'AI Coding 项目指南'],
      projects: ['项目库', '项目库｜AI Coding 项目指南'],
      tutorials: ['教程', '教程｜AI Coding 项目指南'],
      toolbox: ['工具箱', '工具箱｜AI Coding 项目指南'],
      progress: ['我的进度', '我的进度｜AI Coding 项目指南'],
      'not-found': ['页面不存在', '页面不存在']
    };

    if (route.name === 'project') {
      const project = content.projects.find((item) => item.id === route.id);
      return [project ? project.title : '项目详情', project ? `${project.title}｜AI Coding 项目指南` : '项目详情'];
    }

    if (route.name === 'tutorial') {
      const tutorial = content.tutorials.find((item) => item.id === route.id);
      return [tutorial ? tutorial.title : '教程详情', tutorial ? `${tutorial.title}｜AI Coding 项目指南` : '教程详情'];
    }

    return map[route.name] || map['not-found'];
  }

  function activeNavName(route) {
    if (route.name === 'project') return 'projects';
    if (route.name === 'tutorial') return 'tutorials';
    return route.name;
  }

  function updateShell(route) {
    const active = activeNavName(route);
    document.querySelectorAll('[data-nav]').forEach((link) => {
      link.classList.toggle('is-active', link.dataset.nav === active);
    });

    const meta = pageMeta(route);
    document.title = meta[1];
    const mobileTitle = document.getElementById('mobile-page-title');
    if (mobileTitle) mobileTitle.textContent = meta[0];

    const favoriteCount = readList(STORAGE.favorites).length;
    const completedCount = readList(STORAGE.completed).length;
    const progressText = document.getElementById('sidebar-progress-text');
    if (progressText) progressText.textContent = `${favoriteCount} 个收藏 · ${completedCount} 个已学完`;

    const version = document.getElementById('data-version');
    if (version) version.textContent = content.dataVersion || '1.0';
  }

  function getTypeUi(type) {
    const map = {
      '小程序': { label: '小', tone: 'green' },
      'H5/网页': { label: 'H5', tone: '' },
      'SaaS/MVP': { label: 'S', tone: 'violet' },
      '插件': { label: '插', tone: 'orange' },
      '自动化 Agent': { label: 'A', tone: 'violet' },
      '设计转代码': { label: 'UI', tone: 'green' },
      '内容运营': { label: '文', tone: 'orange' }
    };
    return map[type] || { label: 'AI', tone: '' };
  }

  function typeMarkHtml(type, className) {
    const ui = getTypeUi(type);
    const tone = ui.tone ? ` type-mark--${ui.tone}` : '';
    return `<span class="type-mark${tone}${className ? ` ${className}` : ''}">${escapeHtml(ui.label)}</span>`;
  }

  function tagHtml(text, tone) {
    return `<span class="tag${tone ? ` tag--${tone}` : ''}">${escapeHtml(text)}</span>`;
  }

  function tagRowHtml(tags, max) {
    return `<div class="tag-row">${unique(list(tags)).slice(0, max || 4).map((tag, index) => tagHtml(tag, index === 0 ? 'green' : '')).join('')}</div>`;
  }

  function listHtml(items) {
    const values = list(items);
    if (!values.length) return '<p>暂无补充内容。</p>';
    return `<ul>${values.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`;
  }

  function favoriteButtonHtml(projectId, selected, label) {
    return `
      <button
        class="${label ? 'secondary-button' : 'favorite-button'}${selected ? ' is-selected' : ''}"
        type="button"
        data-action="toggle-favorite"
        data-id="${escapeAttr(projectId)}"
        aria-label="${selected ? '取消收藏' : '收藏项目'}"
        aria-pressed="${selected}"
      >${selected ? '♥' : '♡'}${label ? `<span>${selected ? '已收藏' : '收藏'}</span>` : ''}</button>`;
  }

  function projectCardHtml(project) {
    const favorites = readList(STORAGE.favorites);
    const selected = favorites.includes(project.id);
    const cardTone = getTypeUi(project.type).tone || 'blue';
    return `
      <article class="project-card project-card--${cardTone}">
        <div class="project-card__top">
          ${typeMarkHtml(project.type)}
          ${favoriteButtonHtml(project.id, selected, false)}
        </div>
        <h3>${escapeHtml(project.title)}</h3>
        <p class="project-card__summary">${escapeHtml(project.summary)}</p>
        ${tagRowHtml([project.stage, project.type].concat(list(project.tags)), 3)}
        <div class="card-metrics">
          <span><strong>${escapeHtml(project.estimatedTime)}</strong>预计耗时</span>
          <span><strong>${escapeHtml(project.difficulty)}/5</strong>项目难度</span>
          <span><strong>${escapeHtml(project.businessValue)}/5</strong>商业价值</span>
        </div>
        <div class="project-card__tools">推荐工具<strong>${escapeHtml(list(project.tools).slice(0, 3).join(' · '))}</strong></div>
        <div class="project-card__actions">
          <span class="tag tag--${project.difficulty <= 2 ? 'green' : project.difficulty >= 4 ? 'orange' : 'violet'}">
            ${project.difficulty <= 2 ? '适合起步' : project.difficulty >= 4 ? '挑战项目' : '进阶练习'}
          </span>
          <a class="primary-button" href="#/project/${escapeAttr(project.id)}">查看项目 →</a>
        </div>
      </article>`;
  }

  function promptCardHtml(prompt, compact) {
    const id = prompt.id || `prompt-${copyRegistry.size + 1}`;
    copyRegistry.set(id, prompt.content || '');
    const copied = Number(getCopiedCounts()[id] || 0);
    return `
      <article class="prompt-card${compact ? ' prompt-card--compact' : ''}">
        <div class="prompt-card__head">
          <div>
            <h3>${escapeHtml(prompt.title)}</h3>
            <span>${escapeHtml(prompt.category || '提示词')}</span>
          </div>
          ${tagHtml('可复制', 'violet')}
        </div>
        <div class="prompt-card__body">
          ${prompt.scene ? `<p class="prompt-card__scene">${escapeHtml(prompt.scene)}</p>` : ''}
          <p class="prompt-card__content">${escapeHtml(prompt.content)}</p>
          <div class="prompt-card__footer">
            <small data-copy-count="${escapeAttr(id)}">${copied ? `已复制 ${copied} 次` : '复制后可直接交给 AI'}</small>
            <button class="quiet-button" type="button" data-action="copy-prompt" data-copy-id="${escapeAttr(id)}">复制提示词</button>
          </div>
        </div>
      </article>`;
  }

  function emptyStateHtml(title, description, actionLabel, action) {
    return `
      <div class="empty-state">
        <img src="./assets/empty-state.jpg" alt="暂无内容" />
        <h3>${escapeHtml(title)}</h3>
        <p>${escapeHtml(description)}</p>
        ${actionLabel ? `<button class="secondary-button" type="button" data-action="${escapeAttr(action)}">${escapeHtml(actionLabel)}</button>` : ''}
      </div>`;
  }

  function renderHome() {
    const favorites = readList(STORAGE.favorites);
    const completed = readList(STORAGE.completed);
    const stageKey = readText(STORAGE.stageResult, '');
    const stage = content.stageResults[stageKey];
    const featuredIds = ['project-001', 'project-004', 'project-006', 'project-008', 'project-003', 'project-010'];
    const featured = featuredIds
      .map((id) => content.projects.find((project) => project.id === id))
      .filter(Boolean);

    main.innerHTML = `
      <section class="home-hero" aria-labelledby="home-title">
        <div class="home-hero__content">
          <div class="home-hero__eyebrow">AI CODING · PROJECT GUIDE</div>
          <h1 id="home-title">从一个想法，<br />到能打开的作品</h1>
          <p>选项目、复制提示词、照步骤完成。先跑通第一个闭环，再慢慢加功能。</p>
          <div class="hero-actions">
            <a class="primary-button" href="#/projects">找到适合的项目 →</a>
            <a class="secondary-button" href="#/toolbox/test">测测我从哪开始</a>
          </div>
        </div>
      </section>

      <section class="home-stats" aria-label="内容与进度">
        <a class="stat-item" href="#/projects"><strong>${content.projects.length}</strong><span>个可做项目</span></a>
        <a class="stat-item" href="#/tutorials"><strong>${content.tutorials.length}</strong><span>套实战教程</span></a>
        <a class="stat-item" href="#/progress"><strong>${favorites.length}</strong><span>个已收藏</span></a>
        <a class="stat-item" href="#/progress"><strong>${stage ? escapeHtml(stage.stage) : completed.length}</strong><span>${stage ? '当前阶段' : '个教程已学完'}</span></a>
      </section>

      <section class="home-section">
        <div class="section-heading">
          <div><h2>先找到你的起点</h2><p>按现在的经验选一条，不用一次学完所有东西。</p></div>
          <a href="#/toolbox/test">做阶段测试 →</a>
        </div>
        <div class="stage-grid">
          ${content.homeStages.map((item, index) => `
            <article class="stage-card">
              <span class="stage-card__number">0${index + 1}</span>
              <h3>${escapeHtml(item.title)}</h3>
              <p>${escapeHtml(item.desc)}</p>
              <small>${escapeHtml(item.action)}</small>
            </article>`).join('')}
        </div>
      </section>

      <section class="home-section">
        <div class="section-heading">
          <div><h2>今天就能开工</h2><p>六个适合做成第一件作品的项目。</p></div>
          <a href="#/projects">浏览全部 ${content.projects.length} 个 →</a>
        </div>
        <div class="project-grid">${featured.map(projectCardHtml).join('')}</div>
      </section>

      <section class="home-section">
        <div class="section-heading">
          <div><h2>不知道怎么开口</h2><p>先复制这段，让 AI 帮你缩小范围。</p></div>
        </div>
        <div class="prompt-feature">
          <div class="prompt-feature__intro">
            <span class="eyebrow">START HERE</span>
            <h3>${escapeHtml(content.homePrompt.title)}</h3>
            <p>${escapeHtml(content.homePrompt.scene)}</p>
          </div>
          <div class="prompt-feature__content">
            <p>${escapeHtml(content.homePrompt.content)}</p>
            <button class="primary-button" type="button" data-action="copy-home-prompt">复制这段提示词</button>
          </div>
        </div>
      </section>`;

    copyRegistry.set(content.homePrompt.id, content.homePrompt.content);
  }

  function parseEstimatedTime(text) {
    const value = String(text || '');
    if (value.includes('半天')) return 4;
    const hours = value.match(/(\d+)\s*[-~]?\s*(\d+)?\s*小时/);
    if (hours) return Number(hours[1]);
    const days = value.match(/(\d+)\s*[-~]?\s*(\d+)?\s*天/);
    if (days) return Number(days[1]) * 8;
    return 999;
  }

  function getProjectFilterOptions() {
    return {
      stages: unique(content.projects.map((project) => project.stage)),
      types: unique(content.projects.map((project) => project.type)),
      tools: unique(content.projects.flatMap((project) => list(project.tools))).sort((left, right) => left.localeCompare(right, 'zh-CN'))
    };
  }

  function projectMatchesDifficulty(project, difficulty) {
    if (!difficulty) return true;
    if (difficulty === 'easy') return project.difficulty <= 2;
    if (difficulty === 'medium') return project.difficulty === 3;
    if (difficulty === 'hard') return project.difficulty >= 4;
    return true;
  }

  function getFilteredProjects() {
    const filter = state.project;
    const keyword = filter.keyword.trim().toLowerCase();
    const favorites = readList(STORAGE.favorites);
    const results = content.projects.filter((project) => {
      if (filter.mode === 'favorites' && !favorites.includes(project.id)) return false;
      if (filter.stage && project.stage !== filter.stage) return false;
      if (filter.type && project.type !== filter.type) return false;
      if (filter.tool && !list(project.tools).includes(filter.tool)) return false;
      if (!projectMatchesDifficulty(project, filter.difficulty)) return false;
      if (!keyword) return true;

      const text = [
        project.title,
        project.type,
        project.stage,
        project.summary,
        project.finalProduct,
        project.estimatedTime,
        list(project.tools).join(' '),
        list(project.tags).join(' '),
        list(project.persona).join(' '),
        list(project.monetization).join(' '),
        project.businessValue >= 5 ? '变现 商业价值' : ''
      ].join(' ').toLowerCase();
      return text.includes(keyword);
    });

    if (filter.sort === 'difficulty') {
      results.sort((left, right) => left.difficulty - right.difficulty);
    } else if (filter.sort === 'time') {
      results.sort((left, right) => parseEstimatedTime(left.estimatedTime) - parseEstimatedTime(right.estimatedTime));
    } else if (filter.sort === 'business') {
      results.sort((left, right) => right.businessValue - left.businessValue);
    }
    return results;
  }

  function activeProjectFilterCount() {
    return ['stage', 'type', 'difficulty', 'tool'].filter((key) => state.project[key]).length;
  }

  function filterGroupHtml(title, key, options, allLabel) {
    const active = state.project[key];
    return `
      <div class="filter-group">
        <h3>${escapeHtml(title)}</h3>
        <div class="chip-row">
          <button class="chip-button${!active ? ' is-active' : ''}" type="button" data-action="set-project-filter" data-filter="${escapeAttr(key)}" data-value="">${escapeHtml(allLabel)}</button>
          ${options.map((option) => `
            <button class="chip-button${active === option.value ? ' is-active' : ''}" type="button" data-action="set-project-filter" data-filter="${escapeAttr(key)}" data-value="${escapeAttr(option.value)}">${escapeHtml(option.label)}</button>`).join('')}
        </div>
      </div>`;
  }

  function renderProjects() {
    const options = getProjectFilterOptions();
    const filterCount = activeProjectFilterCount();
    main.innerHTML = `
      <header class="page-head">
        <div><span class="eyebrow">PROJECTS</span><h1>项目库</h1><p>先选一个做得完的，再考虑功能多不多。</p></div>
        <a class="secondary-button" href="#/toolbox/test">不知道选什么？测一测</a>
      </header>

      <section aria-label="项目筛选">
        <div class="toolbar">
          <label class="search-field${state.project.keyword ? ' has-value' : ''}">
            <input id="project-search" type="search" value="${escapeAttr(state.project.keyword)}" placeholder="搜索项目、类型或工具" autocomplete="off" />
            <button type="button" data-action="clear-project-search" aria-label="清空搜索">×</button>
          </label>
          <select class="select-control" id="project-sort" aria-label="项目排序">
            <option value="default"${state.project.sort === 'default' ? ' selected' : ''}>默认排序</option>
            <option value="difficulty"${state.project.sort === 'difficulty' ? ' selected' : ''}>难度低优先</option>
            <option value="time"${state.project.sort === 'time' ? ' selected' : ''}>耗时短优先</option>
            <option value="business"${state.project.sort === 'business' ? ' selected' : ''}>商业价值优先</option>
          </select>
          <button class="secondary-button filter-toggle" type="button" data-action="toggle-project-filters">
            筛选${filterCount ? `<span class="filter-badge">${filterCount}</span>` : ''}
          </button>
        </div>

        <div class="quick-tabs">
          <button class="chip-button${state.project.mode === 'all' ? ' is-active' : ''}" type="button" data-action="set-project-mode" data-value="all">全部项目</button>
          <button class="chip-button${state.project.mode === 'favorites' ? ' is-active' : ''}" type="button" data-action="set-project-mode" data-value="favorites">我的收藏</button>
        </div>

        <div class="filter-panel${state.project.filtersOpen ? ' is-open' : ''}">
          <div class="filter-grid">
            ${filterGroupHtml('适合阶段', 'stage', options.stages.map((value) => ({ value, label: value })), '全部阶段')}
            ${filterGroupHtml('成品类型', 'type', options.types.map((value) => ({ value, label: value })), '全部类型')}
            ${filterGroupHtml('项目难度', 'difficulty', [
              { value: 'easy', label: '1-2 入门' },
              { value: 'medium', label: '3 进阶' },
              { value: 'hard', label: '4-5 挑战' }
            ], '全部难度')}
            ${filterGroupHtml('推荐工具', 'tool', options.tools.map((value) => ({ value, label: value })), '全部工具')}
          </div>
          <div class="filter-panel__footer">
            <button class="secondary-button" type="button" data-action="reset-project-filters">重置</button>
            <button class="primary-button" type="button" data-action="close-project-filters">查看结果</button>
          </div>
        </div>
      </section>

      <section id="project-results-shell" aria-live="polite"></section>`;
    mountProjectResults();
  }

  function mountProjectResults() {
    const shell = document.getElementById('project-results-shell');
    if (!shell) return;
    const results = getFilteredProjects();
    const visible = results.slice(0, state.project.visible);
    const hasFilters = Boolean(state.project.keyword || activeProjectFilterCount());

    shell.innerHTML = `
      <div class="result-bar">
        <strong>${state.project.mode === 'favorites' ? '收藏项目' : '项目'}</strong>
        <span>找到 ${results.length} 个${hasFilters ? '符合条件的' : ''}项目</span>
      </div>
      ${results.length
        ? `<div class="project-grid">${visible.map(projectCardHtml).join('')}</div>
           ${visible.length < results.length ? `<div class="load-more"><button class="secondary-button" type="button" data-action="load-more-projects">再看 ${Math.min(PROJECT_PAGE_SIZE, results.length - visible.length)} 个</button></div>` : ''}`
        : emptyStateHtml(
            state.project.mode === 'favorites' ? '收藏里没有匹配项目' : '没有找到项目',
            hasFilters ? '当前条件没有匹配结果，清除条件后再看看。' : '换个关键词或筛选条件再试试。',
            hasFilters ? '清除筛选' : state.project.mode === 'favorites' ? '查看全部项目' : '',
            hasFilters ? 'clear-project-filters' : 'show-all-projects'
          )}`;
  }

  function renderProjectDetail(id) {
    const project = content.projects.find((item) => item.id === id);
    if (!project) {
      renderNotFound('这个项目不存在或已被移除。', '#/projects', '返回项目库');
      return;
    }

    const selected = readList(STORAGE.favorites).includes(project.id);
    const related = list(project.relatedTutorialIds)
      .map((tutorialId) => content.tutorials.find((tutorial) => tutorial.id === tutorialId))
      .filter(Boolean);
    const starterPrompt = {
      id: `${project.id}-starter`,
      title: '启动提示词',
      category: '项目启动',
      scene: '复制到 Codex、Claude Code、Cursor、Trae 或其他 AI 编程工具里。',
      content: project.starterPrompt
    };

    main.innerHTML = `
      <nav class="breadcrumb" aria-label="面包屑">
        <a href="#/projects">项目库</a><span>›</span><span>${escapeHtml(project.title)}</span>
      </nav>

      <header class="detail-hero detail-hero--${getTypeUi(project.type).tone || 'blue'}">
        <div class="detail-hero__head">
          <div class="detail-title-wrap">
            ${typeMarkHtml(project.type)}
            <div>
              <h1>${escapeHtml(project.title)}</h1>
              <p>${escapeHtml(project.summary)}</p>
              ${tagRowHtml([project.stage, project.type].concat(list(project.tags)), 5)}
            </div>
          </div>
          <div class="detail-actions">
            ${favoriteButtonHtml(project.id, selected, true)}
            <button class="primary-button" type="button" data-action="scroll-project-steps">开始做 →</button>
          </div>
        </div>
        <div class="detail-metrics">
          <div class="metric-block"><span>预计耗时</span><strong>${escapeHtml(project.estimatedTime)}</strong></div>
          <div class="metric-block"><span>项目难度</span><strong>${escapeHtml(project.difficulty)}/5</strong></div>
          <div class="metric-block"><span>商业价值</span><strong>${escapeHtml(project.businessValue)}/5</strong></div>
          <div class="metric-block"><span>内容价值</span><strong>${escapeHtml(project.contentValue)}/5</strong></div>
        </div>
      </header>

      <div class="detail-layout">
        <div class="detail-main">
          <section class="content-section">
            <h2>先看它适不适合你</h2>
            <div class="info-pairs">
              <div class="info-pair"><span>适合谁</span><strong>${escapeHtml(list(project.persona).join(' / '))}</strong></div>
              <div class="info-pair"><span>最终成品</span><strong>${escapeHtml(project.finalProduct)}</strong></div>
              <div class="info-pair"><span>推荐工具</span><strong>${escapeHtml(list(project.tools).join(' / '))}</strong></div>
              <div class="info-pair"><span>技术栈</span><strong>${escapeHtml(list(project.techStack).join(' / '))}</strong></div>
            </div>
          </section>

          <section class="content-section">
            <h2>开始前准备</h2>
            ${listHtml(project.preparation)}
          </section>

          <section class="content-section" id="project-steps">
            <h2>核心步骤</h2>
            <ol class="step-list">${list(project.steps).slice(0, 6).map((step) => `<li>${escapeHtml(step)}</li>`).join('')}</ol>
          </section>

          ${promptCardHtml(starterPrompt)}

          <section class="content-section">
            <h2>做完怎么验收</h2>
            ${listHtml(project.acceptance)}
          </section>

          <section class="content-section">
            <h2>怎么使用或变现</h2>
            ${listHtml(project.monetization)}
          </section>
        </div>

        <aside class="detail-side">
          <section class="content-section">
            <h2>常见坑</h2>
            ${listHtml(project.pitfalls)}
          </section>
          <section class="content-section">
            <h2>适合发什么内容</h2>
            ${listHtml(project.contentIdeas)}
          </section>
          <section class="content-section safety-section">
            <h2>安全与合规</h2>
            ${listHtml(project.compliance)}
          </section>
          ${related.length ? `
            <section class="content-section">
              <h2>配套教程</h2>
              <div class="related-list">
                ${related.map((tutorial) => `
                  <a class="related-item" href="#/tutorial/${escapeAttr(tutorial.id)}">
                    <span><strong>${escapeHtml(tutorial.title)}</strong><small>${escapeHtml(tutorial.estimatedTime)} · 难度 ${escapeHtml(tutorial.difficulty)}/5</small></span>
                    <span>→</span>
                  </a>`).join('')}
              </div>
            </section>` : ''}
        </aside>
      </div>`;
  }

  function tutorialCardHtml(tutorial) {
    const completed = readList(STORAGE.completed).includes(tutorial.id);
    const tutorialTone = tutorial.category.includes('小程序')
      ? 'green'
      : tutorial.category.includes('Agent')
        ? 'orange'
        : tutorial.category.includes('设计') || tutorial.category.includes('SaaS')
          ? 'violet'
          : 'blue';
    return `
      <article class="tutorial-card tutorial-card--${tutorialTone}">
        <div class="tutorial-card__image">
          <img src="./assets/tutorial-thumb.jpg" alt="" />
          ${completed ? '<span class="tutorial-card__status">已学完</span>' : ''}
        </div>
        <div class="tutorial-card__body">
          <div class="tag-row">${tagHtml(tutorial.category, tutorial.difficulty <= 2 ? 'green' : 'violet')}</div>
          <h3>${escapeHtml(tutorial.title)}</h3>
          <p class="tutorial-card__summary">${escapeHtml(tutorial.finalProduct)}</p>
          <div class="tutorial-card__meta">
            <span>适合：<strong>${escapeHtml(tutorial.audience)}</strong></span>
            <span>工具：<strong>${escapeHtml(list(tutorial.tools).slice(0, 3).join(' · '))}</strong></span>
            <span>耗时：<strong>${escapeHtml(tutorial.estimatedTime)}</strong> · 难度：<strong>${escapeHtml(tutorial.difficulty)}/5</strong></span>
          </div>
          <div class="tutorial-card__footer">
            <div class="tag-row">${list(tutorial.tags).slice(0, 2).map((tag) => tagHtml(tag)).join('')}</div>
            <a class="primary-button" href="#/tutorial/${escapeAttr(tutorial.id)}">${completed ? '再看一遍' : '开始学习'} →</a>
          </div>
        </div>
      </article>`;
  }

  function getFilteredTutorials() {
    const keyword = state.tutorial.keyword.trim().toLowerCase();
    const completed = readList(STORAGE.completed);
    return content.tutorials.filter((tutorial) => {
      if (state.tutorial.category === '已学完' && !completed.includes(tutorial.id)) return false;
      if (!['全部', '已学完'].includes(state.tutorial.category) && tutorial.category !== state.tutorial.category) return false;
      if (!keyword) return true;
      const text = [
        tutorial.title,
        tutorial.category,
        tutorial.audience,
        tutorial.finalProduct,
        tutorial.estimatedTime,
        list(tutorial.tools).join(' '),
        list(tutorial.techStack).join(' '),
        list(tutorial.tags).join(' ')
      ].join(' ').toLowerCase();
      return text.includes(keyword);
    });
  }

  function renderTutorials() {
    const categories = unique(['全部', '已学完'].concat(content.tutorials.map((tutorial) => tutorial.category)));
    main.innerHTML = `
      <header class="page-head">
        <div><span class="eyebrow">TUTORIALS</span><h1>实战教程</h1><p>每套教程都有步骤、提示词、验收和部署方法。</p></div>
        <a class="secondary-button" href="#/projects">先从项目里选一个</a>
      </header>
      <section aria-label="教程筛选">
        <div class="toolbar">
          <label class="search-field${state.tutorial.keyword ? ' has-value' : ''}">
            <input id="tutorial-search" type="search" value="${escapeAttr(state.tutorial.keyword)}" placeholder="搜索教程、工具或成品" autocomplete="off" />
            <button type="button" data-action="clear-tutorial-search" aria-label="清空搜索">×</button>
          </label>
        </div>
        <div class="quick-tabs">
          ${categories.map((category) => `
            <button class="chip-button${state.tutorial.category === category ? ' is-active' : ''}" type="button" data-action="set-tutorial-category" data-value="${escapeAttr(category)}">${escapeHtml(category)}</button>`).join('')}
        </div>
      </section>
      <section id="tutorial-results-shell" aria-live="polite"></section>`;
    mountTutorialResults();
  }

  function mountTutorialResults() {
    const shell = document.getElementById('tutorial-results-shell');
    if (!shell) return;
    const results = getFilteredTutorials();
    const visible = results.slice(0, state.tutorial.visible);
    shell.innerHTML = `
      <div class="result-bar">
        <strong>教程</strong>
        <span>当前有 ${results.length} 套教程</span>
      </div>
      ${results.length
        ? `<div class="tutorial-grid">${visible.map(tutorialCardHtml).join('')}</div>
           ${visible.length < results.length ? `<div class="load-more"><button class="secondary-button" type="button" data-action="load-more-tutorials">再看 ${Math.min(TUTORIAL_PAGE_SIZE, results.length - visible.length)} 套</button></div>` : ''}`
        : emptyStateHtml('没有找到教程', '换个关键词，或切回“全部”再试试。', '清除筛选', 'clear-tutorial-filters')}`;
  }

  function renderTutorialDetail(id) {
    const tutorial = content.tutorials.find((item) => item.id === id);
    if (!tutorial) {
      renderNotFound('这个教程不存在或已被移除。', '#/tutorials', '返回教程列表');
      return;
    }

    const completed = readList(STORAGE.completed).includes(tutorial.id);
    const related = list(tutorial.relatedProjectIds)
      .map((projectId) => content.projects.find((project) => project.id === projectId))
      .filter(Boolean);

    main.innerHTML = `
      <nav class="breadcrumb" aria-label="面包屑">
        <a href="#/tutorials">教程</a><span>›</span><span>${escapeHtml(tutorial.title)}</span>
      </nav>

      <header class="detail-hero">
        <div class="detail-hero__head">
          <div class="detail-title-wrap">
            ${typeMarkHtml(tutorial.category.includes('小程序') ? '小程序' : tutorial.category.includes('Agent') ? '自动化 Agent' : 'H5/网页')}
            <div>
              <h1>${escapeHtml(tutorial.title)}</h1>
              <p>${escapeHtml(tutorial.finalProduct)}</p>
              ${tagRowHtml([tutorial.category].concat(list(tutorial.tags)), 5)}
            </div>
          </div>
          <div class="detail-actions">
            <button class="${completed ? 'secondary-button' : 'primary-button'}" type="button" data-action="toggle-completed" data-id="${escapeAttr(tutorial.id)}">
              ${completed ? '✓ 已学完' : '标记为已学完'}
            </button>
          </div>
        </div>
        <div class="detail-metrics">
          <div class="metric-block"><span>适合谁</span><strong>${escapeHtml(tutorial.audience)}</strong></div>
          <div class="metric-block"><span>预计耗时</span><strong>${escapeHtml(tutorial.estimatedTime)}</strong></div>
          <div class="metric-block"><span>难度</span><strong>${escapeHtml(tutorial.difficulty)}/5</strong></div>
          <div class="metric-block"><span>推荐工具</span><strong>${escapeHtml(list(tutorial.tools).slice(0, 3).join(' / '))}</strong></div>
        </div>
      </header>

      <div class="tutorial-layout">
        <aside class="tutorial-index">
          <h2>教程目录</h2>
          <nav>
            <button type="button" data-action="scroll-to" data-target="tutorial-preparation">准备工作</button>
            ${list(tutorial.steps).map((step, index) => `<button type="button" data-action="scroll-to" data-target="tutorial-step-${index + 1}">${index + 1}. ${escapeHtml(step.title)}</button>`).join('')}
            <button type="button" data-action="scroll-to" data-target="tutorial-acceptance">验收与部署</button>
          </nav>
        </aside>

        <div class="tutorial-content">
          <section class="content-section" id="tutorial-preparation">
            <h2>准备工作</h2>
            <div class="info-pairs">
              <div class="info-pair"><span>技术栈</span><strong>${escapeHtml(list(tutorial.techStack).join(' / '))}</strong></div>
              <div class="info-pair"><span>推荐工具</span><strong>${escapeHtml(list(tutorial.tools).join(' / '))}</strong></div>
            </div>
            <div style="margin-top:16px">${listHtml(tutorial.preparation)}</div>
          </section>

          ${list(tutorial.steps).map((step, index) => {
            const prompt = {
              id: `${tutorial.id}-step-${index + 1}`,
              title: `第 ${index + 1} 步提示词`,
              category: '步骤提示词',
              scene: step.desc,
              content: step.prompt
            };
            return `
              <section class="tutorial-step" id="tutorial-step-${index + 1}">
                <div class="tutorial-step__head">
                  <span class="tutorial-step__number">${String(index + 1).padStart(2, '0')}</span>
                  <div><h2>${escapeHtml(step.title)}</h2><p>${escapeHtml(step.desc)}</p></div>
                </div>
                ${promptCardHtml(prompt, true)}
              </section>`;
          }).join('')}

          <section class="content-section" id="tutorial-acceptance">
            <h2>报错怎么处理</h2>
            ${listHtml(tutorial.errorHandling)}
          </section>

          <section class="content-section">
            <h2>人工验收清单</h2>
            ${listHtml(tutorial.acceptance)}
          </section>

          <section class="content-section">
            <h2>部署方式</h2>
            <p>${escapeHtml(tutorial.deployment)}</p>
          </section>

          <section class="content-section">
            <h2>做好后可以继续加什么</h2>
            ${listHtml(tutorial.extensions)}
          </section>

          <section class="content-section">
            <h2>变现方式</h2>
            ${listHtml(tutorial.monetization)}
          </section>

          <section class="content-section safety-section">
            <h2>安全提醒</h2>
            ${listHtml(tutorial.safety)}
          </section>

          ${related.length ? `
            <section class="content-section">
              <h2>相关项目</h2>
              <div class="related-list">
                ${related.map((project) => `
                  <a class="related-item" href="#/project/${escapeAttr(project.id)}">
                    <span><strong>${escapeHtml(project.title)}</strong><small>${escapeHtml(project.type)} · ${escapeHtml(project.estimatedTime)}</small></span>
                    <span>→</span>
                  </a>`).join('')}
              </div>
            </section>` : ''}
        </div>
      </div>`;
  }

  function toolInitial(name) {
    const value = String(name || 'AI');
    if (value.includes('Claude')) return 'C';
    if (value.includes('Codex')) return 'O';
    if (value.includes('Cursor')) return 'Cu';
    if (value.includes('Trae')) return 'T';
    if (value.includes('Kimi')) return 'K';
    if (value.includes('OpenClaw')) return 'O';
    if (value.includes('Hermes')) return 'H';
    if (value.includes('Bolt')) return 'B';
    if (value.includes('Lovable')) return 'L';
    if (value.includes('微信')) return '微';
    if (value.includes('Supabase')) return 'S';
    if (value.includes('Vercel')) return 'V';
    if (value.includes('Figma')) return 'F';
    if (value.includes('n8n')) return 'N';
    return 'AI';
  }

  function renderToolChoices() {
    return `
      <section>
        <div class="section-heading">
          <div><h2>先按目标选工具</h2><p>不用一次装完，先选最贴近当前成品的组合。</p></div>
        </div>
        <div class="choice-grid">
          ${content.toolChoices.map((choice, index) => `
            <article class="choice-card">
              <span class="eyebrow">0${index + 1}</span>
              <h3>${escapeHtml(choice.goal)}</h3>
              <div class="tag-row">${list(choice.recommend).map((name) => tagHtml(name, index % 3 === 1 ? 'green' : index % 3 === 2 ? 'violet' : '')).join('')}</div>
              <p>${escapeHtml(choice.reason)}</p>
            </article>`).join('')}
        </div>
      </section>

      <section class="home-section">
        <div class="section-heading">
          <div><h2>工具详情</h2><p>展开查看适合场景、推荐项目和注意事项。</p></div>
        </div>
        <div class="tool-directory">
          ${content.tools.map((tool) => `
            <details class="tool-item">
              <summary>
                <span class="tool-logo">${escapeHtml(toolInitial(tool.name))}</span>
                <span><strong>${escapeHtml(tool.name)}</strong><small>新手友好 ${escapeHtml(tool.beginnerFriendly)}/5</small></span>
              </summary>
              <div class="tool-item__body">
                <p>${escapeHtml(tool.shortDesc)}</p>
                <div class="tag-row">${list(tool.bestFor).map((item) => tagHtml(item)).join('')}</div>
                <p><strong>推荐项目：</strong>${escapeHtml(list(tool.recommendedProjects).join(' / '))}</p>
                <p class="warning">${escapeHtml(tool.caution)}</p>
                <div class="tool-item__actions">
                  ${tool.url ? `<a class="link-button" href="${escapeAttr(tool.url)}" target="_blank" rel="noopener noreferrer">打开官网 ↗</a>` : '<span></span>'}
                  ${tool.url ? `<button class="quiet-button" type="button" data-action="copy-tool-url" data-url="${escapeAttr(tool.url)}">复制网址</button>` : ''}
                </div>
              </div>
            </details>`).join('')}
        </div>
      </section>`;
  }

  function renderPromptLibrary() {
    const categories = unique(['全部'].concat(content.prompts.map((prompt) => prompt.category)));
    const prompts = state.promptCategory === '全部'
      ? content.prompts
      : content.prompts.filter((prompt) => prompt.category === state.promptCategory);
    return `
      <section>
        <div class="section-heading">
          <div><h2>提示词库</h2><p>选场景，复制后把方括号里的内容换成你的信息。</p></div>
        </div>
        <div class="quick-tabs">
          ${categories.map((category) => `
            <button class="chip-button${state.promptCategory === category ? ' is-active' : ''}" type="button" data-action="set-prompt-category" data-value="${escapeAttr(category)}">${escapeHtml(category)}</button>`).join('')}
        </div>
        <div class="prompt-grid">${prompts.map((prompt) => promptCardHtml(prompt)).join('')}</div>
      </section>`;
  }

  function stageKeyForAnswers(answers) {
    let score = 0;
    score += { '完全没有': 0, '看过一点': 1, '能改简单代码': 2, '能独立做小项目': 3 }[answers.code] || 0;
    score += { '不想安装，越简单越好': 0, '可以安装一个工具': 1, '可以配置开发环境': 2 }[answers.install] || 0;
    score += { '1 小时内': 0, '半天': 0, '1-2 天': 1, '一周内': 2 }[answers.time] || 0;
    if (score <= 2) return 'beginner';
    if (score <= 5) return 'builder';
    return 'advanced';
  }

  function buildStageResult(answers, persist) {
    const key = stageKeyForAnswers(answers);
    const base = content.stageResults[key];
    const route = productRoutes[answers.product] || productRoutes['H5/网页'];
    const maxDifficulty = { beginner: 2, builder: 3, advanced: 5 }[key];
    const routeProjects = route.projectIds
      .map((id) => content.projects.find((project) => project.id === id))
      .filter(Boolean)
      .sort((left, right) => Number(left.difficulty > maxDifficulty) - Number(right.difficulty > maxDifficulty) || left.difficulty - right.difficulty);
    const fallbackProjects = list(base.projectIds)
      .map((id) => content.projects.find((project) => project.id === id))
      .filter(Boolean);
    const projects = routeProjects.concat(fallbackProjects)
      .filter((project, index, all) => all.findIndex((item) => item.id === project.id) === index)
      .slice(0, 3);
    const needsWarmup = key === 'beginner' && projects.some((project) => project.difficulty > 2);

    if (persist) writeText(STORAGE.stageResult, key);

    return {
      key,
      stage: base.stage,
      focus: `${answers.product} · ${answers.goal} · ${answers.time}`,
      path: needsWarmup
        ? `你想做${answers.product}，这个方向需要一些配置。先做最小演示版，不接真实账号、付费或自动发布。`
        : base.path,
      tools: route.tools,
      projects,
      nextStep: projects[0] ? `下一步：打开“${projects[0].title}”，先复制启动提示词。` : base.nextStep
    };
  }

  function stageResultHtml(result) {
    if (!result) {
      return `
        <aside class="test-placeholder">
          <span class="eyebrow">YOUR PATH</span>
          <strong>答完 5 题，这里会给出建议</strong>
          <p>你会得到当前阶段、推荐路径、3 个项目和工具组合。</p>
        </aside>`;
    }
    return `
      <aside class="test-result" id="stage-result">
        <span class="test-result__badge">你的阶段</span>
        <h2>${escapeHtml(result.stage)}</h2>
        <div class="test-result__focus">${escapeHtml(result.focus)}</div>
        <p>${escapeHtml(result.path)}</p>
        <h3>推荐工具</h3>
        <div class="tag-row">${result.tools.map((tool) => tagHtml(tool, 'violet')).join('')}</div>
        <h3>先做这 3 个项目</h3>
        <div class="result-projects">
          ${result.projects.map((project) => `<a href="#/project/${escapeAttr(project.id)}"><span>${escapeHtml(project.title)}</span><span>难度 ${escapeHtml(project.difficulty)}/5 →</span></a>`).join('')}
        </div>
        <h3>下一步</h3>
        <p>${escapeHtml(result.nextStep)}</p>
      </aside>`;
  }

  function renderStageTest() {
    const storedKey = readText(STORAGE.stageResult, '');
    const answeredAll = content.stageQuestions.every((question) => state.stageAnswers[question.id]);
    if (!state.stageResult && storedKey && answeredAll) {
      state.stageResult = buildStageResult(state.stageAnswers, false);
    }
    const answeredCount = content.stageQuestions.filter((question) => state.stageAnswers[question.id]).length;
    return `
      <section>
        <div class="section-heading">
          <div><h2>5 题找到你的起点</h2><p>没有标准答案，只按你现在最舒服的方式选。</p></div>
        </div>
        <div class="stage-test">
          <div>
            <div class="question-list">
              ${content.stageQuestions.map((question, index) => `
                <article class="question-card">
                  <h3>${index + 1}. ${escapeHtml(question.question)}</h3>
                  <div class="option-grid">
                    ${list(question.options).map((option) => `
                      <button class="option-button${state.stageAnswers[question.id] === option ? ' is-active' : ''}" type="button" data-action="answer-stage-question" data-question="${escapeAttr(question.id)}" data-value="${escapeAttr(option)}">${escapeHtml(option)}</button>`).join('')}
                  </div>
                </article>`).join('')}
            </div>
            <div class="test-actions">
              <span>已完成 ${answeredCount}/5</span>
              <div>
                ${answeredCount ? '<button class="quiet-button" type="button" data-action="reset-stage-test">重新测试</button>' : ''}
                <button class="primary-button" type="button" data-action="submit-stage-test">查看推荐结果</button>
              </div>
            </div>
          </div>
          ${stageResultHtml(state.stageResult)}
        </div>
      </section>`;
  }

  function renderToolbox(module) {
    const allowed = ['tools', 'prompts', 'test'];
    state.toolboxModule = allowed.includes(module) ? module : 'tools';
    writeText(STORAGE.toolbox, state.toolboxModule);
    const labels = { tools: '工具选型', prompts: '提示词库', test: '阶段测试' };
    main.innerHTML = `
      <header class="page-head">
        <div><span class="eyebrow">TOOLBOX</span><h1>工具箱</h1><p>按目标选工具，按场景拿提示词，再测一下从哪里开始。</p></div>
      </header>
      <div class="toolbox-tabs" role="tablist" aria-label="工具箱模块">
        ${Object.keys(labels).map((id) => `<button class="${state.toolboxModule === id ? 'is-active' : ''}" type="button" role="tab" aria-selected="${state.toolboxModule === id}" data-action="set-toolbox-module" data-value="${id}">${labels[id]}</button>`).join('')}
      </div>
      ${state.toolboxModule === 'tools' ? renderToolChoices() : state.toolboxModule === 'prompts' ? renderPromptLibrary() : renderStageTest()}`;
  }

  function renderProgress() {
    const favoriteIds = readList(STORAGE.favorites);
    const completedIds = readList(STORAGE.completed);
    const favoriteProjects = favoriteIds.map((id) => content.projects.find((project) => project.id === id)).filter(Boolean);
    const completedTutorials = completedIds.map((id) => content.tutorials.find((tutorial) => tutorial.id === id)).filter(Boolean);
    const percent = content.tutorials.length ? Math.round((completedTutorials.length / content.tutorials.length) * 100) : 0;
    const stageKey = readText(STORAGE.stageResult, '');
    const stage = content.stageResults[stageKey];

    main.innerHTML = `
      <header class="page-head">
        <div><span class="eyebrow">MY PROGRESS</span><h1>我的进度</h1><p>这些内容只保存在当前浏览器里，不需要登录。</p></div>
        <a class="primary-button" href="#/toolbox/test">${stage ? '重新测阶段' : '完成阶段测试'}</a>
      </header>

      <section class="progress-overview" aria-label="学习概览">
        <div class="progress-stat"><strong>${favoriteProjects.length}</strong><span>收藏项目</span></div>
        <div class="progress-stat"><strong>${completedTutorials.length}/${content.tutorials.length}</strong><span>教程进度</span><div class="progress-bar"><span style="width:${percent}%"></span></div></div>
        <div class="progress-stat"><strong>${getCopiedTotal()}</strong><span>提示词复制次数</span></div>
        <div class="progress-stat"><strong>${escapeHtml(stage ? stage.stage : '未测试')}</strong><span>当前阶段</span></div>
      </section>

      <div class="progress-columns">
        <section class="progress-panel">
          <div class="section-heading"><div><h2>收藏的项目</h2><p>准备做或想继续研究的项目。</p></div><a href="#/projects">去项目库</a></div>
          ${favoriteProjects.length ? `<div class="simple-list">${favoriteProjects.map((project) => `
            <a href="#/project/${escapeAttr(project.id)}"><span><strong>${escapeHtml(project.title)}</strong><small>${escapeHtml(project.type)} · ${escapeHtml(project.estimatedTime)}</small></span><span>→</span></a>`).join('')}</div>` : '<div class="inline-empty">还没有收藏项目。</div>'}
        </section>
        <section class="progress-panel">
          <div class="section-heading"><div><h2>已学完教程</h2><p>完成过的实战路径。</p></div><a href="#/tutorials">去看教程</a></div>
          ${completedTutorials.length ? `<div class="simple-list">${completedTutorials.map((tutorial) => `
            <a href="#/tutorial/${escapeAttr(tutorial.id)}"><span><strong>${escapeHtml(tutorial.title)}</strong><small>${escapeHtml(tutorial.category)} · ${escapeHtml(tutorial.estimatedTime)}</small></span><span>→</span></a>`).join('')}</div>` : '<div class="inline-empty">还没有标记学完的教程。</div>'}
        </section>
      </div>

      <section class="content-section home-section">
        <h2>${stage ? `你的阶段：${escapeHtml(stage.stage)}` : '还没有阶段测试结果'}</h2>
        <p>${escapeHtml(stage ? stage.path : '回答 5 个简单问题，找到更合适的项目和工具组合。')}</p>
        <a class="link-button" href="#/toolbox/test">${stage ? '查看或更新推荐路径 →' : '开始测试 →'}</a>
      </section>`;
  }

  function renderNotFound(message, href, label) {
    main.innerHTML = `
      <div class="error-page">
        <div><h1>这里暂时没有内容</h1><p>${escapeHtml(message)}</p><a class="primary-button" href="${escapeAttr(href)}">${escapeHtml(label)}</a></div>
      </div>`;
  }

  function renderCurrentRoute(preserveScroll) {
    const scrollTop = window.scrollY;
    const route = getRoute();
    copyRegistry.clear();
    updateShell(route);

    if (route.name === 'home') renderHome();
    else if (route.name === 'projects') renderProjects();
    else if (route.name === 'project') renderProjectDetail(route.id);
    else if (route.name === 'tutorials') renderTutorials();
    else if (route.name === 'tutorial') renderTutorialDetail(route.id);
    else if (route.name === 'toolbox') renderToolbox(route.module);
    else if (route.name === 'progress') renderProgress();
    else renderNotFound('你访问的页面不存在。', '#/home', '返回首页');

    if (preserveScroll) {
      window.requestAnimationFrame(() => window.scrollTo(0, scrollTop));
    } else {
      window.scrollTo(0, 0);
      window.requestAnimationFrame(() => main.focus({ preventScroll: true }));
    }
  }

  async function copyText(text, id, successMessage) {
    let copied = false;
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        copied = true;
      } catch (error) {
        copied = false;
      }
    }

    if (!copied) {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        copied = document.execCommand('copy');
      } catch (error) {
        copied = false;
      }
      textarea.remove();
    }

    if (!copied) {
      showToast('复制失败，请手动选择文字');
      return;
    }

    if (id) {
      const count = incrementCopied(id);
      document.querySelectorAll(`[data-copy-count="${CSS.escape(id)}"]`).forEach((element) => {
        element.textContent = `已复制 ${count} 次`;
      });
      updateShell(getRoute());
    }
    showToast(successMessage || '提示词已复制');
  }

  document.addEventListener('input', (event) => {
    if (event.target.id === 'project-search') {
      state.project.keyword = event.target.value;
      state.project.visible = PROJECT_PAGE_SIZE;
      event.target.closest('.search-field').classList.toggle('has-value', Boolean(event.target.value));
      mountProjectResults();
    }
    if (event.target.id === 'tutorial-search') {
      state.tutorial.keyword = event.target.value;
      state.tutorial.visible = TUTORIAL_PAGE_SIZE;
      event.target.closest('.search-field').classList.toggle('has-value', Boolean(event.target.value));
      mountTutorialResults();
    }
  });

  document.addEventListener('change', (event) => {
    if (event.target.id === 'project-sort') {
      state.project.sort = event.target.value;
      state.project.visible = PROJECT_PAGE_SIZE;
      mountProjectResults();
    }
  });

  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-action]');
    if (!button) return;
    const action = button.dataset.action;

    if (action === 'toggle-favorite') {
      const selected = toggleStoredItem(STORAGE.favorites, button.dataset.id);
      showToast(selected ? '已收藏' : '已取消收藏');
      renderCurrentRoute(true);
    } else if (action === 'toggle-completed') {
      const selected = toggleStoredItem(STORAGE.completed, button.dataset.id);
      showToast(selected ? '已标记学完' : '已取消');
      renderCurrentRoute(true);
    } else if (action === 'copy-prompt') {
      const id = button.dataset.copyId;
      copyText(copyRegistry.get(id) || '', id, '提示词已复制');
    } else if (action === 'copy-home-prompt') {
      copyText(content.homePrompt.content, content.homePrompt.id, '启动提示词已复制');
    } else if (action === 'copy-tool-url') {
      copyText(button.dataset.url || '', '', '官网地址已复制');
    } else if (action === 'clear-project-search') {
      state.project.keyword = '';
      state.project.visible = PROJECT_PAGE_SIZE;
      renderProjects();
    } else if (action === 'toggle-project-filters') {
      state.project.filtersOpen = !state.project.filtersOpen;
      renderProjects();
    } else if (action === 'close-project-filters') {
      state.project.filtersOpen = false;
      renderProjects();
    } else if (action === 'set-project-mode') {
      state.project.mode = button.dataset.value;
      state.project.visible = PROJECT_PAGE_SIZE;
      renderProjects();
    } else if (action === 'set-project-filter') {
      const key = button.dataset.filter;
      if (['stage', 'type', 'difficulty', 'tool'].includes(key)) {
        state.project[key] = button.dataset.value || '';
        state.project.visible = PROJECT_PAGE_SIZE;
        renderProjects();
      }
    } else if (action === 'reset-project-filters') {
      state.project.stage = '';
      state.project.type = '';
      state.project.difficulty = '';
      state.project.tool = '';
      state.project.visible = PROJECT_PAGE_SIZE;
      renderProjects();
    } else if (action === 'clear-project-filters') {
      state.project.keyword = '';
      state.project.stage = '';
      state.project.type = '';
      state.project.difficulty = '';
      state.project.tool = '';
      state.project.visible = PROJECT_PAGE_SIZE;
      renderProjects();
    } else if (action === 'show-all-projects') {
      state.project.mode = 'all';
      state.project.visible = PROJECT_PAGE_SIZE;
      renderProjects();
    } else if (action === 'load-more-projects') {
      state.project.visible += PROJECT_PAGE_SIZE;
      mountProjectResults();
    } else if (action === 'clear-tutorial-search') {
      state.tutorial.keyword = '';
      state.tutorial.visible = TUTORIAL_PAGE_SIZE;
      renderTutorials();
    } else if (action === 'set-tutorial-category') {
      state.tutorial.category = button.dataset.value;
      state.tutorial.visible = TUTORIAL_PAGE_SIZE;
      renderTutorials();
    } else if (action === 'clear-tutorial-filters') {
      state.tutorial.keyword = '';
      state.tutorial.category = '全部';
      state.tutorial.visible = TUTORIAL_PAGE_SIZE;
      renderTutorials();
    } else if (action === 'load-more-tutorials') {
      state.tutorial.visible += TUTORIAL_PAGE_SIZE;
      mountTutorialResults();
    } else if (action === 'set-toolbox-module') {
      routeTo(`/toolbox/${button.dataset.value}`);
    } else if (action === 'set-prompt-category') {
      state.promptCategory = button.dataset.value;
      renderCurrentRoute(true);
    } else if (action === 'answer-stage-question') {
      state.stageAnswers[button.dataset.question] = button.dataset.value;
      state.stageResult = null;
      writeJson(STORAGE.answers, state.stageAnswers);
      try { localStorage.removeItem(STORAGE.stageResult); } catch (error) { /* no-op */ }
      renderCurrentRoute(true);
    } else if (action === 'submit-stage-test') {
      const missing = content.stageQuestions.filter((question) => !state.stageAnswers[question.id]).length;
      if (missing) {
        showToast(`还有 ${missing} 题未作答`);
        return;
      }
      state.stageResult = buildStageResult(state.stageAnswers, true);
      renderCurrentRoute(true);
      window.setTimeout(() => document.getElementById('stage-result')?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 20);
      showToast('推荐路径已生成');
    } else if (action === 'reset-stage-test') {
      state.stageAnswers = {};
      state.stageResult = null;
      try {
        localStorage.removeItem(STORAGE.answers);
        localStorage.removeItem(STORAGE.stageResult);
      } catch (error) {
        showToast('浏览器未允许清除本地进度');
      }
      renderCurrentRoute(true);
    } else if (action === 'scroll-to') {
      document.getElementById(button.dataset.target)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (action === 'scroll-project-steps') {
      document.getElementById('project-steps')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  window.addEventListener('hashchange', () => renderCurrentRoute(false));

  if (!window.location.hash) {
    window.location.hash = '/home';
  } else {
    renderCurrentRoute(false);
  }
})();
