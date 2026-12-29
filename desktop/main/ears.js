/* Holds the lines of live.js: opens them while the stream window is there and you want it, closes them otherwise, and keeps
   what they need to sign in. That is encrypted with a key of your computer account, in a file of its own that no backup has */
import { streamerBot, twitch } from './live.js';
import { WHAT, plain } from './heard.js';
import { CHOICES, MOST } from './cheers.js';

/* The number of this app at Twitch. It is public, everybody who signs in sees it in the address. Without it there is no Twitch */
export const TWITCH_APP = 'jfu1s528jlsq62qwk6dk0ewceee58b';
const PAGE = /^https:\/\/(www\.)?twitch\.tv\//;

/* safe: { can(), hide(text) -> base64, show(base64) -> text } */
export function createKeys({ store, safe }) {
  let all = {};
  try {
    const x = store.read('stream-keys');
    if (x?.kept && safe.can()) all = JSON.parse(safe.show(x.kept)) || {};
  } catch {
    all = {}; // from another account or computer: sign in again
  }
  return {
    get: k => all[k] ?? null,
    set(k, v) {
      if (v === null || v === '') delete all[k];
      else all[k] = v;
      if (!safe.can()) return; // then it is only known until the app closes
      const x = Object.keys(all).length ? { kept: safe.hide(JSON.stringify(all)) } : {};
      store.write('stream-keys', x);
      if (v === null || v === '') store.write('stream-keys', x); // the copy of the file before it goes too
    },
  };
}

/* cheers(): the settings of main/cheers.js, tell(note), changed(): there is something new in `state` */
export function createEars({ cheers, keys, tell, changed, app = TWITCH_APP, bot = streamerBot, live = twitch }) {
  const state = { bot: '', twitch: '', code: '', url: '', name: '' };
  let open = false,
    b = null, // the line to Streamer.bot
    port = 0,
    w = null, // the one to Twitch
    chat = false;
  const says = x => {
    if (Object.keys(x).every(k => state[k] === x[k])) return;
    Object.assign(state, x);
    changed();
  };
  const heard = x => (x.what !== 'chat' || cheers().chat) && tell(x);
  const noBot = () => {
    b?.stop();
    b = null;
    says({ bot: '' });
  };
  const noTwitch = () => {
    w?.stop();
    w = null;
    says({ twitch: '', code: '', url: '' });
  };
  function turn(on = open) {
    open = on;
    const c = cheers(),
      wants = open && c.on;
    if (b && (!wants || !c.bot || port !== c.port)) noBot();
    if (wants && c.bot && !b) {
      port = c.port;
      says({ bot: 'waits' });
      b = bot({ where: () => ({ port, password: keys.get('bot') || '' }), tell: heard, state: x => says({ bot: x }) });
    }
    if (w && (!wants || !c.twitch || chat !== c.chat)) noTwitch();
    if (wants && c.twitch && app && !w) {
      chat = c.chat;
      if (keys.get('twitch')) says({ twitch: 'waits', name: keys.get('twitch').name || '' });
      w = live({
        app,
        chat,
        keys: { get: () => keys.get('twitch'), set: x => keys.set('twitch', x) },
        tell: heard,
        state: (x, more = {}) =>
          says({
            twitch: x,
            code: more.code || '',
            url: PAGE.test(more.url) ? more.url : '',
            ...(more.name && { name: more.name }),
          }),
      });
    }
  }
  return {
    turn,
    /* what the settings may know. The password itself never goes there */
    get state() {
      return { ...state, can: !!app, locked: !!keys.get('bot') };
    },
    password(x) {
      keys.set('bot', typeof x === 'string' ? x.slice(0, 200) : '');
      noBot();
      turn();
      changed();
    },
    sign: () => w?.sign(),
    leave: () => w?.leave(),
    forget: () => w?.forget(),
    stop() {
      open = false;
      noBot();
      noTwitch();
    },
  };
}
/* "Try it" in the settings: as if it had happened */
export const pretended = x => {
  if (!x || !WHAT.includes(x.what) || !CHOICES.includes(x.play)) return null;
  const n = Number.isFinite(x.n) ? Math.min(MOST, Math.max(1, Math.round(x.n))) : 1;
  return { what: x.what, who: plain(x.who) || 'Mira', n, tier: 1, title: plain(x.title, 60), play: x.play, test: true };
};
