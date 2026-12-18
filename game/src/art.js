// All artwork is drawn here as flat SVG: card icons in one stroke style,
// and the four portraits (you plus three rivals) as simple bold shapes
// that still read at thumbnail size. No image assets, no emoji.

const ICON_PATHS = {
  cup: '<path d="M14 26h34l-4 26H18z"/><path d="M48 30h5a7 7 0 1 1 0 14h-6"/><path d="M24 18c0-4 4-4 4-8M36 18c0-4 4-4 4-8"/>',
  apron: '<path d="M24 10h16l4 14v30H20V24z"/><path d="M20 34h24M28 42h8v8h-8z"/>',
  kettle: '<path d="M18 30h26l4 24H14z"/><path d="M44 34l10-8-2 12M24 30c0-8 14-8 14 0M31 22v-4"/>',
  ice: '<path d="M18 14h28l-4 42H22z"/><path d="M20 28h24M28 20l6 6-6 6-6-6zM38 36l5 5-5 5-5-5z"/>',
  sugar: '<path d="M32 8c8 10 8 22 0 34-8-12-8-24 0-34z"/><path d="M32 42v14M24 50h16"/>',
  plate: '<ellipse cx="32" cy="40" rx="24" ry="8"/><path d="M20 36c2-8 10-12 14-6 6-4 12 0 12 6"/>',
  ginger: '<path d="M26 18c8-6 18 2 14 12 8 2 8 14 0 18-4 8-18 8-22 0-8-2-10-14-2-18-4-6 2-14 10-12z"/><circle cx="28" cy="32" r="2"/><circle cx="38" cy="42" r="2"/>',
  filter: '<path d="M14 14h36l-14 20v14l-8 6V34z"/><path d="M14 24h36"/>',
  stool: '<path d="M14 22h36M20 22l-4 32M44 22l4 32M18 38h28"/>',
  tab: '<path d="M20 8h24v48l-6-4-6 4-6-4-6 4z"/><path d="M27 20h10M27 28h10M27 36h6"/>',
  bean: '<ellipse cx="32" cy="32" rx="16" ry="24"/><path d="M32 10c-8 12 8 20 0 44"/>',
  leaf: '<path d="M12 52C12 28 30 12 54 10c-2 26-18 42-42 42z"/><path d="M14 50C24 36 36 24 50 14"/>',
  chili: '<path d="M20 18c16 2 28 14 28 30-14 4-30-6-34-22z"/><path d="M20 18c-2-6 2-10 8-10"/>',
  scale: '<path d="M32 10v34M16 18h32M16 18l-7 14h14zM48 18l-7 14h14zM22 54h20M32 44v10"/>',
  coal: '<path d="M18 26h28l-4 28H22z"/><circle cx="32" cy="20" r="7"/><path d="M26 12c2-4 10-4 12 0"/>',
  table: '<path d="M8 28h48M14 28v26M50 28v26M14 42h36"/><path d="M24 28v-8h8v8M38 28v-6h6v6"/>',
  rain: '<path d="M18 34a12 12 0 1 1 4-23 14 14 0 0 1 24 6 10 10 0 0 1-2 17z"/><path d="M22 44l-3 8M34 44l-3 8M46 44l-3 8"/>',
};

export function cardArt(kind, colour) {
  const paths = ICON_PATHS[kind] || ICON_PATHS.cup;
  return `<svg viewBox="0 0 64 64" class="card-icon" aria-hidden="true">
    <circle cx="32" cy="32" r="29" fill="${colour}22"/>
    <g fill="none" stroke="${colour}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">${paths}</g>
  </svg>`;
}

function face(skin, hair, extra) {
  return `
    <circle cx="100" cy="92" r="46" fill="${skin}"/>
    ${hair}
    <circle cx="84" cy="92" r="4.5" fill="#2b1c12"/>
    <circle cx="116" cy="92" r="4.5" fill="#2b1c12"/>
    ${extra}`;
}

const PORTRAITS = {
  keeper: `
    <rect width="200" height="200" fill="#f3dfba"/>
    <circle cx="100" cy="92" r="66" fill="#e8c98f"/>
    ${face("#b97a4e", '<path d="M54 92a46 46 0 0 1 92 0c0-30-20-46-46-46S54 62 54 92z" fill="#2b1c12"/><circle cx="100" cy="42" r="13" fill="#2b1c12"/>',
      '<path d="M86 112q14 10 28 0" stroke="#2b1c12" stroke-width="4" fill="none" stroke-linecap="round"/>')}
    <path d="M38 200c4-34 30-48 62-48s58 14 62 48z" fill="#2e6f4e"/>
    <path d="M72 158h56l6 42H66z" fill="#f6ead2"/>
    <path d="M72 158l28 18 28-18" stroke="#c9a86a" stroke-width="4" fill="none"/>`,
  haji: `
    <rect width="200" height="200" fill="#dfe8d8"/>
    <circle cx="100" cy="86" r="72" fill="#c3d4b4"/>
    ${face("#c98d5a", '<path d="M55 78a45 42 0 0 1 90 0z" fill="#f6ead2"/><rect x="53" y="74" width="94" height="11" rx="5" fill="#d9c491"/>',
      '<path d="M74 80h20M106 80h20" stroke="#2b1c12" stroke-width="4" stroke-linecap="round"/><path d="M88 116h24" stroke="#2b1c12" stroke-width="4" stroke-linecap="round"/><path d="M78 128q22 12 44 0l-4 16q-18 8-36 0z" fill="#e8e2d4"/>')}
    <path d="M36 200c6-36 32-50 64-50s58 14 64 50z" fill="#476b52"/>
    <path d="M92 152h16l-8 22z" fill="#f6ead2"/>`,
  nurse: `
    <rect width="200" height="200" fill="#f2d9cf"/>
    <circle cx="100" cy="86" r="72" fill="#e5bda9"/>
    ${face("#a96a42", '<path d="M50 110a52 54 0 0 1 100 0l-4-44a54 44 0 0 0-92 0z" fill="#1f1712"/>',
      '<path d="M72 82q10-6 20 0M108 82q10-6 20 0" stroke="#2b1c12" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M88 114q12 6 24 0" stroke="#7c3b2e" stroke-width="4" fill="none" stroke-linecap="round"/>')}
    <path d="M36 200c6-36 32-50 64-50s58 14 64 50z" fill="#7fa8a0"/>
    <path d="M84 156h32l-16 24z" fill="#f6ead2"/>
    <circle cx="138" cy="176" r="12" fill="#f6ead2"/><path d="M138 168v8l6 4" stroke="#2b1c12" stroke-width="3" fill="none"/>`,
  inspector: `
    <rect width="200" height="200" fill="#d8dde6"/>
    <circle cx="100" cy="86" r="72" fill="#b9c4d4"/>
    ${face("#c98d5a", '<path d="M54 78a48 42 0 0 1 92 0l-8-24a50 38 0 0 0-76 0z" fill="#4a4a52"/>',
      '<circle cx="84" cy="92" r="14" fill="none" stroke="#2b1c12" stroke-width="3.5"/><circle cx="116" cy="92" r="14" fill="none" stroke="#2b1c12" stroke-width="3.5"/><path d="M98 92h4M88 118h24" stroke="#2b1c12" stroke-width="4" stroke-linecap="round"/>')}
    <path d="M36 200c6-36 32-50 64-50s58 14 64 50z" fill="#3c4a63"/>
    <rect x="126" y="146" width="42" height="54" rx="4" fill="#f6ead2" transform="rotate(8 147 173)"/>
    <path d="M134 162h26M134 174h26M134 186h16" stroke="#8a94a6" stroke-width="3.5"/>`,
};

export function portrait(kind) {
  return `<svg viewBox="0 0 200 200" class="portrait-svg" role="img" aria-label="${kind}">${PORTRAITS[kind] || PORTRAITS.keeper}</svg>`;
}
