/* ============================================================================
 * 3SDS → FIGMA · 02-type-styles.js
 * Creates the 3SDS type scale as named Figma TEXT STYLES (1.250 major-third,
 * 16px base — identical to tokens.css). Run AFTER 01-variables.js.
 *
 * FONTS: brand display faces (Space Grotesk, Sora, Quicksand, Oswald, Baloo 2,
 * Heebo…) are per-brand knobs and may not be enabled in the file. Figma can only
 * apply fonts it can load, so this script defaults BODY + DISPLAY to "Inter"
 * (ships with Figma) and lists each brand's real display font in the style
 * description, so you swap the family per product without renaming styles.
 * To use a brand's real face: enable that Google font in the file, then change
 * the DISPLAY styles' family — sizes/weights/leading stay correct.
 * ========================================================================== */
(async () => {
  const BODY = 'Inter', DISPLAY = 'Inter'; // safe defaults; swap DISPLAY per brand
  // load every weight we use up-front
  const styles = [
    { name:'Display/Hero',  family:DISPLAY, weight:'Bold',      size:76.29, leading:1.14, tracking:-2 },
    { name:'Display/H1',    family:DISPLAY, weight:'Bold',      size:48.83, leading:1.14, tracking:-2 },
    { name:'Display/H2',    family:DISPLAY, weight:'Bold',      size:39.06, leading:1.14, tracking:-2 },
    { name:'Display/H3',    family:DISPLAY, weight:'Semi Bold', size:24,    leading:1.14, tracking:0 },
    { name:'Display/H4',    family:DISPLAY, weight:'Semi Bold', size:20,    leading:1.3,  tracking:0 },
    { name:'Body/Large',    family:BODY,    weight:'Regular',   size:18,    leading:1.55, tracking:0 },
    { name:'Body/Base',     family:BODY,    weight:'Regular',   size:16,    leading:1.55, tracking:0 },
    { name:'Body/Small',    family:BODY,    weight:'Regular',   size:14,    leading:1.55, tracking:0 },
    { name:'Body/Strong',   family:BODY,    weight:'Semi Bold', size:16,    leading:1.55, tracking:0 },
    { name:'Label/Base',    family:BODY,    weight:'Medium',    size:14,    leading:1.3,  tracking:0 },
    { name:'Label/Small',   family:BODY,    weight:'Semi Bold', size:12,    leading:1.3,  tracking:1 },
    { name:'Eyebrow/Caps',  family:BODY,    weight:'Semi Bold', size:12,    leading:1.3,  tracking:12 },
    { name:'Caption',       family:BODY,    weight:'Regular',   size:12,    leading:1.3,  tracking:0 },
    { name:'Button',        family:BODY,    weight:'Semi Bold', size:14,    leading:1,    tracking:1 },
    { name:'Code',          family:'Roboto Mono', weight:'Regular', size:14, leading:1.55, tracking:0 },
  ];
  // preload fonts (fall back to Inter Regular if a weight/family is missing)
  const want = [...new Set(styles.map(s => `${s.family}|${s.weight}`))];
  for (const w of want) {
    const [family, style] = w.split('|');
    try { await figma.loadFontAsync({ family, style }); }
    catch (e) { await figma.loadFontAsync({ family:'Inter', style:'Regular' }); }
  }
  const BRAND_FONTS = '3S: Space Grotesk · Trashure: Baloo 2 · Shomer: Sora · Milo: Quicksand · J8nix: Oswald · Fairent: Heebo';
  for (const s of styles) {
    const ts = figma.createTextStyle();
    ts.name = s.name;
    try { ts.fontName = { family:s.family, style:s.weight }; }
    catch (e) { ts.fontName = { family:'Inter', style:'Regular' }; }
    ts.fontSize = s.size;
    ts.lineHeight = { value: Math.round(s.size * s.leading), unit:'PIXELS' };
    ts.letterSpacing = { value: s.tracking, unit:'PERCENT' };
    if (s.name.startsWith('Display'))
      ts.description = `Display style — swap family per brand. ${BRAND_FONTS}`;
  }
  if (figma.notify) figma.notify(`3SDS type styles built ✓ (${styles.length})`);
  console.log(`Built ${styles.length} text styles. Default family Inter; brand display fonts: ${BRAND_FONTS}`);
})();
