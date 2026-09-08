#!/usr/bin/env python3
"""
Cloudflare Pages Static Site Exporter for Abhinav Singh Portfolio.
Compiles Django dynamic templates, database records, static assets, and media files
into a production-ready 'dist/' directory deployable on Cloudflare Pages for free.
"""

import os
import sys
import shutil
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
DIST_DIR = BASE_DIR / "dist"

def main():
    print("🚀 Starting Cloudflare Pages static export...")

    # 1. Setup Django environment
    os.environ.setdefault("DJANGO_SETTINGS_MODULE", "portfolio_core.settings")
    import django
    django.setup()

    from django.test import RequestFactory
    from portfolio.views import index_view

    # 2. Render Django index page
    print("📄 Rendering dynamic portfolio index...")
    rf = RequestFactory()
    request = rf.get("/")
    response = index_view(request)

    if response.status_code != 200:
        print(f"❌ Error: View returned status code {response.status_code}")
        sys.exit(1)

    html_content = response.content.decode("utf-8")

    # 3. Clean and prepare dist/ directory
    if DIST_DIR.exists():
        shutil.rmtree(DIST_DIR)
    DIST_DIR.mkdir(parents=True, exist_ok=True)

    # 4. Write dist/index.html
    index_html_path = DIST_DIR / "index.html"
    with open(index_html_path, "w", encoding="utf-8") as f:
        f.write(html_content)
    print(f"✅ Generated {index_html_path} ({len(html_content)} bytes)")

    # 5. Copy static assets
    static_src = BASE_DIR / "static"
    static_dst = DIST_DIR / "static"
    if static_src.exists():
        shutil.copytree(static_src, static_dst)
        print(f"✅ Copied static files to {static_dst}")

    # 6. Copy media files (profile pic, resume, certificates)
    media_src = BASE_DIR / "media"
    media_dst = DIST_DIR / "media"
    if media_src.exists():
        shutil.copytree(media_src, media_dst)
        print(f"✅ Copied media files (resume & certificates) to {media_dst}")

    # 7. Copy Cloudflare Pages functions into dist
    func_src = BASE_DIR / "functions"
    func_dst = DIST_DIR / "functions"
    if func_src.exists():
        shutil.copytree(func_src, func_dst)
        print(f"✅ Copied Cloudflare Functions to {func_dst}")

    # 8. Write Cloudflare Pages _headers file
    headers_content = """/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: SAMEORIGIN
  Referrer-Policy: strict-origin-when-cross-origin

/static/*
  Cache-Control: public, max-age=31536000, immutable

/media/*
  Cache-Control: public, max-age=86400
"""
    with open(DIST_DIR / "_headers", "w", encoding="utf-8") as f:
        f.write(headers_content)
    print("✅ Created Cloudflare _headers file")

    # 8. Write Cloudflare Pages _redirects file
    redirects_content = """/api/contact/ /api/contact 308
/api/assistant/ /api/assistant 308
/api/github/ /api/github 308
"""
    with open(DIST_DIR / "_redirects", "w", encoding="utf-8") as f:
        f.write(redirects_content)
    print("✅ Created Cloudflare _redirects file")

    print("\n🎉 Export complete! Your portfolio is ready for Cloudflare Pages in 'dist/'.")

if __name__ == "__main__":
    main()
