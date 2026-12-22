(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    var api = factory();
    root.NoseIcons = api;
    if (!root.Icons) root.Icons = api;
  }
}(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function () {
  'use strict';

  // Crisp 24x24 Lucide/Phosphor-inspired inline SVG paths (1.75px stroke, currentColor)
  var PATHS = Object.freeze({
    trophy: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
    rose: '<path d="M12 13v9"/><path d="M12 18c-2.4 0-4.4-1.4-4.9-3.8 2.4 0 4.3 1.2 4.9 3.3"/><path d="M12 19c2.4 0 4.4-1.4 4.9-3.8-2.4 0-4.3 1.2-4.9 3.3"/><path d="M12 13c3.2 0 5.5-2.3 5.5-5.5 0-2-.9-3.6-2.5-4.5-.8 1-1.9 1.5-3 1.5s-2.2-.5-3-1.5C7.4 3.9 6.5 5.5 6.5 7.5 6.5 10.7 8.8 13 12 13Z"/><path d="M12 9.4a2 2 0 1 0-1.5-3.2"/>',
    crown: '<path d="M2 18.5h20"/><path d="M3 15.5 2 6l5.5 4L12 4l4.5 6L22 6l-1 9.5Z"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/>',
    flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5Z"/>',
    bolt: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z"/>',
    skull: '<circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><path d="M8 20v2h8v-2"/><path d="m12.5 17-.5-1-.5 1h1Z"/><path d="M16 20a2 2 0 0 0 1.56-3.25 8 8 0 1 0-11.12 0A2 2 0 0 0 8 20"/>',
    gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"/>',
    coin: '<circle cx="12" cy="12" r="9"/><path d="M14.5 9.2A2.7 2.7 0 0 0 12 8c-1.4 0-2.5.8-2.5 1.9 0 1.2 1 1.6 2.5 2s2.5.8 2.5 2c0 1.2-1.1 2.1-2.5 2.1a2.8 2.8 0 0 1-2.6-1.3"/><path d="M12 6.5V8"/><path d="M12 16v1.5"/>',
    diamond: '<path d="M6 3h12l4 6-10 13L2 9Z"/><path d="M2 9h20"/><path d="M11 3 8 9l4 13 4-13-3-6"/>',
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    play: '<polygon points="6 3 20 12 6 21 6 3"/>',
    pause: '<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>',
    stop: '<rect x="5" y="5" width="14" height="14" rx="2"/>',
    refresh: '<path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    folder: '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
    save: '<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/>',
    sliders: '<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="2" y1="14" x2="6" y2="14"/><line x1="10" y1="8" x2="14" y2="8"/><line x1="18" y1="16" x2="22" y2="16"/>',
    wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z"/>',
    sparkles: '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/>',
    alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    clock: '<circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/>',
    hourglass: '<path d="M5 2h14"/><path d="M5 22h14"/><path d="M7 2v4.5a5 5 0 0 0 5 5 5 5 0 0 0 5-5V2"/><path d="M7 22v-4.5a5 5 0 0 1 5-5 5 5 0 0 1 5 5V22"/>',
    keyboard: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 9h.01"/><path d="M10 9h.01"/><path d="M14 9h.01"/><path d="M18 9h.01"/><path d="M8 13h.01"/><path d="M12 13h.01"/><path d="M16 13h.01"/><path d="M7 16h10"/>',
    volume: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>',
    mic: '<rect x="9" y="2" width="6" height="11" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><line x1="12" y1="17" x2="12" y2="22"/><line x1="8" y1="22" x2="16" y2="22"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z"/>',
    'eye-off': '<path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" y1="2" x2="22" y2="22"/>',
    'volume-x': '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/>',
    'chevron-up': '<polyline points="18 15 12 9 6 15"/>',
    'chevron-down': '<polyline points="6 9 12 15 18 9"/>',
    dices: '<rect x="3" y="3" width="12" height="12" rx="2"/><path d="M9 9h.01"/><path d="M6 6h.01"/><path d="M12 12h.01"/><path d="M15 9h4a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-8a2 2 0 0 1-2-2v-4"/><path d="M15 15h.01"/><path d="M18 18h.01"/>',
    contrast: '<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor" stroke="none"/>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    unlock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.7-1.5"/>',
    hero: '<path d="M12 2 4 5.5v6.2c0 5 3.4 8.6 8 10.3 4.6-1.7 8-5.3 8-10.3V5.5L12 2Z"/><path d="m12 7.5 1.3 2.7 3 .4-2.2 2.1.5 3-2.6-1.4-2.6 1.4.5-3-2.2-2.1 3-.4Z"/>',
    villain: '<path d="M5 9.5 3 4l4.5 2.5A8 8 0 0 1 12 5.5c1.6 0 3.2.4 4.5 1L21 4l-2 5.5a7.2 7.2 0 0 1-14 0Z"/><path d="M6.2 12.2a6.4 6.4 0 0 0 11.6 0"/><path d="m8.5 11.5 2 1"/><path d="m15.5 11.5-2 1"/><path d="M9.5 16c1.5.9 3.5.9 5 0"/>',
    sword: '<polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5"/><line x1="13" y1="19" x2="19" y2="13"/><line x1="16" y1="16" x2="20" y2="20"/><line x1="19" y1="21" x2="21" y2="19"/>',
    swords: '<polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5"/><line x1="13" y1="19" x2="19" y2="13"/><line x1="16" y1="16" x2="20" y2="20"/><polyline points="14.5 6.5 18 3 21 3 21 6 17.5 9.5"/><line x1="5" y1="14" x2="9" y2="18"/><line x1="7" y1="17" x2="4" y2="20"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
    layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 12 12 17 22 12"/><polyline points="2 17 12 22 22 17"/>',
    plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
    minus: '<line x1="5" y1="12" x2="19" y2="12"/>',
    'arrow-right': '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="13 6 19 12 13 18"/>',
    rotate: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
    wand: '<path d="m15 4-1 2-2 1 2 1 1 2 1-2 2-1-2-1-1-2Z"/><path d="m4 20 9-9"/><path d="m11 9 4 4"/><path d="M7 5v2"/><path d="M6 6h2"/>',
    trash: '<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/>',
    star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    medal: '<circle cx="12" cy="14" r="6"/><path d="M8.5 8.5 6 2h4l2 5"/><path d="M15.5 8.5 18 2h-4l-2 5"/>',
    rocket: '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09Z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2Z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>',
    gamepad: '<rect x="2" y="6" width="20" height="12" rx="4"/><line x1="6" y1="12" x2="10" y2="12"/><line x1="8" y1="10" x2="8" y2="14"/><line x1="15" y1="13" x2="15.01" y2="13"/><line x1="18" y1="11" x2="18.01" y2="11"/>',
    bell: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
    boom: '<polygon points="12 2 14.6 7.8 21 6.5 16.8 11.4 21 16 14.8 15.2 13 21.5 9.8 16 3.5 17.5 7.2 12.3 3 7.5 9.2 8.2 12 2"/>',
    search: '<circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>'
  });

  // Numeric codepoint map for legacy saved state/payloads without embedding literal emojis
  var LEGACY_CP = Object.freeze({
    0x1F3C6: 'trophy',
    0x1F339: 'rose',
    0x1F451: 'crown',
    0x1F6E1: 'shield',
    0x1F525: 'flame',
    0x26A1: 'bolt',
    0x1F480: 'skull',
    0x1F381: 'gift',
    0x1FA99: 'coin',
    0x1F48E: 'diamond',
    0x2764: 'heart',
    0x1F496: 'heart',
    0x1F49A: 'heart',
    0x1F4AC: 'chat',
    0x2705: 'check',
    0x2715: 'x',
    0x25B6: 'play',
    0x23F8: 'pause',
    0x23F9: 'stop',
    0x1F504: 'refresh',
    0x267B: 'refresh',
    0x1F4CB: 'copy',
    0x1F4C1: 'folder',
    0x1F4C2: 'folder',
    0x1F4BE: 'save',
    0x1F39B: 'sliders',
    0x2699: 'sliders',
    0x1F527: 'wrench',
    0x1F6E0: 'wrench',
    0x2728: 'sparkles',
    0x26A0: 'alert',
    0x1F6A8: 'alert',
    0x23F3: 'hourglass',
    0x2328: 'keyboard',
    0x1F50A: 'volume',
    0x1F5E3: 'mic',
    0x1F441: 'eye',
    0x1F512: 'lock',
    0x1F513: 'unlock',
    0x1F9B8: 'hero',
    0x1F608: 'villain',
    0x2694: 'swords',
    0x1F3AF: 'target',
    0x2795: 'plus',
    0x1F4A5: 'boom',
    0x2B50: 'star',
    0x1F680: 'rocket',
    0x1F3AE: 'gamepad',
    0x1F389: 'sparkles',
    0x1FAF5: 'target',
    0x1F9F9: 'trash'
  });

  var ALIASES = Object.freeze({
    zap: 'bolt',
    fire: 'flame',
    warning: 'alert',
    close: 'x',
    remove: 'x',
    delete: 'trash',
    add: 'plus',
    sub: 'minus',
    arrow: 'arrow-right',
    reset: 'boom',
    explosion: 'boom',
    win: 'trophy',
    record: 'rose',
    whale: 'crown',
    chaos: 'flame',
    duel: 'swords',
    queue: 'clock',
    tool: 'wrench',
    settings: 'sliders',
    config: 'sliders',
    voice: 'mic',
    tts: 'mic',
    sfx: 'volume',
    coins: 'coin',
    diamonds: 'diamond'
  });

  function escapeAttr(val) {
    return String(val || '')
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function resolve(input, fallback) {
    var fb = (fallback && PATHS[fallback]) ? fallback : 'gift';
    if (input == null) return fb;
    var str = String(input).trim();
    if (!str) return fb;
    var low = str.toLowerCase();
    if (PATHS[low]) return low;
    if (ALIASES[low] && PATHS[ALIASES[low]]) return ALIASES[low];
    var cp = str.codePointAt(0);
    if (cp && LEGACY_CP[cp]) return LEGACY_CP[cp];
    return fb;
  }

  function icon(name, opts) {
    var key = resolve(name, 'sparkles');
    var o = typeof opts === 'number' ? { size: opts } : (opts || {});
    var size = Number(o.size || 16);
    if (!Number.isFinite(size) || size <= 0) size = 16;
    var sw = Number(o.strokeWidth || 1.75);
    if (!Number.isFinite(sw) || sw <= 0) sw = 1.75;
    var color = escapeAttr(o.color || 'currentColor');
    var fill = escapeAttr(o.fill || 'none');
    var cls = o.className ? ' ' + escapeAttr(o.className) : '';
    var a11y = o.title
      ? ' role="img" aria-label="' + escapeAttr(o.title) + '"'
      : ' aria-hidden="true"';
    return (
      '<svg xmlns="http://www.w3.org/2000/svg" width="' + size + '" height="' + size + '"' +
      ' viewBox="0 0 24 24" fill="' + fill + '" stroke="' + color + '"' +
      ' stroke-width="' + sw + '" stroke-linecap="round" stroke-linejoin="round"' +
      ' class="ns-ico ns-ico-' + key + cls + '"' +
      ' style="display:inline-block;vertical-align:-0.15em;flex-shrink:0;"' + a11y + '>' +
      PATHS[key] +
      '</svg>'
    );
  }

  function svg(name, size, className) {
    return icon(name, { size: size || 16, className: className || '' });
  }

  function render(input, opts, fallback) {
    var key = resolve(input, fallback || 'gift');
    return icon(key, opts);
  }

  function has(name) {
    var low = String(name || '').trim().toLowerCase();
    return Boolean(PATHS[low] || (ALIASES[low] && PATHS[ALIASES[low]]));
  }

  function list() {
    return Object.keys(PATHS);
  }

  function hydrate(rootEl) {
    var scope = rootEl || (typeof document !== 'undefined' ? document : null);
    if (!scope || !scope.querySelectorAll) return;
    var nodes = scope.querySelectorAll('[data-icon]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var name = el.getAttribute('data-icon');
      var size = Number(el.getAttribute('data-size') || 15);
      var cls = el.getAttribute('data-icon-class') || '';
      el.innerHTML = icon(name, { size: size, className: cls });
    }
  }

  return Object.freeze({
    ICONS: PATHS,
    icon: icon,
    svg: svg,
    resolve: resolve,
    render: render,
    has: has,
    list: list,
    hydrate: hydrate
  });
}));
