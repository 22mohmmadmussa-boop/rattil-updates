# rattil-updates

Public content layer for the «رتّل» app: the web version and the Android content
updates both read `manifest.json` from here.

- `packs/<surah>/surah.json` — the surah's text, page layout and clip list
- `packs/<surah>/<verse>.ogg` — one clip per verse
- `manifest.json` — what is available, with a version and a SHA-256 per file

Adding a surah means adding its folder and one manifest entry. Nothing else changes.
