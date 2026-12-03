/**
 * DOORS GALLERY — Admin "How This Works" User Guide Pagination Controller
 * Self-contained vanilla JS with zero external dependencies.
 */

(function () {
  let TOTAL_PAGES = 16;
  let currentPage = 1;

  function clampPage(raw) {
    const num = Number.parseInt(raw, 10);
    if (Number.isNaN(num)) return 1;
    return Math.min(TOTAL_PAGES, Math.max(1, num));
  }

  function resolveInitialPage() {
    const params = new URLSearchParams(window.location.search);
    if (params.has('page')) {
      return clampPage(params.get('page'));
    }
    const hash = window.location.hash || '';
    const match = hash.match(/^#page-(\d+)$/i);
    if (match) {
      return clampPage(match[1]);
    }
    return 1;
  }

  function updateUrlHash(pageNum) {
    const targetHash = `#page-${pageNum}`;
    if (window.location.hash !== targetHash) {
      if (window.history && typeof window.history.replaceState === 'function') {
        window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}${targetHash}`);
      } else {
        window.location.hash = targetHash;
      }
    }
  }

  function setBoundaryState(btn, isDisabled) {
    if (!btn) return;
    btn.disabled = isDisabled;
    btn.setAttribute('aria-disabled', isDisabled ? 'true' : 'false');
  }

  function goToPage(pageNum, options = {}) {
    const { scroll = true, syncHash = true } = options;
    const target = clampPage(pageNum);
    currentPage = target;

    const pages = document.querySelectorAll('.guide-page[data-page]');
    let activeTitle = '';

    pages.forEach((section) => {
      const p = Number.parseInt(section.getAttribute('data-page'), 10);
      const isActive = p === target;
      section.hidden = !isActive;
      section.classList.toggle('is-active', isActive);
      if (isActive) {
        activeTitle = section.getAttribute('data-title') || '';
      }
    });

    // Update numbered pagination buttons
    document.querySelectorAll('.page-num-btn[data-page]').forEach((btn) => {
      const p = Number.parseInt(btn.getAttribute('data-page'), 10);
      const isActive = p === target;
      btn.classList.toggle('active', isActive);
      if (isActive) {
        btn.setAttribute('aria-current', 'page');
      } else {
        btn.removeAttribute('aria-current');
      }
    });

    // Update Chapter TOC items
    document.querySelectorAll('.toc-item[data-target-page]').forEach((item) => {
      const p = Number.parseInt(item.getAttribute('data-target-page'), 10);
      const isActive = p === target;
      item.classList.toggle('active', isActive);
      if (isActive) {
        item.setAttribute('aria-current', 'page');
      } else {
        item.removeAttribute('aria-current');
      }
    });

    // Update readouts
    const readoutTop = document.getElementById('page-readout');
    const readoutTitle = document.getElementById('page-readout-title');
    const readoutBottom = document.getElementById('page-readout-bottom');
    if (readoutTop) readoutTop.textContent = `Page ${target} of ${TOTAL_PAGES}`;
    if (readoutTitle) readoutTitle.textContent = activeTitle;
    if (readoutBottom) readoutBottom.textContent = `Page ${target} of ${TOTAL_PAGES}`;

    // Update Prev/Next boundary disabled states
    setBoundaryState(document.getElementById('btn-prev-top'), target <= 1);
    setBoundaryState(document.getElementById('btn-prev-bottom'), target <= 1);
    setBoundaryState(document.getElementById('btn-next-top'), target >= TOTAL_PAGES);
    setBoundaryState(document.getElementById('btn-next-bottom'), target >= TOTAL_PAGES);

    if (syncHash) {
      updateUrlHash(target);
    }

    if (scroll) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function buildNumberedButtons() {
    const container = document.getElementById('page-numbers-bar');
    if (!container) return;
    container.innerHTML = '';

    for (let i = 1; i <= TOTAL_PAGES; i += 1) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'page-num-btn';
      btn.setAttribute('data-page', String(i));
      btn.setAttribute('aria-label', `Go to page ${i}`);
      btn.textContent = String(i);
      btn.addEventListener('click', () => goToPage(i));
      container.appendChild(btn);
    }
  }

  function initTocNavigation() {
    document.querySelectorAll('.toc-item[data-target-page]').forEach((item) => {
      item.addEventListener('click', () => {
        const target = Number.parseInt(item.getAttribute('data-target-page'), 10);
        goToPage(target);

        // Collapse mobile TOC after choosing a chapter
        const tocBody = document.getElementById('toc-nav-body');
        const tocToggle = document.getElementById('toc-toggle-btn');
        if (window.innerWidth <= 960 && tocBody && tocToggle) {
          tocBody.classList.add('is-collapsed-mobile');
          tocToggle.setAttribute('aria-expanded', 'false');
        }
      });
    });

    const tocToggle = document.getElementById('toc-toggle-btn');
    const tocBody = document.getElementById('toc-nav-body');
    if (tocToggle && tocBody) {
      tocToggle.addEventListener('click', () => {
        const collapsed = tocBody.classList.toggle('is-collapsed-mobile');
        tocToggle.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
      });
    }
  }

  function initPrevNextButtons() {
    const prevTop = document.getElementById('btn-prev-top');
    const nextTop = document.getElementById('btn-next-top');
    const prevBottom = document.getElementById('btn-prev-bottom');
    const nextBottom = document.getElementById('btn-next-bottom');

    [prevTop, prevBottom].forEach((btn) => {
      if (btn) btn.addEventListener('click', () => {
        if (currentPage > 1) goToPage(currentPage - 1);
      });
    });

    [nextTop, nextBottom].forEach((btn) => {
      if (btn) btn.addEventListener('click', () => {
        if (currentPage < TOTAL_PAGES) goToPage(currentPage + 1);
      });
    });
  }

  function initKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
      const active = document.activeElement;
      const tag = active ? active.tagName.toUpperCase() : '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (active && active.isContentEditable)) {
        return;
      }
      if (e.altKey || e.ctrlKey || e.metaKey) return;

      if (e.key === 'ArrowRight') {
        if (currentPage < TOTAL_PAGES) {
          e.preventDefault();
          goToPage(currentPage + 1);
        }
      } else if (e.key === 'ArrowLeft') {
        if (currentPage > 1) {
          e.preventDefault();
          goToPage(currentPage - 1);
        }
      }
    });
  }

  function initHashSync() {
    window.addEventListener('hashchange', () => {
      const match = (window.location.hash || '').match(/^#page-(\d+)$/i);
      if (match) {
        const p = clampPage(match[1]);
        if (p !== currentPage) {
          goToPage(p, { scroll: true, syncHash: false });
        }
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    const detected = document.querySelectorAll('.guide-page[data-page]').length;
    if (detected > 0) TOTAL_PAGES = detected;
    buildNumberedButtons();
    initTocNavigation();
    initPrevNextButtons();
    initKeyboardNavigation();
    initHashSync();

    const initial = resolveInitialPage();
    goToPage(initial, { scroll: false, syncHash: true });
  });
})();
