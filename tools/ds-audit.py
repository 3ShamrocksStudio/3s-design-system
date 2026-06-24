#!/usr/bin/env python3
"""
ds-audit.py — 3Shamrocks Studio Design-System compliance auditor.

The enforcement teeth behind COMPLIANCE.md. Point it at a product's HTML/CSS
file (or a directory) and it scores how well that product inherits the design
system: token usage vs ad-hoc colour, the logo + copyright rule, RTL readiness,
focus styles, tap targets, and the data-brand contract.

It is deliberately dependency-free (Python 3 stdlib only) so it runs anywhere —
on a laptop, in CI, or in a pre-commit hook.

Usage:
    python3 tools/ds-audit.py <file-or-dir> [more files...]
    python3 tools/ds-audit.py ../../Shomer/Core/shomer.html
    python3 tools/ds-audit.py --json ../../Fairent/index.html
    python3 tools/ds-audit.py --strict <file>     # non-zero exit if not PASS

Exit code: 0 if every audited file scores >= --min (default 70, or 90 with
--strict); 1 otherwise. Wire it into CI to BLOCK a non-compliant product.

© 2026 3Shamrocks Studio. All rights reserved.
"""
import argparse
import json
import os
import re
import sys

# ----------------------------------------------------------------------------
# Heuristics. These are intentionally conservative: a check only fails on clear
# evidence, and "info" notes never cost points. The point is to GUIDE, not nag.
# ----------------------------------------------------------------------------

HEX_RE = re.compile(r"#[0-9a-fA-F]{3,8}\b")
VAR_RE = re.compile(r"var\(\s*--[a-z0-9-]+", re.I)
RGBA_RE = re.compile(r"\brgba?\([^)]*\)", re.I)
# hexes that are allowed even in a token-pure product (pure black/white, fully
# transparent, and the canonical 3S logo backing) — not counted as "ad-hoc".
HEX_ALLOW = {"#fff", "#ffffff", "#000", "#000000", "#0000", "#00000000"}
COPYRIGHT_RE = re.compile(r"©\s*2026\s*3Shamrocks Studio", re.I)
LOGO_RE = re.compile(r"3shamrocks(?:_black)?\.png|3shamrocks.*\.svg", re.I)
FOCUS_RE = re.compile(r":focus-visible|--focus-ring|outline\s*:", re.I)
RTL_RE = re.compile(r'dir\s*=\s*["\']rtl["\']|direction\s*:\s*rtl|margin-inline|inset-inline|padding-inline', re.I)
HEBREW_RE = re.compile(r"[֐-׿]")
BRAND_ATTR_RE = re.compile(r'data-brand\s*=\s*["\']([a-z0-9-]+)["\']', re.I)
MODE_ATTR_RE = re.compile(r'data-mode\s*=\s*["\'](light|dark)["\']', re.I)
REDUCED_MOTION_RE = re.compile(r"prefers-reduced-motion", re.I)
TAPSIZE_RE = re.compile(r"(min-height|height)\s*:\s*4[4-9]px|min-height\s*:\s*4[4-9]px", re.I)
# colour properties most likely to carry an ad-hoc value
COLOR_PROP_RE = re.compile(r"(?:^|[;{])\s*(?:color|background|background-color|border-color|fill|stroke|box-shadow)\s*:", re.I)


def grade(score):
    if score >= 90: return "A — PASS (ship-ready)"
    if score >= 80: return "B — PASS (minor gaps)"
    if score >= 70: return "C — CONDITIONAL (close gaps before launch)"
    if score >= 50: return "D — NEEDS WORK"
    return "F — NOT COMPLIANT"


def audit_text(text, name):
    """Return (score:int, checks:list[dict]) for one file's contents."""
    checks = []

    def add(key, label, ok, weight, detail, kind="check"):
        checks.append(dict(key=key, label=label, ok=ok, weight=weight,
                           detail=detail, kind=kind))

    # --- 1. Token usage vs ad-hoc colour -----------------------------------
    vars_used = len(VAR_RE.findall(text))
    hexes = [h for h in HEX_RE.findall(text) if h.lower() not in HEX_ALLOW]
    rgbas = RGBA_RE.findall(text)
    raw_colors = len(hexes) + len(rgbas)
    token_share = vars_used / (vars_used + raw_colors) if (vars_used + raw_colors) else 0.0
    add("tokens", "Colour comes from tokens, not ad-hoc hex/rgba",
        token_share >= 0.66, 28,
        f"{vars_used} var() refs vs {raw_colors} raw colour literals "
        f"({len(hexes)} hex + {len(rgbas)} rgba) — {token_share*100:.0f}% tokenised "
        f"(target ≥ 66%).")

    # --- 2. data-brand contract --------------------------------------------
    brands = set(BRAND_ATTR_RE.findall(text))
    add("brand", "Themed via a data-brand contract",
        bool(brands), 10,
        f"data-brand found: {', '.join(sorted(brands))}." if brands
        else "No data-brand attribute — product is not declaring its theme.")

    # --- 3. Light + dark mode ----------------------------------------------
    modes = set(m.lower() for m in MODE_ATTR_RE.findall(text))
    has_dark = "dark" in modes or "data-mode" in text or "prefers-color-scheme" in text
    add("mode", "Declares a colour mode (light/dark aware)",
        has_dark, 6,
        f"modes seen: {', '.join(sorted(modes)) or 'none'}.", kind="soft")

    # --- 4. Logo + copyright ------------------------------------------------
    has_logo = bool(LOGO_RE.search(text))
    has_copyright = bool(COPYRIGHT_RE.search(text))
    add("logo", "Real 3Shamrocks studio logo present (not fabricated)",
        has_logo, 8,
        "3shamrocks logo asset referenced." if has_logo
        else "No 3shamrocks logo asset found.")
    add("copyright", "Exact studio copyright line present",
        has_copyright, 12,
        "Found “© 2026 3Shamrocks Studio”." if has_copyright
        else "Missing the canonical “© 2026 3Shamrocks Studio” line.")

    # --- 5. Accessibility: focus + tap + reduced motion --------------------
    add("focus", "Visible focus styles (focus-visible / --focus-ring)",
        bool(FOCUS_RE.search(text)), 10,
        "Focus styling present." if FOCUS_RE.search(text)
        else "No :focus-visible / --focus-ring / outline rule detected.")
    add("tap", "Has ≥ 44px tap targets",
        bool(TAPSIZE_RE.search(text)), 6,
        "44px+ control sizing detected." if TAPSIZE_RE.search(text)
        else "No explicit ≥ 44px control sizing found.", kind="soft")
    add("motion", "Respects prefers-reduced-motion",
        bool(REDUCED_MOTION_RE.search(text)), 4,
        "prefers-reduced-motion handled." if REDUCED_MOTION_RE.search(text)
        else "No prefers-reduced-motion query.", kind="soft")

    # --- 6. RTL / Hebrew (required for IL-first products) ------------------
    has_rtl = bool(RTL_RE.search(text))
    has_hebrew = bool(HEBREW_RE.search(text))
    # RTL is REQUIRED only when the product actually ships Hebrew; otherwise info.
    if has_hebrew:
        add("rtl", "RTL support for Hebrew content",
            has_rtl, 10,
            "Hebrew text present and RTL handling found." if has_rtl
            else "Hebrew text present but NO dir=rtl / logical properties — RTL gap.")
    else:
        add("rtl", "RTL readiness (no Hebrew shipped — informational)",
            True, 0,
            "No Hebrew content; RTL not required for this product.", kind="info")

    # score: sum of (weight where ok) / sum of weights, on the 0..100 scale.
    total_w = sum(c["weight"] for c in checks)
    got_w = sum(c["weight"] for c in checks if c["ok"])
    score = round(100 * got_w / total_w) if total_w else 0
    return score, checks


def collect_files(paths):
    out = []
    exts = (".html", ".htm", ".css")
    for p in paths:
        if os.path.isdir(p):
            for root, _dirs, files in os.walk(p):
                if any(skip in root for skip in (".git", "node_modules", "__pycache__")):
                    continue
                for f in files:
                    if f.lower().endswith(exts):
                        out.append(os.path.join(root, f))
        else:
            out.append(p)
    return out


def main(argv=None):
    ap = argparse.ArgumentParser(description="3S Design-System compliance auditor")
    ap.add_argument("paths", nargs="+", help="file(s) or dir(s) to audit")
    ap.add_argument("--json", action="store_true", help="emit JSON")
    ap.add_argument("--strict", action="store_true", help="require A/B (>=90) to pass")
    ap.add_argument("--min", type=int, default=None, help="minimum passing score")
    args = ap.parse_args(argv)

    threshold = args.min if args.min is not None else (90 if args.strict else 70)
    files = collect_files(args.paths)
    results = []
    worst = 100
    for path in files:
        try:
            with open(path, "r", encoding="utf-8", errors="replace") as fh:
                text = fh.read()
        except OSError as e:
            print(f"  !! cannot read {path}: {e}", file=sys.stderr)
            continue
        score, checks = audit_text(text, path)
        worst = min(worst, score)
        results.append(dict(file=path, score=score, grade=grade(score), checks=checks))

    if args.json:
        print(json.dumps(dict(threshold=threshold, results=results), indent=2))
        return 0 if worst >= threshold else 1

    BOLD, DIM, RST = "\033[1m", "\033[2m", "\033[0m"
    GRN, YEL, RED = "\033[32m", "\033[33m", "\033[31m"
    for r in results:
        col = GRN if r["score"] >= 80 else (YEL if r["score"] >= 70 else RED)
        print(f"\n{BOLD}{r['file']}{RST}")
        print(f"  {col}{BOLD}{r['score']}/100  —  {r['grade']}{RST}")
        for c in r["checks"]:
            if c["kind"] == "info":
                mark, mc = "i", DIM
            elif c["ok"]:
                mark, mc = "✓", GRN
            else:
                mark, mc = ("—" if c["kind"] == "soft" else "✗",
                            YEL if c["kind"] == "soft" else RED)
            print(f"    {mc}{mark}{RST} {c['label']}")
            print(f"        {DIM}{c['detail']}{RST}")
    print()
    ok = worst >= threshold
    tag = (GRN + "PASS" + RST) if ok else (RED + "FAIL" + RST)
    print(f"{BOLD}Gate (min {threshold}): {tag}{RST}  — lowest score {worst}/100\n")
    return 0 if ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
