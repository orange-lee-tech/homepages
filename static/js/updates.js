(() => {
  const LANGUAGES = ['zh', 'chinese-traditional', 'en'];
  const COPY = {
    zh: {
      title: '动态',
      eyebrow: '动态',
      value: '记录正在发生的学习、生活与作品，让文字和影像共同保存变化，而不是只留下最后的结果。',
      note: '影像集中保存现场与质感，文字保留思考与方法；两者共同构成持续更新的个人时间流。',
      imagesLink: '图片动态',
      documentsLink: '文档动态',
      loading: '正在加载动态…',
      error: '动态加载失败。',
      imagesTitle: '影像动态',
      imagesDescription: '活动、个人交流与平面设计作品集中呈现，以连续影像轨道保留不同阶段的现场。',
      activitiesTitle: '活动与阶段现场',
      activitiesDescription: '项目、交流与阶段性经历的现场记录。',
      documentsTitle: '文字记录',
      documentsDescription: '项目复盘、学习笔记与阶段性思考。',
      personalTitle: '个人与交流',
      personalDescription: '保留生活、交流与交换经历中的真实片段。',
      designTitle: '设计作品',
      designDescription: '以视觉作品记录表达能力与审美实践的形成。',
      read: '阅读全文',
      fallback: '打开记录查看完整内容。',
      help: '左右滑动或使用箭头浏览，点按图片放大。桌面端可暂停或恢复自动播放。',
      previous: '上一张', next: '下一张', play: '播放', pause: '暂停',
      close: '关闭'
    },
    'chinese-traditional': {
      title: '動態',
      eyebrow: '動態',
      value: '記錄正在發生的學習、生活與作品，讓文字和影像共同保存變化，而不是只留下最後的結果。',
      note: '影像集中保存現場與質感，文字保留思考與方法；兩者共同構成持續更新的個人時間流。',
      imagesLink: '圖片動態',
      documentsLink: '文檔動態',
      loading: '正在載入動態…',
      error: '動態載入失敗。',
      imagesTitle: '影像動態',
      imagesDescription: '活動、個人交流與平面設計作品集中呈現，以連續影像軌道保留不同階段的現場。',
      activitiesTitle: '活動與階段現場',
      activitiesDescription: '專案、交流與階段性經歷的現場記錄。',
      documentsTitle: '文字記錄',
      documentsDescription: '專案複盤、學習筆記與階段性思考。',
      personalTitle: '個人與交流',
      personalDescription: '保留生活、交流與交換經歷中的真實片段。',
      designTitle: '設計作品',
      designDescription: '以視覺作品記錄表達能力與審美實踐的形成。',
      read: '閱讀全文',
      fallback: '開啟記錄查看完整內容。',
      help: '左右滑動或使用箭頭瀏覽，點按圖片放大。桌面端可暫停或恢復自動播放。',
      previous: '上一張', next: '下一張', play: '播放', pause: '暫停',
      close: '關閉'
    },
    en: {
      title: 'Updates',
      eyebrow: 'Updates',
      value: 'Record learning, life, and work while they are happening, so words and images preserve change instead of only the final result.',
      note: 'Images preserve place and texture together; writing retains reasoning and method. Both form a continuously updated personal timeline.',
      imagesLink: 'Image updates',
      documentsLink: 'Written updates',
      loading: 'Loading updates…',
      error: 'Updates failed to load.',
      imagesTitle: 'Image Updates',
      imagesDescription: 'Activities, personal exchanges, and design work are gathered into continuous visual tracks that preserve each stage.',
      activitiesTitle: 'Activities & Milestones',
      activitiesDescription: 'On-site records of projects, exchanges, and formative stages.',
      documentsTitle: 'Written Records',
      documentsDescription: 'Project reviews, learning notes, and periodic reflections.',
      personalTitle: 'Personal & Exchange',
      personalDescription: 'Authentic fragments from life, communication, and exchange experiences.',
      designTitle: 'Design Work',
      designDescription: 'Visual records of how communication and design practice developed.',
      read: 'Read record',
      fallback: 'Open the record to read the complete entry.',
      help: 'Swipe or use the arrows to browse. Select an image to enlarge it. On desktop, you can pause or resume autoplay.',
      previous: 'Previous image', next: 'Next image', play: 'Play', pause: 'Pause',
      close: 'Close'
    }
  };

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const esc = (value) => ArchiveChrome.escapeHtml(value);

  function setState(message, isError = false) {
    const state = $('#updates-state');
    state.textContent = message;
    state.classList.toggle('is-error', isError);
  }

  function stripFrontMatter(markdown) {
    return String(markdown || '').replace(/^---\s*\r?\n[\s\S]*?\r?\n---\s*\r?\n?/, '');
  }

  function plainExcerptText(value) {
    return String(value || '')
      .replace(/<!--[\s\S]*?-->/g, ' ')
      .replace(/<(script|style|template)\b[^>]*>[\s\S]*?<\/\1>/gi, ' ')
      .replace(/<figure\b[^>]*>[\s\S]*?<\/figure>/gi, ' ')
      .replace(/<br\s*\/?\s*>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;|&#160;/gi, ' ')
      .replace(/&amp;/gi, '&')
      .replace(/&lt;/gi, '<')
      .replace(/&gt;/gi, '>')
      .replace(/&quot;|&#34;/gi, '"')
      .replace(/&#39;|&apos;/gi, "'")
      .replace(/<[^>]+>/g, ' ')
      .replace(/\\([\[\]().])/g, '$1')
      .replace(/\[\d+\]/g, ' ')
      .replace(/```[\s\S]*?```/g, ' ')
      .replace(/~~~[\s\S]*?~~~/g, ' ')
      .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
      .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
      .replace(/^#{1,6}\s+/gm, '')
      .replace(/^[-*>+]\s+/gm, '')
      .replace(/^\d+[.)]\s+/gm, '')
      .replace(/[*_`~]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function excerpt(markdown, fallback) {
    const body = stripFrontMatter(markdown);
    const lede = body.match(/<p\b[^>]*class=(["'])[^"']*\bpost-lede\b[^"']*\1[^>]*>([\s\S]*?)<\/p>/i);
    const source = lede ? lede[2] : body;
    return plainExcerptText(source).slice(0, 170) || fallback;
  }

  function normalizePostPath(value) {
    let path = String(value || '').trim();
    if (!path) return '';
    const language = ArchiveChrome.language;
    if (!path.includes('/')) return `posts/${language}/${path}`;
    if (path.startsWith('posts/')) {
      const segments = path.split('/');
      if (segments.length === 2) return `posts/${language}/${segments[1]}`;
      if (!LANGUAGES.includes(segments[1])) return `posts/${language}/${segments.slice(1).join('/')}`;
    }
    return path;
  }

  async function enrichPost(post, fallback) {
    const file = normalizePostPath(post.file);
    try {
      const response = await fetch(encodeURI(file), { cache: 'no-cache' });
      if (!response.ok) return { ...post, file, excerpt: fallback };
      return { ...post, file, excerpt: excerpt(await response.text(), fallback) };
    } catch {
      return { ...post, file, excerpt: fallback };
    }
  }

  function imageUrl(directory, file) {
    return `${directory}${encodeURIComponent(String(file))}`;
  }

  function mediaRow(collection, copy) {
    const id = `media-${collection.id}`;
    const items = collection.items.map(({ src, caption }) =>
      `<button type="button" class="media-item${collection.design ? ' is-design' : ''}" data-media-src="${esc(src)}" data-media-caption="${esc(caption)}"><img src="${esc(src)}" alt="${esc(caption)}" loading="lazy" decoding="async" draggable="false"></button>`
    ).join('');
    return `
      <section class="media-row">
        <header class="media-row-header">
          <div>
            <h3 id="${id}-title">${esc(collection.title)}</h3>
            <p>${esc(collection.description)}</p>
          </div>
          <div class="media-controls" role="group" aria-label="${esc(collection.title)}" hidden>
            <button type="button" data-media-prev aria-label="${esc(copy.previous)}" aria-controls="${id}">‹</button>
            <button type="button" data-media-play aria-label="${esc(copy.pause)}" aria-controls="${id}" hidden>Ⅱ</button>
            <button type="button" data-media-next aria-label="${esc(copy.next)}" aria-controls="${id}">›</button>
          </div>
        </header>
        <div class="media-viewport" id="${id}" role="group" tabindex="0" aria-labelledby="${id}-title">
          <div class="media-track"><div class="media-sequence">${items}</div></div>
        </div>
      </section>`;
  }

  function mediaArchiveBlock(collections, copy) {
    if (!collections.length) return '';
    return `
      <section class="media-archive-section" id="images">
        <header class="media-archive-header">
          <div>
            <p class="section-label">IMAGE STREAM</p>
            <h2>${esc(copy.imagesTitle)}</h2>
          </div>
          <p>${esc(copy.imagesDescription)}</p>
        </header>
        <div class="media-rows">${collections.map((collection) => mediaRow(collection, copy)).join('')}</div>
        <p class="media-help">${esc(copy.help)}</p>
      </section>`;
  }

  function initTrack(viewport, copy) {
    const row = viewport.closest('.media-row');
    const controls = $('.media-controls', row);
    const previous = $('[data-media-prev]', controls);
    const next = $('[data-media-next]', controls);
    const play = $('[data-media-play]', controls);
    const track = $('.media-track', viewport);
    const sequence = $('.media-sequence', track);
    const dialog = $('#media-dialog');
    const cards = [...sequence.children];
    const desktop = matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

    let clones = [];
    let span = 0;
    let frameId = 0;
    let lastFrame;
    let subpixel = 0;
    let visible = false;
    let paused = false;
    let focused = false;
    let drag = null;
    let suppressClick = false;

    function normalizePosition() {
      if (!span) return;
      const current = viewport.scrollLeft;
      if (current < span - 1) viewport.scrollLeft = current + span;
      else if (current >= 2 * span - 1) viewport.scrollLeft = current - span;
    }

    function updateControls() {
      const remaining = viewport.scrollWidth - viewport.clientWidth;
      controls.hidden = remaining <= 1;
      previous.disabled = !span && viewport.scrollLeft <= 1;
      next.disabled = !span && viewport.scrollLeft >= remaining - 1;
      play.hidden = !span;
      play.textContent = paused ? '▶' : 'Ⅱ';
      play.setAttribute('aria-label', paused ? copy.play : copy.pause);
    }

    function syncAnimation() {
      const shouldMove = span && visible && !paused && !focused && !drag && !document.hidden && !dialog.open;
      if (shouldMove && !frameId) {
        lastFrame = undefined;
        frameId = requestAnimationFrame(animate);
      } else if (!shouldMove && frameId) {
        cancelAnimationFrame(frameId);
        frameId = 0;
        subpixel = 0;
      }
    }

    function animate(now) {
      if (lastFrame !== undefined) subpixel += Math.min(now - lastFrame, 50) * 0.022;
      lastFrame = now;
      const pixels = Math.floor(subpixel);
      if (pixels) {
        subpixel -= pixels;
        viewport.scrollLeft += pixels;
        normalizePosition();
      }
      frameId = requestAnimationFrame(animate);
    }

    function layout() {
      const previousSpan = span;
      const phase = previousSpan ? Math.max(0, (viewport.scrollLeft - previousSpan) / previousSpan) : 0;
      const width = sequence.getBoundingClientRect().width;
      const useLoop = desktop.matches && !reducedMotion.matches && width > viewport.clientWidth + 1;
      if (useLoop && !clones.length) {
        clones = [sequence.cloneNode(true), sequence.cloneNode(true)];
        for (const clone of clones) {
          clone.setAttribute('aria-hidden', 'true');
          for (const button of clone.children) button.tabIndex = -1;
        }
        sequence.before(clones[0]);
        sequence.after(clones[1]);
      } else if (!useLoop && clones.length) {
        for (const clone of clones) clone.remove();
        clones = [];
      }
      span = useLoop ? sequence.getBoundingClientRect().left - clones[0].getBoundingClientRect().left : 0;
      if (span !== previousSpan) {
        viewport.scrollLeft = span ? span * (1 + phase) : phase * width;
      }
      viewport.classList.toggle('is-looping', Boolean(span));
      updateControls();
      syncAnimation();
    }

    function pause(value) {
      paused = value;
      updateControls();
      syncAnimation();
    }

    function step(direction) {
      pause(true);
      normalizePosition();
      const distance = cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : viewport.clientWidth;
      viewport.scrollBy({ left: direction * distance, behavior: span || reducedMotion.matches ? 'auto' : 'smooth' });
      normalizePosition();
      updateControls();
    }

    previous.addEventListener('click', () => step(-1));
    next.addEventListener('click', () => step(1));
    play.addEventListener('click', () => pause(!paused));
    viewport.addEventListener('scroll', () => { if (!span) updateControls(); }, { passive: true });
    viewport.addEventListener('keydown', (event) => {
      if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      step(event.key === 'ArrowLeft' ? -1 : 1);
    });
    viewport.addEventListener('focusin', () => {
      focused = true;
      syncAnimation();
    });
    viewport.addEventListener('focusout', (event) => {
      focused = viewport.contains(event.relatedTarget);
      syncAnimation();
    });

    viewport.addEventListener('pointerdown', (event) => {
      if (event.pointerType !== 'mouse' || event.button !== 0) return;
      suppressClick = false;
      drag = { id: event.pointerId, x: event.clientX, left: viewport.scrollLeft, started: false };
      syncAnimation();
    });
    viewport.addEventListener('pointermove', (event) => {
      if (drag?.id !== event.pointerId) return;
      const distance = event.clientX - drag.x;
      if (!drag.started) {
        if (Math.abs(distance) < 7) return;
        drag.started = true;
        pause(true);
        viewport.classList.add('is-dragging');
        viewport.setPointerCapture(event.pointerId);
      }
      viewport.scrollLeft = drag.left - distance;
    });
    function finishDrag(event) {
      if (drag?.id !== event.pointerId) return;
      suppressClick = drag.started;
      drag = null;
      viewport.classList.remove('is-dragging');
      normalizePosition();
      syncAnimation();
    }
    viewport.addEventListener('pointerup', finishDrag);
    viewport.addEventListener('pointercancel', finishDrag);
    viewport.addEventListener('lostpointercapture', finishDrag);
    viewport.addEventListener('pointerleave', (event) => {
      if (!drag?.started) finishDrag(event);
    });
    viewport.addEventListener('click', (event) => {
      if (!suppressClick || event.detail === 0) return;
      suppressClick = false;
      event.preventDefault();
      event.stopPropagation();
    }, true);

    new ResizeObserver(layout).observe(viewport);
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncAnimation();
    }).observe(viewport);
    desktop.addEventListener('change', layout);
    reducedMotion.addEventListener('change', layout);
    document.addEventListener('visibilitychange', syncAnimation);
    dialog.addEventListener('close', syncAnimation);
    layout();
  }

  function initDialog() {
    const dialog = $('#media-dialog');
    const image = $('#media-dialog-image');
    const caption = $('#media-dialog-caption');

    $('#updates-stream').addEventListener('click', (event) => {
      const button = event.target.closest('[data-media-src]');
      if (!button) return;
      image.src = button.dataset.mediaSrc;
      image.alt = button.dataset.mediaCaption || '';
      caption.textContent = button.dataset.mediaCaption || '';
      dialog.showModal();
    });

    $('#media-dialog-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });
  }

  async function render(config) {
    const copy = COPY[ArchiveChrome.language];
    const posts = (Array.isArray(config.posts) ? config.posts : [])
      .filter((post) => post?.file)
      .sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
    const [enriched, portfolio] = await Promise.all([
      Promise.all(posts.map((post) => enrichPost(post, copy.fallback))),
      window.loadPortfolioUpdateCollections().catch((error) => {
        console.error('Portfolio media:', error);
        return [];
      })
    ]);

    const collections = [
      {
        id: 'activities',
        title: copy.activitiesTitle,
        description: copy.activitiesDescription,
        directory: 'static/assets/show/',
        files: config['show-images'] || []
      },
      {
        id: 'personal',
        title: copy.personalTitle,
        description: copy.personalDescription,
        directory: 'static/assets/person/',
        files: config['person-images'] || []
      },
      {
        id: 'design',
        title: copy.designTitle,
        description: copy.designDescription,
        directory: `static/assets/${encodeURIComponent('平面设计')}/`,
        files: config['design-images'] || [],
        design: true
      }
    ].filter((item) => item.files.length).map((collection) => ({
      ...collection,
      items: collection.files.map((file, index) => ({
        src: imageUrl(collection.directory, file),
        caption: `${collection.title} ${index + 1}`
      }))
    })).concat(portfolio);

    const documentBlock = `
      <section class="update-block documents-block" id="documents">
        <header class="update-block-header">
          <div>
            <p class="section-label">DOCUMENTS</p>
            <h2>${esc(copy.documentsTitle)}</h2>
          </div>
          <p class="update-block-description">${esc(copy.documentsDescription)}</p>
        </header>
        <div class="post-card-grid">
          ${enriched.map((post, index) => {
            const href = `post.html?lang=${encodeURIComponent(ArchiveChrome.language)}&f=${encodeURIComponent(post.file)}`;
            return `<a class="update-post-card" href="${esc(href)}"><time>${esc(post.date || '—')}</time><h3>${esc(post.title || post.file)}</h3><p>${esc(post.excerpt)}</p><span class="read-link">${esc(copy.read)} · ${String(index + 1).padStart(2, '0')} ↗</span></a>`;
          }).join('')}
        </div>
      </section>`;

    $('#updates-stream').innerHTML = `${documentBlock}${mediaArchiveBlock(collections, copy)}`;
    $$('.media-viewport').forEach((viewport) => initTrack(viewport, copy));
    initDialog();

    // The browser resolves the initial fragment before these sections exist.
    if (location.hash === '#images' || location.hash === '#documents') {
      $(location.hash)?.scrollIntoView();
    }
  }

  async function init() {
    const copy = COPY[ArchiveChrome.language];
    document.title = `${copy.title} · Li Yucheng`;
    $('#updates-eyebrow').textContent = copy.eyebrow;
    $('#updates-title').textContent = copy.title;
    $('#updates-value').textContent = copy.value;
    $('#updates-note').textContent = copy.note;
    $('#updates-images-link').textContent = copy.imagesLink;
    $('#updates-documents-link').textContent = copy.documentsLink;
    $('#media-dialog-close').setAttribute('aria-label', copy.close);
    setState(copy.loading);

    try {
      const response = await fetch(`contents/config.${ArchiveChrome.language}.yml`, { cache: 'no-cache' });
      if (!response.ok) throw new Error(`Config HTTP ${response.status}`);
      const config = jsyaml.load(await response.text()) || {};
      await render(config);
      setState('');
    } catch (error) {
      console.error(error);
      setState(copy.error, true);
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
