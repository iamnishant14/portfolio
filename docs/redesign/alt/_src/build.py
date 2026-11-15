#!/usr/bin/env python3
"""Build script for alternate portfolio mock designs.

Joines content.html, base.css, pre.js, post.js with each version's own CSS
and scene script to generate <slug>/mock.html files. This follows MOCK-GATE
Stage 1: use the build system, not standalone HTML.

Each version directory expects:
  - mock_html_fragment (or mock.html) — section header / structure snippet
  - custom.css — full-page styles (palette, fonts, layout)
  - scene.js — Three.js + GSAP scroll-trigger animation script

The script reads from docs/redesign/alt/<slug>/ and writes to docs/redesign/alt/<slug>/mock.html.
"""

import posixpath
import sys

PROJECT_ROOT = posixpath.dirname(posixpath.abspath(__file__))
ALT_DIR = posixpath.join(PROJECT_ROOT, 'alt')


def read_template(name):
    """Read a shared template file."""
    path = posixpath.join(ALT_DIR, name)
    if not posixpath.exists(path):
        raise FileNotFoundError(f"Template '{name}' not found")
    with open(path, 'r') as f:
        return f.read()


def load_version(slug):
    """Load all files from one version's directory."""
    slug_dir = posixpath.join(ALT_DIR, slug)
    if not posixpath.isdir(slug_dir):
        raise FileNotFoundError(f"Version directory '{slug_dir}' does not exist")

    versions = {}
    # Template files
    for tpl in ['content.html', 'base.css', 'pre.js', 'post.js']:
        try:
            versions[tpl] = read_template(tpl)
        except FileNotFoundError:
            pass

    # Per-version files
    for fn in ['custom.css', 'scene.js']:
        fp = posixpath.join(slug_dir, fn)
        if posixpath.isfile(fp):
            with open(fp, 'r') as f:
                versions[fn] = f.read()

    # Optional: hero-only extra HTML fragment
    fp = posixpath.join(slug_dir, 'hero_extra.html')
    if posixpath.isfile(fp):
        with open(fp, 'r') as f:
            versions['hero_extra'] = f.read()

    return versions


def build(slug):
    """Generate mock.html for one version."""
    print(f"[build] Processing {slug}")

    try:
        v = load_version(slug)
    except FileNotFoundError:
        print(f"[build] Skipping {slug} — directory missing")
        return False

    # Build the final HTML
    parts = []

    # Content structure (from template or per-version)
    parts.append(v.get('content.html', ''))

    # Custom page style
    parts.append(v.get('custom.css', ''))

    # Pre-scripts (theme toggle, intro logic etc.)
    parts.append(v.get('pre.js', ''))

    # Scene script (Three.js + GSAP ScrollTrigger)
    parts.append(v.get('scene.js', ''))

    # Hero extra fragment if provided
    if v.get('hero_extra'):
        parts.insert(2, v['hero_extra'])

    html = '\n'.join(parts)
    out_path = posixpath.join(ALT_DIR, slug, 'mock.html')
    with open(out_path, 'w') as f:
        f.write(html)

    print(f"[build] Wrote {out_path}")
    return True


def main():
    if len(sys.argv) > 1:
        slug = sys.argv[1]
        success = build(slug)
        sys.exit(0 if success else 1)
    else:
        alt_dirs = sorted(d for d in posixpath.listdir(ALT_DIR) if posixpath.isdir(posixpath.join(ALT_DIR, d)))
        print(f"[build] Found {len(alt_dirs)} versions")
        for s in alt_dirs:
            build(s)


if __name__ == '__main__':
    main()