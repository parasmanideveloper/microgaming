// Resolve the saved choice in the head, before any page content is painted.
(() => {
  'use strict';
  const root = document.documentElement;
  const key = 'microgaming.theme';
  const scheme = window.matchMedia('(prefers-color-scheme: dark)');
  const bar = document.querySelector('meta[name="theme-color"]');
  const modes = ['system', 'light', 'dark'];
  let preference = readPreference();
  let refreshPicker;

  function readPreference() {
    try {
      const saved = localStorage.getItem(key);
      if (modes.includes(saved)) return saved;
    } catch {
      // Storage can be disabled. Keep this page's controls usable.
    }
    return 'system';
  }

  function apply() {
    const device = scheme.matches ? 'dark' : 'light';
    const theme = preference === 'system' ? device : preference;
    root.dataset.theme = theme;
    bar.content = theme === 'light' ? '#ffffff' : '#090b0e';
    if (refreshPicker) refreshPicker();
  }

  function select(mode) {
    preference = mode;
    try {
      if (mode === 'system') localStorage.removeItem(key);
      else localStorage.setItem(key, mode);
    } catch { /* The choice still works for this page. */ }
    apply();
  }

  apply();
  const followDevice = () => { if (preference === 'system') apply(); };
  if (scheme.addEventListener) scheme.addEventListener('change', followDevice);
  else scheme.addListener(followDevice);

  function sync() {
    preference = readPreference();
    apply();
  }
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) sync();
  });
  window.addEventListener('pageshow', event => { if (event.persisted) sync(); });

  document.addEventListener('DOMContentLoaded', () => {
    const picker = document.querySelector('.theme-picker');
    if (!picker) return;
    const hi = root.lang === 'hi';
    const title = hi ? 'थीम' : 'Appearance';
    const label = hi
      ? { system: 'सिस्टम डिफ़ॉल्ट', light: 'लाइट', dark: 'डार्क' }
      : { system: 'System default', light: 'Light', dark: 'Dark' };
    const paths = {
      system: '<rect x="2.5" y="3.5" width="19" height="13.5" rx="2.5"/><path d="M12 17v4m-4 0h8"/>',
      light: '<circle cx="12" cy="12" r="4.2"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4"/>',
      dark: '<path d="M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z"/>',
      check: '<path d="m5 12 4 4L19 6"/>'
    };
    const icon = id => `<svg viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="1.9" fill="none" stroke-linecap="round" stroke-linejoin="round">${paths[id]}</svg>`;

    picker.innerHTML = `<button type="button" class="theme-toggle" aria-expanded="false" aria-controls="theme-options"></button>
      <div id="theme-options" hidden role="group" aria-label="${title}">
        <span class="theme-heading">${title}</span>
        ${modes.map(mode => `<button type="button" data-mode="${mode}">${icon(mode)}${label[mode]}${icon('check')}</button>`).join('')}
      </div>`;
    const toggle = picker.querySelector('.theme-toggle');
    const panel = picker.querySelector('#theme-options');
    const options = [...panel.querySelectorAll('button')];
    refreshPicker = () => {
      toggle.innerHTML = icon(preference);
      toggle.title = title + ' · ' + label[preference];
      toggle.setAttribute('aria-label', toggle.title);
      options.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.mode === preference)));
    };
    refreshPicker();

    function setOpen(open, restoreFocus = false) {
      panel.hidden = !open;
      toggle.setAttribute('aria-expanded', String(open));
      if (open) options[modes.indexOf(preference)].focus({ preventScroll: true });
      else if (restoreFocus) toggle.focus({ preventScroll: true });
    }
    toggle.addEventListener('click', () => setOpen(panel.hidden));
    options.forEach(button => button.addEventListener('click', () => {
      select(button.dataset.mode);
      setOpen(false, true);
    }));
    document.addEventListener('click', event => {
      if (!panel.hidden && !picker.contains(event.target)) setOpen(false);
    });
    document.addEventListener('focusin', event => {
      if (!panel.hidden && !picker.contains(event.target)) setOpen(false);
    });
    picker.addEventListener('keydown', event => {
      if (panel.hidden) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        setOpen(false, true);
        return;
      }
      const pos = options.indexOf(document.activeElement);
      const last = options.length - 1;
      const next = { ArrowUp: pos <= 0 ? last : pos - 1, ArrowDown: pos >= last ? 0 : pos + 1, Home: 0, End: last }[event.key];
      if (typeof next === 'number') {
        event.preventDefault();
        options[next].focus();
      }
    });
  });
})();
