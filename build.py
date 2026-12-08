"""Bundles the quiz into one self-contained HTML file (dist/kuiz.html).

All CSS, JS and figure images are inlined, so the single file works when
opened from anywhere (Safari, a published link, sent to a phone).
Usage: python3 build.py
"""
import base64
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
OUT = ROOT / "dist" / "kuiz.html"


def inline_images(js_text):
    """Replace "img/x.jpg" references with data: URIs."""
    def repl(match):
        path = ROOT / match.group(1)
        if not path.exists():
            sys.exit(f"Missing image: {path}")
        data = base64.b64encode(path.read_bytes()).decode("ascii")
        return f'"data:image/jpeg;base64,{data}"'
    return re.sub(r'"(img/[\w.-]+\.jpg)"', repl, js_text)


def main():
    html = (ROOT / "index.html").read_text(encoding="utf-8")

    css = (ROOT / "css/style.css").read_text(encoding="utf-8")
    html = html.replace('<link rel="stylesheet" href="css/style.css">', f"<style>\n{css}\n</style>")

    def script_repl(match):
        src = ROOT / match.group(1)
        if not src.exists():
            sys.exit(f"Missing script: {src}")
        code = inline_images(src.read_text(encoding="utf-8")).replace("</script", "<\\/script")
        return "<script>\n" + code + "\n</script>"

    html = re.sub(r'<script src="([^"]+)"></script>', script_repl, html)

    leftovers = re.findall(r'(?:src|href)="(?:css|js|data|img)/', html)
    if leftovers:
        sys.exit(f"Unbundled references remain: {leftovers}")

    OUT.parent.mkdir(exist_ok=True)
    OUT.write_text(html, encoding="utf-8")
    print(f"Wrote {OUT} ({OUT.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    main()
