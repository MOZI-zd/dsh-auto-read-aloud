# Auto read-aloud and voice auto-send

Adds one compact **语音功能** menu trigger to the composer tool row. Its trigger shows `语音功能 · 关/开 ▾`; clicking it opens a popup grouped above the composer with three small controls: **自动朗读**, **语音自动发送**, and **切换：自动关闭 / 切换：手动关闭**. Click outside the popup or press Escape to close the popup; the three controls inside it keep their state.

Both feature switches are off by default and reset to off after a page reload or DSH client reload. The selector chooses between **切换：自动关闭** (the default) and **切换：手动关闭**. In automatic mode, changing sessions or leaving the chat view turns both switches off. In manual mode, they stay as they are when you change sessions or leave the view — only clicking a feature switch turns it off. The selector preference is saved in browser localStorage; a page reload or DSH restart still resets the two feature switches themselves to off. Switching to another session with a feature still armed keeps that armed state for the original session only; switching the same feature on in another session replaces it (one armed session per feature).

## Install

Tested on DeepSeek Harness 0.4.0-rc.1 (`engines.dsh`: `^0.4.0-rc.1`).

1. In **Plugins**, enable the official **Voice input** and **Read aloud** bundles, then sign in to a DeepSeek account or configure an API key.
2. Click **Add plugin** and enter the repository address `https://github.com/MOZI-zd/dsh-auto-read-aloud.git` (or an absolute path to this folder after downloading it). Install and enable the bundle.
3. Open a session. A single **语音功能** menu appears in the composer tool row. Click it to open the grouped 自动朗读, 语音自动发送 and 切换：自动关闭/手动关闭 switches. Turn on only what you need.

Cloud speech recognition and synthesis are billed to the user's own DeepSeek account or API key. The plugin stores no credential.

## Auto read-aloud

When switched on, each new completed assistant reply in that session is read automatically through the enabled official read-aloud bundle. The reading uses DeepSeek cloud speech synthesis and is billed per submitted character. The official per-message Read aloud button remains available for manual playback.

Only replies whose final message sequence is newer than the baseline captured at the switch click are read, so old messages are skipped. After a reading completes the switch briefly shows 已自动朗读 and then returns to 自动朗读：开. The plugin does not change the model, session log, or permissions. If the official read-aloud bundle is disabled or has no DeepSeek account/API key, auto read cannot work. With the default 切换：自动关闭 selector, switching to another session disarms the switch; with 切换：手动关闭 it stays armed for its original session until you click it off.

Feasibility check on 2026-12-23: the switch was turned on from the composer and a completed reply was read to the end without any per-message click; the switch showed 已自动朗读 after completion. Turning the switch off returned it to 自动朗读：关.

## Voice auto-send

**Voice auto-send** is a separate switch. It does not start or stop recording: the user still clicks the microphone, speaks, and clicks Stop. After a successful official voice-input transcription is inserted, the plugin submits that text automatically instead of waiting for the Send click. The switch shows 语音自动发送：开 · 已发送 after a successful automatic submission.

It only auto-sends when the official voice input was transcribing at the moment `inputActions.insertText` was accepted, the draft was empty, there were no attachments, the session was not running or waiting for an earlier submission, and the transcription does not begin with `/`. Otherwise the transcript stays in the composer and the switch shows 未发送. It does not add silence detection, auto-stop, auto-start, or continuous listening.

Feasibility check on 2026-12-23: with Voice auto-send switched on, the user clicked the microphone, spoke, clicked Stop, and the transcribed message was submitted and received without pressing Send. The switch showed 语音自动发送：开 · 已发送 and the composer cleared. Both switches were then returned to off.

## Using both switches

Both switches can be on together. A successful voice turn was tested end to end: voice → auto-send → assistant reply → auto-read with no per-message clicks. Each switch keeps its own state.

Integration safeguards: while auto-read is loading or playing, starting a voice recording or clicking the official per-message Read aloud control interrupts the auto reading (it stays armed for the next new reply). A reply is skipped if voice input is active or the official manual reading is active when that reply completes; the switch shows 自动朗读：开 · 未朗读 for about eight seconds so the skip is not silent. Blocked voice auto-sends show 未发送 with the reason in the hover title (existing draft, attachments, slash command, reply running, or changed input state). The 已自动朗读 and 已发送 confirmations are transient (about six and four seconds). Starting a reply or disarming clears the automated state. Accessible names are stable (自动朗读 / 语音自动发送); the visible text carries the state. After this build loaded, the user retested the main combined flow (voice → auto-send → reply → auto-read) and confirmed hearing the reply. The recording-interrupt, manual-interrupt, session-switch and skip-notice branches have been implemented and syntax-checked but have not yet been exercised with a real recording or manual click.

## License

[MIT](LICENSE)

## Development

This is a local DSH bundle. Its Host entry is an empty presence. The browser entry in `client.js` registers one voice menu in `conversation.input.left` and a hidden probe in `conversation.chat.assistant-actions`, which exists only for a completed turn's closing assistant reply. The menu popup is rendered through the standard `useDocumentPortal()` hook and positioned above its trigger; its three controls stay mounted while the popup is hidden so their effects (including the voice auto-send `insertText` wrapper and session-leave cleanup) remain active.

Auto read reuses the official `readAloud.plan` / `readAloud.synthesize` client APIs and plays the returned PCM through one Web Audio context, created and resumed by the switch click.

Performance: while auto-read is idle, the plugin keeps no document-wide DOM observer or capture click listener. Conflict detection (a voice recording starting, or the official manual Read aloud control being clicked) is attached only while auto-read is loading or playing and disconnected when playback stops. Chat node lookups for the toggle baseline and for every assistant-action probe are cached per immutable `ChatSnapshot` in a `WeakMap`, so each published snapshot costs one linear node scan shared by all selectors. The probe count follows the rendered turn tails (the chat is virtualized), not the full session length.

Voice auto-send temporarily wraps the standard `inputActions.insertText` while its switch is on. When the official voice input inserts a successful transcript (its activity element is `data-voice-activity="transcribing"`), the wrapper validates the preconditions and calls `inputActions.submit()` after the draft state settles. It restores the original method when the switch is off or the component unmounts. The wrapper relies on the official voice-input DOM attribute and on DSH 0.4.0-rc.1's slot/action APIs; recheck it after a DSH upgrade.
