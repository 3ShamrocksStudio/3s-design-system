/* ============================================================================
 * 3SDS → FIGMA · 04-starter-library.js
 * Adds the library "shell": a Cover page and a Tokens specimen board (color
 * swatches bound to the Theme variables + a type-scale specimen). Run LAST.
 * The swatches re-skin when you switch the board frame's Theme mode — the
 * fastest way to eyeball any brand × light/dark. After this, mark the file as a
 * Published Library (Assets → Publish) so products can subscribe.
 * ========================================================================== */
(async () => {
  for (const s of ['Regular','Medium','Semi Bold','Bold'])
    try { await figma.loadFontAsync({ family:'Inter', style:s }); } catch(e){}
  const all = await figma.variables.getLocalVariablesAsync();
  const byName = {}; all.forEach(v => byName[v.name] = v);
  const C = n => byName['color/'+n] || byName['brand/'+n] || byName['neutral/'+n];
  const fillVar = (node, name) => { let f={type:'SOLID',color:{r:0,g:0,b:0},opacity:1};
    f = figma.variables.setBoundVariableForPaint(f,'color',C(name)); node.fills=[f]; };
  const strokeVar = (node, name, w=1) => { let s={type:'SOLID',color:{r:0,g:0,b:0}};
    s = figma.variables.setBoundVariableForPaint(s,'color',C(name)); node.strokes=[s]; node.strokeWeight=w; };
  const txt = (chars, { weight='Regular', size=14, color } = {}) => { const t=figma.createText();
    t.fontName={family:'Inter',style:weight}; t.characters=chars; t.fontSize=size; if(color) fillVar(t,color); return t; };

  // --- COVER page ---
  const cover = figma.createPage(); cover.name = '— Cover —';
  if (figma.setCurrentPageAsync) await figma.setCurrentPageAsync(cover); else figma.currentPage = cover;
  const hero = figma.createFrame(); hero.name='Cover'; hero.resize(1200, 630);
  hero.layoutMode='VERTICAL'; hero.primaryAxisAlignItems='CENTER'; hero.counterAxisAlignItems='CENTER';
  hero.primaryAxisSizingMode='FIXED'; hero.counterAxisSizingMode='FIXED'; hero.itemSpacing=16;
  hero.paddingTop=hero.paddingBottom=120; fillVar(hero,'bg');
  const t1 = txt('3Shamrocks Studio', { weight:'Semi Bold', size:20, color:'accent-text' });
  const t2 = txt('Design System v3.0', { weight:'Bold', size:64, color:'text' });
  const t3 = txt('One architecture · many brand worlds · source of truth in Figma', { size:18, color:'text-secondary' });
  hero.appendChild(t1); hero.appendChild(t2); hero.appendChild(t3);

  // --- TOKENS specimen page ---
  const tk = figma.createPage(); tk.name = '3SDS — Tokens';
  if (figma.setCurrentPageAsync) await figma.setCurrentPageAsync(tk); else figma.currentPage = tk;
  const board = figma.createFrame(); board.name='Theme specimen — switch this frame’s mode to re-skin';
  board.layoutMode='VERTICAL'; board.itemSpacing=24; board.paddingTop=board.paddingBottom=40; board.paddingLeft=board.paddingRight=40;
  board.primaryAxisSizingMode='AUTO'; board.counterAxisSizingMode='FIXED'; board.resize(900, 10);
  fillVar(board,'bg');
  board.appendChild(txt('Semantic colors', { weight:'Bold', size:24, color:'text' }));

  const swatchRow = (names) => { const row = figma.createFrame(); row.name='row';
    row.layoutMode='HORIZONTAL'; row.itemSpacing=12; row.fills=[]; row.primaryAxisSizingMode='AUTO'; row.counterAxisSizingMode='AUTO';
    for (const n of names) { const cell = figma.createFrame(); cell.name=n;
      cell.layoutMode='VERTICAL'; cell.itemSpacing=8; cell.fills=[]; cell.primaryAxisSizingMode='AUTO'; cell.counterAxisSizingMode='FIXED'; cell.resize(120,10);
      const sw = figma.createFrame(); sw.resize(120,72);
      sw.topLeftRadius=sw.topRightRadius=sw.bottomLeftRadius=sw.bottomRightRadius=10;
      if (C(n)) fillVar(sw, n); strokeVar(sw,'border',1);
      const lab = txt(n, { size:12, color:'text-secondary' });
      cell.appendChild(sw); cell.appendChild(lab); row.appendChild(cell); }
    return row; };
  board.appendChild(swatchRow(['bg','surface','surface-sunken','accent','accent-soft','accent-text']));
  board.appendChild(swatchRow(['text','text-secondary','text-muted','border','field-border','overlay']));
  board.appendChild(swatchRow(['success','warning','danger','info','safe','caution']));
  board.appendChild(swatchRow(['brand-300','brand-500','brand-700','signature-400','signature-500','signature-600']));

  // type specimen
  board.appendChild(txt('Type scale', { weight:'Bold', size:24, color:'text' }));
  [['Display / Hero',48],['Heading',31],['Subheading',20],['Body large',18],['Body base',16],['Caption',12]]
    .forEach(([s,sz]) => board.appendChild(txt(s, { weight: sz>=31?'Bold':'Regular', size: sz, color:'text' })));

  if (figma.notify) figma.notify('3SDS starter library built ✓');
  console.log('Built Cover + Tokens specimen. Switch the specimen frame’s Theme mode to preview any brand. Publish the file as a Library when ready.');
})();
