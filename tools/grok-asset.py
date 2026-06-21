#!/usr/bin/env python3
"""
3Shamrocks Studio — Grok Asset Pipeline helper
==============================================
Generate on-brand assets (logos, heroes, icons, textures) via the xAI Grok
image API. This is the SHARED tool every 3S product build calls — it never
hard-codes a brand, it takes a prompt and (optionally) a 3S asset "type" that
wraps the prompt in a premium, on-brand scaffold.

KEY HANDLING
  • Reads XAI_API_KEY from the environment if already exported, otherwise from
    the secrets env file (default: ~/Desktop/3S Projects/3S-SECRETS.env, or
    $S3_SECRETS_ENV).
  • The key is NEVER printed, logged, or written anywhere.

VERIFIED (2026-06-19)
  • Endpoint : https://api.x.ai/v1/images/generations
  • Model    : grok-2-image   (alias: grok-2-image-1212)
  • Auth     : Bearer <XAI_API_KEY>  → key authenticates successfully.
  • NOTE     : at time of writing the xAI team has no credits/licenses, so
    generation returns HTTP 403 permission-denied. The moment credits are added
    at https://console.x.ai this script works unchanged.

USAGE
  python3 grok-asset.py --prompt "..." --out hero.png
  python3 grok-asset.py --type hero  --brand "Trashure-Hunters: warm sandy, gold+teal, playful" \
                        --prompt "a treasure map unfurling on a beach" --out public/hero.png
  python3 grok-asset.py --type icon  --prompt "a compass rose" --out public/icon.png
  python3 grok-asset.py --selftest                 # tiny 1-image auth+billing probe

EXIT CODES
  0 ok · 2 bad args · 3 no key · 4 API error (exact error echoed) · 5 save error
"""
import argparse, base64, json, os, ssl, sys, urllib.request, urllib.error

API_URL = "https://api.x.ai/v1/images/generations"
# 2026-06-21: xAI deprecated grok-2-image. Current image models on the team:
#   grok-imagine-image  ·  grok-imagine-image-quality (premium)
DEFAULT_MODEL = "grok-imagine-image-quality"
DEFAULT_SECRETS = os.path.expanduser("~/Desktop/3S Projects/3S-SECRETS.env")

# On-brand prompt scaffolds. The product passes its own brand description; the
# scaffold enforces the 3S "genuinely premium" bar and asset-specific framing.
SCAFFOLDS = {
    "logo": (
        "A clean, modern, premium vector-style logo mark. {brand}. "
        "Centered, generous negative space, crisp edges, flat or subtle-gradient, "
        "no text unless requested, no photographic realism, no drop shadows on a busy field. "
        "Subject: {prompt}."
    ),
    "icon": (
        "A single crisp app/UI icon, premium and minimal, consistent stroke weight, "
        "centered with padding, flat or duotone, scalable, no background clutter. {brand}. "
        "Subject: {prompt}."
    ),
    "hero": (
        "A premium hero/marketing image, rich depth and lighting, editorial quality, "
        "tasteful and uncluttered with clear negative space for overlaid text. {brand}. "
        "Scene: {prompt}."
    ),
    "texture": (
        "A subtle, seamless background texture/pattern, low-contrast, premium, "
        "non-distracting behind UI. {brand}. Motif: {prompt}."
    ),
    "raw": "{prompt}",   # no scaffold — prompt passed through verbatim
}


def ssl_ctx() -> ssl.SSLContext:
    """Verified TLS context. Fixes macOS Python missing-CA by preferring certifi,
    then the system bundle. Verification stays ON."""
    try:
        import certifi
        return ssl.create_default_context(cafile=certifi.where())
    except Exception:
        pass
    for p in ("/etc/ssl/cert.pem", "/usr/local/etc/openssl@3/cert.pem"):
        if os.path.exists(p):
            return ssl.create_default_context(cafile=p)
    return ssl.create_default_context()


_CTX = None
def ctx():
    global _CTX
    if _CTX is None:
        _CTX = ssl_ctx()
    return _CTX


def load_key() -> str:
    """Return XAI_API_KEY from env or the secrets file. Never prints it."""
    key = os.environ.get("XAI_API_KEY", "").strip()
    if key:
        return key
    path = os.environ.get("S3_SECRETS_ENV", DEFAULT_SECRETS)
    try:
        with open(path, "r", encoding="utf-8") as fh:
            for line in fh:
                line = line.strip()
                if line.startswith("XAI_API_KEY="):
                    return line.split("=", 1)[1].strip().strip('"').strip("'")
    except OSError:
        pass
    return ""


def mask(key: str) -> str:
    if len(key) < 12:
        return "set" if key else "MISSING"
    return f"{key[:4]}…{key[-4:]} (len {len(key)})"


def build_prompt(args) -> str:
    scaffold = SCAFFOLDS.get(args.type, SCAFFOLDS["raw"])
    brand = f"Brand world: {args.brand}." if args.brand else ""
    return scaffold.format(prompt=args.prompt, brand=brand).strip()


def call_api(key: str, model: str, prompt: str, n: int, fmt: str):
    body = json.dumps({
        "model": model,
        "prompt": prompt,
        "n": n,
        "response_format": fmt,   # "url" or "b64_json"
    }).encode()
    req = urllib.request.Request(
        API_URL, data=body,
        headers={"Authorization": f"Bearer {key}", "Content-Type": "application/json"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=90, context=ctx()) as resp:
            return json.loads(resp.read().decode()), None
    except urllib.error.HTTPError as e:
        try:
            err = json.loads(e.read().decode())
        except Exception:
            err = {"code": e.code, "error": e.reason}
        return None, err
    except urllib.error.URLError as e:
        return None, {"code": "network", "error": str(e.reason)}


def save_image(item: dict, out_path: str):
    os.makedirs(os.path.dirname(os.path.abspath(out_path)) or ".", exist_ok=True)
    if item.get("b64_json"):
        with open(out_path, "wb") as fh:
            fh.write(base64.b64decode(item["b64_json"]))
        return out_path
    if item.get("url"):
        with urllib.request.urlopen(item["url"], timeout=90, context=ctx()) as r, open(out_path, "wb") as fh:
            fh.write(r.read())
        return out_path
    raise ValueError("response item had neither b64_json nor url")


def main():
    p = argparse.ArgumentParser(description="3S Grok asset generator")
    p.add_argument("--prompt", help="what to generate")
    p.add_argument("--out", help="output file path (e.g. public/hero.png)")
    p.add_argument("--type", choices=list(SCAFFOLDS), default="raw",
                   help="asset type scaffold (default: raw = prompt verbatim)")
    p.add_argument("--brand", default="", help="one-line brand-world description")
    p.add_argument("--model", default=DEFAULT_MODEL)
    p.add_argument("--n", type=int, default=1, help="number of images (1-10)")
    p.add_argument("--format", choices=["url", "b64_json"], default="b64_json")
    p.add_argument("--selftest", action="store_true",
                   help="tiny auth/billing probe — generates 1 image, saves nothing on failure")
    args = p.parse_args()

    key = load_key()
    if not key:
        print("ERROR: XAI_API_KEY not found (env or secrets file).", file=sys.stderr)
        sys.exit(3)
    print(f"xAI key: {mask(key)}  ·  model: {args.model}  ·  endpoint: {API_URL}", file=sys.stderr)

    if args.selftest:
        args.prompt, args.type, args.n = "a small flat green shamrock test icon", "raw", 1

    if not args.prompt:
        print("ERROR: --prompt is required (or use --selftest).", file=sys.stderr)
        sys.exit(2)

    prompt = build_prompt(args)
    data, err = call_api(key, args.model, prompt, args.n, args.format)

    if err is not None:
        print("ERROR from xAI image API (verbatim):", file=sys.stderr)
        print(json.dumps(err, indent=2), file=sys.stderr)
        if isinstance(err.get("error"), str) and "credit" in err["error"].lower():
            print("\nHINT: the key is valid but the xAI team has no credits/licenses. "
                  "Add credits at https://console.x.ai then re-run.", file=sys.stderr)
        sys.exit(4)

    items = data.get("data", [])
    if not items:
        print(f"ERROR: no images returned. Raw: {json.dumps(data)[:400]}", file=sys.stderr)
        sys.exit(4)

    if args.selftest:
        print(f"SELFTEST OK — xAI returned {len(items)} image(s). Generation works.")
        sys.exit(0)

    if not args.out:
        print("ERROR: --out required to save.", file=sys.stderr)
        sys.exit(2)

    try:
        if len(items) == 1:
            path = save_image(items[0], args.out)
            print(f"Saved → {path}")
        else:
            base, ext = os.path.splitext(args.out)
            for i, it in enumerate(items):
                print(f"Saved → {save_image(it, f'{base}-{i+1}{ext}')}")
    except Exception as e:
        print(f"ERROR saving image: {e}", file=sys.stderr)
        sys.exit(5)

    if items[0].get("revised_prompt"):
        print(f"(grok revised prompt: {items[0]['revised_prompt'][:160]}…)", file=sys.stderr)


if __name__ == "__main__":
    main()
