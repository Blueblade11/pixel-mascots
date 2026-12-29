/* Who tells us what happens on a stream: Twitch itself, once you have signed in, or Streamer.bot on this computer. Both only
   when you switched them on. We listen and never write anything there; what comes out of it are the short notes of heard.js */
import { createHash } from 'node:crypto';
import { ASKS, EVENTS, SCOPES, conditionOf, fromStreamerBot, fromTwitch } from './heard.js';

const OPEN = 1,
  LEAST = 2000, // ms until the next try when a line broke, twice as long each time
  MOST = 60000,
  MARGIN = 5000; // ms that a sign of life may be late
const ID = 'https://id.twitch.tv/oauth2',
  API = 'https://api.twitch.tv/helix',
  LINE = 'wss://eventsub.wss.twitch.tv/ws';

/* A line that is taken up again by itself. on(message, say) gets what comes in, as an object; quiet: ms without a word after
   which it counts as dead, 0 for never */
function line({ url, on, state, Socket, quiet = 0 }) {
  let ws = null,
    timer = 0,
    watch = 0,
    tries = 0,
    over = false;
  const alive = (ms = quiet) => {
    quiet = ms;
    clearTimeout(watch);
    if (quiet) watch = setTimeout(() => again(), quiet);
  };
  const drop = w => {
    if (!w) return;
    w.onopen = w.onmessage = w.onclose = w.onerror = null;
    try {
      w.close();
    } catch {
      /* it never opened */
    }
  };
  const again = () => {
    drop(ws);
    ws = null;
    clearTimeout(watch);
    clearTimeout(timer);
    if (over) return;
    state('lost');
    timer = setTimeout(open, Math.min(MOST, LEAST * 2 ** tries++));
  };
  function open(to = typeof url === 'function' ? url() : url) {
    let w;
    try {
      w = new Socket(to);
    } catch {
      return again();
    }
    ws = w;
    w.onclose = w.onerror = () => ws === w && again();
    w.onmessage = e => {
      if (ws !== w || typeof e.data !== 'string') return;
      if (quiet) alive();
      let m;
      try {
        m = JSON.parse(e.data);
      } catch {
        return;
      }
      if (m && typeof m === 'object') on(m, x => w.readyState === OPEN && w.send(JSON.stringify(x)));
    };
  }
  timer = setTimeout(open, 0);
  return {
    alive,
    again,
    fine: () => (tries = 0),
    /* over to another address without missing a word: the old one stays until the new one speaks */
    move(to) {
      const old = ws;
      if (old) old.onclose = old.onerror = null;
      open(to);
      return () => drop(old);
    },
    stop() {
      over = true;
      clearTimeout(timer);
      clearTimeout(watch);
      drop(ws);
      ws = null;
    },
  };
}

const sha = x => createHash('sha256').update(x).digest('base64');
export const proof = (password, { salt, challenge }) => sha(sha(password + salt) + challenge);

/* where(): { port, password }. state: 'waits' | 'on' | 'lost' | 'password' */
export function streamerBot({ where, tell, state, Socket = globalThis.WebSocket }) {
  const ask = say => say({ request: 'Subscribe', id: 'mascots', events: EVENTS });
  const l = line({
    url: () => `ws://127.0.0.1:${where().port}/`,
    Socket,
    state,
    on(m, say) {
      if (m.request === 'Hello') {
        const { password } = where();
        if (m.authentication && password)
          return say({ request: 'Authenticate', id: 'proof', authentication: proof(password, m.authentication) });
        return ask(say); // a password is only needed where it was made a must
      }
      if (m.id === 'proof') return m.status === 'ok' ? ask(say) : state('password');
      if (m.id === 'mascots') {
        if (m.status !== 'ok') return state('password');
        l.fine();
        return state('on');
      }
      if (m.event) {
        const x = fromStreamerBot(m.event.source, m.event.type, m.data);
        if (x) tell(x);
      }
    },
  });
  return { stop: l.stop };
}

/* app: the client id of ours, which is no secret. keys: { get(), set(x) }, what Twitch gave us: { access, refresh, id, name }.
   chat: whether we ask for that at all. state(what, more): 'code' { code, url } | 'waits' | 'on' { name } | 'lost' | 'out' (sign in again) */
export function twitch({
  app,
  chat = true,
  keys,
  tell,
  state,
  Socket = globalThis.WebSocket,
  get = globalThis.fetch,
  wait = setTimeout,
}) {
  let l = null,
    over = false,
    asking = 0,
    renewing = null;
  const seen = []; // Twitch may say the same thing twice
  const post = async (url, form) => {
    const r = await get(url, { method: 'POST', body: new URLSearchParams(form) });
    return { ok: r.ok, status: r.status, ...(await r.json().catch(() => ({}))) };
  };
  const keep = x => {
    const k = { ...keys.get(), access: x.access_token, refresh: x.refresh_token };
    keys.set(k);
    return k;
  };
  /* Each of these keys works once, so two of us must never ask at the same time */
  const renew = () =>
    (renewing ||= (async () => {
      const k = keys.get();
      const x = await post(`${ID}/token`, { client_id: app, grant_type: 'refresh_token', refresh_token: k.refresh });
      if (x.ok && x.access_token) return keep(x);
      if (x.status === 400 || x.status === 401) {
        out();
        return null;
      }
      throw new Error('no answer');
    })().finally(() => (renewing = null)));
  const out = () => {
    keys.set(null);
    l?.stop();
    l = null;
    state('out');
  };
  async function api(path, body) {
    for (let i = 0; i < 2; i++) {
      const k = keys.get();
      if (!k) return null;
      const r = await get(`${API}/${path}`, {
        method: body ? 'POST' : 'GET',
        headers: { Authorization: `Bearer ${k.access}`, 'Client-Id': app, 'Content-Type': 'application/json' },
        ...(body && { body: JSON.stringify(body) }),
      });
      if (r.status !== 401) return { ok: r.ok, status: r.status, ...(await r.json().catch(() => ({}))) };
      if (i || !(await renew())) return null;
    }
    return null;
  }
  async function begin(session) {
    const { id } = keys.get();
    const l = await Promise.all(
      Object.entries(ASKS)
        .filter(([type]) => chat || type !== 'channel.chat.message')
        .map(([type, { version }]) =>
          api('eventsub/subscriptions', {
            type,
            version,
            condition: conditionOf(type, id),
            transport: { method: 'websocket', session_id: session },
          }),
        ),
    );
    return l.some(x => x?.ok); // a channel without subscriptions or points refuses those, the rest still counts
  }
  function listen() {
    let left = null; // the old line, while we move to another one
    l?.stop();
    const here = line({
      url: LINE,
      Socket,
      state,
      quiet: 20000,
      async on({ metadata = {}, payload = {} }) {
        if (metadata.message_type === 'session_welcome') {
          here.alive((payload.session.keepalive_timeout_seconds || 10) * 1000 + MARGIN);
          if (left) {
            left();
            left = null;
            return;
          }
          const ok = await begin(payload.session.id).catch(() => false);
          if (over || l !== here) return;
          if (!ok) return keys.get() && here.again();
          here.fine();
          state('on', { name: keys.get().name });
        } else if (metadata.message_type === 'session_reconnect') left = here.move(payload.session.reconnect_url);
        else if (metadata.message_type === 'revocation') {
          if (payload.subscription?.status === 'authorization_revoked') out();
        } else if (metadata.message_type === 'notification') {
          if (seen.includes(metadata.message_id)) return;
          seen.push(metadata.message_id);
          if (seen.length > 100) seen.shift();
          const x = fromTwitch(metadata.subscription_type, payload.event);
          if (x) tell(x);
        }
      },
    });
    l = here;
  }
  /* You type a short code on Twitch's own page, so your password never comes near us */
  async function sign() {
    const mine = ++asking,
      late = () => over || mine !== asking,
      scopes = SCOPES.join(' '),
      c = await post(`${ID}/device`, { client_id: app, scopes }).catch(() => ({}));
    if (late()) return;
    if (!c.device_code) return state('lost');
    state('code', { code: c.user_code, url: c.verification_uri });
    const until = Date.now() + (c.expires_in || 1800) * 1000;
    while (Date.now() < until) {
      await new Promise(ok => wait(ok, (c.interval || 5) * 1000));
      if (late()) return;
      const x = await post(`${ID}/token`, {
        client_id: app,
        scopes,
        device_code: c.device_code,
        grant_type: 'urn:ietf:params:oauth:grant-type:device_code',
      }).catch(() => ({ message: 'authorization_pending' }));
      if (late()) return;
      if (x.access_token) {
        keep(x);
        const me = (await api('users').catch(() => null))?.data?.[0];
        if (late()) return;
        if (!me) return out();
        keys.set({ ...keys.get(), id: me.id, name: me.display_name });
        return listen();
      }
      if (x.message !== 'authorization_pending') break;
    }
    state('out');
  }
  if (keys.get()?.id) listen();
  else state('out');
  return {
    sign,
    /* you changed your mind while the code was there */
    leave() {
      asking++;
      if (!keys.get()) state('out');
    },
    async forget() {
      const k = keys.get();
      asking++;
      out();
      if (k) await post(`${ID}/revoke`, { client_id: app, token: k.access }).catch(() => {});
    },
    stop() {
      over = true;
      asking++;
      l?.stop();
    },
  };
}
