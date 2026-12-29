/**
 * Auto read-aloud: an opt-in switch that reads the closing assistant reply of each newly completed turn.
 * It reuses the official readAloud Remote; the switch click creates and resumes the shared AudioContext.
 */
window.__ModuleLoader__.load({
  id: '@local/dsh-auto-read-aloud',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const NS = 'auto-read-aloud';

    const zh = {
      'toggle.label': '自动朗读：关',
      'toggle.on': '自动朗读：开',
      'toggle.done': '已自动朗读',
      'toggle.skipped': '未朗读',
      'a11y.read': '自动朗读',
      'a11y.send': '语音自动发送',
      'hint.skipped.voice': '上一条新回复完成时你正在录音或转写，所以这条没有自动朗读。',
      'hint.skipped.manual': '上一条新回复完成时正在手动朗读，所以这条没有自动朗读。',
      'toggle.loading': '自动朗读·准备中',
      'toggle.playing': '朗读中…',
      'toggle.error': '自动朗读出错',
      'toggle.unavailable': '自动朗读（不可用）',
      'hint.off': '点击开启自动朗读：之后新完成的回复会自动朗读。使用 DeepSeek 云端语音合成，按字符计费。',
      'hint.on': '自动朗读已开启。点击关闭并停止朗读。',
      'hint.loading': '正在准备朗读，点击可关闭自动朗读。',
      'hint.playing': '正在朗读这条回复，点击可关闭自动朗读并停止。',
      'hint.error': '自动朗读失败。点击关闭后可再试。',
      'hint.unavailable': '朗读不可用：需要登录 DeepSeek 账号或配置 API Key。',
      'voice.label': '语音自动发送：关',
      'voice.on': '语音自动发送：开',
      'voice.sent': '已发送',
      'voice.blocked': '未发送',
      'voice.hint.off': '点击开启语音自动发送。开启后，使用麦克风停止录音并成功识别的文字会直接发送；不会自动开始或停止录音。',
      'voice.hint.on': '语音自动发送已开启。停止录音并成功识别后，文字会自动发送；不会自动开始或停止录音。点击可关闭。',
      'voice.hint.blocked': '这次没有自动发送，文字已留在输入框。',
      'voice.reason.draft': '原因：输入框原本已有文字。',
      'voice.reason.attachments': '原因：输入框带有附件。',
      'voice.reason.command': '原因：转写内容以 / 开头，可能是一条指令。',
      'voice.reason.busy': '原因：正在回复或已有消息在等待提交。',
      'voice.reason.other': '原因：输入状态发生变化，或当前不适合自动发送。',
      'mode.auto': '切换：自动关闭',
      'mode.manual': '切换：手动关闭',
      'mode.a11y': '切换界面时自动关闭两个开关',
      'mode.hint.auto': '当前：切换会话或离开聊天界面时，「自动朗读」和「语音自动发送」会自动关闭。点击改为手动关闭。',
      'mode.hint.manual': '当前：切换会话或离开聊天界面时，两个开关保持原状，只有你手动点击开关才会关闭。点击改回自动关闭。刷新页面或重启 DSH 后，两个功能开关仍会恢复关闭。',
      'panel.trigger': '语音功能',
      'panel.on': '开',
      'panel.off': '关',
      'panel.aria': '语音功能菜单',
      'panel.heading': '语音功能',
      'panel.hint': '点击打开「自动朗读」「语音自动发送」和切换时的关闭方式设置。',
    };
    const en = {
      'toggle.label': 'Auto read aloud',
      'toggle.on': 'Auto read aloud · on',
      'toggle.done': 'auto-read done',
      'toggle.skipped': 'not read',
      'a11y.read': 'Auto read aloud',
      'a11y.send': 'Voice auto-send',
      'hint.skipped.voice': 'This reply was not read automatically because you were recording or transcribing when it completed.',
      'hint.skipped.manual': 'This reply was not read automatically because manual reading was active when it completed.',
      'toggle.loading': 'Auto read aloud · preparing',
      'toggle.playing': 'Reading aloud…',
      'toggle.error': 'Auto read aloud failed',
      'toggle.unavailable': 'Auto read aloud (unavailable)',
      'hint.off': 'Turn on auto read-aloud: new completed replies will be read automatically. Uses DeepSeek cloud speech synthesis, billed per character.',
      'hint.on': 'Auto read-aloud is on. Click to turn it off and stop reading.',
      'hint.loading': 'Preparing to read. Click to turn auto read-aloud off.',
      'hint.playing': 'Reading this reply. Click to turn auto read-aloud off and stop.',
      'hint.error': 'Auto read-aloud failed. Turn it off and try again.',
      'hint.unavailable': 'Read aloud is unavailable. Sign in to DeepSeek or configure an API key.',
      'voice.label': 'Voice auto-send: off',
      'voice.on': 'Voice auto-send: on',
      'voice.sent': 'sent',
      'voice.blocked': 'not sent',
      'voice.hint.off': 'Turn on voice auto-send. With it on, a successful microphone transcription is submitted automatically after you stop recording. It does not start or stop recording by itself.',
      'voice.hint.on': 'Voice auto-send is on. A successful transcription is submitted automatically after you stop recording. It does not start or stop recording by itself. Click to turn off.',
      'voice.hint.blocked': 'This transcription was not sent automatically. The text remains in the composer.',
      'voice.reason.draft': 'Reason: the composer already had text.',
      'voice.reason.attachments': 'Reason: the composer had attachments.',
      'voice.reason.command': 'Reason: the transcription begins with / and may be a command.',
      'voice.reason.busy': 'Reason: a reply is running or another message is waiting to be submitted.',
      'voice.reason.other': 'Reason: the input state changed or auto-send is not safe right now.',
      'mode.auto': 'On leave: auto-off',
      'mode.manual': 'On leave: manual off',
      'mode.a11y': 'Turn both switches off automatically when switching views',
      'mode.hint.auto': 'Current: changing sessions or leaving the chat view turns both switches off automatically. Click to use manual off.',
      'mode.hint.manual': 'Current: changing sessions or leaving the chat view leaves both switches as they are; only clicking a switch turns it off. Click to use auto-off. A page reload or DSH restart still resets both feature switches to off.',
      'panel.trigger': 'Voice features',
      'panel.on': 'on',
      'panel.off': 'off',
      'panel.aria': 'Voice features menu',
      'panel.heading': 'Voice features',
      'panel.hint': 'Open the auto read-aloud, voice auto-send, and switch-time close mode settings.',
    };

    function createStore(initial) {
      let snapshot = initial;
      const listeners = new Set();
      function getSnapshot() { return snapshot; }
      function subscribe(listener) { listeners.add(listener); return () => { listeners.delete(listener); }; }
      function set(patch) {
        const next = { ...snapshot, ...patch };
        let changed = false;
        for (const key of Object.keys(next)) {
          if (!Object.is(snapshot[key], next[key])) { changed = true; break; }
        }
        if (!changed) return;
        snapshot = next;
        for (const listener of [...listeners]) {
          try { listener(); } catch (error) { console.error('[auto-read-aloud] listener failed', error); }
        }
      }
      return { getSnapshot, subscribe, set };
    }

    // One linear scan per immutable Chat snapshot, shared by every selector call. A session switch
    // can publish many snapshots while dozens of message probes exist; without the cache every
    // probe rescans the whole node store on every publication (O(messages x nodes)).
    const chatScanCache = new WeakMap();
    function scanChatSnapshot(chat) {
      const cached = chatScanCache.get(chat);
      if (cached !== undefined) return cached;
      let maxSeq = 0;
      const seqByMessage = new Map();
      for (const node of chat.nodes.values()) {
        const finalNode = node && node.data && node.data.finalNode;
        if (!finalNode || typeof finalNode.seq !== 'number') continue;
        if (finalNode.seq > maxSeq) maxSeq = finalNode.seq;
        if (finalNode.messageId !== undefined) seqByMessage.set(finalNode.messageId, finalNode.seq);
      }
      const result = { maxSeq, seqByMessage };
      chatScanCache.set(chat, result);
      return result;
    }

    function createCloseMode() {
      const STORAGE_KEY = 'dsh-auto-read-aloud.close-mode';
      let autoClose = true;
      try { autoClose = window.localStorage.getItem(STORAGE_KEY) !== 'manual'; } catch {}
      const store = createStore({ autoClose });
      return {
        store,
        isAutoClose() { return store.getSnapshot().autoClose; },
        toggle() {
          const next = !store.getSnapshot().autoClose;
          store.set({ autoClose: next });
          try { window.localStorage.setItem(STORAGE_KEY, next ? 'auto' : 'manual'); } catch {}
        },
      };
    }

    function decodePcm(base64) {
      const binary = atob(base64);
      const bytes = new Uint8Array(binary.length);
      for (let index = 0; index < binary.length; index++) bytes[index] = binary.charCodeAt(index);
      return bytes;
    }

    /** Gapless queued playback on the shared AudioContext. Closing stops this run without closing the context. */
    function createPcmPlayer(context) {
      const playing = new Set();
      let end = 0;
      return {
        enqueue(pcm, sampleRate) {
          const view = new DataView(pcm.buffer, pcm.byteOffset, pcm.byteLength);
          const buffer = context.createBuffer(1, pcm.byteLength >> 1, sampleRate);
          const channel = buffer.getChannelData(0);
          for (let index = 0; index < channel.length; index++) channel[index] = view.getInt16(index * 2, true) / 32768;
          const source = context.createBufferSource();
          source.buffer = buffer;
          source.connect(context.destination);
          const start = Math.max(end, context.currentTime + 0.03);
          source.start(start);
          end = start + buffer.duration;
          playing.add(source);
          source.addEventListener('ended', () => { playing.delete(source); }, { once: true });
        },
        bufferedSeconds() { return Math.max(0, end - context.currentTime); },
        close() {
          for (const source of playing) { try { source.stop(); } catch {} }
          playing.clear();
        },
      };
    }

    function errorText(error) {
      if (error === undefined || error === null) return 'unknown';
      if (typeof error === 'string') return error;
      const parts = [];
      if (error.code !== undefined) parts.push(String(error.code));
      if (error.message !== undefined) parts.push(String(error.message));
      if (error.details && error.details.code !== undefined) parts.push(String(error.details.code));
      return parts.join(' ') || 'unknown';
    }

    function createController(ctx, closeMode) {
      const store = createStore({
        armedSessionId: null,
        baselineSeq: -1,
        phase: 'off',
        messageId: null,
        notice: null,
        readiness: 'unknown',
        completedReads: 0,
        skipped: null,
      });
      const seen = new Set();
      let audioContext = null;
      let current = null;
      let lastTriggered = null;
      let stopStatus = null;
      let readDoneTimer = null;

      function clearReadDoneTimer() {
        if (readDoneTimer !== null) { clearTimeout(readDoneTimer); readDoneTimer = null; }
      }

      function scheduleFeedbackClear(milliseconds) {
        clearReadDoneTimer();
        readDoneTimer = setTimeout(() => {
          readDoneTimer = null;
          const snapshot = store.getSnapshot();
          if (snapshot.armedSessionId !== null && (snapshot.completedReads > 0 || snapshot.skipped !== null)) {
            store.set({ completedReads: 0, skipped: null });
          }
        }, milliseconds);
      }

      function voiceActivityActive() {
        return document.querySelector('[data-voice-activity="requesting"], [data-voice-activity="recording"], [data-voice-activity="transcribing"]') !== null;
      }

      function manualReadingActive() {
        return document.querySelector('button[data-read-aloud="loading"], button[data-read-aloud="playing"]') !== null;
      }

      function ensureAudio() {
        if (audioContext && audioContext.state !== 'closed') return audioContext;
        const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextCtor) throw new Error('Web Audio is not available');
        audioContext = new AudioContextCtor();
        return audioContext;
      }

      function stopPlayback() {
        const run = current;
        if (!run) return;
        current = null;
        try { run.abort.abort(); } catch {}
        try { run.player.close(); } catch {}
      }

      function closeAudio() {
        const context = audioContext;
        audioContext = null;
        if (!context) return;
        try { void context.close().catch(() => {}); } catch {}
      }

      function disarm() {
        stopPlayback();
        clearReadDoneTimer();
        closeAudio();
        store.set({ armedSessionId: null, baselineSeq: -1, phase: 'off', messageId: null, notice: null, completedReads: 0, skipped: null });
      }

      function leave(sessionId) {
        if (!closeMode.isAutoClose()) return;
        if (store.getSnapshot().armedSessionId === sessionId) disarm();
      }

      function interruptReadingForVoiceOrManual() {
        if (!current) return;
        stopPlayback();
        clearReadDoneTimer();
        if (store.getSnapshot().armedSessionId !== null) {
          store.set({ phase: 'waiting', messageId: null, notice: null, completedReads: 0, skipped: null });
        }
      }

      function watchStatus() {
        const abort = new AbortController();
        stopStatus = () => { abort.abort(); };
        (async () => {
          try {
            for await (const status of ctx.remote.readAloud.follow(abort.signal)) {
              if (abort.signal.aborted) break;
              const readiness = status && status.state === 'ready' ? 'ready'
                : status && status.state === 'sign-in-required' ? 'sign-in-required'
                : 'unavailable';
              if (store.getSnapshot().readiness !== readiness) store.set({ readiness });
              if (readiness !== 'ready' && store.getSnapshot().armedSessionId !== null) disarm();
            }
          } catch (error) {
            if (!abort.signal.aborted) store.set({ readiness: 'unavailable' });
          }
        })();
        return () => { abort.abort(); };
      }

      function toggle(sessionId, baselineSeq) {
        const snapshot = store.getSnapshot();
        if (snapshot.armedSessionId === sessionId) {
          lastTriggered = null;
          disarm();
          return;
        }
        if (snapshot.readiness !== 'ready') return;
        stopPlayback();
        let context;
        try { context = ensureAudio(); } catch (error) {
          store.set({ phase: 'error', notice: errorText(error) });
          return;
        }
        // This call happens inside the switch click event, which is what lets later automatic playback start.
        let resumed;
        try { resumed = context.resume(); } catch (error) { resumed = Promise.reject(error); }
        lastTriggered = null;
        store.set({
          armedSessionId: sessionId,
          baselineSeq: Number.isFinite(baselineSeq) ? baselineSeq : -1,
          phase: 'waiting',
          messageId: null,
          notice: null,
          completedReads: 0,
          skipped: null,
        });
        Promise.resolve(resumed).catch((error) => {
          if (store.getSnapshot().armedSessionId !== sessionId) return;
          console.warn('[auto-read-aloud] AudioContext resume failed', error);
          stopPlayback();
          store.set({ phase: 'error', notice: `audio-resume: ${errorText(error)}` });
        });
      }

      function waitUntilBufferedBelow(run, context, milliseconds) {
        return new Promise((resolve) => {
          function check() {
            if (current !== run) { resolve(); return; }
            if (context.state !== 'running') {
              if (context.state === 'suspended' || context.state === 'interrupted') {
                void context.resume().catch(() => {});
              }
              // Do not spin: if the browser refused playback, let the read fail instead of holding the UI forever.
              if (context.state !== 'running') { resolve(); return; }
            }
            const excess = run.player.bufferedSeconds() * 1000 - milliseconds;
            if (excess <= 0) { resolve(); return; }
            let timer;
            const wake = () => {
              clearTimeout(timer);
              run.abort.signal.removeEventListener('abort', wake);
              resolve();
            };
            timer = setTimeout(wake, excess + 20);
            run.abort.signal.addEventListener('abort', wake, { once: true });
          }
          check();
        });
      }

      async function read(target) {
        const context = audioContext;
        if (!context) {
          store.set({ phase: 'error', notice: 'no-audio-context' });
          return;
        }
        stopPlayback();
        clearReadDoneTimer();
        const run = { abort: new AbortController(), player: createPcmPlayer(context) };
        current = run;
        store.set({ phase: 'loading', messageId: target.messageId, notice: null, completedReads: 0, skipped: null });
        try {
          const planned = await ctx.remote.readAloud.plan(target, run.abort.signal);
          if (current !== run) return;
          if (!planned.ok) throw planned.error;
          const plan = planned.value;
          if (plan.segments.length === 0) throw new Error('no-readable-text');
          for (const segment of plan.segments) {
            await waitUntilBufferedBelow(run, context, plan.dispatchBelowMs);
            if (current !== run) return;
            if (context.state !== 'running') throw new Error(`audio-${context.state}`);
            const request = {
              sessionId: target.sessionId,
              messageId: target.messageId,
              seq: plan.seq,
              voice: plan.voice,
              start: segment.start,
              end: segment.end,
            };
            for await (const frame of ctx.remote.readAloud.synthesize(request, run.abort.signal)) {
              if (current !== run) return;
              run.player.enqueue(decodePcm(frame.pcm), plan.sampleRate);
              if (store.getSnapshot().phase !== 'playing') store.set({ phase: 'playing' });
            }
          }
          await waitUntilBufferedBelow(run, context, 0);
          if (current !== run) return;
          current = null;
          try { run.player.close(); } catch {}
          store.set({ phase: 'waiting', messageId: null, notice: null, completedReads: store.getSnapshot().completedReads + 1, skipped: null });
          scheduleFeedbackClear(6000);
        } catch (error) {
          if (current !== run) return;
          current = null;
          try { run.player.close(); } catch {}
          console.warn('[auto-read-aloud] reading failed', error);
          store.set({ phase: 'error', notice: errorText(error) });
        }
      }

      function observe(sessionId, messageId, seq) {
        const key = `${sessionId}\u0000${messageId}`;
        if (seen.has(key)) return;
        seen.add(key);
        const snapshot = store.getSnapshot();
        if (snapshot.armedSessionId !== sessionId) return;
        if (typeof seq !== 'number' || !Number.isFinite(seq) || seq <= snapshot.baselineSeq) return;
        if (lastTriggered === key) return;
        if (voiceActivityActive()) {
          store.set({ skipped: 'voice', completedReads: 0 });
          scheduleFeedbackClear(8000);
          return;
        }
        if (manualReadingActive()) {
          store.set({ skipped: 'manual', completedReads: 0 });
          scheduleFeedbackClear(8000);
          return;
        }
        lastTriggered = key;
        void read({ sessionId, messageId });
      }

      function dispose() {
        if (stopStatus) stopStatus();
        stopStatus = null;
        clearReadDoneTimer();
        stopPlayback();
        closeAudio();
        seen.clear();
        store.set({ armedSessionId: null, baselineSeq: -1, phase: 'off', messageId: null, notice: null, completedReads: 0, skipped: null });
      }

      watchStatus();
      return { store, toggle, observe, dispose, leave, interruptReadingForVoiceOrManual, voiceActivityActive, manualReadingActive };
    }

    function makeToggle(controller) {
      return function AutoReadAloudToggle(props) {
        const { t, sessionId, useChat, useAccess } = props;
        const snapshot = React.useSyncExternalStore(controller.store.subscribe, controller.store.getSnapshot);
        const allowed = useAccess('readAloud/synthesize');
        const baselineSeq = useChat((chat) => scanChatSnapshot(chat).maxSeq);
        React.useEffect(() => () => controller.leave(sessionId), [controller, sessionId]);
        const usable = allowed && snapshot.readiness === 'ready';
        const armed = snapshot.armedSessionId === sessionId;
        const phase = armed ? snapshot.phase : 'off';
        let label = usable ? t('toggle.label') : t('toggle.unavailable');
        let hint = usable ? t('hint.off') : t('hint.unavailable');
        if (snapshot.phase === 'error' && !armed && snapshot.notice) {
          label = t('toggle.error');
          hint = `${t('hint.error')} ${snapshot.notice}`.trim();
        }
        if (armed) {
          if (phase === 'playing') { label = t('toggle.playing'); hint = t('hint.playing'); }
          else if (phase === 'loading') { label = t('toggle.loading'); hint = t('hint.loading'); }
          else if (phase === 'error') { label = t('toggle.error'); hint = `${t('hint.error')} ${snapshot.notice ?? ''}`.trim(); }
          else if (snapshot.skipped === 'voice' || snapshot.skipped === 'manual') {
            label = `${t('toggle.on')} · ${t('toggle.skipped')}`;
            hint = t(snapshot.skipped === 'voice' ? 'hint.skipped.voice' : 'hint.skipped.manual');
          }
          else {
            label = snapshot.completedReads > 0 ? `${t('toggle.on')} · ${t('toggle.done')}` : t('toggle.on');
            hint = t('hint.on');
          }
        }
        const style = {
          display: 'inline-flex',
          alignItems: 'center',
          gap: '4px',
          height: '24px',
          padding: '0 8px',
          border: '1px solid var(--dsw-alias-border-l1)',
          borderRadius: '999px',
          background: armed ? 'var(--dsw-alias-bg-layer-2)' : 'transparent',
          color: armed ? 'var(--dsw-alias-brand-primary)' : 'var(--dsw-alias-label-secondary)',
          fontFamily: 'inherit',
          fontSize: '12px',
          lineHeight: '1',
          whiteSpace: 'nowrap',
          cursor: usable ? 'pointer' : 'not-allowed',
          opacity: usable ? 1 : 0.55,
        };
        const dotStyle = {
          display: 'inline-block',
          width: '6px',
          height: '6px',
          borderRadius: '50%',
          background: 'currentColor',
          opacity: armed ? 1 : 0.45,
        };
        return h('button', {
          type: 'button',
          role: 'switch',
          'aria-checked': armed,
          'aria-label': t('a11y.read'),
          'data-auto-read-aloud': phase,
          title: hint,
          disabled: !usable,
          onClick: () => controller.toggle(sessionId, baselineSeq),
          style,
        }, h('span', { 'aria-hidden': true, style: dotStyle }), label);
      };
    }

    function makeProbe(controller) {
      return function AutoReadAloudProbe(props) {
        const { sessionId, messageId, useChat } = props;
        const seq = useChat((chat) => scanChatSnapshot(chat).seqByMessage.get(messageId) ?? -1);
        React.useEffect(() => {
          if (typeof seq === 'number' && seq >= 0) controller.observe(sessionId, messageId, seq);
        }, [controller, sessionId, messageId, seq]);
        return null;
      };
    }

    function createAutoSend(closeMode) {
      const store = createStore({ armedSessionId: null, notice: null, sent: 0 });
      let sentTimer = null;
      function clearSentTimer() {
        if (sentTimer !== null) { clearTimeout(sentTimer); sentTimer = null; }
      }
      function clear(sessionId) {
        clearSentTimer();
        if (sessionId === undefined || store.getSnapshot().armedSessionId === sessionId) {
          store.set({ armedSessionId: null, notice: null, sent: 0 });
        }
      }
      return {
        store,
        toggle(sessionId) {
          const snapshot = store.getSnapshot();
          clearSentTimer();
          store.set(snapshot.armedSessionId === sessionId
            ? { armedSessionId: null, notice: null, sent: 0 }
            : { armedSessionId: sessionId, notice: null, sent: 0 });
        },
        markBlocked(reason) {
          clearSentTimer();
          const notice = `blocked:${reason}`;
          if (store.getSnapshot().notice !== notice || store.getSnapshot().sent !== 0) store.set({ notice, sent: 0 });
        },
        markSent() {
          clearSentTimer();
          store.set({ notice: null, sent: store.getSnapshot().sent + 1 });
          sentTimer = setTimeout(() => {
            sentTimer = null;
            if (store.getSnapshot().armedSessionId !== null && store.getSnapshot().sent > 0) store.set({ sent: 0 });
          }, 4000);
        },
        leave(sessionId) { if (closeMode.isAutoClose()) clear(sessionId); },
        clear,
      };
    }

    function makeAutoSendToggle(autoSend) {
      return function VoiceAutoSendToggle(props) {
        const { t, sessionId, inputActions, useInput, useSession } = props;
        const snapshot = React.useSyncExternalStore(autoSend.store.subscribe, autoSend.store.getSnapshot);
        const input = useInput((state) => state);
        const session = useSession((state) => state);
        const armed = snapshot.armedSessionId === sessionId;
        const latest = React.useRef(null);
        latest.current = { armed, input, session };

        React.useEffect(() => () => autoSend.leave(sessionId), [autoSend, sessionId]);

        React.useEffect(() => {
          if (!armed) return undefined;
          const original = inputActions.insertText;
          const wrapped = (text, span) => {
            const before = latest.current;
            const accepted = original.call(inputActions, text, span);
            if (!accepted) return accepted;
            // Only the official voice-input plugin sets this while it is transcribing a successful recording.
            if (document.querySelector('[data-voice-activity="transcribing"]') === null) return accepted;
            let reason = null;
            if (!before.armed) reason = 'other';
            else if (before.input.phase !== 'plain' || before.session.running || before.session.pendingSubmissions.length > 0) reason = 'busy';
            else if (before.input.draft.trim() !== '') reason = 'draft';
            else if (before.input.attachmentIds.length !== 0) reason = 'attachments';
            else if (text.trimStart().startsWith('/')) reason = 'command';
            if (reason !== null) {
              autoSend.markBlocked(reason);
              return accepted;
            }
            setTimeout(() => {
              const now = latest.current;
              if (!now.armed) return;
              let later = null;
              if (now.input.phase !== 'plain' || now.session.running || now.session.pendingSubmissions.length > 0) later = 'busy';
              else if (now.input.draft.trim() === '') later = 'other';
              if (later !== null) {
                autoSend.markBlocked(later);
                return;
              }
              inputActions.submit();
              autoSend.markSent();
            }, 30);
            return accepted;
          };
          inputActions.insertText = wrapped;
          return () => {
            if (inputActions.insertText === wrapped) inputActions.insertText = original;
          };
        }, [armed, inputActions]);

        let label = t('voice.label');
        let hint = t('voice.hint.off');
        let state = 'off';
        if (armed) {
          const blocked = typeof snapshot.notice === 'string' && snapshot.notice.startsWith('blocked:');
          state = snapshot.sent > 0 ? 'sent' : blocked ? 'blocked' : 'on';
          label = snapshot.sent > 0 ? `${t('voice.on')} · ${t('voice.sent')}`
            : blocked ? `${t('voice.on')} · ${t('voice.blocked')}`
              : t('voice.on');
          if (blocked) {
            const reason = snapshot.notice.slice('blocked:'.length);
            hint = `${t('voice.hint.blocked')} ${t(`voice.reason.${reason}`)}`;
          } else {
            hint = t('voice.hint.on');
          }
        }
        const style = {
          display: 'inline-flex',
          alignItems: 'center',
          gap: '4px',
          height: '24px',
          padding: '0 8px',
          border: '1px solid var(--dsw-alias-border-l1)',
          borderRadius: '999px',
          background: armed ? 'var(--dsw-alias-bg-layer-2)' : 'transparent',
          color: armed ? 'var(--dsw-alias-brand-primary)' : 'var(--dsw-alias-label-secondary)',
          fontFamily: 'inherit',
          fontSize: '12px',
          lineHeight: '1',
          whiteSpace: 'nowrap',
          cursor: 'pointer',
        };
        const dotStyle = {
          display: 'inline-block',
          width: '6px',
          height: '6px',
          borderRadius: '50%',
          background: 'currentColor',
          opacity: armed ? 1 : 0.45,
        };
        return h('button', {
          type: 'button',
          role: 'switch',
          'aria-checked': armed,
          'aria-label': t('a11y.send'),
          'data-voice-auto-send': state,
          title: hint,
          onClick: () => autoSend.toggle(sessionId),
          style,
        }, h('span', { 'aria-hidden': true, style: dotStyle }), label);
      };
    }

    function makeCloseModeToggle(closeMode) {
      return function AutoCloseModeToggle(props) {
        const { t } = props;
        const snapshot = React.useSyncExternalStore(closeMode.store.subscribe, closeMode.store.getSnapshot);
        const auto = snapshot.autoClose;
        const label = auto ? t('mode.auto') : t('mode.manual');
        const hint = auto ? t('mode.hint.auto') : t('mode.hint.manual');
        const style = {
          display: 'inline-flex',
          alignItems: 'center',
          gap: '4px',
          height: '24px',
          padding: '0 8px',
          border: '1px solid var(--dsw-alias-border-l1)',
          borderRadius: '999px',
          background: 'transparent',
          color: auto ? 'var(--dsw-alias-brand-primary)' : 'var(--dsw-alias-label-secondary)',
          fontFamily: 'inherit',
          fontSize: '12px',
          lineHeight: '1',
          whiteSpace: 'nowrap',
          cursor: 'pointer',
        };
        const dotStyle = {
          display: 'inline-block',
          width: '6px',
          height: '6px',
          borderRadius: '50%',
          background: 'currentColor',
          opacity: auto ? 1 : 0.45,
        };
        return h('button', {
          type: 'button',
          role: 'switch',
          'aria-checked': auto,
          'aria-label': t('mode.a11y'),
          'data-auto-close-mode': auto ? 'auto' : 'manual',
          title: hint,
          onClick: () => closeMode.toggle(),
          style,
        }, h('span', { 'aria-hidden': true, style: dotStyle }), label);
      };
    }

    function makeVoiceMenu(controller, autoSend, closeMode) {
      const AutoReadToggle = makeToggle(controller);
      const AutoSendToggle = makeAutoSendToggle(autoSend);
      const CloseModeToggle = makeCloseModeToggle(closeMode);

      return function VoiceMenu(props) {
        const { t, sessionId, useDocumentPortal } = props;
        const Portal = useDocumentPortal();
        const readSnapshot = React.useSyncExternalStore(controller.store.subscribe, controller.store.getSnapshot);
        const sendSnapshot = React.useSyncExternalStore(autoSend.store.subscribe, autoSend.store.getSnapshot);
        const [open, setOpen] = React.useState(false);
        const [position, setPosition] = React.useState({ left: 8, bottom: 8 });
        const rootRef = React.useRef(null);
        const buttonRef = React.useRef(null);
        const panelRef = React.useRef(null);

        React.useEffect(() => { setOpen(false); }, [sessionId]);
        React.useEffect(() => {
          if (!open) return undefined;
          const onPointerDown = (event) => {
            const target = event.target;
            if (rootRef.current && rootRef.current.contains(target)) return;
            if (panelRef.current && panelRef.current.contains(target)) return;
            setOpen(false);
          };
          const onKeyDown = (event) => {
            if (event.key === 'Escape') setOpen(false);
          };
          const onResize = () => setOpen(false);
          document.addEventListener('pointerdown', onPointerDown, true);
          document.addEventListener('keydown', onKeyDown, true);
          window.addEventListener('resize', onResize);
          return () => {
            document.removeEventListener('pointerdown', onPointerDown, true);
            document.removeEventListener('keydown', onKeyDown, true);
            window.removeEventListener('resize', onResize);
          };
        }, [open]);

        // Only watch for a competing voice action while auto-reading actually owns playback.
        // The old document-wide observer ran for the whole app lifetime and scanned the DOM on
        // every mutation, including every unrelated re-render while switching views.
        const readingActive = readSnapshot.phase === 'loading' || readSnapshot.phase === 'playing';
        React.useEffect(() => {
          if (!readingActive) return undefined;
          const onVoiceOrManualStart = () => {
            if (controller.voiceActivityActive() || controller.manualReadingActive()) {
              controller.interruptReadingForVoiceOrManual();
            }
          };
          const observer = new MutationObserver(onVoiceOrManualStart);
          observer.observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ['data-voice-activity'] });
          const onDocumentClick = (event) => {
            const target = event.target;
            if (target instanceof Element && target.closest('button[data-read-aloud]')) {
              controller.interruptReadingForVoiceOrManual();
            }
          };
          document.addEventListener('click', onDocumentClick, true);
          onVoiceOrManualStart();
          return () => {
            observer.disconnect();
            document.removeEventListener('click', onDocumentClick, true);
          };
        }, [readingActive, controller]);

        const toggleOpen = () => {
          if (open) { setOpen(false); return; }
          const rect = buttonRef.current && buttonRef.current.getBoundingClientRect();
          if (rect) {
            const width = Math.min(280, window.innerWidth - 24);
            setPosition({
              left: Math.max(8, Math.min(rect.left, window.innerWidth - width - 8)),
              bottom: Math.max(8, window.innerHeight - rect.top + 8),
            });
          }
          setOpen(true);
        };

        const readOn = readSnapshot.armedSessionId === sessionId;
        const sendOn = sendSnapshot.armedSessionId === sessionId;
        const anyOn = readOn || sendOn;
        const label = `${t('panel.trigger')} · ${anyOn ? t('panel.on') : t('panel.off')} ▾`;
        const triggerStyle = {
          display: 'inline-flex',
          alignItems: 'center',
          gap: '4px',
          height: '24px',
          padding: '0 8px',
          border: `1px solid ${open ? 'var(--dsw-alias-brand-primary)' : 'var(--dsw-alias-border-l1)'}`,
          borderRadius: '999px',
          background: open ? 'var(--dsw-alias-bg-layer-2)' : 'transparent',
          color: anyOn || open ? 'var(--dsw-alias-brand-primary)' : 'var(--dsw-alias-label-secondary)',
          fontFamily: 'inherit',
          fontSize: '12px',
          lineHeight: '1',
          whiteSpace: 'nowrap',
          cursor: 'pointer',
        };
        const dotStyle = {
          display: 'inline-block',
          width: '6px',
          height: '6px',
          borderRadius: '50%',
          background: 'currentColor',
          opacity: anyOn ? 1 : 0.45,
        };
        const panelStyle = {
          position: 'fixed',
          left: `${position.left}px`,
          bottom: `${position.bottom}px`,
          zIndex: 1100,
          display: open ? 'flex' : 'none',
          flexDirection: 'column',
          alignItems: 'stretch',
          gap: '6px',
          boxSizing: 'border-box',
          width: 'min(280px, calc(100vw - 24px))',
          maxHeight: 'calc(100dvh - 24px)',
          overflowY: 'auto',
          padding: '10px',
          border: '1px solid var(--dsw-alias-border-l1)',
          borderRadius: '12px',
          background: 'var(--dsw-specific-menu, var(--dsw-alias-bg-overlay))',
          boxShadow: 'var(--dsw-elevation-prominent, 0 8px 24px rgba(0, 0, 0, 0.2))',
          color: 'var(--dsw-alias-label-primary)',
          fontSize: '12px',
        };
        return h(React.Fragment, null,
          h('span', { ref: rootRef, style: { display: 'inline-flex' } },
            h('button', {
              ref: buttonRef,
              type: 'button',
              'aria-haspopup': 'dialog',
              'aria-expanded': open,
              'aria-label': t('panel.aria'),
              title: t('panel.hint'),
              'data-voice-menu': anyOn ? 'on' : 'off',
              onClick: toggleOpen,
              style: triggerStyle,
            }, h('span', { 'aria-hidden': true, style: dotStyle }), label)
          ),
          h(Portal, null,
            h('div', {
              ref: panelRef,
              role: 'dialog',
              'aria-label': t('panel.heading'),
              'data-voice-menu-panel': open ? 'open' : 'closed',
              style: panelStyle,
            },
              h('div', { style: { fontWeight: 600, color: 'var(--dsw-alias-label-primary)', padding: '2px 2px 4px' } }, t('panel.heading')),
              h(AutoReadToggle, props),
              h(AutoSendToggle, props),
              h(CloseModeToggle, props)
            )
          )
        );
      };
    }

    return {
      inject: ['slots', 'locale', 'remote'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, { zh, en }));
        ctx.inject(['remote:readAloud'], (scope) => {
          const closeMode = createCloseMode();
          const controller = createController(scope, closeMode);
          scope.effect(() => () => { controller.dispose(); });
          const Probe = makeProbe(controller);
          const autoSend = createAutoSend(closeMode);
          const VoiceMenu = makeVoiceMenu(controller, autoSend, closeMode);
          scope.slots.inject('conversation.input.left', () => scope.slots.register({
            name: 'conversation.input.left',
            id: 'voice-menu',
            order: 30,
            locale: NS,
          }, VoiceMenu));
          scope.slots.inject('conversation.chat.assistant-actions', () => scope.slots.register({
            name: 'conversation.chat.assistant-actions',
            id: 'auto-read-aloud-probe',
            order: 100,
          }, Probe));
        });
      },
    };
  },
});
