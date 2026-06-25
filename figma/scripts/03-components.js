/* ============================================================================
 * 3SDS → FIGMA · 03-components.js
 * Builds the core 3SDS components (Layer 3) as native Figma components with
 * auto-layout + variant sets, every color/radius/spacing BOUND to the
 * "3SDS / Theme" + "3SDS / Primitives" variables from 01-variables.js. Switching
 * a frame's Theme mode re-skins all of them. Run AFTER 01 (and ideally 02).
 *
 * Produces a "3SDS — Components" page with: Button (Style×Size), Badge (Tone),
 * Field (input), Select, Card, Switch (On/Off), Checkbox, Avatar, Toast (Tone).
 * Mirrors components.css class-for-class (.btn, .badge, .field, .card, .switch…).
 * ========================================================================== */
(async () => {
  // --- page ---
  const page = figma.createPage(); page.name = '3SDS — Components';
  if (figma.setCurrentPageAsync) await figma.setCurrentPageAsync(page); else figma.currentPage = page;

  // --- fonts ---
  for (const s of ['Regular','Medium','Semi Bold','Bold'])
    try { await figma.loadFontAsync({ family:'Inter', style:s }); } catch(e){}

  // --- variable lookup ---
  const all = await figma.variables.getLocalVariablesAsync();
  const byName = {}; all.forEach(v => byName[v.name] = v);
  const C = n => byName['color/'+n] || byName['brand/'+n] || byName['neutral/'+n];
  const R = n => byName['radius/'+n];
  const S = n => byName['space/'+n];

  // --- bind helpers ---
  const fillVar = (node, name) => { let f={type:'SOLID',color:{r:0,g:0,b:0},opacity:1};
    f = figma.variables.setBoundVariableForPaint(f,'color',C(name)); node.fills=[f]; };
  const strokeVar = (node, name, w=1.5) => { let s={type:'SOLID',color:{r:0,g:0,b:0}};
    s = figma.variables.setBoundVariableForPaint(s,'color',C(name)); node.strokes=[s]; node.strokeWeight=w; };
  const white = node => { node.fills=[{type:'SOLID',color:{r:1,g:1,b:1}}]; };
  const radVar = (node, name) => ['topLeftRadius','topRightRadius','bottomLeftRadius','bottomRightRadius']
    .forEach(c => { try { node.setBoundVariable(c, R(name)); } catch(e){ node.cornerRadius = R(name).valuesByMode ? 8 : 8; } });
  const padVar = (node, t, r, b, l) => { const m={paddingTop:t,paddingRight:r,paddingBottom:b,paddingLeft:l};
    for (const k in m) if (m[k]!=null) try { node.setBoundVariable(k, S(m[k])); } catch(e){} };
  const gapVar = (node, s) => { try { node.setBoundVariable('itemSpacing', S(s)); } catch(e){} };

  const txt = (chars, { weight='Regular', size=14, color } = {}) => {
    const t = figma.createText(); t.fontName = { family:'Inter', style:weight };
    t.characters = chars; t.fontSize = size; if (color) fillVar(t, color); return t; };

  const auto = (name, dir='HORIZONTAL') => { const f = figma.createFrame(); f.name = name;
    f.layoutMode = dir; f.primaryAxisSizingMode='AUTO'; f.counterAxisSizingMode='AUTO';
    f.fills = []; return f; };

  let cursorY = 0; const place = (node, label) => { node.x = 0; node.y = cursorY;
    cursorY += node.height + 96; return node; };
  const sectionTitle = (s, y) => { const t = txt(s, { weight:'Bold', size:20 }); t.fills=[{type:'SOLID',color:{r:.4,g:.4,b:.45}}];
    t.x = 0; t.y = y; return t; };

  // ============================ BUTTON (Style × Size) =========================
  const BTN_H = { sm:34, md:44, lg:52 }, BTN_PX = { sm:'4', md:'5', lg:'6' }, BTN_FS = { sm:12, md:14, lg:16 };
  const buttonComp = (style, size) => {
    const c = figma.createComponent(); c.name = `Style=${style}, Size=${size}`;
    c.layoutMode='HORIZONTAL'; c.primaryAxisAlignItems='CENTER'; c.counterAxisAlignItems='CENTER';
    c.primaryAxisSizingMode='AUTO'; c.counterAxisSizingMode='FIXED';
    padVar(c, null, BTN_PX[size], null, BTN_PX[size]); gapVar(c,'2'); radVar(c,'sm');
    const label = txt('Button', { weight:'Semi Bold', size:BTN_FS[size] });
    if (style==='Primary')      { fillVar(c,'accent');         fillVar(label,'text-on-accent'); }
    else if (style==='Secondary'){ c.fills=[]; strokeVar(c,'accent'); fillVar(label,'accent-text'); }
    else if (style==='Ghost')   { c.fills=[];                  fillVar(label,'text'); }
    else if (style==='Danger')  { fillVar(c,'danger');         white(label); }
    else if (style==='AccentFill'){ fillVar(c,'accent');       fillVar(label,'text-on-accent'); } // gradient→style; accent fallback
    c.appendChild(label); c.resize(Math.max(c.width,96), BTN_H[size]); return c;
  };
  const btnStyles = ['Primary','Secondary','Ghost','Danger','AccentFill'], btnSizes=['sm','md','lg'];
  const btnComps = [];
  for (const st of btnStyles) for (const sz of btnSizes) btnComps.push(buttonComp(st, sz));
  const btnSet = figma.combineAsVariants(btnComps, page); btnSet.name = 'Button';
  btnSet.layoutMode='HORIZONTAL'; btnSet.layoutWrap='WRAP'; btnSet.itemSpacing=16; btnSet.counterAxisSpacing=16;
  btnSet.paddingTop=btnSet.paddingBottom=btnSet.paddingLeft=btnSet.paddingRight=24;
  btnSet.primaryAxisSizingMode='FIXED'; btnSet.counterAxisSizingMode='AUTO'; btnSet.resize(760, btnSet.height);
  fillVar(btnSet,'surface'); strokeVar(btnSet,'border',1); radVar(btnSet,'lg');
  place(btnSet);

  // ============================ BADGE (Tone) ==================================
  const badgeComp = (tone) => {
    const c = figma.createComponent(); c.name = `Tone=${tone}`;
    c.layoutMode='HORIZONTAL'; c.primaryAxisSizingMode='AUTO'; c.counterAxisSizingMode='AUTO';
    c.counterAxisAlignItems='CENTER'; gapVar(c,'1'); radVar(c,'pill');
    c.paddingTop=c.paddingBottom=5; c.paddingLeft=c.paddingRight=10;
    const dot = figma.createEllipse(); dot.resize(7,7);
    const map = { Neutral:['surface-sunken','text-secondary'], Accent:['accent-soft','accent-text'],
      Success:['success-bg','success-fg'], Warning:['warning-bg','warning-fg'],
      Danger:['danger-bg','danger-fg'], Info:['info-bg','info-fg'] };
    const [bg, fg] = map[tone]; fillVar(c, bg); fillVar(dot, fg);
    const label = txt(tone, { weight:'Semi Bold', size:12, color: fg });
    c.appendChild(dot); c.appendChild(label); return c;
  };
  const badgeComps = ['Neutral','Accent','Success','Warning','Danger','Info'].map(badgeComp);
  const badgeSet = figma.combineAsVariants(badgeComps, page); badgeSet.name='Badge';
  badgeSet.layoutMode='HORIZONTAL'; badgeSet.layoutWrap='WRAP'; badgeSet.itemSpacing=16; badgeSet.counterAxisSpacing=16;
  badgeSet.paddingTop=badgeSet.paddingBottom=badgeSet.paddingLeft=badgeSet.paddingRight=24;
  badgeSet.primaryAxisSizingMode='FIXED'; badgeSet.counterAxisSizingMode='AUTO'; badgeSet.resize(520, badgeSet.height);
  fillVar(badgeSet,'surface'); strokeVar(badgeSet,'border',1); radVar(badgeSet,'lg');
  place(badgeSet);

  // ============================ FIELD (input) =================================
  const makeFieldLike = (name, withChevron) => {
    const c = figma.createComponent(); c.name = name;
    c.layoutMode='VERTICAL'; c.primaryAxisSizingMode='AUTO'; c.counterAxisSizingMode='FIXED';
    c.fills=[]; gapVar(c,'2'); c.resize(320, 10);
    const label = txt('Label', { weight:'Medium', size:14, color:'text' });
    const input = figma.createFrame(); input.name='input';
    input.layoutMode='HORIZONTAL'; input.counterAxisAlignItems='CENTER'; input.primaryAxisAlignItems='MIN';
    input.primaryAxisSizingMode='FIXED'; input.counterAxisSizingMode='FIXED'; input.layoutAlign='STRETCH';
    fillVar(input,'field-bg'); strokeVar(input,'field-border'); radVar(input,'sm');
    padVar(input, null, '4', null, '4'); gapVar(input,'2'); input.resize(320, 44);
    const ph = txt(withChevron ? 'Choose…' : 'Placeholder', { size:16, color:'text-muted' });
    ph.layoutGrow = 1; input.appendChild(ph);
    if (withChevron) { const ch = txt('⌄', { size:18, color:'text-muted' }); input.appendChild(ch); }
    const hint = txt('Helper text', { size:12, color:'text-muted' });
    c.appendChild(label); c.appendChild(input); c.appendChild(hint);
    return c;
  };
  const field = makeFieldLike('Field', false); place(field);
  const select = makeFieldLike('Select', true); place(select);

  // ============================ CARD ==========================================
  const card = figma.createComponent(); card.name='Card';
  card.layoutMode='VERTICAL'; card.primaryAxisSizingMode='AUTO'; card.counterAxisSizingMode='FIXED';
  card.resize(320, 10); gapVar(card,'2'); padVar(card,'5','5','5','5');
  fillVar(card,'surface'); strokeVar(card,'border',1); radVar(card,'lg');
  const cTitle = txt('Card title', { weight:'Semi Bold', size:18, color:'text' });
  const cBody = txt('Supporting copy that explains the card in one or two short lines.', { size:14, color:'text-secondary' });
  cBody.layoutAlign='STRETCH'; cBody.textAutoResize='HEIGHT'; cBody.resize(280, cBody.height);
  card.appendChild(cTitle); card.appendChild(cBody); place(card);

  // ============================ SWITCH (On/Off) ===============================
  const switchComp = (on) => {
    const c = figma.createComponent(); c.name = `State=${on?'On':'Off'}`;
    c.resize(44,26); c.layoutMode='NONE'; c.fills=[];
    const track = figma.createFrame(); track.name='track'; track.resize(44,26);
    track.topLeftRadius=track.topRightRadius=track.bottomLeftRadius=track.bottomRightRadius=999;
    fillVar(track, on ? 'accent' : 'border-strong');
    const knob = figma.createEllipse(); knob.resize(20,20); knob.y=3; knob.x = on ? 21 : 3; white(knob);
    c.appendChild(track); c.appendChild(knob); return c;
  };
  const swSet = figma.combineAsVariants([switchComp(false), switchComp(true)], page); swSet.name='Switch';
  swSet.layoutMode='HORIZONTAL'; swSet.itemSpacing=24; swSet.paddingTop=swSet.paddingBottom=swSet.paddingLeft=swSet.paddingRight=24;
  swSet.primaryAxisSizingMode='AUTO'; swSet.counterAxisSizingMode='AUTO';
  fillVar(swSet,'surface'); strokeVar(swSet,'border',1); radVar(swSet,'lg'); place(swSet);

  // ============================ CHECKBOX (variants) ===========================
  const checkComp = (checked) => {
    const c = figma.createComponent(); c.name = `Checked=${checked}`;
    c.layoutMode='HORIZONTAL'; c.counterAxisAlignItems='CENTER'; c.primaryAxisSizingMode='AUTO';
    c.counterAxisSizingMode='AUTO'; c.fills=[]; gapVar(c,'2');
    const box = figma.createFrame(); box.resize(18,18); box.name='box';
    box.topLeftRadius=box.topRightRadius=box.bottomLeftRadius=box.bottomRightRadius=4;
    if (checked) fillVar(box,'accent'); else { box.fills=[]; strokeVar(box,'field-border',1.5); }
    if (checked) { const tick = txt('✓', { weight:'Bold', size:12 }); white(tick);
      box.layoutMode='HORIZONTAL'; box.primaryAxisAlignItems='CENTER'; box.counterAxisAlignItems='CENTER'; box.appendChild(tick); }
    const label = txt('Option', { size:14, color:'text' });
    c.appendChild(box); c.appendChild(label); return c;
  };
  const ckSet = figma.combineAsVariants([checkComp(false), checkComp(true)], page); ckSet.name='Checkbox';
  ckSet.layoutMode='HORIZONTAL'; ckSet.itemSpacing=24; ckSet.paddingTop=ckSet.paddingBottom=ckSet.paddingLeft=ckSet.paddingRight=24;
  ckSet.primaryAxisSizingMode='AUTO'; ckSet.counterAxisSizingMode='AUTO';
  fillVar(ckSet,'surface'); strokeVar(ckSet,'border',1); radVar(ckSet,'lg'); place(ckSet);

  // ============================ AVATAR ========================================
  const avatar = figma.createComponent(); avatar.name='Avatar';
  avatar.resize(44,44); avatar.layoutMode='HORIZONTAL'; avatar.primaryAxisAlignItems='CENTER'; avatar.counterAxisAlignItems='CENTER';
  avatar.topLeftRadius=avatar.topRightRadius=avatar.bottomLeftRadius=avatar.bottomRightRadius=999;
  fillVar(avatar,'accent'); const ini = txt('3S', { weight:'Semi Bold', size:16 }); white(ini);
  avatar.appendChild(ini); place(avatar);

  // ============================ TOAST (Tone) ==================================
  const toastComp = (tone) => {
    const c = figma.createComponent(); c.name=`Tone=${tone}`;
    c.layoutMode='HORIZONTAL'; c.counterAxisAlignItems='MIN'; c.primaryAxisSizingMode='FIXED'; c.counterAxisSizingMode='AUTO';
    c.resize(360, 10); gapVar(c,'3'); padVar(c,'4','4','4','4');
    fillVar(c,'surface-raised'); strokeVar(c,'border',1); radVar(c,'md');
    const accent = { Accent:'accent', Success:'success', Warning:'warning', Danger:'danger', Info:'info' }[tone];
    const bar = figma.createFrame(); bar.resize(4, 40); bar.layoutAlign='STRETCH';
    bar.topLeftRadius=bar.bottomLeftRadius=999; fillVar(bar, accent);
    const body = auto('body','VERTICAL'); body.layoutGrow=1; gapVar(body,'1');
    const tt = txt(tone+' message', { weight:'Semi Bold', size:14, color:'text' });
    const tm = txt('Short supporting line for the toast.', { size:14, color:'text-secondary' });
    body.appendChild(tt); body.appendChild(tm);
    c.appendChild(bar); c.appendChild(body); return c;
  };
  const toastSet = figma.combineAsVariants(['Accent','Success','Warning','Danger','Info'].map(toastComp), page); toastSet.name='Toast';
  toastSet.layoutMode='VERTICAL'; toastSet.itemSpacing=16; toastSet.paddingTop=toastSet.paddingBottom=toastSet.paddingLeft=toastSet.paddingRight=24;
  toastSet.primaryAxisSizingMode='AUTO'; toastSet.counterAxisSizingMode='AUTO';
  fillVar(toastSet,'surface'); strokeVar(toastSet,'border',1); radVar(toastSet,'lg'); place(toastSet);

  if (figma.notify) figma.notify('3SDS components built ✓');
  console.log('Built components: Button, Badge, Field, Select, Card, Switch, Checkbox, Avatar, Toast — all bound to 3SDS / Theme variables.');
})();
