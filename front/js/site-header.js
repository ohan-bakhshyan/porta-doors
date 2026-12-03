/**
 * DOORS GALLERY — Shared Admin-Managed Site Header & Global Simplified Quote Modal
 * Used across all frontend pages (index.html, catalog.html, product.html, brand.html, page.html).
 */

import { store } from '../../shared/js/store.js';
import { Utils } from '../../shared/js/utils.js';

/**
 * Validates that Full Name contains at least two words separated by whitespace (e.g. "John Doe").
 */
export function validateTwoWordFullName(value) {
  const cleaned = (value || '').trim();
  const parts = cleaned.split(/\s+/).filter(Boolean);
  return parts.length >= 2 && parts.every(p => p.length >= 1);
}

/**
 * Basic HTML sanitizer for admin-managed static page rich content.
 * Strips script/iframe/object/embed tags and inline event handlers.
 */
export function sanitizePageHtml(rawHtml) {
  const wrapper = document.createElement('div');
  wrapper.innerHTML = rawHtml || '';
  wrapper.querySelectorAll('script, iframe, object, embed, form, style').forEach(el => el.remove());
  wrapper.querySelectorAll('*').forEach(el => {
    [...el.attributes].forEach(attr => {
      const name = attr.name.toLowerCase();
      const val = (attr.value || '').trim().toLowerCase();
      if (name.startsWith('on') || val.startsWith('javascript:')) {
        el.removeAttribute(attr.name);
      }
    });
  });
  return wrapper.innerHTML;
}

function getActivePageInfo() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  return {
    file: path,
    search: window.location.search || '',
    full: `${path}${window.location.search || ''}`
  };
}

export function renderSiteHeader() {
  const headerEl = document.getElementById('site-header');
  if (!headerEl) return;

  const settings = store.getSettings();
  const navItems = store.getHeaderNav().filter(item => item.visible !== false);
  const logoSrc = settings.logoUrl || '../shared/assets/logo-mark.png';
  const brandName = settings.companyName || 'DOORS GALLERY';
  const activeInfo = getActivePageInfo();

  const desktopLinksHtml = navItems.map(item => {
    const visibleChildren = (item.children || []).filter(c => c.visible !== false);
    const isCurrent = activeInfo.full === item.href || (item.href === activeInfo.file && !activeInfo.search);

    if (visibleChildren.length > 0) {
      return `
        <div class="relative group dg-nav-dropdown">
          <button type="button"
            onclick="toggleDesktopDropdown(this)"
            class="flex items-center gap-1 font-label text-[11px] font-medium uppercase tracking-[0.12em] ${isCurrent ? 'text-ink border-gold' : 'text-on-surface-variant border-transparent'} hover:text-gold-dark border-b-2 hover:border-gold py-1.5 transition-all whitespace-nowrap">
            <span>${Utils.escapeHtml(item.label)}</span>
            <span class="material-symbols-outlined text-[15px] leading-none transition-transform group-hover:rotate-180">expand_more</span>
          </button>
          <div class="dg-dropdown-panel hidden group-hover:block absolute left-0 top-full pt-1.5 z-50 min-w-[230px]">
            <div class="bg-white border border-hairline shadow-lg py-1.5">
              ${visibleChildren.map(child => `
                <a href="${Utils.escapeHtml(child.href || '#')}"
                   class="block px-4 py-2 text-[12px] font-body text-on-surface hover:bg-gold-tint hover:text-gold-dark transition-colors">
                  ${Utils.escapeHtml(child.label)}
                </a>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    }

    return `
      <a href="${Utils.escapeHtml(item.href || '#')}"
         class="font-label text-[11px] font-medium uppercase tracking-[0.12em] ${isCurrent ? 'text-ink font-semibold border-gold' : 'text-on-surface-variant border-transparent'} hover:text-gold-dark border-b-2 hover:border-gold py-1.5 transition-all whitespace-nowrap">
        ${Utils.escapeHtml(item.label)}
      </a>
    `;
  }).join('');

  const mobileLinksHtml = navItems.map((item, idx) => {
    const visibleChildren = (item.children || []).filter(c => c.visible !== false);
    if (visibleChildren.length > 0) {
      return `
        <div class="border border-hairline bg-surface-low">
          <button type="button"
            onclick="toggleMobileSubmenu('mob-sub-${idx}', this)"
            class="w-full px-3.5 py-2.5 flex items-center justify-between text-left font-label text-xs uppercase tracking-wider text-ink">
            <span>${Utils.escapeHtml(item.label)}</span>
            <span class="material-symbols-outlined text-[16px] text-secondary">expand_more</span>
          </button>
          <div id="mob-sub-${idx}" class="hidden border-t border-hairline bg-white divide-y divide-hairline">
            ${visibleChildren.map(child => `
              <a href="${Utils.escapeHtml(child.href || '#')}"
                 onclick="toggleMobileMenu(false)"
                 class="block px-4 py-2 text-xs text-on-surface-variant hover:text-gold-dark hover:bg-gold-tint">
                ${Utils.escapeHtml(child.label)}
              </a>
            `).join('')}
          </div>
        </div>
      `;
    }

    return `
      <a href="${Utils.escapeHtml(item.href || '#')}"
         onclick="toggleMobileMenu(false)"
         class="block px-3.5 py-2.5 bg-surface-low border border-hairline font-label text-xs uppercase tracking-wider text-ink hover:border-gold">
        ${Utils.escapeHtml(item.label)}
      </a>
    `;
  }).join('');

  headerEl.className = 'sticky top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-hairline shadow-[0_1px_4px_rgba(0,0,0,0.03)]';
  headerEl.innerHTML = `
    <div class="max-w-fhd mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-3">
      <!-- Brand Logo -->
      <a href="index.html" class="flex items-center gap-2.5 shrink-0 group">
        <img id="header-logo-img" src="${Utils.escapeHtml(logoSrc)}" alt="${Utils.escapeHtml(brandName)} Logo" class="h-8 sm:h-9 w-auto object-contain"/>
        <div class="flex flex-col">
          <span class="font-headline text-sm sm:text-[15px] font-semibold tracking-[0.14em] text-ink uppercase leading-none group-hover:text-gold-dark transition-colors" id="header-brand-title">${Utils.escapeHtml(brandName)}</span>
          <span class="text-[9px] font-label uppercase tracking-[0.18em] text-secondary mt-0.5 hidden xl:block">Premium Doors</span>
        </div>
      </a>

      <!-- Admin-Managed Desktop Navigation -->
      <nav class="hidden lg:flex items-center gap-4 xl:gap-5" aria-label="Primary Navigation">
        ${desktopLinksHtml}
      </nav>

      <!-- Right Actions: Request Quote (Popup) + Admin Gear + Mobile Hamburger -->
      <div class="flex items-center gap-2 sm:gap-2.5 shrink-0">
        <button type="button" onclick="openGlobalQuoteModal()"
          class="hidden sm:inline-flex items-center justify-center bg-ink text-gold-light border border-gold/50 hover:bg-gold hover:text-white font-label text-[10px] font-medium uppercase tracking-[0.16em] px-3.5 py-2 transition-colors whitespace-nowrap">
          Request Quote
        </button>

        <a href="../admin/index.html" title="Admin CMS"
          class="w-8 h-8 rounded-full border border-hairline bg-surface-low text-on-surface-variant hover:border-gold hover:text-gold-dark hidden sm:flex items-center justify-center transition-colors">
          <span class="material-symbols-outlined text-[16px]">tune</span>
        </a>

        <button type="button" onclick="toggleMobileMenu()"
          class="lg:hidden w-9 h-9 border border-hairline bg-white text-ink flex items-center justify-center hover:border-gold"
          aria-label="Toggle Menu">
          <span class="material-symbols-outlined text-[20px]" id="mobile-menu-icon">menu</span>
        </button>
      </div>
    </div>

    <!-- Mobile Navigation Drawer -->
    <div id="mobile-nav-drawer" class="hidden lg:hidden bg-white border-t border-hairline shadow-lg max-h-[80vh] overflow-y-auto">
      <div class="max-w-fhd mx-auto px-4 py-4 space-y-2">
        ${mobileLinksHtml}
        <div class="pt-3 border-t border-hairline flex items-center justify-between gap-2">
          <button type="button" onclick="toggleMobileMenu(false); openGlobalQuoteModal();"
            class="flex-1 text-center bg-ink text-gold-light py-2.5 text-xs font-label uppercase tracking-widest">
            Request Quote
          </button>
          <a href="../admin/index.html" class="px-3.5 py-2.5 border border-hairline text-xs font-label uppercase tracking-wider text-on-surface-variant">
            Admin
          </a>
        </div>
      </div>
    </div>
  `;
}

function ensureGlobalQuoteModal() {
  if (document.getElementById('global-quote-modal')) return;

  const modalHtml = `
    <div id="global-quote-modal" class="fixed inset-0 z-[120] hidden items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
      <div class="bg-white border border-hairline shadow-2xl w-full max-w-md overflow-hidden" role="dialog" aria-modal="true" aria-labelledby="gqm-title">
        <div class="px-5 py-4 bg-surface-low border-b border-hairline flex items-center justify-between">
          <div>
            <span class="font-label text-[10px] uppercase tracking-[0.2em] text-gold-dark font-semibold">Fast Estimation</span>
            <h3 id="gqm-title" class="font-headline text-base uppercase font-semibold text-ink">Request a Quote</h3>
          </div>
          <button type="button" onclick="closeGlobalQuoteModal()" class="w-8 h-8 border border-hairline bg-white text-secondary hover:text-ink flex items-center justify-center">
            <span class="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        <div class="p-5">
          <div id="gqm-context-box" class="hidden mb-4 p-3 bg-gold-tint border border-gold/40 text-xs text-ink"></div>

          <form id="global-quote-form" onsubmit="handleGlobalQuoteSubmit(event)" class="space-y-3.5" novalidate>
            <div>
              <label class="block font-label text-[10px] uppercase tracking-wider text-secondary mb-1">Full Name (Name & Surname) *</label>
              <input type="text" id="gqm-fullname" required placeholder="e.g. Alex Morgan"
                class="w-full bg-surface-low border border-hairline focus:border-gold focus:bg-white px-3 py-2.5 text-xs text-ink outline-none"/>
              <p id="gqm-fullname-error" class="hidden text-[11px] text-red-600 mt-1">Please enter both your first name and last name separated by a space.</p>
            </div>

            <div>
              <label class="block font-label text-[10px] uppercase tracking-wider text-secondary mb-1">Phone Number *</label>
              <input type="tel" id="gqm-phone" required placeholder="(310) 555-0199"
                class="w-full bg-surface-low border border-hairline focus:border-gold focus:bg-white px-3 py-2.5 text-xs text-ink outline-none"/>
            </div>

            <div>
              <label class="block font-label text-[10px] uppercase tracking-wider text-secondary mb-1">Email Address *</label>
              <input type="email" id="gqm-email" required placeholder="name@email.com"
                class="w-full bg-surface-low border border-hairline focus:border-gold focus:bg-white px-3 py-2.5 text-xs text-ink outline-none"/>
            </div>

            <p id="gqm-form-error" class="hidden text-[11px] text-red-600"></p>

            <button type="submit"
              class="w-full bg-ink text-gold-light border border-gold/60 hover:bg-gold hover:text-white py-3 font-label text-xs font-semibold uppercase tracking-[0.18em] transition-colors flex items-center justify-center gap-2">
              <span>Submit Quote Request</span>
              <span class="material-symbols-outlined text-[15px]">arrow_forward</span>
            </button>
          </form>

          <div id="gqm-success" class="hidden text-center py-4 space-y-3">
            <span class="material-symbols-outlined text-3xl text-gold-dark">verified</span>
            <div class="font-headline text-base uppercase text-ink font-semibold">Quote Request Received</div>
            <div id="gqm-order-ref" class="font-mono text-xs text-gold-dark font-semibold"></div>
            <p class="text-xs text-on-surface-variant">Thank you! Our team will reach out shortly via phone or email.</p>
            <button type="button" onclick="closeGlobalQuoteModal()"
              class="w-full bg-ink text-gold-light py-2.5 font-label text-[11px] uppercase tracking-widest">
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML('beforeend', modalHtml);

  const modal = document.getElementById('global-quote-modal');
  modal.addEventListener('click', (e) => {
    if (e.target === modal) window.closeGlobalQuoteModal();
  });
}

let activeQuoteContext = null;

window.openGlobalQuoteModal = function(context = null) {
  ensureGlobalQuoteModal();
  activeQuoteContext = context;

  const modal = document.getElementById('global-quote-modal');
  const form = document.getElementById('global-quote-form');
  const success = document.getElementById('gqm-success');
  const ctxBox = document.getElementById('gqm-context-box');
  const nameErr = document.getElementById('gqm-fullname-error');
  const formErr = document.getElementById('gqm-form-error');

  if (form) {
    form.reset();
    form.classList.remove('hidden');
  }
  if (success) success.classList.add('hidden');
  if (nameErr) nameErr.classList.add('hidden');
  if (formErr) formErr.classList.add('hidden');

  if (ctxBox) {
    if (context && context.summaryText) {
      ctxBox.innerHTML = `<strong class="font-label text-[10px] uppercase tracking-wider text-gold-dark block mb-0.5">Attached Context</strong>${Utils.escapeHtml(context.summaryText)}`;
      ctxBox.classList.remove('hidden');
    } else {
      ctxBox.classList.add('hidden');
    }
  }

  modal.classList.remove('hidden');
  modal.classList.add('flex');
  document.body.style.overflow = 'hidden';
};

window.closeGlobalQuoteModal = function() {
  const modal = document.getElementById('global-quote-modal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  document.body.style.overflow = '';
};

window.handleGlobalQuoteSubmit = function(event) {
  event.preventDefault();
  const fullNameEl = document.getElementById('gqm-fullname');
  const phoneEl = document.getElementById('gqm-phone');
  const emailEl = document.getElementById('gqm-email');
  const nameErr = document.getElementById('gqm-fullname-error');
  const formErr = document.getElementById('gqm-form-error');

  const fullName = (fullNameEl?.value || '').trim();
  const phone = (phoneEl?.value || '').trim();
  const email = (emailEl?.value || '').trim();

  nameErr.classList.add('hidden');
  formErr.classList.add('hidden');

  if (!validateTwoWordFullName(fullName)) {
    nameErr.classList.remove('hidden');
    fullNameEl.focus();
    return;
  }

  if (!phone || !email || !email.includes('@')) {
    formErr.textContent = 'Please provide a valid phone number and email address.';
    formErr.classList.remove('hidden');
    return;
  }

  const pageTitle = document.title || 'Doors Gallery';
  const pageUrl = window.location.pathname.split('/').pop() + window.location.search;

  const saved = store.submitInquiry({
    requestType: activeQuoteContext?.requestType || 'quick_quote',
    sourcePage: activeQuoteContext?.sourcePage || pageTitle,
    contactName: fullName,
    contactPhone: phone,
    contactEmail: email,
    items: activeQuoteContext?.items || [],
    totalEstimate: activeQuoteContext?.totalEstimate || 0,
    additionalInfo: {
      source: activeQuoteContext?.sourcePage || `Header Quote Popup (${pageUrl})`,
      pageUrl,
      ...(activeQuoteContext?.additionalInfo || {})
    }
  });

  document.getElementById('global-quote-form').classList.add('hidden');
  document.getElementById('gqm-order-ref').textContent = `Reference: #${saved.id}`;
  document.getElementById('gqm-success').classList.remove('hidden');
};

window.toggleMobileMenu = function(forceState) {
  const drawer = document.getElementById('mobile-nav-drawer');
  const icon = document.getElementById('mobile-menu-icon');
  if (!drawer) return;
  const shouldOpen = forceState !== undefined ? forceState : drawer.classList.contains('hidden');
  if (shouldOpen) {
    drawer.classList.remove('hidden');
    if (icon) icon.textContent = 'close';
  } else {
    drawer.classList.add('hidden');
    if (icon) icon.textContent = 'menu';
  }
};

window.toggleMobileSubmenu = function(id, btn) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.toggle('hidden');
  const icon = btn?.querySelector('.material-symbols-outlined');
  if (icon) {
    icon.textContent = el.classList.contains('hidden') ? 'expand_more' : 'expand_less';
  }
};

window.toggleDesktopDropdown = function(btn) {
  const parent = btn.closest('.dg-nav-dropdown');
  const panel = parent?.querySelector('.dg-dropdown-panel');
  if (!panel) return;
  const isHidden = panel.classList.contains('hidden');
  document.querySelectorAll('.dg-dropdown-panel').forEach(p => p.classList.add('hidden'));
  if (isHidden) panel.classList.remove('hidden');
};

// Close open click-triggered dropdowns when clicking outside
document.addEventListener('click', (e) => {
  if (!e.target.closest('.dg-nav-dropdown')) {
    document.querySelectorAll('.dg-dropdown-panel').forEach(p => p.classList.add('hidden'));
  }
});

// Auto-initialize header & modal on DOMContentLoaded and store updates
export function initSiteHeader() {
  renderSiteHeader();
  ensureGlobalQuoteModal();
}

document.addEventListener('DOMContentLoaded', () => {
  initSiteHeader();
});

window.addEventListener('porta-store-updated', () => {
  renderSiteHeader();
});
