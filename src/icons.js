// Lightweight inline SVG icon set — no external assets or icon fonts required.
const P = {
  coin: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5.5"/><path d="M12 8.2v7.6M9.7 10.2h4.6M9.7 13.8h4.6"/>',
  gem: '<path d="M6 4h12l4 5.5L12 21 2 9.5 6 4Z"/><path d="M2 9.5h20M9 4l-2 5.5L12 21l5-11.5L15 4"/>',
  ticket: '<path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v1.6a2.4 2.4 0 0 0 0 4.8V16a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-1.6a2.4 2.4 0 0 0 0-4.8V8Z"/><path d="M14 6v12" stroke-dasharray="2 3"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  gear: '<circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1.03 1.56V21a2 2 0 1 1-4 0v-.09A1.7 1.7 0 0 0 8.9 19.3a1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.7 15a1.7 1.7 0 0 0-1.56-1.03H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.7 8.9a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1.03-1.56V3a2 2 0 1 1 4 0v.09A1.7 1.7 0 0 0 15 4.7a1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.4 9v.01a1.7 1.7 0 0 0 1.56 1.02H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.51 1Z"/>',
  sound: '<path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>',
  mute: '<path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="m16 9 5 6M21 9l-5 6"/>',
  shop: '<path d="M4 9h16l-1.2 11H5.2L4 9Z"/><path d="M8 9V7a4 4 0 0 1 8 0v2"/><path d="M9 13h6"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/><path d="m9 15 2 2 4-4"/>',
  users: '<circle cx="9" cy="8" r="3.4"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 5.2a3.3 3.3 0 0 1 0 6.4M17.5 14.2A5.6 5.6 0 0 1 21.5 20"/>',
  book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5v-16Z"/><path d="M4 19a2.5 2.5 0 0 1 2.5-2.5H20"/><path d="M8 7.5h8M8 11h5"/>',
  chest: '<path d="M3 10a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v9H3v-9Z"/><path d="M3 10h18M10 13h4v3h-4z"/><path d="M5 7V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v2"/>',
  sword: '<path d="M14.5 4H20v5.5L9.5 20 4 14.5 14.5 4Z"/><path d="m6 12 6 6M4 20l3-3M13 7l4 4"/>',
  shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z"/><path d="m9 12 2.2 2.2L15.5 10"/>',
  bow: '<path d="M5 19C15 19 19 15 19 5"/><path d="M5 19 19 5"/><path d="m15 5 4 0 0 4"/><path d="m5 15 4 4"/>',
  staff: '<path d="M5 21 15 9"/><circle cx="17" cy="7" r="3"/><path d="M17 1v1.5M23 7h-1.5M21.2 2.8l-1 1M12.8 2.8l1 1"/>',
  star: '<path d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9 2.9-6Z"/>',
  fire: '<path d="M12 22c4 0 7-2.8 7-6.8 0-3.2-2-5.6-4.2-7.4-.4 1.4-1.3 2.5-2.6 3.2.2-3.4-1.2-7-4.2-9 .2 3.4-3 5.8-3 10.2C5 19 8 22 12 22Z"/><path d="M12 18.5c1.6 0 2.7-1.1 2.7-2.6 0-1.3-.9-2.2-1.7-3-.1.8-.7 1.3-1.3 1.7-.6.4-.9.9-.9 1.6 0 1.3.8 2.3 1.2 2.3Z"/>',
  bolt: '<path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5L13 2Z"/>',
  heart: '<path d="M12 20.5S3 15 3 8.8A4.8 4.8 0 0 1 12 6a4.8 4.8 0 0 1 9 2.8c0 6.2-9 11.7-9 11.7Z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  skull: '<path d="M5 11a7 7 0 1 1 14 0c0 2.2-1 3.6-2.4 4.7V19a2 2 0 0 1-2 2h-5.2a2 2 0 0 1-2-2v-3.3C6 14.6 5 13.2 5 11Z"/><circle cx="9.2" cy="11.2" r="1.5"/><circle cx="14.8" cy="11.2" r="1.5"/><path d="M10.5 17.5v2M13.5 17.5v2"/>',
  flag: '<path d="M5 21V4M5 4h12l-2 4 2 4H5"/>',
  arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  arrowLeft: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  pause: '<path d="M8 5v14M16 5v14"/>',
  play: '<path d="M7 4.5 20 12 7 19.5v-15Z"/>',
  bag: '<path d="M5 8h14l1.5 12h-17L5 8Z"/><path d="M8.5 8V6a3.5 3.5 0 0 1 7 0v2"/>',
  crown: '<path d="m3 8 4.5 4L12 4l4.5 8L21 8l-2 11H5L3 8Z"/><path d="M5 19h14"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  check: '<path d="m4.5 12.5 5 5 10-11"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/><circle cx="12" cy="15.5" r="1.4"/>',
  heal: '<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6V3Z"/>',
  target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 1.5v4M12 18.5v4M1.5 12h4M18.5 12h4"/>',
  map: '<path d="m3 6 6-2 6 2 6-2v14l-6 2-6-2-6 2V6Z"/><path d="M9 4v14M15 6v14"/>',
  revive: '<path d="M20 11A8 8 0 1 0 5.2 16.7"/><path d="M20 4v7h-7"/><path d="M12 8v8M8 12h8"/>',
  gem2: '<path d="m12 2 7 6-7 14L5 8l7-6Z"/><path d="M5 8h14M12 2v20"/>',
  wing: '<path d="M3 19C5 10 11 5 21 4c-2 4-4 6-7 8 2 0 4-.5 6-1-2 3.5-5 5.5-9 6.5-2.5.6-5 .3-8 .5Z"/>',
  axes: '<path d="M4 20 14 10M14 20 4 10"/><path d="M11 7c1.8-2.2 5-3 8-2l-2 5-5 1M13 17c1.8 2.2 5 3 8 2l-2-5-5-1"/>',
  boom: '<path d="m12 2 1.8 6.2L20 6l-3.4 5.2L22 14l-6.2 1.8L18 21l-6-3.4L7 21l2.2-5.2L3 14l5.4-2.8L5 6l6.2 2.2L12 2Z"/>',
};

export function icon(name, className = '') {
  const body = P[name] || P.star;
  const filled = ['star', 'fire', 'bolt', 'heart', 'crown', 'play', 'gem2'].includes(name);
  return `<svg class="ic ${className}" viewBox="0 0 24 24" fill="${filled ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
}

export function crestSvg() {
  return `<svg class="crest-svg" viewBox="0 0 120 110" aria-hidden="true">
    <defs>
      <linearGradient id="cg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3c4"/><stop offset=".45" stop-color="#f2c45b"/><stop offset="1" stop-color="#9c6a1d"/></linearGradient>
      <linearGradient id="cb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fe8ff"/><stop offset="1" stop-color="#1e6bff"/></linearGradient>
    </defs>
    <path d="M60 4 108 20v34c0 27-19 43-48 52C31 97 12 81 12 54V20L60 4Z" fill="#071524" stroke="url(#cg)" stroke-width="3.5"/>
    <path d="M60 14 98 27v27c0 21-14 34-38 42-24-8-38-21-38-42V27L60 14Z" fill="none" stroke="#f2c45b" stroke-opacity=".4" stroke-width="1.4"/>
    <path d="M60 26 75 48 64 48 60 82 56 48 45 48 60 26Z" fill="url(#cb)" stroke="#fff4cc" stroke-width="1.6"/>
    <path d="M36 42c8 4 14 4 20 0M84 42c-8 4-14 4-20 0" fill="none" stroke="url(#cg)" stroke-width="3" stroke-linecap="round"/>
    <circle cx="60" cy="20" r="3.2" fill="#ffe7a3"/>
  </svg>`;
}
