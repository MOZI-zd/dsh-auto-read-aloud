# Changelog

## 1.2.0 — 2026-12-29

- Add a third composer selector: **切换：自动关闭** (default) / **切换：手动关闭**.
- Automatic mode keeps the existing behavior: changing sessions or leaving the chat view turns both feature switches off.
- Manual mode leaves both feature switches as they are when changing sessions or leaving the view, so they stay on until the user clicks them off. The preference is saved in localStorage and defaults to automatic; each feature still tracks one armed session at a time and both feature switches still reset to off after a page reload or DSH restart.
- Verified in the live UI on 2026-12-29: with both feature switches on and the selector set to manual, going to Plugins and back kept both switches on; switching the selector to automatic and repeating the view change turned both off. The manual preference also survived the hot reload before being switched back to automatic.

## 1.1.0 — 2026-12-28

- DSH 0.4.0-rc.1 compatibility: require `^0.4.0-rc.1` in `engines.dsh`.
- Migrate the Read Aloud remote dependency from the legacy `remote.readAloud` association key to `remote:readAloud` (property access `ctx.remote.readAloud` is unchanged). The old dotted key was still accepted by 0.4.0-rc.1 with a compatibility shim but is planned for removal.
- Re-verified the client slot registrations and both composer switches load on DSH 0.4.0-rc.1.

## 1.0.0 — 2026-12-23

- Add the independent **自动朗读** switch: new completed assistant replies are read through the official DeepSeek cloud read-aloud service.
- Add the independent **语音自动发送** switch: after the official voice input finishes transcribing, a successful transcript is submitted automatically when the draft is empty and the session is idle.
- Keep both switches independent, off by default, in memory only, and resettable after a page or client reload.
- Interrupt auto-read when a voice recording starts or the official per-message read-aloud control is clicked; skip a reply read while recording/manual reading is active and show 未朗读.
- Show transient 已自动朗读 and 已发送 confirmations, and reason-specific 未发送 tooltips.
- Disarm when switching sessions or unloading, clean up playback/requests, and use stable accessible names for the switches.
- Tested live on DSH 0.3.0-rc.4 on Windows: auto-read alone, auto-send alone, and the combined voice → auto-send → reply → auto-read flow with both switches on. The late echo/manual-interrupt guards, session-switch reset, and blocked-send branches are implemented but not individually exercised in the live UI at the time of this release.
