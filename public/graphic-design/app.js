(() => {
  const PAGE_W = 594;
  const PAGE_H = 840;

  // Complete Linear Story Sequence across every part of the case file
  const STORY_ORDER = [
    { id: 'page1', short: 'Personal', title: 'Personal File - 1st page', group: 'Case Cover' },
    { id: 'page2', short: 'Map', title: 'Investigation Area', group: 'Case Cover' },
    { id: 'uiux', short: 'UI/UX', title: 'UI/UX Evidences', group: 'UI/UX Designs' },
    { id: 'aadithya1', short: 'Aadithya', title: 'Aadithya (Details)', group: 'UI/UX Designs' },
    { id: 'aadithya2', short: 'Palette', title: 'Aadithya (Color Palette)', group: 'UI/UX Designs' },
    { id: 'journal', short: 'Journal', title: 'Our Secret (Journal)', group: 'UI/UX Designs' },
    { id: 'portfolio', short: 'Portfolio', title: 'Portfolio (Details)', group: 'UI/UX Designs' },
    { id: 'product', short: 'Product', title: 'Product Design Evidences', group: 'Product Design' },
    { id: 'tshirt', short: 'T-Shirt', title: 'T-Shirt Design', group: 'Product Design' },
    { id: 'keychain', short: 'Keychain', title: 'Keychain Design', group: 'Product Design' },
    { id: 'marketing', short: 'Marketing', title: 'Digital Market Evidences', group: 'Digital Marketing' },
    { id: 'mkt-mockup', short: 'Mockup', title: 'Shree Anu — Product Mockup', group: 'Digital Marketing' },
    { id: 'mkt-announcement', short: 'Announce', title: 'Shree Anu — Announcement', group: 'Digital Marketing' },
    { id: 'mkt-story', short: 'Story', title: 'Shree Anu — Customer Story', group: 'Digital Marketing' },
    { id: 'emerald', short: 'Emerald', title: 'Emerald Brand Campaign', group: 'Digital Marketing' },
    { id: 'artwork', short: 'Artwork', title: 'Digital Artwork Evidences', group: 'Digital Artwork' },
    { id: 'idcard', short: 'ID Card', title: 'Personal Card', group: 'Digital Artwork' },
    { id: 'poster', short: 'Poster', title: 'OCAI Awards Poster', group: 'Digital Artwork' },
    { id: 'logos', short: 'Artwork 2', title: 'Digital Artwork Part - 2', group: 'Digital Artwork Part - 2' },
    { id: 'logo-emerald', short: 'Emerald', title: 'Emerald (Logo Design)', group: 'Digital Artwork Part - 2' },
    { id: 'logo-vlv', short: 'VLV', title: 'VLV (Logo Design)', group: 'Digital Artwork Part - 2' },
    { id: 'end', short: 'End', title: 'End of the Case', group: 'Conclusion' },
  ];

  const STORY_INDEX = Object.fromEntries(STORY_ORDER.map((item, idx) => [item.id, idx]));

  const ENLARGE_ITEMS = {
    aadithya: { src: 'assets/aadithya-hero.png', alt: 'Aadithya Automation & Security Systems website' },
    journal: { src: 'assets/journal-spread.png', alt: 'Our Secret digital journal spread' },
    portfolio: { src: 'assets/portfolio-full.png', alt: 'Shri Lakshmi personal portfolio full view', tall: true },
    tshirt: { src: 'assets/tshirt-full.png', alt: 'Fighting battles NO ONE SEES T-shirt design' },
    keychain: { src: 'assets/keychain-full.png', alt: 'Acrylic chibi keychain design' },
    anxious: { src: 'assets/anxious-woman.png', alt: 'Digital Artwork illustration' },
    'logo-emerald': { src: 'assets/logo-emerald.png', alt: 'Emerald luxury bag brand logo' },
    'logo-vlv': { src: 'assets/logo-vlv.png', alt: 'VLV restaurant logo' },
  };

  const shell = document.getElementById('app-shell');
  const sidebar = document.getElementById('index-sidebar');
  const sidebarBackdrop = document.getElementById('sidebar-backdrop');
  const btnToggleSidebar = document.getElementById('btn-toggle-sidebar');
  const btnCloseSidebar = document.getElementById('btn-close-sidebar');
  const indexNav = document.getElementById('index-nav');
  const storyTrack = document.getElementById('story-track');
  const deskViewport = document.getElementById('desk-viewport');
  const scaler = document.getElementById('stage-scaler');
  const caseStage = document.getElementById('case-stage');

  const breadcrumb = document.getElementById('hud-breadcrumb');
  const stepCounter = document.getElementById('step-counter');
  const btnPrevHud = document.getElementById('btn-prev-hud');
  const btnNextHud = document.getElementById('btn-next-hud');
  const btnRestart = document.getElementById('btn-restart');

  const screens = new Map(
    Array.from(document.querySelectorAll('.screen')).map((el) => [el.dataset.screen, el])
  );

  const lightbox = document.getElementById('lightbox');
  const lightboxWrap = document.getElementById('lightbox-media-wrap');
  const toastEl = document.getElementById('toast');
  const idcardLoader = document.getElementById('idcard-loader');
  const idcardGif = document.getElementById('idcard-gif');

  let currentScreen = null;
  let toastTimer = null;
  let hotspotTimer = null;
  let fastSwipeTimer = null;
  let idcardToken = 0;
  let currentScale = 1;
  let lastSwipeAt = 0;
  const visitedSet = new Set(['page1']);

  function isMobileLayout() {
    return window.innerWidth <= 960;
  }

  function setSidebarOpen(open) {
    shell.classList.toggle('sidebar-collapsed', !open);
    btnToggleSidebar.setAttribute('aria-expanded', String(open));
    sidebarBackdrop.hidden = !(open && isMobileLayout());
  }

  const DETAIL_TEMPLATE_IDS = new Set([
    'aadithya1',
    'journal',
    'portfolio',
    'tshirt',
    'keychain',
    'logo-emerald',
    'logo-vlv',
  ]);

  function initHandwritingReveal() {
    DETAIL_TEMPLATE_IDS.forEach((id) => {
      const screenEl = screens.get(id);
      if (!screenEl) return;
      screenEl.classList.add('screen-detail-anim');

      const lines = screenEl.querySelectorAll('.details-list p, .caption-note');
      lines.forEach((p, idx) => {
        p.classList.add('ink-line');
        p.style.setProperty('--line-delay', `${80 + idx * 85}ms`);
      });

      const body = screenEl.querySelector('.body-copy');
      if (body && !body.dataset.inkPrepared) {
        body.dataset.inkPrepared = 'true';
        const rawText = body.textContent.replace(/\s+/g, ' ').trim();
        body.textContent = '';
        const words = rawText.split(' ');
        words.forEach((word, wIdx) => {
          const span = document.createElement('span');
          span.className = 'ink-word';
          span.textContent = word;
          span.style.setProperty('--word-delay', `${240 + wIdx * 18}ms`);
          body.appendChild(span);
          if (wIdx < words.length - 1) {
            body.appendChild(document.createTextNode(' '));
          }
        });
      }
    });
  }

  function initSidebarAndChart() {
    let lastGroup = '';
    STORY_ORDER.forEach((step, idx) => {
      if (step.group !== lastGroup) {
        lastGroup = step.group;
        const grp = document.createElement('div');
        grp.className = 'index-group-label';
        grp.textContent = step.group;
        indexNav.appendChild(grp);
      }

      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'index-item';
      item.dataset.nav = step.id;
      item.innerHTML = `<span class="index-num">${idx + 1}</span><span class="index-text">${step.title}</span>`;
      indexNav.appendChild(item);

      if (idx > 0) {
        const edge = document.createElement('span');
        edge.className = 'story-edge';
        edge.dataset.edgeAfter = String(idx - 1);
        storyTrack.appendChild(edge);
      }

      const node = document.createElement('button');
      node.type = 'button';
      node.className = 'story-node';
      node.dataset.nav = step.id;
      node.title = `${idx + 1}. ${step.title}`;
      node.innerHTML = `<span class="story-dot">${idx + 1}</span><span class="story-node-label">${step.short}</span>`;
      storyTrack.appendChild(node);
    });
  }

  function updateScale() {
    const rect = deskViewport.getBoundingClientRect();
    const pad = window.innerWidth <= 560 ? 12 : 24;
    const availW = Math.max(200, rect.width - pad);
    const availH = Math.max(200, rect.height - pad);
    const scale = Math.min(availW / PAGE_W, availH / PAGE_H);
    currentScale = scale;
    if ('zoom' in scaler.style) {
      scaler.style.zoom = scale.toFixed(4);
      scaler.style.transform = 'none';
    } else {
      scaler.style.transform = `scale(${scale.toFixed(4)})`;
    }
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 1900);
  }

  function triggerHotspotHints() {
    caseStage.classList.remove('show-hotspots');
    void caseStage.offsetWidth; // restart CSS pulse cleanly
    caseStage.classList.add('show-hotspots');
    clearTimeout(hotspotTimer);
    hotspotTimer = setTimeout(() => {
      caseStage.classList.remove('show-hotspots');
    }, 2600);
    showToast('Clickable areas highlighted');
  }

  function syncNavUI(targetId) {
    const idx = STORY_INDEX[targetId] ?? 0;
    const total = STORY_ORDER.length;
    visitedSet.add(targetId);

    breadcrumb.textContent = STORY_ORDER[idx].title;
    stepCounter.textContent = `${idx + 1} / ${total}`;
    btnPrevHud.disabled = idx === 0;
    btnNextHud.disabled = idx === total - 1;

    indexNav.querySelectorAll('.index-item').forEach((el) => {
      el.classList.toggle('is-active', el.dataset.nav === targetId);
    });

    storyTrack.querySelectorAll('.story-node').forEach((el, nIdx) => {
      el.classList.toggle('is-active', el.dataset.nav === targetId);
      el.classList.toggle('is-visited', visitedSet.has(el.dataset.nav) && nIdx !== idx);
      if (el.dataset.nav === targetId) {
        el.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    });

    storyTrack.querySelectorAll('.story-edge').forEach((edge, eIdx) => {
      edge.classList.toggle('is-visited', eIdx < idx);
    });
  }

  function loadIdCardExhibit() {
    if (!idcardLoader || !idcardGif) return;
    const token = ++idcardToken;
    idcardLoader.hidden = false;
    idcardGif.hidden = true;
    idcardGif.classList.remove('is-ready');
    if (typeof idcardGif.pause === 'function') {
      idcardGif.pause();
    }

    const minDelay = new Promise((resolve) => setTimeout(resolve, 1900));
    const mediaReady = new Promise((resolve) => {
      if (!idcardGif.getAttribute('src') && idcardGif.dataset.src) {
        idcardGif.addEventListener('canplaythrough', resolve, { once: true });
        idcardGif.addEventListener('loadeddata', resolve, { once: true });
        idcardGif.addEventListener('error', resolve, { once: true });
        idcardGif.src = idcardGif.dataset.src;
        idcardGif.load();
      } else if (idcardGif.readyState >= 3) {
        resolve();
      } else {
        idcardGif.addEventListener('canplaythrough', resolve, { once: true });
        idcardGif.addEventListener('loadeddata', resolve, { once: true });
        idcardGif.addEventListener('error', resolve, { once: true });
      }
    });

    Promise.all([minDelay, mediaReady]).then(() => {
      if (token !== idcardToken || currentScreen !== 'idcard') return;
      idcardLoader.hidden = true;
      idcardGif.hidden = false;
      idcardGif.classList.add('is-ready');
      if (typeof idcardGif.play === 'function') {
        idcardGif.currentTime = 0;
        idcardGif.play().catch(() => {});
      }
    });
  }

  function showScreen(targetId, { pushHash = true, direction, fastSwipe = false } = {}) {
    if (!screens.has(targetId)) targetId = 'page1';
    if (currentScreen === targetId) return;

    const prevIdx = currentScreen ? (STORY_INDEX[currentScreen] ?? 0) : 0;
    const nextIdx = STORY_INDEX[targetId] ?? 0;
    const dir = direction || (nextIdx >= prevIdx ? 'next' : 'prev');

    const prev = currentScreen ? screens.get(currentScreen) : null;
    const next = screens.get(targetId);

    caseStage.classList.remove('show-hotspots');
    clearTimeout(fastSwipeTimer);
    if (fastSwipe) {
      caseStage.classList.add('is-fast-swipe');
      fastSwipeTimer = setTimeout(() => caseStage.classList.remove('is-fast-swipe'), 220);
    } else {
      caseStage.classList.remove('is-fast-swipe');
    }

    if (prev) {
      const hadDragTransform = Boolean(prev.style.transform);
      if (hadDragTransform) {
        void prev.offsetWidth;
        prev.style.transition = '';
      }
      prev.dataset.leaveDir = dir;
      prev.classList.remove('is-active', 'is-writing');
      prev.classList.add('is-leaving');
      if (hadDragTransform) {
        void prev.offsetWidth;
        prev.style.transform = '';
        prev.style.opacity = '';
      }
      setTimeout(() => {
        prev.classList.remove('is-leaving');
        delete prev.dataset.leaveDir;
      }, fastSwipe ? 200 : 320);
    }

    next.classList.remove('is-writing');
    next.dataset.dir = dir;
    void next.offsetWidth;
    next.classList.add('is-active');
    if (next.classList.contains('screen-detail-anim')) {
      next.classList.add('is-writing');
    }
    currentScreen = targetId;

    syncNavUI(targetId);

    if (targetId === 'idcard') {
      loadIdCardExhibit();
    } else {
      idcardToken++;
      if (idcardGif && typeof idcardGif.pause === 'function') {
        idcardGif.pause();
      }
    }

    if (pushHash) {
      const nextHash = `#${targetId}`;
      if (window.location.hash !== nextHash) {
        history.pushState({ screen: targetId }, '', nextHash);
      }
    }

    if (isMobileLayout()) {
      setSidebarOpen(false);
    }
  }

  function goStep(delta, opts = {}) {
    const idx = STORY_INDEX[currentScreen] ?? 0;
    const targetIdx = idx + delta;
    if (targetIdx < 0 || targetIdx >= STORY_ORDER.length) return false;
    showScreen(STORY_ORDER[targetIdx].id, {
      direction: delta > 0 ? 'next' : 'prev',
      fastSwipe: Boolean(opts.fastSwipe),
    });
    return true;
  }

  function openEnlarge(key) {
    const item = ENLARGE_ITEMS[key];
    if (!item) return;

    lightboxWrap.innerHTML = '';
    lightboxWrap.classList.toggle('is-tall', Boolean(item.tall));

    const img = document.createElement('img');
    img.src = item.src;
    img.alt = item.alt;
    img.draggable = false;
    lightboxWrap.appendChild(img);

    lightbox.hidden = false;
  }

  function closeEnlarge() {
    if (lightbox.hidden) return;
    lightbox.hidden = true;
    lightboxWrap.innerHTML = '';
  }

  function parseRouteFromHash() {
    const raw = window.location.hash.replace(/^#/, '');
    if (!raw) return { screen: 'page1', enlarge: null };
    const [screen, enlarge] = raw.split('/');
    return {
      screen: screens.has(screen) ? screen : 'page1',
      enlarge: enlarge && ENLARGE_ITEMS[enlarge] ? enlarge : null,
    };
  }

  // Click delegation: buttons/links act normally; clicking non-interactive background highlights hotspots!
  document.addEventListener('click', (ev) => {
    const closeEl = ev.target.closest('[data-close-lightbox]');
    if (closeEl) {
      closeEnlarge();
      return;
    }

    const prevEl = ev.target.closest('[data-story-prev]');
    if (prevEl) {
      closeEnlarge();
      goStep(-1);
      return;
    }

    const nextEl = ev.target.closest('[data-story-next]');
    if (nextEl) {
      closeEnlarge();
      goStep(1);
      return;
    }

    const navEl = ev.target.closest('[data-nav]');
    if (navEl) {
      closeEnlarge();
      showScreen(navEl.dataset.nav);
      return;
    }

    const enlargeEl = ev.target.closest('[data-enlarge]');
    if (enlargeEl) {
      openEnlarge(enlargeEl.dataset.enlarge);
      return;
    }

    const copyEl = ev.target.closest('[data-copy]');
    if (copyEl) {
      const hex = copyEl.dataset.copy;
      if (navigator.clipboard) {
        navigator.clipboard.writeText(hex).then(() => showToast(`Copied ${hex}`)).catch(() => showToast(hex));
      } else {
        showToast(hex);
      }
      return;
    }

    // If user clicked inside the desk viewport / parchment stage on a non-interactive background spot:
    if (
      lightbox.hidden &&
      Date.now() - lastSwipeAt > 350 &&
      ev.target.closest('#desk-viewport') &&
      !ev.target.closest('a, button, .interactive-el')
    ) {
      triggerHotspotHints();
    }
  });

  // Mobile/touch interactive drag-follow + fast swipe animation to step next/prev
  function initTouchSwipe() {
    let startX = 0;
    let startY = 0;
    let startTime = 0;
    let tracking = false;
    let lockedHorizontal = false;
    let draggedScreen = null;

    const snapBack = (el) => {
      if (!el) return;
      el.style.transition = 'transform 0.15s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.15s ease';
      el.style.transform = '';
      el.style.opacity = '';
      setTimeout(() => {
        if (el.style.transition.includes('0.15s')) {
          el.style.transition = '';
        }
      }, 160);
    };

    const reset = () => {
      if (draggedScreen && draggedScreen.style.transform) {
        snapBack(draggedScreen);
      }
      tracking = false;
      lockedHorizontal = false;
      draggedScreen = null;
    };

    deskViewport.addEventListener(
      'touchstart',
      (ev) => {
        if (ev.touches.length !== 1 || !lightbox.hidden) {
          reset();
          return;
        }
        if (isMobileLayout() && !shell.classList.contains('sidebar-collapsed')) {
          reset();
          return;
        }
        if (window.visualViewport && window.visualViewport.scale > 1.05) {
          reset();
          return;
        }
        const touch = ev.touches[0];
        startX = touch.clientX;
        startY = touch.clientY;
        startTime = Date.now();
        tracking = true;
        lockedHorizontal = false;
        draggedScreen = screens.get(currentScreen) || null;
      },
      { passive: true }
    );

    deskViewport.addEventListener(
      'touchmove',
      (ev) => {
        if (!tracking || ev.touches.length !== 1 || !draggedScreen) return;
        const touch = ev.touches[0];
        const dx = touch.clientX - startX;
        const dy = touch.clientY - startY;

        if (!lockedHorizontal) {
          if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
          if (Math.abs(dx) <= Math.abs(dy) * 1.15) {
            reset();
            return;
          }
          lockedHorizontal = true;
        }

        const curIdx = STORY_INDEX[currentScreen] ?? 0;
        const atEdge = (curIdx === 0 && dx > 0) || (curIdx === STORY_ORDER.length - 1 && dx < 0);
        const stageDx = (dx / Math.max(0.35, currentScale)) * (atEdge ? 0.24 : 0.72);
        const clamped = Math.max(-130, Math.min(130, stageDx));

        draggedScreen.style.transition = 'none';
        draggedScreen.style.transform = `translateX(${clamped.toFixed(1)}px)`;
        draggedScreen.style.opacity = String(Math.max(0.7, 1 - Math.abs(clamped) / 420));
      },
      { passive: true }
    );

    deskViewport.addEventListener('touchcancel', reset, { passive: true });

    deskViewport.addEventListener(
      'touchend',
      (ev) => {
        if (!tracking || ev.changedTouches.length !== 1) {
          reset();
          return;
        }
        const el = draggedScreen;
        const touch = ev.changedTouches[0];
        const dx = touch.clientX - startX;
        const dy = touch.clientY - startY;
        const dt = Date.now() - startTime;
        const wasLocked = lockedHorizontal;

        tracking = false;
        lockedHorizontal = false;
        draggedScreen = null;

        const isFastFlick = dt <= 240 && Math.abs(dx) >= 24;
        const isSwipe = (Math.abs(dx) >= 40 || isFastFlick) && Math.abs(dx) > Math.abs(dy) * 1.25;

        if (!isSwipe) {
          if (wasLocked) snapBack(el);
          return;
        }

        lastSwipeAt = Date.now();
        const stepped = goStep(dx < 0 ? 1 : -1, { fastSwipe: true });
        if (!stepped && el) {
          snapBack(el);
        }
      },
      { passive: true }
    );
  }
  initTouchSwipe();

  btnToggleSidebar.addEventListener('click', () => {
    const currentlyCollapsed = shell.classList.contains('sidebar-collapsed');
    setSidebarOpen(currentlyCollapsed);
    setTimeout(updateScale, 260);
  });

  btnCloseSidebar.addEventListener('click', () => setSidebarOpen(false));
  sidebarBackdrop.addEventListener('click', () => setSidebarOpen(false));

  btnPrevHud.addEventListener('click', () => {
    closeEnlarge();
    goStep(-1);
  });

  btnNextHud.addEventListener('click', () => {
    closeEnlarge();
    goStep(1);
  });

  btnRestart.addEventListener('click', () => {
    closeEnlarge();
    showScreen('page1', { direction: 'prev' });
  });

  window.addEventListener('keydown', (ev) => {
    const tag = ev.target && ev.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || ev.target?.isContentEditable) {
      return;
    }

    if (ev.key === 'Escape') {
      if (!lightbox.hidden) {
        closeEnlarge();
      } else if (isMobileLayout() && !shell.classList.contains('sidebar-collapsed')) {
        setSidebarOpen(false);
      } else {
        goStep(-1);
      }
    } else if (ev.key === 'ArrowRight' && lightbox.hidden) {
      goStep(1);
    } else if (ev.key === 'ArrowLeft' && lightbox.hidden) {
      goStep(-1);
    } else if (/^[0-9]$/.test(ev.key) && !ev.metaKey && !ev.ctrlKey && !ev.altKey) {
      const idx = ev.key === '0' ? 9 : Number(ev.key) - 1;
      const target = STORY_ORDER[idx];
      if (target) {
        closeEnlarge();
        showScreen(target.id);
      }
    } else if ((ev.key === 'r' || ev.key === 'R') && !ev.metaKey && !ev.ctrlKey && !ev.altKey) {
      closeEnlarge();
      showScreen('page1', { direction: 'prev' });
    }
  });

  window.addEventListener('popstate', () => {
    const { screen, enlarge } = parseRouteFromHash();
    showScreen(screen, { pushHash: false });
    if (enlarge) openEnlarge(enlarge);
    else closeEnlarge();
  });

  if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(updateScale).observe(deskViewport);
  }
  window.addEventListener('resize', () => {
    if (isMobileLayout()) {
      setSidebarOpen(false);
    }
    updateScale();
  });

  initHandwritingReveal();
  initSidebarAndChart();
  setSidebarOpen(!isMobileLayout());
  updateScale();

  const initial = parseRouteFromHash();
  showScreen(initial.screen, { pushHash: false });
  if (initial.enlarge) openEnlarge(initial.enlarge);
})();
