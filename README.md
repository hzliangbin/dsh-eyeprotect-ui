# 护眼模式 / Eye Care Mode

A persistent DeepSeek Harness Web UI plugin that makes long coding sessions a little kinder to your eyes and body.

It combines a warm token-level eye-care theme with a 20-minute distance break and a 30-minute stand-and-hydrate reminder. Settings stay in the local browser storage; nothing is sent to a Host service or written to the session log.

![Eye Care Mode settings page](assets/screenshots/settings.png)

## What it does

- **Warm eye-care palette.** Layers a low-glare paper/olive token palette over the current theme, preserving the host's light/dark preference. It is a token overlay, not a replacement theme, so every host control keeps working.
- **20-minute distance break.** Every 20 minutes a calm in-app overlay asks you to look about 6 metres away for 20 seconds, with a visible countdown ring.
- **30-minute stand-and-hydrate break.** Every 30 minutes a second reminder asks you to stand up, walk, and drink water.
- **Ambient HUD.** A small pill in the bottom-right corner shows the next break and opens a compact control panel with theme/reminder switches and manual previews.
- **Settings page.** `设置 → 护眼模式` contains both toggles, both live countdowns, preview buttons, and the 20-20-20 rule.
- **Local only.** Settings and next-due times live in `localStorage`; nothing is sent to a Host service or added to the session log. Reminders run only while the DSH window is open.

## Install

- **From the DSH marketplace:** open **Plugins**, search for **Eye Care Mode**, and install it.
- **From npm:** add `dsh-eyeprotect-ui` to a DSH profile, for example `dsh plugin add dsh-eyeprotect-ui@1.0.0`.
- **As a local bundle:** use the Harness Plugin Manager with this directory as a local bundle, or call `plugin_manager` with `action: install_bundle` and this directory as the absolute `target`.

The bundle patch mounts one Host row; the Client half is loaded through `dsh.client`.

## Screenshots

| Eye-care settings | Ambient HUD | Distance-break reminder |
| --- | --- | --- |
| ![Eye-care settings](assets/screenshots/settings.png) | ![Ambient HUD](assets/screenshots/hud.png) | ![Distance-break reminder](assets/screenshots/eye-break.png) |

## Files

| File | Purpose |
| --- | --- |
| `package.json` | Bundle manifest, `dsh.bundle.patch`, `dsh.client`, locale/icon exports |
| `cordis.patch.yml` | Inserts the `dsh-eyeprotect-ui` row |
| `index.js` | Empty Host half (the feature is entirely Web UI) |
| `client.js` | Theme overlay, timers, HUD, reminder overlay, Settings section |
| `locale/en.json`, `locale/zh.json` | Plugin Manager title/description |
| `icon.svg` | Original eye-and-leaf icon |
| `assets/icon-180.png` | Marketplace tile icon |
| `assets/screenshots/` | Screenshots used in the README and marketplace listing |
| `screenshots.json` | Screenshot manifest read by plugin storefronts |
| `LICENSE` | MIT license |

## Notes

- Timers are timestamp-based, so a throttled background tab still catches up rather than drifting.
- Both reminders share one overlay queue: if two are due at once, the eye break appears first and the stand reminder follows.
- If a host dialog (Settings, the model picker, etc.) is open when a break is due, the reminder waits instead of rendering underneath it. The HUD shows “Break ready”, the Eye Care settings page explains that it starts when the dialog closes, and the first tick after closing starts the break.
- The completed eye-break card clears itself after a few seconds, so an unattended break does not block the next reminder.
- `window.__DSH_EYEPROTECT__` exposes a small namespaced debug helper (`getState`, `preview`, `dismiss`, `snooze`, `setSchedule`, `reset`) for verification; it is removed when the Client half unloads.

## Compatibility

- Declared DSH range: `^0.4.0-rc.2` (verified live on DSH `0.4.0-rc.2`).
- Client bundle for React 19's shared React runtime; no separate React copy is bundled.
- Settings UI and HUD copy: 简体中文 and English. Other DSH locales fall back to one of these dictionaries.

## License

[MIT](LICENSE)
