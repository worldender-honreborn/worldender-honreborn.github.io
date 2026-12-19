# WORLDENDER Mods — HoN Reborn Website

Static showcase and direct-download catalog hosted on GitHub Pages at **https://worldender-honreborn.github.io/**.

- Browse previews, search, and filter **WORLDENDER** mods for **Heroes of Newerth Reborn** (EN / TH).
- Download raw `.honmod` files directly — **no `.exe` required**.
- Optional companion download link for open-source [Ender ModMan](https://github.com/nightkungzeroone/Ender-ModMan) (built directly by GitHub Actions with build provenance attestation).
- Load any compatible CORS-enabled `catalog.json` feed via **Connect Catalog** (or `?catalog=<url>`).

## Auto-Sync

`.github/workflows/pages.yml` automatically copies `catalog.json` from [`nightkungzeroone/ender-mods`](https://github.com/nightkungzeroone/ender-mods/releases/latest) and the latest release metadata from [`nightkungzeroone/Ender-ModMan`](https://github.com/nightkungzeroone/Ender-ModMan/releases/latest) on every push to `main`, every hour via cron, and whenever triggered manually (**Actions → Deploy GitHub Pages → Run workflow**).

## Local Preview

```powershell
npx --yes serve site -l 4173
# or: py -3 -m http.server 4173 --directory site
```

## License

MIT — see [LICENSE](LICENSE).
