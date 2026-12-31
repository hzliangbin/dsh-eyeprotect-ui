window.__ModuleLoader__.load({
  id: 'dsh-eyeprotect-ui',
  factory(require) {
    const React = require('react');
    const h = React.createElement;

    const NS = 'dsh-eyeprotect-ui';
    const PACKAGE_ID = 'dsh-eyeprotect-ui';
    const EYE_MINUTES = 20;
    const STAND_MINUTES = 30;
    const REST_SECONDS = 20;
    const SNOOZE_MINUTES = 5;
    const SETTINGS_KEY = 'dsh-eyeprotect-ui:settings:v1';
    const TIMERS_KEY = 'dsh-eyeprotect-ui:timers:v1';

    // ------------------------------------------------------------------
    // Locale copy
    // ------------------------------------------------------------------
    const ZH = {
      nav: '护眼模式',
      hudTitle: '护眼模式',
      hudOpen: '打开护眼面板',
      hudClose: '关闭护眼面板',
      hudNextEye: '远眺休息',
      hudNextStand: '站立补水',
      hudPaused: '已暂停',
      hudResting: '休息中',
      hudTheme: '护眼主题',
      hudReminders: '定时提醒',
      hudPreviewEye: '立即远眺',
      hudPreviewStand: '站立补水',
      hudRule: '每 20 分钟远眺 · 每 30 分钟起身补水',
      settingsTitle: '护眼与休息',
      settingsIntro:
        '在当前浅色或深色主题上叠加暖纸色与柔和绿色，并按时提醒你离开屏幕、站起来喝水。',
      themeLabel: '护眼主题',
      themeDesc: '暖纸色与低饱和绿色叠层，不改变你在“外观”中选择的浅色或深色偏好。',
      remindersLabel: '定时休息提醒',
      remindersDesc: '提醒仅在 DSH 窗口打开时生效；暂停后倒计时会停止。',
      eyeCardTitle: '远眺休息',
      eyeCardDesc: '每 20 分钟，看 6 米外 20 秒。',
      standCardTitle: '站立补水',
      standCardDesc: '每 30 分钟，起身走动并喝一杯水。',
      preview: '预览提醒',
      ruleTitle: '20-20-20 法则',
      ruleBody: '每用眼 20 分钟，就把视线移到 20 英尺（约 6 米）外，至少停留 20 秒。',
      ruleTip: '提醒会浮在窗口上方，不会暂停任务；若设置弹窗打开，会等它关闭后再出现。',
      eyeReminderTitle: '让眼睛放个假',
      eyeReminderBody: '把视线移到 6 米外，放松眼部肌肉。',
      eyeReminderCountdown: '远眺中',
      eyeDoneTitle: '远眺完成',
      eyeDoneBody: '眼睛放松好了，继续工作吧。',
      backToWork: '回去工作',
      standReminderTitle: '该站起来了',
      standReminderBody: '接杯水、走两步，让身体离开椅子一分钟。',
      standReminderTip: '久坐会让肩颈和腰部持续紧张，起来活动一下。',
      imUp: '我起来了',
      snooze: '5 分钟后提醒',
      skip: '完成远眺',
      complete: '完成远眺',
      minutesShort: '分钟',
      secondsShort: '秒',
      statusOn: '运行中',
      statusOff: '已暂停',
      statusDone: '已完成',
      hudDone: '已完成',
      hudReady: '该休息了',
      statusReady: '准备休息',
      heldHint: '休息提醒已就绪；关闭当前弹窗后会立即开始。',
      breakKicker: '休息提示',
      footerNote: '护眼模式会在本机记住设置。',
    };

    const EN = {
      nav: 'Eye Care',
      hudTitle: 'Eye Care Mode',
      hudOpen: 'Open eye-care panel',
      hudClose: 'Close eye-care panel',
      hudNextEye: 'Distance break',
      hudNextStand: 'Stand & hydrate',
      hudPaused: 'Paused',
      hudResting: 'Resting',
      hudTheme: 'Eye-care theme',
      hudReminders: 'Break reminders',
      hudPreviewEye: 'Look far now',
      hudPreviewStand: 'Stand up now',
      hudRule: 'Look far every 20 min · Stand & hydrate every 30 min',
      settingsTitle: 'Eye care & breaks',
      settingsIntro:
        'Layer a warm paper palette over your current light or dark theme, and get timely reminders to leave the screen, stand up, and drink water.',
      themeLabel: 'Eye-care theme',
      themeDesc:
        'A warm paper and muted green token layer. Your light/dark preference in Appearance is left untouched.',
      remindersLabel: 'Scheduled break reminders',
      remindersDesc: 'Reminders only run while the DSH window is open. Pausing stops the countdown.',
      eyeCardTitle: 'Distance break',
      eyeCardDesc: 'Every 20 minutes, look at something 20 feet away for 20 seconds.',
      standCardTitle: 'Stand & hydrate',
      standCardDesc: 'Every 30 minutes, stand up, move, and drink some water.',
      preview: 'Preview',
      ruleTitle: 'The 20-20-20 rule',
      ruleBody:
        'Every 20 minutes of screen time, look at something 20 feet (about 6 m) away for at least 20 seconds.',
      ruleTip:
        'The reminder floats above the window without pausing work; if Settings is open, it waits until the dialog closes.',
      eyeReminderTitle: 'Give your eyes a break',
      eyeReminderBody: 'Look at something 6 metres away and relax your eye muscles.',
      eyeReminderCountdown: 'Looking far',
      eyeDoneTitle: 'Break complete',
      eyeDoneBody: 'Your eyes are rested. Ready to continue?',
      backToWork: 'Back to work',
      standReminderTitle: 'Time to stand up',
      standReminderBody: 'Get some water and walk for a minute to give your body a break.',
      standReminderTip: 'Prolonged sitting keeps your neck, shoulders, and lower back tense.',
      imUp: "I'm up",
      snooze: 'Remind me in 5 min',
      skip: 'Finish break',
      complete: 'Finish break',
      minutesShort: 'min',
      secondsShort: 'sec',
      statusOn: 'Active',
      statusOff: 'Paused',
      statusDone: 'Done',
      hudDone: 'Done',
      hudReady: 'Break ready',
      statusReady: 'Break ready',
      heldHint: 'Your break is ready; it starts as soon as this dialog closes.',
      breakKicker: 'Break time',
      footerNote: 'Eye-care settings are stored on this device.',
    };

    const DICTS = { zh: ZH, en: EN };

    function currentLanguage(locale) {
      try {
        if (locale && typeof locale.getLocale === 'function') {
          const active = String(locale.getLocale().active || '').toLowerCase();
          if (active.startsWith('zh')) return 'zh';
          if (active.startsWith('en')) return 'en';
        }
      } catch (_) {
        /* fall through */
      }
      try {
        if (typeof navigator !== 'undefined' && String(navigator.language || '').toLowerCase().startsWith('zh')) {
          return 'zh';
        }
      } catch (_) {
        /* fall through */
      }
      return 'en';
    }

    function interpolate(text, params) {
      if (params === undefined || params === null) return text;
      return String(text).replace(/\{(\w+)\}/g, (match, key) => {
        const value = params[key];
        return value === undefined || value === null ? match : String(value);
      });
    }

    function makeTranslator(locale) {
      let bound = null;
      try {
        if (locale && typeof locale.bind === 'function') bound = locale.bind(NS);
      } catch (_) {
        bound = null;
      }
      return function t(key, params) {
        let text;
        if (bound) {
          try {
            text = params === undefined ? bound(key) : bound(key, params);
          } catch (_) {
            text = undefined;
          }
        }
        if (!text || text === key) {
          const dict = DICTS[currentLanguage(locale)] || EN;
          text = dict[key] || EN[key] || key;
        }
        return interpolate(text, params);
      };
    }

    // ------------------------------------------------------------------
    // Persistence
    // ------------------------------------------------------------------
    function readJson(key, fallback) {
      try {
        const raw = window.localStorage.getItem(key);
        if (!raw) return fallback;
        const parsed = JSON.parse(raw);
        return parsed && typeof parsed === 'object' ? parsed : fallback;
      } catch (_) {
        return fallback;
      }
    }

    function writeJson(key, value) {
      try {
        window.localStorage.setItem(key, JSON.stringify(value));
      } catch (_) {
        /* private mode or storage disabled: keep the in-memory state */
      }
    }

    function loadSettings() {
      const raw = readJson(SETTINGS_KEY, {});
      return {
        enabled: typeof raw.enabled === 'boolean' ? raw.enabled : true,
        reminders: typeof raw.reminders === 'boolean' ? raw.reminders : true,
      };
    }

    function loadTimers() {
      const now = Date.now();
      const raw = readJson(TIMERS_KEY, {});
      const eyeWindow = EYE_MINUTES * 60 * 1000;
      const standWindow = STAND_MINUTES * 60 * 1000;
      const eyeSaved = Number(raw.nextEyeAt);
      const standSaved = Number(raw.nextStandAt);
      return {
        now,
        nextEyeAt:
          Number.isFinite(eyeSaved) && eyeSaved > now - eyeWindow ? eyeSaved : now + eyeWindow,
        nextStandAt:
          Number.isFinite(standSaved) && standSaved > now - standWindow
            ? standSaved
            : now + standWindow,
        active: null,
        queue: [],
        held: null,
      };
    }

    function createStore(initial) {
      let state = initial;
      const listeners = new Set();
      return {
        get() {
          return state;
        },
        set(patch) {
          state = Object.assign({}, state, patch);
          listeners.forEach((listener) => {
            try {
              listener();
            } catch (error) {
              console.error('[dsh-eyeprotect-ui] store listener failed:', error);
            }
          });
        },
        notify() {
          listeners.forEach((listener) => {
            try {
              listener();
            } catch (error) {
              console.error('[dsh-eyeprotect-ui] store listener failed:', error);
            }
          });
        },
        subscribe(listener) {
          listeners.add(listener);
          return () => {
            listeners.delete(listener);
          };
        },
      };
    }

    const settingsStore = createStore(loadSettings());
    const timerStore = createStore(loadTimers());

    function persistSettings() {
      const settings = settingsStore.get();
      writeJson(SETTINGS_KEY, { enabled: settings.enabled, reminders: settings.reminders });
    }

    function persistTimers() {
      const timers = timerStore.get();
      writeJson(TIMERS_KEY, { nextEyeAt: timers.nextEyeAt, nextStandAt: timers.nextStandAt });
    }

    // ------------------------------------------------------------------
    // Theme overlay
    // ------------------------------------------------------------------
    const EYE_TOKENS = {
      '--dsw-alias-bg-base': { light: '#f4efe4', dark: '#1d231e' },
      '--dsw-alias-bg-layer-1': { light: '#faf6ed', dark: '#242b25' },
      '--dsw-alias-bg-layer-2': { light: '#efe7d8', dark: '#2c352c' },
      '--dsw-alias-bg-overlay': { light: '#fffcf5', dark: '#303a30' },
      '--dsw-alias-border-l1': { light: '#ded3c0', dark: '#414b3f' },
      '--dsw-alias-border-l2': { light: '#c9bba3', dark: '#596653' },
      '--dsw-alias-brand-primary': { light: '#5f8a6a', dark: '#8fbe98' },
      '--dsw-alias-label-primary': { light: '#30352c', dark: '#e7eadf' },
      '--dsw-alias-label-secondary': { light: '#6c7264', dark: '#a6ae9b' },
      '--dsw-alias-state-error-primary': { light: '#b25b4e', dark: '#d58c80' },
      '--dsw-alias-state-idle-primary': { light: '#8a9080', dark: '#7d8676' },
      '--dsw-alias-state-success-primary': { light: '#4f7d5c', dark: '#8fbe98' },
      '--dsw-alias-state-warn-primary': { light: '#b0793a', dark: '#d6a35f' },
      '--dsw-specific-sidebar-fill': { light: '#ece4d4', dark: '#181e19' },
    };

    function installThemeLayer(ctx) {
      const theme = ctx.get('theme');
      if (!theme || typeof theme.overrideTokens !== 'function') {
        console.warn('[dsh-eyeprotect-ui] theme service unavailable; eye-care palette is skipped');
        return;
      }
      ctx.effect(() => {
        let disposeLayer = null;
        let applied = null;
        const sync = () => {
          const wanted = settingsStore.get().enabled === true;
          if (wanted === applied) return;
          applied = wanted;
          if (disposeLayer) {
            disposeLayer();
            disposeLayer = null;
          }
          if (wanted) {
            try {
              disposeLayer = theme.overrideTokens(PACKAGE_ID, EYE_TOKENS);
            } catch (error) {
              console.error('[dsh-eyeprotect-ui] could not apply the eye-care palette:', error);
            }
          }
        };
        sync();
        const off = settingsStore.subscribe(sync);
        return () => {
          off();
          if (disposeLayer) disposeLayer();
        };
      }, 'dsh-eyeprotect-ui: eye-care token layer');
    }

    // ------------------------------------------------------------------
    // Timers
    // ------------------------------------------------------------------
    const EYE_MS = EYE_MINUTES * 60 * 1000;
    const STAND_MS = STAND_MINUTES * 60 * 1000;
    const SNOOZE_MS = SNOOZE_MINUTES * 60 * 1000;
    const DONE_HOLD_MS = 8000;

    function makeActive(kind, now, options) {
      const preview = !!(options && options.preview);
      if (kind === 'eye') {
        return {
          kind: 'eye',
          phase: 'rest',
          startedAt: now,
          endsAt: now + REST_SECONDS * 1000,
          preview,
        };
      }
      return { kind: 'stand', phase: 'prompt', startedAt: now, endsAt: 0, preview };
    }

    // A host dialog (Settings, the model picker, etc.) lives in a higher
    // stacking context than `shell.overlay`, so a reminder rendered underneath
    // it would be invisible. Hold the reminder instead of covering it, and
    // start it on the first tick after the dialog closes.
    function hostDialogOpen() {
      const dialogs = document.querySelectorAll('[role="dialog"], [role="alertdialog"]');
      for (const dialog of dialogs) {
        if (dialog.closest('.eyep-hud') || dialog.closest('.eyep-reminder-layer')) continue;
        const style = window.getComputedStyle(dialog);
        if (style.display === 'none' || style.visibility === 'hidden') continue;
        const rect = dialog.getBoundingClientRect();
        if (rect.width > 1 && rect.height > 1) return true;
      }
      return false;
    }

    function createTimerEngine() {
      function tick() {
        const now = Date.now();
        const state = timerStore.get();
        const settings = settingsStore.get();
        let active = state.active;
        let queue = state.queue.slice();
        let nextEyeAt = state.nextEyeAt;
        const nextStandAt = state.nextStandAt;
        let held = settings.reminders ? state.held || null : null;
        let persist = false;

        if (active && active.kind === 'eye' && active.phase === 'rest' && now >= active.endsAt) {
          active = Object.assign({}, active, { phase: 'done', endsAt: 0, doneAt: now });
        }

        if (
          active &&
          active.kind === 'eye' &&
          active.phase === 'done' &&
          now - (active.doneAt || now) >= DONE_HOLD_MS
        ) {
          active = null;
          nextEyeAt = now + EYE_MS;
          persist = true;
        }

        const modalOpen = hostDialogOpen();

        // A scheduled reminder that is already on screen when a host dialog
        // opens is put back into the holding state. A manual preview is left
        // alone: it is a deliberate peek and can finish behind the dialog.
        if (
          modalOpen &&
          active &&
          !active.preview &&
          (active.phase === 'rest' || active.phase === 'prompt')
        ) {
          held = active.kind;
          active = null;
        }

        if (!active && settings.reminders) {
          const eyeDue = now >= nextEyeAt;
          const standDue = now >= nextStandAt;
          const dueKind = eyeDue ? 'eye' : standDue ? 'stand' : queue.length > 0 ? queue[0] : null;

          if (modalOpen) {
            if (dueKind) held = dueKind;
          } else {
            held = null;
            if (dueKind === 'eye') {
              active = makeActive('eye', now);
              if (standDue) queue.push('stand');
            } else if (dueKind === 'stand') {
              active = makeActive('stand', now);
            } else if (dueKind) {
              active = makeActive(queue.shift(), now);
            }
          }
        }

        timerStore.set({ now, active, queue, nextEyeAt, nextStandAt, held });
        if (persist) persistTimers();
      }

      let stop = null;
      function start() {
        if (stop) return;
        stop = window.setInterval(tick, 1000);
      }
      function dispose() {
        if (stop) {
          window.clearInterval(stop);
          stop = null;
        }
      }

      function preview(kind) {
        const now = Date.now();
        const state = timerStore.get();
        if (state.active) {
          if (state.active.kind !== kind) {
            timerStore.set({ queue: state.queue.concat([kind]), now, held: null });
          }
          return;
        }
        timerStore.set({ active: makeActive(kind, now, { preview: true }), now, held: null });
      }

      function finishActive() {
        const now = Date.now();
        const state = timerStore.get();
        if (!state.active) return;
        const kind = state.active.kind;
        const nextEyeAt = kind === 'eye' ? now + EYE_MS : state.nextEyeAt;
        const nextStandAt = kind === 'stand' ? now + STAND_MS : state.nextStandAt;
        let active = null;
        const queue = state.queue.slice();
        if (queue.length > 0) active = makeActive(queue.shift(), now);
        timerStore.set({ now, active, queue, nextEyeAt, nextStandAt, held: null });
        persistTimers();
      }

      function snoozeActive() {
        const now = Date.now();
        const state = timerStore.get();
        if (!state.active) return;
        const kind = state.active.kind;
        const nextEyeAt = kind === 'eye' ? now + SNOOZE_MS : state.nextEyeAt;
        const nextStandAt = kind === 'stand' ? now + SNOOZE_MS : state.nextStandAt;
        let active = null;
        const queue = state.queue.slice();
        if (queue.length > 0) active = makeActive(queue.shift(), now);
        timerStore.set({ now, active, queue, nextEyeAt, nextStandAt, held: null });
        persistTimers();
      }

      function clearActive() {
        const state = timerStore.get();
        timerStore.set({ active: null, queue: [], held: null, now: Date.now() });
      }

      function resetSchedule() {
        const now = Date.now();
        timerStore.set({
          now,
          nextEyeAt: now + EYE_MS,
          nextStandAt: now + STAND_MS,
          active: null,
          queue: [],
          held: null,
        });
        persistTimers();
      }

      function setSchedule(eyeMinutes, standMinutes) {
        const now = Date.now();
        const eye = Number(eyeMinutes);
        const stand = Number(standMinutes);
        if (!Number.isFinite(eye) || eye <= 0 || !Number.isFinite(stand) || stand <= 0) return false;
        timerStore.set({
          now,
          nextEyeAt: now + eye * 60 * 1000,
          nextStandAt: now + stand * 60 * 1000,
          active: null,
          queue: [],
          held: null,
        });
        persistTimers();
        return true;
      }

      function setReminders(enabled) {
        const before = settingsStore.get();
        const next = before.reminders === enabled ? before : Object.assign({}, before, { reminders: enabled });
        settingsStore.set(next);
        persistSettings();
        if (next.reminders !== before.reminders) {
          if (next.reminders) resetSchedule();
          else clearActive();
        }
      }

      function setThemeEnabled(enabled) {
        const before = settingsStore.get();
        const next = before.enabled === enabled ? before : Object.assign({}, before, { enabled: enabled });
        settingsStore.set(next);
        persistSettings();
      }

      return {
        start,
        dispose,
        preview,
        finishActive,
        snoozeActive,
        clearActive,
        resetSchedule,
        setSchedule,
        setReminders,
        setThemeEnabled,
      };
    }

    const engine = createTimerEngine();

    // ------------------------------------------------------------------
    // Formatting
    // ------------------------------------------------------------------
    function padded(value) {
      return String(value).padStart(2, '0');
    }

    function formatCountdown(ms) {
      const total = Math.max(0, Math.ceil(ms / 1000));
      const minutes = Math.floor(total / 60);
      const seconds = total % 60;
      return minutes + ':' + padded(seconds);
    }

    // ------------------------------------------------------------------
    // React helpers
    // ------------------------------------------------------------------
    function useStore(store) {
      const [snapshot, setSnapshot] = React.useState(store.get());
      React.useEffect(() => store.subscribe(() => setSnapshot(store.get())), [store]);
      return snapshot;
    }

    function Toggle({ checked, label, onChange }) {
      return h(
        'button',
        {
          type: 'button',
          role: 'switch',
          'aria-checked': checked ? 'true' : 'false',
          'aria-label': label,
          className: 'eyep-switch' + (checked ? ' eyep-switch-on' : ''),
          onClick: onChange,
        },
        h('span', { className: 'eyep-switch-thumb', 'aria-hidden': 'true' }),
      );
    }

    function EyeGlyph({ size }) {
      const s = size || 20;
      return h(
        'svg',
        {
          width: s,
          height: s,
          viewBox: '0 0 20 20',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.5,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          'aria-hidden': 'true',
        },
        h('path', { d: 'M2.2 10c1.85-3.05 4.58-4.58 7.8-4.58S16.95 6.95 17.8 10c-1.85 3.05-4.58 4.58-7.8 4.58S4.05 13.05 2.2 10Z' }),
        h('circle', { cx: '10', cy: '10', r: '2.55' }),
        h('path', { d: 'M10.2 4.9c1-1.9 2.55-2.9 4.65-3-.35 2.1-1.75 3.35-4.1 3.75' }),
      );
    }

    function StandGlyph({ size }) {
      const s = size || 20;
      return h(
        'svg',
        {
          width: s,
          height: s,
          viewBox: '0 0 20 20',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.5,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          'aria-hidden': 'true',
        },
        h('circle', { cx: '10', cy: '4.1', r: '2.1' }),
        h('path', { d: 'M10 7.1v5.1' }),
        h('path', { d: 'M5.3 17.3 8.3 13l1.7 2.7 1.7-2.7 3 4.3' }),
        h('path', { d: 'M6.6 9.1h6.8' }),
      );
    }

    function CupGlyph({ size }) {
      const s = size || 20;
      return h(
        'svg',
        {
          width: s,
          height: s,
          viewBox: '0 0 20 20',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.5,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          'aria-hidden': 'true',
        },
        h('path', { d: 'M5 6.2h8.2l-.75 9.1a1.5 1.5 0 0 1-1.5 1.4H7.25a1.5 1.5 0 0 1-1.5-1.4L5 6.2Z' }),
        h('path', { d: 'M13.2 7.2h1.1a2.15 2.15 0 0 1 0 4.3h-.62' }),
        h('path', { d: 'M7.2 3.4c.7-.8.7-1.4 0-2.1M10.5 3.4c.7-.8.7-1.4 0-2.1' }),
      );
    }

    function CloseGlyph({ size }) {
      const s = size || 16;
      return h(
        'svg',
        {
          width: s,
          height: s,
          viewBox: '0 0 16 16',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.5,
          strokeLinecap: 'round',
          'aria-hidden': 'true',
        },
        h('path', { d: 'm4 4 8 8M12 4l-8 8' }),
      );
    }

    function InfoGlyph({ size }) {
      const s = size || 18;
      return h(
        'svg',
        {
          width: s,
          height: s,
          viewBox: '0 0 20 20',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.5,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          'aria-hidden': 'true',
        },
        h('circle', { cx: '10', cy: '10', r: '7.2' }),
        h('path', { d: 'M10 9.2v4.2' }),
        h('path', { d: 'M10 6.5h.01' }),
      );
    }

    // ------------------------------------------------------------------
    // HUD
    // ------------------------------------------------------------------
    function HudView({ settings, timers, engine, t }) {
      const [open, setOpen] = React.useState(false);
      const rootRef = React.useRef(null);

      React.useEffect(() => {
        if (!open) return undefined;
        const onPointer = (event) => {
          if (rootRef.current && !rootRef.current.contains(event.target)) setOpen(false);
        };
        const onKey = (event) => {
          if (event.key === 'Escape') setOpen(false);
        };
        document.addEventListener('pointerdown', onPointer, true);
        document.addEventListener('keydown', onKey, true);
        return () => {
          document.removeEventListener('pointerdown', onPointer, true);
          document.removeEventListener('keydown', onKey, true);
        };
      }, [open]);

      const nearest = Math.min(timers.nextEyeAt, timers.nextStandAt);
      let pillText = settings.reminders ? formatCountdown(nearest - timers.now) : t('hudPaused');
      if (timers.active) pillText = timers.active.phase === 'done' ? t('hudDone') : t('hudResting');
      else if (timers.held) pillText = t('hudReady');
      const eyeText =
        timers.held === 'eye'
          ? t('hudReady')
          : settings.reminders
            ? formatCountdown(timers.nextEyeAt - timers.now)
            : t('hudPaused');
      const standText =
        timers.held === 'stand'
          ? t('hudReady')
          : settings.reminders
            ? formatCountdown(timers.nextStandAt - timers.now)
            : t('hudPaused');

      const panel = open
        ? h(
            'section',
            {
              className: 'eyep-panel',
              role: 'dialog',
              'aria-label': t('hudTitle'),
            },
            h(
              'header',
              { className: 'eyep-panel-head' },
              h(
                'div',
                { className: 'eyep-panel-identity' },
                h('span', { className: 'eyep-panel-icon' }, h(EyeGlyph, { size: 19 })),
                h(
                  'div',
                  null,
                  h('div', { className: 'eyep-panel-title' }, t('hudTitle')),
                  h(
                    'div',
                    {
                      className:
                        'eyep-panel-status' +
                        (timers.held
                          ? ' eyep-panel-status-warn'
                          : settings.reminders
                            ? ''
                            : ' eyep-panel-status-off'),
                    },
                    timers.held ? t('statusReady') : settings.reminders ? t('statusOn') : t('statusOff'),
                  ),
                ),
              ),
              h(
                'button',
                {
                  type: 'button',
                  className: 'eyep-icon-btn',
                  'aria-label': t('hudClose'),
                  onClick: () => setOpen(false),
                },
                h(CloseGlyph, { size: 15 }),
              ),
            ),
            h(
              'div',
              { className: 'eyep-panel-toggles' },
              h(
                'div',
                { className: 'eyep-panel-toggle-row' },
                h('span', null, t('hudTheme')),
                h(Toggle, {
                  checked: settings.enabled,
                  label: t('themeLabel'),
                  onChange: () => engine.setThemeEnabled(!settings.enabled),
                }),
              ),
              h(
                'div',
                { className: 'eyep-panel-toggle-row' },
                h('span', null, t('hudReminders')),
                h(Toggle, {
                  checked: settings.reminders,
                  label: t('remindersLabel'),
                  onChange: () => engine.setReminders(!settings.reminders),
                }),
              ),
            ),
            h(
              'div',
              { className: 'eyep-panel-clocks' },
              h(
                'div',
                { className: 'eyep-panel-clock' },
                h('span', { className: 'eyep-panel-clock-label' }, t('hudNextEye')),
                h('span', { className: 'eyep-panel-clock-value' }, eyeText),
              ),
              h(
                'div',
                { className: 'eyep-panel-clock' },
                h('span', { className: 'eyep-panel-clock-label' }, t('hudNextStand')),
                h('span', { className: 'eyep-panel-clock-value' }, standText),
              ),
            ),
            h(
              'div',
              { className: 'eyep-panel-actions' },
              h(
                'button',
                {
                  type: 'button',
                  className: 'eyep-btn eyep-btn-primary eyep-btn-grow',
                  onClick: () => {
                    engine.preview('eye');
                    setOpen(false);
                  },
                },
                h(EyeGlyph, { size: 16 }),
                h('span', null, t('hudPreviewEye')),
              ),
              h(
                'button',
                {
                  type: 'button',
                  className: 'eyep-btn eyep-btn-grow',
                  onClick: () => {
                    engine.preview('stand');
                    setOpen(false);
                  },
                },
                h(StandGlyph, { size: 16 }),
                h('span', null, t('hudPreviewStand')),
              ),
            ),
            h('div', { className: 'eyep-panel-foot' }, t('hudRule')),
          )
        : null;

      return h(
        'div',
        { className: 'eyep-hud', ref: rootRef },
        panel,
        h(
          'button',
          {
            type: 'button',
            className: 'eyep-pill' + (open ? ' eyep-pill-open' : ''),
            'aria-label': timers.held ? t('hudReady') + ' · ' + t('hudOpen') : t('hudOpen'),
            'aria-expanded': open ? 'true' : 'false',
            title: t('hudRule'),
            onClick: () => setOpen((value) => !value),
          },
          h('span', { className: 'eyep-pill-icon' }, h(EyeGlyph, { size: 17 })),
          h('span', { className: 'eyep-pill-value' }, pillText),
          h('span', {
            className:
              'eyep-pill-dot' +
              (timers.held
                ? ' eyep-pill-dot-ready'
                : settings.reminders && settings.enabled
                  ? ' eyep-pill-dot-on'
                  : ''),
            'aria-hidden': 'true',
          }),
        ),
      );
    }

    // ------------------------------------------------------------------
    // Reminder overlay
    // ------------------------------------------------------------------
    function ReminderView({ settings, timers, engine, t }) {
      const active = timers.active;
      if (!active) return null;
      const isEye = active.kind === 'eye';
      const resting = isEye && active.phase === 'rest';
      const done = isEye && active.phase === 'done';
      const remaining = resting ? Math.max(0, Math.ceil((active.endsAt - timers.now) / 1000)) : 0;
      const progress = resting ? Math.max(0, Math.min(1, 1 - remaining / REST_SECONDS)) : 1;

      const title = isEye
        ? done
          ? t('eyeDoneTitle')
          : t('eyeReminderTitle')
        : t('standReminderTitle');
      const body = isEye
        ? done
          ? t('eyeDoneBody')
          : t('eyeReminderBody')
        : t('standReminderBody');

      const ring = h(
        'div',
        { className: 'eyep-ring', 'aria-hidden': 'true' },
        h(
          'svg',
          { width: '88', height: '88', viewBox: '0 0 88 88' },
          h('circle', { cx: '44', cy: '44', r: '39', fill: 'none', stroke: 'var(--dsw-alias-border-l2)', strokeWidth: '5' }),
          h('circle', {
            cx: '44',
            cy: '44',
            r: '39',
            fill: 'none',
            stroke: 'var(--dsw-alias-brand-primary)',
            strokeWidth: '5',
            strokeLinecap: 'round',
            strokeDasharray: String(2 * Math.PI * 39),
            strokeDashoffset: String(2 * Math.PI * 39 * (1 - progress)),
            transform: 'rotate(-90 44 44)',
          }),
        ),
        h(
          'div',
          { className: 'eyep-ring-center' },
          h('span', { className: 'eyep-ring-value' }, done ? '✓' : String(remaining)),
          !done && h('span', { className: 'eyep-ring-unit' }, t('secondsShort')),
        ),
      );

      return h(
        'div',
        { className: 'eyep-reminder-layer', 'aria-live': 'assertive' },
        h('div', { className: 'eyep-scrim', 'aria-hidden': 'true' }),
        h(
          'section',
          {
            className: 'eyep-reminder' + (isEye ? ' eyep-reminder-eye' : ' eyep-reminder-stand'),
            role: 'dialog',
            'aria-labelledby': 'eyep-reminder-title',
            'aria-describedby': 'eyep-reminder-body',
          },
          h(
            'div',
            { className: 'eyep-reminder-top' },
            h(
              'div',
              { className: 'eyep-reminder-badge' },
              isEye ? h(EyeGlyph, { size: 20 }) : h(CupGlyph, { size: 20 }),
              h('span', null, isEye ? t('hudNextEye') : t('hudNextStand')),
            ),
            isEye && !done
              ? h('span', { className: 'eyep-reminder-kicker' }, t('eyeReminderCountdown'))
              : h(
                  'span',
                  { className: 'eyep-reminder-kicker' },
                  done
                    ? t('statusDone')
                    : settings.reminders
                      ? t('breakKicker')
                      : t('statusOff'),
                ),
          ),
          isEye
            ? h(
                'div',
                { className: 'eyep-reminder-body eyep-reminder-eye-body' },
                ring,
                h(
                  'div',
                  { className: 'eyep-reminder-copy' },
                  h('h2', { id: 'eyep-reminder-title', className: 'eyep-reminder-title' }, title),
                  h('p', { id: 'eyep-reminder-body', className: 'eyep-reminder-text' }, body),
                  !done && h('p', { className: 'eyep-reminder-tip' }, t('ruleTip')),
                ),
              )
            : h(
                'div',
                { className: 'eyep-reminder-body eyep-reminder-stand-body' },
                h('div', { className: 'eyep-stand-illustration' }, h(StandGlyph, { size: 42 }), h(CupGlyph, { size: 24 })),
                h(
                  'div',
                  { className: 'eyep-reminder-copy' },
                  h('h2', { id: 'eyep-reminder-title', className: 'eyep-reminder-title' }, title),
                  h('p', { id: 'eyep-reminder-body', className: 'eyep-reminder-text' }, body),
                  h('p', { className: 'eyep-reminder-tip' }, t('standReminderTip')),
                ),
              ),
          h(
            'div',
            { className: 'eyep-reminder-actions' },
            isEye
              ? done
                ? h(
                    'button',
                    {
                      type: 'button',
                      className: 'eyep-btn eyep-btn-primary eyep-btn-grow',
                      onClick: () => engine.finishActive(),
                    },
                    t('backToWork'),
                  )
                : h(
                    React.Fragment,
                    null,
                    h(
                      'button',
                      {
                        type: 'button',
                        className: 'eyep-btn eyep-btn-grow',
                        onClick: () => engine.snoozeActive(),
                      },
                      t('snooze'),
                    ),
                    h(
                      'button',
                      {
                        type: 'button',
                        className: 'eyep-btn eyep-btn-primary eyep-btn-grow',
                        onClick: () => engine.finishActive(),
                      },
                      t('skip'),
                    ),
                  )
              : h(
                  React.Fragment,
                  null,
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'eyep-btn eyep-btn-grow',
                      onClick: () => engine.snoozeActive(),
                    },
                    t('snooze'),
                  ),
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'eyep-btn eyep-btn-primary eyep-btn-grow',
                      onClick: () => engine.finishActive(),
                    },
                    t('imUp'),
                  ),
                ),
          ),
        ),
      );
    }

    // ------------------------------------------------------------------
    // Settings
    // ------------------------------------------------------------------
    function SettingsView({ settings, timers, engine, t }) {
      const eyeText =
        timers.held === 'eye'
          ? t('hudReady')
          : settings.reminders
            ? formatCountdown(timers.nextEyeAt - timers.now)
            : t('hudPaused');
      const standText =
        timers.held === 'stand'
          ? t('hudReady')
          : settings.reminders
            ? formatCountdown(timers.nextStandAt - timers.now)
            : t('hudPaused');

      return h(
        'div',
        { className: 'eyep-settings' },
        h(
          'div',
          { className: 'eyep-intro' },
          h('span', { className: 'eyep-intro-icon' }, h(EyeGlyph, { size: 22 })),
          h(
            'div',
            null,
            h('div', { className: 'eyep-intro-title' }, t('settingsTitle')),
            h('p', { className: 'eyep-intro-text' }, t('settingsIntro')),
          ),
        ),
        timers.held
          ? h(
              'div',
              { className: 'eyep-held-note', role: 'status' },
              h(InfoGlyph, { size: 17 }),
              h('span', null, t('heldHint')),
            )
          : null,
        h(
          'div',
          { className: 'eyep-section' },
          h(
            'div',
            { className: 'eyep-row' },
            h(
              'div',
              { className: 'eyep-row-text' },
              h('div', { className: 'eyep-row-title' }, t('themeLabel')),
              h('div', { className: 'eyep-row-desc' }, t('themeDesc')),
            ),
            h(Toggle, {
              checked: settings.enabled,
              label: t('themeLabel'),
              onChange: () => engine.setThemeEnabled(!settings.enabled),
            }),
          ),
          h(
            'div',
            { className: 'eyep-row' },
            h(
              'div',
              { className: 'eyep-row-text' },
              h('div', { className: 'eyep-row-title' }, t('remindersLabel')),
              h('div', { className: 'eyep-row-desc' }, t('remindersDesc')),
            ),
            h(Toggle, {
              checked: settings.reminders,
              label: t('remindersLabel'),
              onChange: () => engine.setReminders(!settings.reminders),
            }),
          ),
        ),
        h(
          'div',
          { className: 'eyep-break-grid' },
          h(
            'div',
            { className: 'eyep-break-card' },
            h(
              'div',
              { className: 'eyep-break-head' },
              h('span', { className: 'eyep-break-icon eyep-break-icon-eye' }, h(EyeGlyph, { size: 18 })),
              h('span', { className: 'eyep-break-title' }, t('eyeCardTitle')),
            ),
            h('div', { className: 'eyep-break-time' }, eyeText),
            h('p', { className: 'eyep-break-desc' }, t('eyeCardDesc')),
            h(
              'button',
              {
                type: 'button',
                className: 'eyep-btn eyep-btn-small',
                onClick: () => engine.preview('eye'),
              },
              t('preview'),
            ),
          ),
          h(
            'div',
            { className: 'eyep-break-card' },
            h(
              'div',
              { className: 'eyep-break-head' },
              h('span', { className: 'eyep-break-icon eyep-break-icon-stand' }, h(CupGlyph, { size: 18 })),
              h('span', { className: 'eyep-break-title' }, t('standCardTitle')),
            ),
            h('div', { className: 'eyep-break-time' }, standText),
            h('p', { className: 'eyep-break-desc' }, t('standCardDesc')),
            h(
              'button',
              {
                type: 'button',
                className: 'eyep-btn eyep-btn-small',
                onClick: () => engine.preview('stand'),
              },
              t('preview'),
            ),
          ),
        ),
        h(
          'div',
          { className: 'eyep-rule' },
          h('span', { className: 'eyep-rule-icon' }, h(InfoGlyph, { size: 18 })),
          h(
            'div',
            null,
            h('div', { className: 'eyep-rule-title' }, t('ruleTitle')),
            h('p', { className: 'eyep-rule-body' }, t('ruleBody')),
            h('p', { className: 'eyep-rule-tip' }, t('ruleTip')),
          ),
        ),
        h('div', { className: 'eyep-settings-foot' }, t('footerNote')),
      );
    }

    // ------------------------------------------------------------------
    // Styles
    // ------------------------------------------------------------------
    const CSS = `
      .eyep-hud {
        position: fixed;
        right: 18px;
        bottom: 18px;
        z-index: 2147480000;
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 10px;
        pointer-events: none;
        font-family: inherit;
      }
      .eyep-pill {
        pointer-events: auto;
        display: inline-flex;
        align-items: center;
        gap: 8px;
        height: 38px;
        padding: 0 12px 0 10px;
        border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 999px;
        background: color-mix(in srgb, var(--dsw-alias-bg-overlay) 86%, var(--dsw-alias-brand-primary));
        color: var(--dsw-alias-label-primary);
        border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 55%, var(--dsw-alias-border-l2));
        box-shadow: 0 2px 10px color-mix(in srgb, #000 12%, transparent);
        backdrop-filter: blur(14px);
        cursor: pointer;
        transition: transform .15s ease, border-color .15s ease, background .15s ease;
        font: inherit;
        font-size: 12px;
        line-height: 1;
      }
      .eyep-pill:hover { transform: translateY(-1px); border-color: var(--dsw-alias-border-l2); }
      .eyep-pill:active { transform: translateY(0); }
      .eyep-pill:focus-visible,
      .eyep-btn:focus-visible,
      .eyep-icon-btn:focus-visible,
      .eyep-switch:focus-visible {
        outline: 2px solid var(--dsw-alias-brand-primary);
        outline-offset: 2px;
      }
      .eyep-pill-open { border-color: var(--dsw-alias-brand-primary); }
      .eyep-pill-icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        color: var(--dsw-alias-brand-primary);
      }
      .eyep-pill-value {
        font-variant-numeric: tabular-nums;
        letter-spacing: .02em;
        font-weight: 600;
      }
      .eyep-pill-dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: var(--dsw-alias-state-idle-primary);
      }
      .eyep-pill-dot-on { background: var(--dsw-alias-state-success-primary); }
      .eyep-pill-dot-ready {
        background: var(--dsw-alias-state-warn-primary);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-state-warn-primary) 18%, transparent);
      }
      .eyep-panel {
        pointer-events: auto;
        width: 324px;
        max-width: calc(100vw - 28px);
        border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 18px;
        background: color-mix(in srgb, var(--dsw-alias-bg-overlay) 94%, transparent);
        color: var(--dsw-alias-label-primary);
        box-shadow: 0 20px 50px color-mix(in srgb, #000 20%, transparent),
          0 2px 8px color-mix(in srgb, #000 8%, transparent);
        backdrop-filter: blur(18px);
        padding: 14px;
        animation: eyep-pop .16s ease-out;
      }
      .eyep-panel-head {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 12px;
      }
      .eyep-panel-identity { display: flex; align-items: center; gap: 10px; min-width: 0; }
      .eyep-panel-icon {
        width: 34px;
        height: 34px;
        border-radius: 11px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        color: var(--dsw-alias-brand-primary);
        background: color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, transparent);
        flex: 0 0 auto;
      }
      .eyep-panel-title { font-size: 14px; font-weight: 600; line-height: 19px; }
      .eyep-panel-status { font-size: 11px; color: var(--dsw-alias-state-success-primary); line-height: 15px; }
      .eyep-panel-status-warn { color: var(--dsw-alias-state-warn-primary); }
      .eyep-panel-status-off { color: var(--dsw-alias-label-secondary); }
      .eyep-icon-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 26px;
        height: 26px;
        border: 0;
        border-radius: 8px;
        background: transparent;
        color: var(--dsw-alias-label-secondary);
        cursor: pointer;
        flex: 0 0 auto;
      }
      .eyep-icon-btn:hover { background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent); color: var(--dsw-alias-label-primary); }
      .eyep-panel-toggles {
        margin-top: 12px;
        padding: 2px 0;
        border-top: 1px solid var(--dsw-alias-border-l1);
        border-bottom: 1px solid var(--dsw-alias-border-l1);
      }
      .eyep-panel-toggle-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        min-height: 38px;
        font-size: 13px;
      }
      .eyep-panel-clocks {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 8px;
        margin: 12px 0;
      }
      .eyep-panel-clock {
        display: flex;
        flex-direction: column;
        gap: 2px;
        padding: 9px 10px;
        border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 11px;
        background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 64%, transparent);
      }
      .eyep-panel-clock-label { font-size: 11px; color: var(--dsw-alias-label-secondary); }
      .eyep-panel-clock-value {
        font-size: 19px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        letter-spacing: .01em;
      }
      .eyep-panel-actions { display: flex; gap: 8px; }
      .eyep-panel-foot {
        margin-top: 10px;
        font-size: 11px;
        line-height: 1.5;
        color: var(--dsw-alias-label-secondary);
      }
      .eyep-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        min-height: 32px;
        padding: 0 12px;
        border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 9px;
        background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 72%, transparent);
        color: var(--dsw-alias-label-primary);
        font: inherit;
        font-size: 12.5px;
        line-height: 1;
        cursor: pointer;
        transition: background .14s ease, border-color .14s ease, transform .14s ease;
        white-space: nowrap;
      }
      .eyep-btn:hover {
        border-color: var(--dsw-alias-border-l2);
        background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 92%, transparent);
      }
      .eyep-btn:active { transform: translateY(1px); }
      .eyep-btn-primary {
        background: var(--dsw-alias-brand-primary);
        border-color: var(--dsw-alias-brand-primary);
        color: var(--dsw-alias-bg-base);
        font-weight: 500;
      }
      .eyep-btn-primary:hover {
        background: color-mix(in srgb, var(--dsw-alias-brand-primary) 88%, var(--dsw-alias-label-primary));
        border-color: var(--dsw-alias-brand-primary);
      }
      .eyep-btn-grow { flex: 1 1 0; }
      .eyep-btn-small {
        min-height: 29px;
        padding: 0 10px;
        font-size: 12px;
        color: var(--dsw-alias-brand-primary);
        border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 34%, var(--dsw-alias-border-l1));
        background: color-mix(in srgb, var(--dsw-alias-brand-primary) 7%, transparent);
      }
      .eyep-btn-small:hover {
        border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 58%, var(--dsw-alias-border-l1));
        background: color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, transparent);
      }
      .eyep-switch {
        position: relative;
        flex: 0 0 auto;
        width: 36px;
        height: 20px;
        padding: 2px;
        border: 0;
        border-radius: 999px;
        background: color-mix(in srgb, var(--dsw-alias-label-primary) 18%, transparent);
        cursor: pointer;
        transition: background .16s ease;
      }
      .eyep-switch-on { background: var(--dsw-alias-brand-primary); }
      .eyep-switch-thumb {
        display: block;
        width: 16px;
        height: 16px;
        border-radius: 50%;
        background: var(--dsw-alias-bg-overlay);
        box-shadow: 0 1px 2px color-mix(in srgb, #000 14%, transparent);
        transition: transform .16s ease;
      }
      .eyep-switch-on .eyep-switch-thumb { transform: translateX(16px); }

      .eyep-reminder-layer {
        position: fixed;
        inset: 0;
        z-index: 2147480100;
        display: grid;
        place-items: center;
        padding: 24px;
        pointer-events: none;
        font-family: inherit;
      }
      .eyep-scrim {
        position: absolute;
        inset: 0;
        background:
          color-mix(
            in srgb,
            color-mix(in srgb, var(--dsw-alias-bg-base) 40%, #000) 55%,
            transparent
          );
        animation: eyep-fade .2s ease-out;
      }
      .eyep-reminder {
        position: relative;
        pointer-events: auto;
        width: min(420px, calc(100vw - 32px));
        border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 20px;
        background: var(--dsw-alias-bg-overlay);
        color: var(--dsw-alias-label-primary);
        box-shadow: 0 26px 70px color-mix(in srgb, #000 28%, transparent);
        padding: 20px;
        animation: eyep-rise .22s cubic-bezier(.2, .8, .2, 1);
      }
      .eyep-reminder-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        margin-bottom: 16px;
      }
      .eyep-reminder-badge {
        display: inline-flex;
        align-items: center;
        gap: 7px;
        color: var(--dsw-alias-state-success-primary);
        font-size: 12px;
        font-weight: 600;
      }
      .eyep-reminder-kicker {
        font-size: 11px;
        letter-spacing: .06em;
        text-transform: uppercase;
        color: var(--dsw-alias-label-secondary);
        border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 999px;
        padding: 3px 8px;
      }
      .eyep-reminder-body {
        display: flex;
        align-items: center;
        gap: 18px;
      }
      .eyep-reminder-copy { min-width: 0; flex: 1 1 auto; }
      .eyep-reminder-title {
        margin: 0;
        font-size: 20px;
        line-height: 1.25;
        font-weight: 650;
        letter-spacing: -.01em;
        color: var(--dsw-alias-label-primary);
      }
      .eyep-reminder-text {
        margin: 7px 0 0;
        font-size: 13px;
        line-height: 1.55;
        color: var(--dsw-alias-label-secondary);
      }
      .eyep-reminder-tip {
        margin: 9px 0 0;
        font-size: 11px;
        line-height: 1.5;
        color: var(--dsw-alias-label-secondary);
      }
      .eyep-ring {
        position: relative;
        width: 88px;
        height: 88px;
        flex: 0 0 auto;
      }
      .eyep-ring-center {
        position: absolute;
        inset: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 1px;
      }
      .eyep-ring-value {
        font-size: 25px;
        line-height: 1;
        font-weight: 650;
        font-variant-numeric: tabular-nums;
        color: var(--dsw-alias-label-primary);
      }
      .eyep-ring-unit {
        font-size: 10px;
        color: var(--dsw-alias-label-secondary);
      }
      .eyep-stand-illustration {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 1px;
        width: 88px;
        height: 88px;
        flex: 0 0 auto;
        border-radius: 50%;
        color: var(--dsw-alias-brand-primary);
        background: color-mix(in srgb, var(--dsw-alias-brand-primary) 10%, transparent);
      }
      .eyep-reminder-actions {
        display: flex;
        gap: 9px;
        margin-top: 20px;
      }
      .eyep-reminder-actions .eyep-btn { min-height: 36px; font-size: 13px; }

      .eyep-settings { display: flex; flex-direction: column; gap: 0; }
      .eyep-intro {
        display: flex;
        gap: 12px;
        padding: 13px 14px;
        margin: 2px 0 8px;
        border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 12px;
        background: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 48%, transparent);
      }
      .eyep-intro-icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 36px;
        height: 36px;
        flex: 0 0 auto;
        border-radius: 11px;
        color: var(--dsw-alias-brand-primary);
        background: color-mix(in srgb, var(--dsw-alias-brand-primary) 13%, transparent);
      }
      .eyep-intro-title { font-size: 14px; font-weight: 600; line-height: 20px; }
      .eyep-intro-text {
        margin: 2px 0 0;
        font-size: 12px;
        line-height: 1.55;
        color: var(--dsw-alias-label-secondary);
      }
      .eyep-held-note {
        display: flex;
        align-items: flex-start;
        gap: 8px;
        margin: 0 0 10px;
        padding: 10px 12px;
        border: 1px solid color-mix(in srgb, var(--dsw-alias-state-warn-primary) 34%, var(--dsw-alias-border-l1));
        border-radius: 12px;
        background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 9%, var(--dsw-alias-bg-overlay));
        color: var(--dsw-alias-label-primary);
        font-size: 12px;
        line-height: 1.55;
      }
      .eyep-held-note svg { color: var(--dsw-alias-state-warn-primary); flex: 0 0 auto; margin-top: 1px; }
      .eyep-section { display: flex; flex-direction: column; }
      .eyep-row {
        display: flex;
        align-items: center;
        gap: 24px;
        padding: 16px 0;
        border-top: 1px solid var(--dsw-alias-border-l1);
      }
      .eyep-row:first-child { border-top: 0; }
      .eyep-row-text { flex: 1 1 auto; min-width: 0; }
      .eyep-row-title { font-size: 14px; line-height: 20px; color: var(--dsw-alias-label-primary); }
      .eyep-row-desc {
        margin-top: 2px;
        font-size: 12px;
        line-height: 1.55;
        color: var(--dsw-alias-label-secondary);
      }
      .eyep-break-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 10px;
        margin: 10px 0 16px;
      }
      .eyep-break-card {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 5px;
        padding: 12px;
        border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 12px;
        background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 54%, transparent);
      }
      .eyep-break-head { display: flex; align-items: center; gap: 7px; }
      .eyep-break-icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 26px;
        height: 26px;
        border-radius: 8px;
        color: var(--dsw-alias-brand-primary);
        background: color-mix(in srgb, var(--dsw-alias-brand-primary) 11%, transparent);
      }
      .eyep-break-icon-stand { color: var(--dsw-alias-state-warn-primary); background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 14%, transparent); }
      .eyep-break-title { font-size: 12.5px; font-weight: 600; }
      .eyep-break-time {
        font-size: 22px;
        line-height: 1.15;
        font-weight: 650;
        font-variant-numeric: tabular-nums;
        letter-spacing: .01em;
        margin-top: 2px;
      }
      .eyep-break-desc {
        margin: 0 0 4px;
        font-size: 11px;
        line-height: 1.5;
        color: var(--dsw-alias-label-secondary);
      }
      .eyep-rule {
        display: flex;
        gap: 11px;
        padding: 14px;
        border: 1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 24%, var(--dsw-alias-border-l1));
        border-radius: 13px;
        background: color-mix(in srgb, var(--dsw-alias-brand-primary) 8%, transparent);
      }
      .eyep-rule-icon {
        display: inline-flex;
        width: 28px;
        height: 28px;
        align-items: center;
        justify-content: center;
        flex: 0 0 auto;
        border-radius: 9px;
        color: var(--dsw-alias-brand-primary);
        background: color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, transparent);
      }
      .eyep-rule-title { font-size: 13px; font-weight: 600; line-height: 18px; }
      .eyep-rule-body { margin: 3px 0 0; font-size: 12px; line-height: 1.55; color: var(--dsw-alias-label-secondary); }
      .eyep-rule-tip { margin: 5px 0 0; font-size: 11px; line-height: 1.5; color: color-mix(in srgb, var(--dsw-alias-label-secondary) 80%, transparent); }
      .eyep-settings-foot {
        margin: 12px 0 2px;
        font-size: 11px;
        color: var(--dsw-alias-label-secondary);
        text-align: right;
      }

      @keyframes eyep-pop {
        from { opacity: 0; transform: translateY(6px) scale(.98); }
        to { opacity: 1; transform: translateY(0) scale(1); }
      }
      @keyframes eyep-fade { from { opacity: 0; } to { opacity: 1; } }
      @keyframes eyep-rise {
        from { opacity: 0; transform: translateY(10px) scale(.985); }
        to { opacity: 1; transform: translateY(0) scale(1); }
      }
      @media (max-width: 560px) {
        .eyep-break-grid { grid-template-columns: 1fr; }
        .eyep-panel { width: min(324px, calc(100vw - 28px)); }
        .eyep-reminder-body { gap: 13px; }
        .eyep-reminder { padding: 17px; }
      }
      @media (prefers-reduced-motion: reduce) {
        .eyep-panel, .eyep-reminder, .eyep-scrim { animation: none; }
        .eyep-pill, .eyep-btn, .eyep-switch, .eyep-switch-thumb { transition: none; }
      }
    `;

    function installStyles(ctx) {
      ctx.effect(() => {
        const style = document.createElement('style');
        style.dataset.plugin = PACKAGE_ID;
        style.dataset.pluginCss = 'dsh-eyeprotect-ui';
        style.textContent = CSS;
        document.head.appendChild(style);
        return () => {
          style.remove();
        };
      }, 'dsh-eyeprotect-ui: styles');
    }

    // ------------------------------------------------------------------
    // Plugin body
    // ------------------------------------------------------------------
    function apply(ctx) {
      const locale = ctx.get('locale');
      const t = makeTranslator(locale);

      installStyles(ctx);
      installThemeLayer(ctx);

      if (locale && typeof locale.register === 'function') {
        ctx.effect(() => {
          const disposers = [];
          try {
            disposers.push(locale.register(NS, 'zh', ZH));
            disposers.push(locale.register(NS, 'en', EN));
          } catch (error) {
            console.warn('[dsh-eyeprotect-ui] locale dictionary registration failed:', error);
          }
          return () => {
            for (const dispose of disposers.reverse()) dispose();
          };
        }, 'dsh-eyeprotect-ui: dictionaries');
      }

      if (locale && typeof locale.subscribe === 'function') {
        ctx.effect(
          () =>
            locale.subscribe(() => {
              settingsStore.notify();
              timerStore.notify();
            }),
          'dsh-eyeprotect-ui: locale refresh',
        );
      }

      ctx.effect(() => {
        engine.start();
        return () => engine.dispose();
      }, 'dsh-eyeprotect-ui: timer engine');

      // A small, namespaced debug surface used by the plugin's verification
      // checks (and useful for a quick manual preview from the console).
      const debugApi = {
        getState() {
          return { settings: settingsStore.get(), timers: timerStore.get() };
        },
        preview(kind) {
          engine.preview(kind === 'stand' ? 'stand' : 'eye');
        },
        dismiss() {
          engine.finishActive();
        },
        snooze() {
          engine.snoozeActive();
        },
        setSchedule(eyeMinutes, standMinutes) {
          return engine.setSchedule(eyeMinutes, standMinutes);
        },
        reset() {
          engine.resetSchedule();
          engine.setThemeEnabled(true);
          engine.setReminders(true);
        },
      };
      ctx.effect(() => {
        window.__DSH_EYEPROTECT__ = debugApi;
        return () => {
          if (window.__DSH_EYEPROTECT__ === debugApi) delete window.__DSH_EYEPROTECT__;
        };
      }, 'dsh-eyeprotect-ui: debug surface');

      const HudEntry = () => {
        const settings = useStore(settingsStore);
        const timers = useStore(timerStore);
        return h(HudView, { settings, timers, engine, t });
      };

      const ReminderEntry = () => {
        const settings = useStore(settingsStore);
        const timers = useStore(timerStore);
        return h(ReminderView, { settings, timers, engine, t });
      };

      const SettingsEntry = () => {
        const settings = useStore(settingsStore);
        const timers = useStore(timerStore);
        return h(SettingsView, { settings, timers, engine, t });
      };

      ctx.slots.inject('shell.overlay', () =>
        ctx.slots.register(
          {
            name: 'shell.overlay',
            id: 'dsh-eyeprotect-ui',
            order: 80,
            label: () => t('hudTitle'),
          },
          HudEntry,
        ),
      );

      // The reminder rides the same frame-wide layer but is its own entry so it
      // can sit above the HUD and be replaced independently.
      ctx.slots.inject('shell.overlay', () =>
        ctx.slots.register(
          {
            name: 'shell.overlay',
            id: 'dsh-eyeprotect-ui:reminder',
            order: 81,
            label: () => t('hudTitle'),
          },
          ReminderEntry,
        ),
      );

      ctx.slots.inject('settings.section', () =>
        ctx.slots.register(
          {
            name: 'settings.section',
            id: 'dsh-eyeprotect-ui',
            order: 30,
            label: () => t('nav'),
          },
          SettingsEntry,
        ),
      );
    }

    return {
      inject: ['slots', 'theme', 'locale'],
      apply,
    };
  },
});
