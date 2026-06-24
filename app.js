/* Playbook site behaviour — sanitized, no eval, no external input. */
(function () {
  "use strict";

  var BRANDS = [
    { id: "3s",       name: "3S Studio",        tag: "crafted · indigo",     pname: "Studio Console" },
    { id: "trashure", name: "Trashure-Hunters", tag: "playful · round",      pname: "Treasure Map" },
    { id: "shomer",   name: "Shomergency",      tag: "civic · sharp",        pname: "Guardian Alert" },
    { id: "milo",     name: "Milo",             tag: "soft · pillowy",       pname: "Milo's Day" },
    { id: "j8nix",    name: "J8NIX",            tag: "premium · bold",       pname: "High Roller" },
    { id: "fairent",  name: "Fairent · הוגן",   tag: "trust · rounded",      pname: "שכר הוגן" }
  ];

  /* ---- page color mode ---- */
  function setMode(mode) {
    document.documentElement.setAttribute("data-mode", mode);
    var l = document.getElementById("mLight"), d = document.getElementById("mDark");
    if (l) l.setAttribute("aria-selected", String(mode === "light"));
    if (d) d.setAttribute("aria-selected", String(mode === "dark"));
    // brand-world frames mirror the page mode
    document.querySelectorAll("[data-world]").forEach(function (w) { w.setAttribute("data-mode", mode); });
    try { localStorage.setItem("pb-mode", mode); } catch (e) {}
  }
  window.setMode = setMode;

  /* ---- live brand switch (framework page component playground) ---- */
  function setBrand(id, el) {
    var host = document.getElementById("playground");
    if (host) host.setAttribute("data-brand", id);
    document.querySelectorAll(".bdot").forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
    if (el) el.setAttribute("aria-pressed", "true");
    var lbl = document.getElementById("brandName");
    if (lbl) { var b = BRANDS.filter(function (x) { return x.id === id; })[0]; lbl.textContent = b ? b.name : id; }
  }
  window.setBrand = setBrand;

  /* ---- mini-app frame markup for a world (fixed template, no injection) ---- */
  function frameMarkup(pname) {
    return '' +
      '<div class="frame__hd"><h5>' + pname + '</h5><span>Same components · its own world</span></div>' +
      '<div class="frame__bd">' +
        '<div class="frame__card"><div class="t">Today’s quest</div><div class="s">3 of 5 complete</div></div>' +
        '<div class="row" style="gap:6px">' +
          '<span class="badge badge--success"><span class="dot"></span>Active</span>' +
          '<span class="badge badge--warning"><span class="dot"></span>Soon</span>' +
        '</div>' +
        '<div class="frame__btns"><div class="fbtn fbtn--p">Primary</div><div class="fbtn fbtn--s">Secondary</div></div>' +
      '</div>' +
      '<div class="frame__tabs"><span class="on">Home</span><span>Explore</span><span>You</span></div>';
  }

  /* ---- render the worlds gallery (the proof) ---- */
  function renderWorlds() {
    var host = document.getElementById("worlds");
    if (!host) return;
    var mode = document.documentElement.getAttribute("data-mode") || "light";
    BRANDS.forEach(function (b) {
      var col = document.createElement("div");
      var label = document.createElement("div");
      label.className = "world__label";
      label.setAttribute("data-brand", b.id);
      label.innerHTML = '<span class="world__dot"></span><div><div class="world__name">' + b.name +
        '</div><div class="world__tag">' + b.tag + '</div></div>';
      var frame = document.createElement("div");
      frame.className = "frame";
      frame.setAttribute("data-brand", b.id);
      frame.setAttribute("data-world", "1");
      frame.setAttribute("data-mode", mode);
      frame.innerHTML = frameMarkup(b.pname);
      col.appendChild(label);
      col.appendChild(frame);
      host.appendChild(col);
    });
  }

  /* ---- generic ramp builder ---- */
  function buildRamp(id, prefix, steps) {
    var host = document.getElementById(id);
    if (!host) return;
    steps.forEach(function (s) {
      var v = "--" + prefix + "-" + s;
      var cell = document.createElement("div");
      cell.style.background = "var(" + v + ")";
      var n = parseInt(s, 10) || 0;
      cell.style.color = n >= 400 ? "#fff" : "rgba(20,29,46,.7)";
      cell.textContent = s;
      host.appendChild(cell);
    });
  }
  window.buildRamp = buildRamp;

  /* ---- init ---- */
  document.addEventListener("DOMContentLoaded", function () {
    var saved = "light";
    try { saved = localStorage.getItem("pb-mode") || "light"; } catch (e) {}
    renderWorlds();
    setMode(saved);
  });
})();
