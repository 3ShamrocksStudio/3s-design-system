/* ============================================================================
 * 3SDS → FIGMA · 01-variables.js
 * Recreates the 3Shamrocks Studio Design System v3.0 token architecture as
 * native Figma VARIABLES, the source of truth for every 3S product (incl. TALIAZ).
 *
 * HOW TO RUN: hand this whole file body to the `use_figma` tool as the JavaScript
 * to execute (or paste into a Figma dev-plugin code.js). It assumes the `figma`
 * Plugin API global and async support. Idempotent-ish: re-running creates a new
 * set of collections; delete old "3SDS / *" collections first if re-running.
 *
 * WHY THIS SHAPE: Figma variables hold CONCRETE values — they can't store the CSS
 * color-mix()/calc() expressions the 3SDS uses to DERIVE neutrals, radii, and dark
 * states. So this script embeds the same math the CSS does (Layer-0 primitives →
 * Layer-1 brand knobs → Layer-2 semantics) and RESOLVES every value to a real
 * hex/number, faithful to tokens.css + brands.css v3.0.
 *
 * COLLECTIONS PRODUCED:
 *   "3SDS / Primitives"  (1 mode)         — universal type sizes, spacing, weights,
 *                                            line-heights, tracking. Shared by all.
 *   "3SDS / Theme"       (brand × light/dark modes) — every SEMANTIC color role
 *                                            (bg, surface, text, accent, border,
 *                                            states…), the brand ramp + signature,
 *                                            and the resolved radius scale. This is
 *                                            what designers BIND to; switch a frame's
 *                                            mode to re-skin the whole UI per brand.
 * ========================================================================== */
(async () => {
  // ---------- LAYER 0 — PRIMITIVES (universal; rem→px @16, em→% for tracking) ----
  const TEXT = { xs:12, sm:14, base:16, lg:18, xl:20, '2xl':24, '3xl':31.25,
                 '4xl':39.06, '5xl':48.83, '6xl':61.04, '7xl':76.29 };
  const SPACE = { '0':0, '1':4, '2':8, '3':12, '4':16, '5':24, '6':32, '7':40, '8':48, '9':64, '10':96 };
  const WEIGHT = { regular:400, medium:500, semibold:600, bold:700 };
  const LEADING = { tight:1.14, snug:1.3, normal:1.55, relaxed:1.7 };
  const TRACKING = { tight:-2, normal:0, wide:4, caps:12 }; // PERCENT (em*100)
  const CONTAINER = 1180;

  // ---------- LAYER 1 — BRAND KNOBS (one block per product = a whole world) ------
  // ramp = [50,100,200,300,400,500,600,700,800,900,950]; sig = [400,500,600]
  const BRANDS = {
    '3s': { label:'3S', ramp:['#eeecfb','#dcd8f6','#bcb4ee','#9a8ee4','#7a6bd8','#5f4fcc','#4f41b8','#43388b','#2e2a63','#1d1c42','#121233'],
            sig:['#52cc7a','#2aa765','#18895b'], contrast:'#ffffff', tint:'#2d3f54', amt:9, radius:11 },
    trashure: { label:'Trashure', ramp:['#fff5e0','#ffe7b3','#ffd479','#ffc14d','#f7a92b','#ef8f12','#d4730a','#a8540a','#7a3d0c','#52290a','#341a07'],
            sig:['#2dd4bf','#14b8a6','#0d9488'], contrast:'#301a06', tint:'#0e6b6b', amt:11, radius:17, dTint:'#0a4f57', dAmt:18 },
    shomer: { label:'Shomer', ramp:['#e9eefb','#cfdaf5','#a3bce9','#6e92d8','#3f6ac4','#2350a8','#1b3f87','#16336b','#122850','#0e1d3a','#091227'],
            sig:['#f5cb45','#e0a82e','#b9871f'], contrast:'#ffffff', tint:'#1b2b4a', amt:10, radius:6,
            states:{ danger:'#dc2626', dangerFg:'#b91c1c' } },
    milo: { label:'Milo', ramp:['#fff1ec','#ffded3','#ffc1ad','#ff9e80','#fa7f5c','#ef6440','#cf4324','#ad3a23','#83301f','#5c241a','#3a160f'],
            sig:['#9ecf9e','#7bb37b','#5c925c'], contrast:'#ffffff', tint:'#b06a4a', amt:8, radius:22, dTint:'#7a4632', dAmt:14 },
    j8nix: { label:'J8nix', ramp:['#fdf6e3','#fbebbb','#f7d877','#f2c33f','#e9ad1e','#d4920f','#ad720c','#85560d','#5e3d0c','#3f2908','#271905'],
            sig:['#f0556b','#e11d48','#be123c'], contrast:'#1a1206', tint:'#2a2018', amt:14, radius:4, dTint:'#3a2c1c', dAmt:16 },
    fairent: { label:'Fairent', ramp:['#efedfa','#ddd9f4','#b8b2e8','#8a82d8','#5a4fc0','#3f33a0','#312783','#2a2070','#241a63','#1c1450','#140d3b'],
            sig:['#a8d233','#95c11f','#789a18'], contrast:'#ffffff', tint:'#312783', amt:8, radius:11, dTint:'#241a63', dAmt:20,
            states:{ success:'#5e8c14', successFg:'#4a6f10', warning:'#b07706', warningFg:'#8a5e05',
                     danger:'#cc2f3a', dangerFg:'#a51f29', info:'#3f33a0', infoFg:'#2a2070' } },
  };

  // ---------- color helpers (sRGB color-mix faithful to the CSS) -----------------
  const hex2rgb = h => { h=h.replace('#',''); if(h.length===3) h=h.split('').map(c=>c+c).join('');
    return { r:parseInt(h.slice(0,2),16), g:parseInt(h.slice(2,4),16), b:parseInt(h.slice(4,6),16) }; };
  // color-mix(in srgb, A p%, B): A weighted p, B weighted (1-p). p in 0..1.
  const mix = (A, B, p) => { const a=hex2rgb(A), b=hex2rgb(B);
    const m=(x,y)=>Math.round(x*p + y*(1-p)); return rgb2hex(m(a.r,b.r), m(a.g,b.g), m(a.b,b.b)); };
  const rgb2hex = (r,g,b) => '#'+[r,g,b].map(v=>Math.max(0,Math.min(255,v)).toString(16).padStart(2,'0')).join('');
  // → Figma paint {r,g,b,a} 0..1. accepts '#hex' or {hex, a}
  const paint = v => { const hex = (typeof v==='string') ? v : v.hex; const a = (typeof v==='string') ? 1 : (v.a ?? 1);
    const c = hex2rgb(hex); return { r:c.r/255, g:c.g/255, b:c.b/255, a }; };

  // neutral ramp generated from one tint + amt (mirrors tokens.css :root,[data-brand])
  function neutrals(tint, amtPct) {
    const A = amtPct/100;
    return {
      '0':'#ffffff',
      '25':  mix(tint, '#f8fafc', A*0.35),
      '50':  mix(tint, '#f1f4f8', A*0.5),
      '100': mix(tint, '#e6eaf0', A*0.7),
      '200': mix(tint, '#d3d9e2', A),
      '300': mix(tint, '#b4bdca', A),
      '400': mix(tint, '#8893a4', A),
      '500': mix(tint, '#626d7e', A),
      '600': mix(tint, '#485160', A),
      '700': mix(tint, '#333b48', A*1.4),
      '800': mix(tint, '#212732', A*1.7),
      '900': mix(tint, '#161b24', A*2),
      '950': mix(tint, '#0d111a', A*2.4),
    };
  }
  // radii from one unit (mirrors tokens.css)
  const radii = u => ({ xs:+(u*0.45).toFixed(2), sm:u, md:+(u*1.5).toFixed(2), lg:+(u*2.3).toFixed(2),
                        xl:+(u*3.4).toFixed(2), '2xl':+(u*4.6).toFixed(2), pill:999 });

  // ---------- LAYER 2 — resolve every SEMANTIC token for a brand × mode -----------
  // Returns { colors:{name:'#hex'|{hex,a}}, radius:{name:px}, ramp:{...}, sig:{...} }
  function resolveTheme(key, dark) {
    const B = BRANDS[key];
    const tint = dark && B.dTint ? B.dTint : B.tint;
    const amt  = dark && B.dAmt  ? B.dAmt  : B.amt;
    const n = neutrals(tint, amt);
    const r = B.ramp, sig = B.sig, sm = B.states || {};

    // brand ramp + signature exposed directly (for gradients, charts, accents)
    const ramp = { 'brand-50':r[0],'brand-100':r[1],'brand-200':r[2],'brand-300':r[3],'brand-400':r[4],
      'brand-500':r[5],'brand-600':r[6],'brand-700':r[7],'brand-800':r[8],'brand-900':r[9],'brand-950':r[10],
      'signature-400':sig[0],'signature-500':sig[1],'signature-600':sig[2] };

    let colors;
    if (!dark) {
      // ----- LIGHT (tokens.css :root / [data-mode=light]) -----
      colors = {
        'bg':n['25'], 'bg-subtle':n['50'],
        'surface':n['0'], 'surface-raised':n['0'], 'surface-sunken':n['50'],
        'overlay':{ hex:'#101729', a:0.45 },
        'text':n['900'], 'text-secondary':n['600'], 'text-muted':n['500'],
        'text-on-accent':B.contrast, 'text-inverse':n['0'],
        'border':n['200'], 'border-strong':n['300'], 'border-subtle':n['100'],
        'field-bg':n['0'], 'field-border':n['300'],
        'accent':r[6], 'accent-hover':r[7], 'accent-soft':r[0], 'accent-text':r[7],
        'success': sm.success||'#16a34a', 'success-bg': sm.successBg||'#dcfce7', 'success-fg': sm.successFg||'#15803d',
        'warning': sm.warning||'#f59e0b', 'warning-bg': sm.warningBg||'#fef3c7', 'warning-fg': sm.warningFg||'#b45309',
        'danger':  sm.danger ||'#e5484d', 'danger-bg':  sm.dangerBg ||'#fee2e2', 'danger-fg':  sm.dangerFg ||'#c4373c',
        'info':    sm.info   ||'#3b82f6', 'info-bg':    sm.infoBg   ||'#dbeafe', 'info-fg':    sm.infoFg   ||'#2563eb',
      };
    } else {
      // ----- DARK (tokens.css [data-mode=dark]) -----
      const n850 = n['900']; // --n-850 fallback to --n-900 per CSS
      colors = {
        'bg':n['950'], 'bg-subtle':n['900'],
        'surface':n850, 'surface-raised':n['800'], 'surface-sunken':n['900'],
        'overlay':{ hex:'#04070e', a:0.66 },
        'text':n['50'], 'text-secondary':n['300'],
        'text-muted': mix(n['400'], n['300'], 0.5),
        'text-on-accent':B.contrast, 'text-inverse':n['950'],
        'border':{ hex:n['300'], a:0.16 }, 'border-strong':{ hex:n['300'], a:0.28 }, 'border-subtle':{ hex:n['300'], a:0.09 },
        'field-bg':n['900'], 'field-border':{ hex:n['300'], a:0.22 },
        'accent':r[4], 'accent-hover':r[3], 'accent-soft':{ hex:r[5], a:0.20 }, 'accent-text':r[3],
        // DS dark-mode state defaults (brand light-state overrides intentionally not
        // re-applied in dark; the v3.0 dark block re-sets states globally).
        'success':'#34d399', 'success-bg':mix('#16a34a', n['900'], 0.22), 'success-fg':'#34d399',
        'warning':'#fbbf24', 'warning-bg':mix('#f59e0b', n['900'], 0.22), 'warning-fg':'#fbbf24',
        'danger':'#f87171',  'danger-bg':mix('#e5484d', n['900'], 0.24),  'danger-fg':'#f87171',
        'info':'#60a5fa',    'info-bg':mix('#3b82f6', n['900'], 0.24),    'info-fg':'#60a5fa',
      };
    }
    // role aliases (safe≡success, caution≡warning) — concrete copies
    colors['safe']=colors['success']; colors['safe-bg']=colors['success-bg']; colors['safe-fg']=colors['success-fg'];
    colors['caution']=colors['warning']; colors['caution-bg']=colors['warning-bg']; colors['caution-fg']=colors['warning-fg'];
    // expose every neutral step too (useful primitives inside a branded world)
    Object.keys(n).forEach(k => colors['n-'+k]=n[k]);
    Object.assign(colors, ramp);

    return { colors, radius: radii(B.radius) };
  }

  // =================== BUILD: PRIMITIVES collection ==============================
  const prim = figma.variables.createVariableCollection('3SDS / Primitives');
  const pMode = prim.modes[0].modeId; prim.renameMode(pMode, 'Default');
  const mkFloat = (coll, mode, name, val) => { const v = figma.variables.createVariable(name, coll, 'FLOAT'); v.setValueForMode(mode, val); return v; };
  Object.entries(TEXT).forEach(([k,v]) => mkFloat(prim, pMode, `type/size-${k}`, v));
  Object.entries(SPACE).forEach(([k,v]) => mkFloat(prim, pMode, `space/${k}`, v));
  Object.entries(WEIGHT).forEach(([k,v]) => mkFloat(prim, pMode, `type/weight-${k}`, v));
  Object.entries(LEADING).forEach(([k,v]) => mkFloat(prim, pMode, `type/leading-${k}`, v));
  Object.entries(TRACKING).forEach(([k,v]) => mkFloat(prim, pMode, `type/tracking-${k}`, v));
  mkFloat(prim, pMode, 'layout/container', CONTAINER);

  // =================== BUILD: THEME collection (brand × light/dark) ==============
  const theme = figma.variables.createVariableCollection('3SDS / Theme');
  // mode list: first brand light renames default mode; rest are added
  const order = Object.keys(BRANDS);
  const modeIds = {}; // "key|dark" -> modeId
  let first = true;
  for (const key of order) {
    for (const dark of [false, true]) {
      const name = `${BRANDS[key].label} ${dark ? 'Dark' : 'Light'}`;
      let id;
      if (first) { id = theme.modes[0].modeId; theme.renameMode(id, name); first = false; }
      else { id = theme.addMode(name); }
      modeIds[`${key}|${dark}`] = id;
    }
  }

  // Resolve all themes first so we know the full token name set
  const resolved = {};
  for (const key of order) for (const dark of [false,true]) resolved[`${key}|${dark}`] = resolveTheme(key, dark);

  // collect every color + radius token name (union; all themes share the same set)
  const sample = resolved[`${order[0]}|false`];
  const colorNames = Object.keys(sample.colors);
  const radiusNames = Object.keys(sample.radius);

  // create COLOR variables, set per mode
  const colorVars = {};
  for (const name of colorNames) {
    const grp = name.startsWith('n-') ? 'neutral' : name.startsWith('brand-') ? 'brand'
              : name.startsWith('signature-') ? 'brand' : 'color';
    const v = figma.variables.createVariable(`${grp}/${name}`, theme, 'COLOR');
    for (const mk of Object.keys(modeIds)) v.setValueForMode(modeIds[mk], paint(resolved[mk].colors[name]));
    colorVars[name] = v;
  }
  // create RADIUS variables (FLOAT), set per mode
  const radiusVars = {};
  for (const name of radiusNames) {
    const v = figma.variables.createVariable(`radius/${name}`, theme, 'FLOAT');
    for (const mk of Object.keys(modeIds)) v.setValueForMode(modeIds[mk], resolved[mk].radius[name]);
    radiusVars[name] = v;
  }

  // ---------- publish a small manifest other scripts can read off the file -------
  figma.root.setPluginData('3sds-version', '3.0');
  figma.root.setPluginData('3sds-theme-collection', theme.id);
  figma.root.setPluginData('3sds-prim-collection', prim.id);

  const log = `3SDS v3.0 variables built:
  • Primitives: ${prim.variableIds.length} vars (type/space/weight/leading/tracking)
  • Theme: ${theme.variableIds.length} vars across ${Object.keys(modeIds).length} modes
    (${order.map(k=>BRANDS[k].label).join(', ')} × Light/Dark)
  Bind components to "3SDS / Theme" color + radius vars; switch a frame's mode to re-skin.`;
  if (figma.notify) figma.notify('3SDS variables built ✓');
  console.log(log);
})();
