// Bespoke SVG product & storefront artwork generator for instant, zero-broken-link rendering

export interface ProductArtworkSpec {
  id: string;
  label: string;
  category: string;
  bg: string;
  accent: string;
  motif:
    | 'silk-dress'
    | 'coat'
    | 'shirt'
    | 'scarf'
    | 'bag'
    | 'shoes'
    | 'headphones'
    | 'watch'
    | 'laptop'
    | 'speaker'
    | 'earbuds'
    | 'serum'
    | 'cream'
    | 'perfume'
    | 'honey'
    | 'nuts'
    | 'tea'
    | 'sweets'
    | 'ceramic'
    | 'suzani'
    | 'teapot'
    | 'lamp'
    | 'rug'
    | 'vase';
}

function makeProductSvgDataUri(spec: ProductArtworkSpec): string {
  const { bg, accent, motif } = spec;
  let shape = '';

  switch (motif) {
    case 'silk-dress':
      shape = `
        <path d="M168 85 L196 105 L232 105 L260 85 L286 128 L254 148 L244 134 L256 286 Q214 298 172 286 L184 134 L174 148 L142 128 Z" fill="${accent}" fill-opacity="0.16" stroke="${accent}" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M188 158 H240 M184 196 H244" stroke="${accent}" stroke-width="1.8" stroke-dasharray="5 5" opacity="0.7"/>
        <path d="M214 114 L224 128 L214 142 L204 128 Z" fill="${accent}" opacity="0.75"/>
      `;
      break;
    case 'coat':
      shape = `
        <path d="M162 84 L194 94 L214 134 L234 94 L266 84 L302 140 L274 268 L236 268 L236 164 L214 176 L192 164 L192 268 L154 268 L126 140 Z" fill="${accent}" fill-opacity="0.14" stroke="${accent}" stroke-width="2.5" stroke-linejoin="round"/>
        <circle cx="214" cy="196" r="4" fill="${accent}"/><circle cx="214" cy="224" r="4" fill="${accent}"/>
      `;
      break;
    case 'shirt':
      shape = `
        <path d="M158 92 L192 84 Q214 106 236 84 L270 92 L298 144 L264 162 L252 138 L252 276 H176 V138 L164 162 L130 144 Z" fill="${accent}" fill-opacity="0.15" stroke="${accent}" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M192 84 L214 122 L236 84" fill="none" stroke="${accent}" stroke-width="2.2"/>
      `;
      break;
    case 'scarf':
      shape = `
        <path d="M154 114 Q214 78 274 114 Q282 170 246 210 L262 282 L222 268 L208 214 Q166 226 160 282 L126 264 L152 186 Q138 150 154 114 Z" fill="${accent}" fill-opacity="0.18" stroke="${accent}" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M180 128 L194 142 L180 156 L166 142 Z M234 128 L248 142 L234 156 L220 142 Z" fill="${accent}" opacity="0.6"/>
      `;
      break;
    case 'bag':
      shape = `
        <path d="M182 132 V112 C182 90 246 90 246 112 V132" fill="none" stroke="${accent}" stroke-width="3"/>
        <rect x="142" y="132" width="144" height="142" rx="22" fill="${accent}" fill-opacity="0.15" stroke="${accent}" stroke-width="2.5"/>
        <path d="M142 182 Q214 212 286 182" fill="none" stroke="${accent}" stroke-width="2"/>
        <rect x="204" y="188" width="20" height="14" rx="4" fill="${accent}"/>
      `;
      break;
    case 'shoes':
      shape = `
        <path d="M126 224 C126 202 156 196 184 166 L206 146 L232 162 C248 176 286 188 298 206 C306 218 298 242 280 242 H140 C130 242 126 234 126 224 Z" fill="${accent}" fill-opacity="0.16" stroke="${accent}" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M132 232 H294" stroke="${accent}" stroke-width="2.2" opacity="0.7"/>
      `;
      break;
    case 'headphones':
      shape = `
        <path d="M142 192 V164 C142 114 286 114 286 164 V192" fill="none" stroke="${accent}" stroke-width="6" stroke-linecap="round"/>
        <rect x="126" y="176" width="34" height="72" rx="16" fill="${accent}" fill-opacity="0.22" stroke="${accent}" stroke-width="2.5"/>
        <rect x="268" y="176" width="34" height="72" rx="16" fill="${accent}" fill-opacity="0.22" stroke="${accent}" stroke-width="2.5"/>
      `;
      break;
    case 'watch':
      shape = `
        <rect x="188" y="76" width="52" height="54" rx="10" fill="${accent}" fill-opacity="0.16" stroke="${accent}" stroke-width="2.2"/>
        <rect x="188" y="246" width="52" height="54" rx="10" fill="${accent}" fill-opacity="0.16" stroke="${accent}" stroke-width="2.2"/>
        <rect x="166" y="124" width="96" height="128" rx="28" fill="${accent}" fill-opacity="0.2" stroke="${accent}" stroke-width="3"/>
        <path d="M214 156 V188 L236 202" fill="none" stroke="${accent}" stroke-width="3" stroke-linecap="round"/>
      `;
      break;
    case 'laptop':
      shape = `
        <rect x="132" y="106" width="164" height="114" rx="12" fill="${accent}" fill-opacity="0.16" stroke="${accent}" stroke-width="2.5"/>
        <rect x="144" y="118" width="140" height="88" rx="6" fill="white" fill-opacity="0.65"/>
        <path d="M110 226 H318 L302 248 H126 Z" fill="${accent}" fill-opacity="0.25" stroke="${accent}" stroke-width="2.4" stroke-linejoin="round"/>
      `;
      break;
    case 'speaker':
      shape = `
        <rect x="164" y="96" width="100" height="184" rx="26" fill="${accent}" fill-opacity="0.16" stroke="${accent}" stroke-width="2.5"/>
        <circle cx="214" cy="154" r="22" fill="none" stroke="${accent}" stroke-width="2.4"/>
        <circle cx="214" cy="222" r="32" fill="${accent}" fill-opacity="0.15" stroke="${accent}" stroke-width="2.4"/>
        <circle cx="214" cy="222" r="10" fill="${accent}"/>
      `;
      break;
    case 'earbuds':
      shape = `
        <rect x="150" y="114" width="128" height="146" rx="44" fill="${accent}" fill-opacity="0.16" stroke="${accent}" stroke-width="2.5"/>
        <path d="M150 174 H278" stroke="${accent}" stroke-width="2"/>
        <circle cx="192" cy="146" r="11" fill="${accent}" opacity="0.75"/>
        <circle cx="236" cy="146" r="11" fill="${accent}" opacity="0.75"/>
      `;
      break;
    case 'serum':
      shape = `
        <rect x="196" y="76" width="36" height="32" rx="6" fill="${accent}" stroke="${accent}" stroke-width="2"/>
        <rect x="184" y="108" width="60" height="24" rx="6" fill="${accent}" fill-opacity="0.25" stroke="${accent}" stroke-width="2"/>
        <rect x="166" y="132" width="96" height="150" rx="22" fill="${accent}" fill-opacity="0.16" stroke="${accent}" stroke-width="2.5"/>
        <rect x="182" y="170" width="64" height="74" rx="10" fill="white" fill-opacity="0.75"/>
      `;
      break;
    case 'cream':
      shape = `
        <rect x="154" y="132" width="120" height="32" rx="12" fill="${accent}" fill-opacity="0.3" stroke="${accent}" stroke-width="2.4"/>
        <path d="M148 164 H280 L270 258 Q214 274 158 258 Z" fill="${accent}" fill-opacity="0.15" stroke="${accent}" stroke-width="2.5"/>
        <circle cx="214" cy="212" r="20" fill="white" fill-opacity="0.7"/>
      `;
      break;
    case 'perfume':
      shape = `
        <rect x="194" y="84" width="40" height="36" rx="8" fill="${accent}" fill-opacity="0.35" stroke="${accent}" stroke-width="2.2"/>
        <rect x="158" y="128" width="112" height="148" rx="28" fill="${accent}" fill-opacity="0.15" stroke="${accent}" stroke-width="2.5"/>
        <rect x="182" y="164" width="64" height="74" rx="12" fill="white" fill-opacity="0.75" stroke="${accent}" stroke-opacity="0.35"/>
      `;
      break;
    case 'honey':
      shape = `
        <rect x="174" y="98" width="80" height="24" rx="8" fill="${accent}" fill-opacity="0.35" stroke="${accent}" stroke-width="2.2"/>
        <path d="M164 128 Q144 188 156 264 Q214 282 272 264 Q284 188 264 128 Z" fill="${accent}" fill-opacity="0.22" stroke="${accent}" stroke-width="2.5"/>
        <polygon points="214,164 234,176 234,198 214,210 194,198 194,176" fill="white" fill-opacity="0.7" stroke="${accent}" stroke-width="1.8"/>
      `;
      break;
    case 'nuts':
    case 'sweets':
      shape = `
        <ellipse cx="214" cy="222" rx="86" ry="38" fill="${accent}" fill-opacity="0.18" stroke="${accent}" stroke-width="2.5"/>
        <circle cx="186" cy="186" r="22" fill="${accent}" fill-opacity="0.32" stroke="${accent}" stroke-width="2"/>
        <circle cx="222" cy="178" r="24" fill="${accent}" fill-opacity="0.24" stroke="${accent}" stroke-width="2"/>
        <circle cx="246" cy="196" r="20" fill="${accent}" fill-opacity="0.36" stroke="${accent}" stroke-width="2"/>
      `;
      break;
    case 'tea':
      shape = `
        <path d="M164 134 H264 L256 258 Q214 274 172 258 Z" fill="${accent}" fill-opacity="0.18" stroke="${accent}" stroke-width="2.5"/>
        <path d="M214 156 C234 176 234 206 214 224 C194 206 194 176 214 156 Z" fill="${accent}" fill-opacity="0.45"/>
        <path d="M196 108 Q204 90 196 76 M228 108 Q236 90 228 76" fill="none" stroke="${accent}" stroke-width="2" stroke-linecap="round" opacity="0.6"/>
      `;
      break;
    case 'ceramic':
    case 'vase':
      shape = `
        <path d="M190 88 H238 L228 124 C264 152 268 224 242 270 H186 C160 224 164 152 200 124 Z" fill="${accent}" fill-opacity="0.18" stroke="${accent}" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M174 192 Q214 212 254 192 M176 218 Q214 238 252 218" fill="none" stroke="${accent}" stroke-width="2"/>
      `;
      break;
    case 'suzani':
    case 'rug':
      shape = `
        <rect x="136" y="96" width="156" height="184" rx="14" fill="${accent}" fill-opacity="0.14" stroke="${accent}" stroke-width="2.5"/>
        <rect x="152" y="112" width="124" height="152" rx="8" fill="none" stroke="${accent}" stroke-width="1.8" stroke-dasharray="4 4"/>
        <circle cx="214" cy="188" r="34" fill="${accent}" fill-opacity="0.2" stroke="${accent}" stroke-width="2"/>
        <path d="M214 146 L232 188 L214 230 L196 188 Z" fill="${accent}" fill-opacity="0.45"/>
      `;
      break;
    case 'teapot':
      shape = `
        <path d="M164 162 C164 128 264 128 264 162 C276 212 252 256 214 256 C176 256 152 212 164 162 Z" fill="${accent}" fill-opacity="0.18" stroke="${accent}" stroke-width="2.5"/>
        <path d="M262 164 C296 154 298 214 260 218" fill="none" stroke="${accent}" stroke-width="3"/>
        <path d="M164 178 L128 152 L134 140 L168 158" fill="none" stroke="${accent}" stroke-width="2.5" stroke-linejoin="round"/>
        <circle cx="214" cy="122" r="10" fill="${accent}" fill-opacity="0.4" stroke="${accent}" stroke-width="2"/>
      `;
      break;
    case 'lamp':
    default:
      shape = `
        <path d="M164 174 L186 102 H242 L264 174 Z" fill="${accent}" fill-opacity="0.2" stroke="${accent}" stroke-width="2.5" stroke-linejoin="round"/>
        <line x1="214" y1="174" x2="214" y2="258" stroke="${accent}" stroke-width="3.5"/>
        <rect x="182" y="256" width="64" height="14" rx="7" fill="${accent}" fill-opacity="0.35" stroke="${accent}" stroke-width="2"/>
      `;
      break;
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 428 360" width="428" height="360">
    <defs>
      <radialGradient id="g" cx="50%" cy="42%" r="60%">
        <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.85"/>
        <stop offset="100%" stop-color="${bg}" stop-opacity="1"/>
      </radialGradient>
    </defs>
    <rect width="428" height="360" fill="url(#g)"/>
    <circle cx="214" cy="180" r="118" fill="${accent}" fill-opacity="0.06"/>
    ${shape}
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const SAMPLE_PRODUCT_SPECS: ProductArtworkSpec[] = [
  { id: 'silk-dress', label: 'Atlas libos', category: 'Kiyim', bg: '#F4F1FA', accent: '#5B3DF5', motif: 'silk-dress' },
  { id: 'coat', label: 'Klassik palto', category: 'Kiyim', bg: '#F3F2EE', accent: '#1E293B', motif: 'coat' },
  { id: 'shirt', label: 'Zamonaviy koʻylak', category: 'Kiyim', bg: '#EEF8F6', accent: '#0D9488', motif: 'shirt' },
  { id: 'scarf', label: 'Ipak roʻmol', category: 'Kiyim', bg: '#FDF4F5', accent: '#BE185D', motif: 'scarf' },
  { id: 'bag', label: 'Charm sumka', category: 'Kiyim', bg: '#FBF7F0', accent: '#92400E', motif: 'bag' },
  { id: 'shoes', label: 'Krossovka', category: 'Kiyim', bg: '#F1F5F9', accent: '#334155', motif: 'shoes' },
  { id: 'headphones', label: 'Simsiz quloqchin', category: 'Elektronika', bg: '#EFF1FD', accent: '#4F46E5', motif: 'headphones' },
  { id: 'watch', label: 'Smart soat', category: 'Elektronika', bg: '#F0FDFA', accent: '#0F766E', motif: 'watch' },
  { id: 'laptop', label: 'Noutbuk', category: 'Elektronika', bg: '#F3F4F6', accent: '#111827', motif: 'laptop' },
  { id: 'speaker', label: 'Aqlli kolonka', category: 'Elektronika', bg: '#F5F3FF', accent: '#6D28D9', motif: 'speaker' },
  { id: 'earbuds', label: 'TWS Earbuds', category: 'Elektronika', bg: '#ECFEFF', accent: '#0891B2', motif: 'earbuds' },
  { id: 'serum', label: 'Yuz zardobi', category: 'Kosmetika', bg: '#FDF2F8', accent: '#DB2777', motif: 'serum' },
  { id: 'cream', label: 'Namlantiruvchi krem', category: 'Kosmetika', bg: '#F0FDF4', accent: '#15803D', motif: 'cream' },
  { id: 'perfume', label: 'Atir', category: 'Kosmetika', bg: '#FAF5FF', accent: '#7E22CE', motif: 'perfume' },
  { id: 'honey', label: 'Togʻ asali', category: 'Oziq-ovqat', bg: '#FFFBEB', accent: '#D97706', motif: 'honey' },
  { id: 'nuts', label: 'Yongʻoq va bodom', category: 'Oziq-ovqat', bg: '#FEF3C7', accent: '#B45309', motif: 'nuts' },
  { id: 'tea', label: 'Koʻk choy', category: 'Oziq-ovqat', bg: '#ECFDF5', accent: '#059669', motif: 'tea' },
  { id: 'sweets', label: 'Sharq shirinliklari', category: 'Oziq-ovqat', bg: '#FFF7ED', accent: '#EA580C', motif: 'sweets' },
  { id: 'ceramic', label: 'Rishton lagani', category: 'Hunarmandchilik', bg: '#EFF6FF', accent: '#1D4ED8', motif: 'ceramic' },
  { id: 'suzani', label: 'Samarqand soʻzanasi', category: 'Hunarmandchilik', bg: '#FEF2F2', accent: '#B91C1C', motif: 'suzani' },
  { id: 'teapot', label: 'Paxta choynak', category: 'Hunarmandchilik', bg: '#F0F9FF', accent: '#0369A1', motif: 'teapot' },
  { id: 'lamp', label: 'Interyer chiroq', category: 'Uy-roʻzgʻor', bg: '#FAF8F5', accent: '#854D0E', motif: 'lamp' },
  { id: 'rug', label: 'Qoʻl toʻqima gilam', category: 'Uy-roʻzgʻor', bg: '#F5F3EE', accent: '#9A3412', motif: 'rug' },
  { id: 'vase', label: 'Minimal vaza', category: 'Uy-roʻzgʻor', bg: '#F2F7F6', accent: '#0F766E', motif: 'vase' },
];

export const PRODUCT_ARTWORKS: Record<string, string> = Object.fromEntries(
  SAMPLE_PRODUCT_SPECS.map((s) => [s.id, makeProductSvgDataUri(s)])
);

export function getArtworkUri(idOrUrl: string): string {
  if (!idOrUrl) return PRODUCT_ARTWORKS['silk-dress'];
  if (idOrUrl.startsWith('data:') || idOrUrl.startsWith('http') || idOrUrl.startsWith('/')) {
    return idOrUrl;
  }
  return PRODUCT_ARTWORKS[idOrUrl] ?? PRODUCT_ARTWORKS['silk-dress'];
}
