/**
 * Progressive enhancement for the portal. Every page works without JavaScript;
 * this module adds the drawer menu, dropdowns, search, filters, lightbox,
 * the click-to-load map and the demonstration contact form.
 */

const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => root.querySelector<T & Element>(sel) as T | null;
const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => Array.from(root.querySelectorAll(sel)) as T[];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Header: scrolled state ---------------------------------------- */
function initHeader() {
  const header = $('[data-header]');
  if (!header) return;
  const update = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
  update();
  window.addEventListener('scroll', update, { passive: true });
}

/* ---------- Navigation: drawer + submenus ------------------------------------ */
function initNav() {
  const nav = $('[data-nav]');
  const openBtn = $<HTMLButtonElement>('[data-nav-open]');
  const closeBtn = $<HTMLButtonElement>('[data-nav-close]');
  const scrim = $('[data-nav-scrim]');
  if (!nav || !openBtn) return;

  const setOpen = (open: boolean) => {
    nav.classList.toggle('is-open', open);
    openBtn.setAttribute('aria-expanded', String(open));
    if (scrim) scrim.hidden = !open;
    document.documentElement.style.overflow = open ? 'hidden' : '';
    if (open) closeBtn?.focus();
    else openBtn.focus({ preventScroll: true });
  };
  openBtn.addEventListener('click', () => setOpen(true));
  closeBtn?.addEventListener('click', () => setOpen(false));
  scrim?.addEventListener('click', () => setOpen(false));
  nav.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) setOpen(false);
  });
  // Close the drawer when following an in-page link (e.g. council#departments).
  nav.addEventListener('click', (e) => {
    const link = (e.target as Element).closest('a');
    if (link && nav.classList.contains('is-open')) setOpen(false);
  });
  window.matchMedia('(min-width: 80rem)').addEventListener('change', (e) => {
    if (e.matches && nav.classList.contains('is-open')) setOpen(false);
  });

  const subs = $$('[data-sub]');
  const closeAll = (except?: Element) =>
    subs.forEach((s) => {
      if (s === except) return;
      s.classList.remove('is-open');
      $('[data-sub-toggle]', s)?.setAttribute('aria-expanded', 'false');
    });
  subs.forEach((sub) => {
    const toggle = $<HTMLButtonElement>('[data-sub-toggle]', sub)!;
    toggle.addEventListener('click', () => {
      const open = !sub.classList.contains('is-open');
      closeAll(sub);
      sub.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
    });
    sub.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && sub.classList.contains('is-open')) {
        e.stopPropagation();
        closeAll();
        toggle.focus();
      }
    });
    sub.addEventListener('focusout', (e) => {
      if (!sub.contains(e.relatedTarget as Node) && !nav.classList.contains('is-open')) closeAll();
    });
  });
  document.addEventListener('click', (e) => {
    if (!(e.target as Element).closest('[data-sub]')) closeAll();
  });
}

/* ---------- Search ------------------------------------------------------------ */
interface SearchEntry { type: string; title: string; text: string; url: string }

/** Folds Arabic letter variants and diacritics so «الإنارة» matches «الانارة». */
function normalize(s: string) {
  return s
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[ً-ٰٟـ]/g, '')
    .replace(/[آأإٱ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/[̀-ͯ]/g, '');
}
const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

function initSearch() {
  const dialog = $<HTMLDialogElement>('[data-search-dialog]');
  if (!dialog) return;
  const input = $<HTMLInputElement>('[data-search-input]', dialog)!;
  const status = $('[data-search-status]', dialog)!;
  const results = $('[data-search-results]', dialog)!;
  const suggest = $('[data-search-suggest]', dialog)!;
  const retry = $<HTMLButtonElement>('[data-search-retry]', dialog)!;
  const msg = (k: string) => status.dataset[`msg${k}`] ?? '';
  let index: (SearchEntry & { _n: string })[] | null = null;
  let loading: Promise<void> | null = null;

  const load = () => {
    if (index) return Promise.resolve();
    if (loading) return loading;
    status.textContent = msg('Loading');
    retry.hidden = true;
    loading = fetch(dialog.dataset.index!)
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.json() as Promise<SearchEntry[]>;
      })
      .then((data) => {
        index = data.map((d) => ({ ...d, _n: normalize(`${d.title} ${d.text} ${d.type}`) }));
        status.textContent = '';
        run();
      })
      .catch(() => {
        status.textContent = msg('Error');
        retry.hidden = false;
      })
      .finally(() => (loading = null));
    return loading;
  };

  const run = () => {
    const raw = input.value.trim();
    results.innerHTML = '';
    suggest.hidden = raw.length > 0;
    if (!index) return;
    if (raw.length < 2) {
      status.textContent = raw.length ? msg('Hint') : '';
      return;
    }
    const terms = normalize(raw).split(/\s+/).filter(Boolean);
    const hits = index
      .map((e) => {
        const nt = normalize(e.title);
        let score = 0;
        for (const t of terms) {
          if (!e._n.includes(t)) return null;
          score += nt.includes(t) ? 3 : 1;
        }
        return { e, score };
      })
      .filter((x): x is { e: SearchEntry & { _n: string }; score: number } => !!x)
      .sort((a, b) => b.score - a.score)
      .slice(0, 12);

    if (!hits.length) {
      status.textContent = msg('Empty');
      return;
    }
    status.textContent = `${hits.length.toLocaleString(document.documentElement.lang === 'ar' ? 'ar-SY' : 'en-GB')} ${msg('Count')}`;
    const highlight = (text: string) => {
      let html = escapeHtml(text);
      for (const t of raw.split(/\s+/).filter((x) => x.length > 1)) {
        const safe = escapeHtml(t).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        html = html.replace(new RegExp(`(${safe})`, 'gi'), '<mark>$1</mark>');
      }
      return html;
    };
    results.innerHTML = hits
      .map(({ e }) => {
        const snippet = e.text.length > 150 ? `${e.text.slice(0, 150)}…` : e.text;
        return `<li><a href="${escapeHtml(e.url)}"><span class="sr-type">${escapeHtml(e.type)}</span><span class="sr-title">${highlight(e.title)}</span>${snippet ? `<span class="sr-text">${highlight(snippet)}</span>` : ''}</a></li>`;
      })
      .join('');
  };

  const open = () => {
    if (!dialog.open) dialog.showModal();
    input.focus();
    load();
  };
  $$('[data-search-open]').forEach((b) => b.addEventListener('click', open));
  $('[data-search-close]', dialog)?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });
  retry.addEventListener('click', () => load());
  let timer = 0;
  input.addEventListener('input', () => {
    window.clearTimeout(timer);
    timer = window.setTimeout(run, 120);
  });
  $$('[data-search-chip]', dialog).forEach((chip) =>
    chip.addEventListener('click', () => {
      input.value = chip.textContent ?? '';
      input.focus();
      load().then(run);
    }),
  );
  $('[data-search-form]', dialog)?.addEventListener('submit', (e) => {
    e.preventDefault();
    const first = $<HTMLAnchorElement>('a', results);
    if (first) window.location.href = first.href;
  });
  document.addEventListener('keydown', (e) => {
    const target = e.target as HTMLElement;
    const typing = target.closest('input, textarea, select, [contenteditable="true"]');
    if (e.key === '/' && !typing && !dialog.open) {
      e.preventDefault();
      open();
    }
  });
}

/* ---------- Reveal on scroll -------------------------------------------------- */
function initReveal() {
  const items = $$('[data-reveal]');
  if (!items.length) return;
  if (reducedMotion || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  items.forEach((el) => io.observe(el));
}

/* ---------- Filters (news, projects) --------------------------------------- */
function initFilters() {
  $$('[data-filter-group]').forEach((group) => {
    const scope = group.closest('[data-filter-scope]') ?? document;
    const buttons = $$<HTMLButtonElement>('[data-filter]', group);
    const items = $$('[data-filter-item]', scope);
    const empty = $('[data-filter-empty]', scope);
    const count = $('[data-filter-count]', scope);

    const apply = (value: string, updateHash = true) => {
      let shown = 0;
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === value)));
      items.forEach((item) => {
        const tags = (item.dataset.tags ?? '').split(' ');
        const visible = value === 'all' || tags.includes(value);
        item.hidden = !visible;
        if (visible) shown++;
      });
      if (empty) empty.hidden = shown > 0;
      if (count) count.textContent = shown.toLocaleString(document.documentElement.lang === 'ar' ? 'ar-SY' : 'en-GB');
      if (updateHash) history.replaceState(null, '', value === 'all' ? location.pathname : `#${value}`);
    };
    buttons.forEach((b) => b.addEventListener('click', () => apply(b.dataset.filter!)));
    const fromHash = location.hash.slice(1);
    if (fromHash && buttons.some((b) => b.dataset.filter === fromHash)) {
      apply(fromHash, false);
    }
  });
}

/* ---------- Lightbox gallery ---------------------------------------------- */
function initLightbox() {
  const dialog = $<HTMLDialogElement>('[data-lightbox-dialog]');
  if (!dialog) return;
  const stage = $('[data-lightbox-stage]', dialog)!;
  const caption = $('[data-lightbox-caption]', dialog)!;
  const counter = $('[data-lightbox-counter]', dialog)!;
  const triggers = $$<HTMLButtonElement>('[data-lightbox-item]');
  let current = 0;

  const show = (i: number) => {
    current = (i + triggers.length) % triggers.length;
    const t = triggers[current];
    const media = t.querySelector('.photo');
    stage.innerHTML = '';
    if (media) {
      const clone = media.cloneNode(true) as HTMLElement;
      const img = clone.querySelector('img');
      if (img) {
        img.loading = 'eager';
        img.sizes = '90vw';
      }
      stage.append(clone);
    }
    caption.textContent = t.dataset.caption ?? '';
    const fmt = (n: number) => n.toLocaleString(document.documentElement.lang === 'ar' ? 'ar-SY' : 'en-GB');
    counter.textContent = `${fmt(current + 1)} / ${fmt(triggers.length)}`;
  };
  triggers.forEach((t, i) =>
    t.addEventListener('click', () => {
      show(i);
      dialog.showModal();
    }),
  );
  const rtl = document.documentElement.dir === 'rtl';
  $('[data-lightbox-prev]', dialog)?.addEventListener('click', () => show(current - 1));
  $('[data-lightbox-next]', dialog)?.addEventListener('click', () => show(current + 1));
  $('[data-lightbox-close]', dialog)?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });
  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(current + (rtl ? 1 : -1));
    if (e.key === 'ArrowRight') show(current + (rtl ? -1 : 1));
  });
  dialog.addEventListener('close', () => triggers[current]?.focus());
}

/* ---------- Click-to-load map --------------------------------------------- */
function initMaps() {
  $$('[data-map]').forEach((wrap) => {
    const btn = $<HTMLButtonElement>('[data-map-load]', wrap);
    btn?.addEventListener('click', () => {
      const iframe = document.createElement('iframe');
      iframe.src = wrap.dataset.map!;
      iframe.title = wrap.dataset.mapTitle ?? '';
      iframe.loading = 'lazy';
      iframe.referrerPolicy = 'no-referrer';
      iframe.className = 'map__frame';
      wrap.querySelector('[data-map-placeholder]')?.replaceWith(iframe);
      wrap.classList.add('is-loaded');
    });
  });
}

/* ---------- Demonstration contact form ------------------------------------- */
function initDemoForms() {
  $$<HTMLFormElement>('[data-demo-form]').forEach((form) => {
    const result = $('[data-form-result]', form.parentElement!)!;
    const params = new URLSearchParams(location.search);
    const topic = params.get('topic');
    const select = $<HTMLSelectElement>('select[name="topic"]', form);
    if (topic && select && Array.from(select.options).some((o) => o.value === topic)) select.value = topic;

    const validateField = (field: HTMLElement) => {
      const control = $<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>('input, textarea, select', field);
      const error = $('.error', field);
      if (!control || !error) return true;
      const valid = control.checkValidity();
      field.toggleAttribute('data-invalid', !valid);
      control.setAttribute('aria-invalid', String(!valid));
      error.textContent = valid ? '' : control.validity.valueMissing ? (field.dataset.msgRequired ?? '') : (field.dataset.msgFormat ?? '');
      return valid;
    };
    $$('[data-field]', form).forEach((field) => {
      const control = $('input, textarea, select', field);
      control?.addEventListener('blur', () => validateField(field));
      control?.addEventListener('input', () => field.hasAttribute('data-invalid') && validateField(field));
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fields = $$('[data-field]', form);
      const allValid = fields.map(validateField).every(Boolean);
      if (!allValid) {
        const firstInvalid = $<HTMLElement>('[data-invalid] input, [data-invalid] textarea, [data-invalid] select', form);
        firstInvalid?.focus();
        return;
      }
      // Prototype: nothing is sent anywhere. Show what would happen instead.
      result.hidden = false;
      result.focus();
      form.reset();
    });
    $('[data-form-reset]', result.parentElement!)?.addEventListener('click', () => {
      result.hidden = true;
      $<HTMLInputElement>('input', form)?.focus();
    });
  });
}

/* ---------- Copy link ------------------------------------------------------ */
function initCopyLink() {
  $$<HTMLButtonElement>('[data-copy-link]').forEach((btn) => {
    const label = $('[data-copy-label]', btn);
    const original = label?.textContent ?? '';
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(location.href);
        if (label) label.textContent = btn.dataset.copied ?? original;
      } catch {
        if (label) label.textContent = btn.dataset.failed ?? original;
      }
      window.setTimeout(() => label && (label.textContent = original), 2200);
    });
  });
}

// Each feature is isolated so one failure never blocks the others (e.g. reveals stay visible).
for (const init of [initReveal, initHeader, initNav, initSearch, initFilters, initLightbox, initMaps, initDemoForms, initCopyLink]) {
  try {
    init();
  } catch (err) {
    console.error(`[portal] ${init.name} failed`, err);
    if (init === initReveal) document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-visible'));
  }
}
