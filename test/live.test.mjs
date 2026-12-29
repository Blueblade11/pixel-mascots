import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fromStreamerBot, fromTwitch, plain } from '../desktop/main/heard.js';
import { proof, streamerBot, twitch } from '../desktop/main/live.js';

const soon = async (fn, ms = 3000) => {
  for (const t = Date.now(); Date.now() - t < ms; await new Promise(ok => setTimeout(ok, 5))) if (fn()) return true;
  return false;
};
/* a line that goes nowhere: the test is the other side */
function lines() {
  const all = [];
  class Socket {
    constructor(url) {
      Object.assign(this, { url, readyState: 1, sent: [], closed: false });
      all.push(this);
    }
    send(x) {
      this.sent.push(JSON.parse(x));
    }
    close() {
      this.closed = true;
    }
    say(x) {
      this.onmessage?.({ data: JSON.stringify(x) });
    }
  }
  return { all, Socket };
}

test('names from a stream are plain, short and no advertisement', () => {
  assert.equal(plain('Mira'), 'Mira');
  assert.equal(plain('\u202eariM\u200b'), 'ariM');
  assert.equal([...plain('x'.repeat(80))].length, 25);
  assert.equal(plain(`a${'\u0301'.repeat(40)}`).length <= 3, true);
  assert.equal(plain({}), '');
  assert.equal(fromTwitch('channel.follow', { user_name: 'buy at best-viewers.com' }).who, '');
  assert.equal(fromTwitch('channel.follow', { user_name: 'Mr. Tom' }).who, 'Mr. Tom');
});

test('what Twitch says', () => {
  const t = (type, e) => fromTwitch(type, e);
  assert.deepEqual(t('channel.follow', { user_name: 'Mira' }), { what: 'follow', who: 'Mira', n: 1, tier: 1, title: '' });
  assert.equal(t('channel.subscribe', { user_name: 'Mira', is_gift: true }), null);
  assert.equal(t('channel.subscription.message', { user_name: 'Mira', cumulative_months: 14 }).n, 14);
  assert.deepEqual(t('channel.subscription.gift', { is_anonymous: true, user_name: null, total: 5 }), {
    what: 'gift',
    who: '',
    n: 5,
    tier: 1,
    title: '',
  });
  assert.equal(t('channel.cheer', { user_name: 'Kai', bits: 300 }).n, 300);
  assert.deepEqual(t('channel.raid', { from_broadcaster_user_name: 'Tom', viewers: 42 }), {
    what: 'raid',
    who: 'Tom',
    n: 42,
    tier: 1,
    title: '',
  });
  assert.equal(
    t('channel.channel_points_custom_reward_redemption.add', { user_name: 'Kai', reward: { title: 'Feed them', cost: 100 } })
      .title,
    'Feed them',
  );
  assert.equal(t('channel.ban', {}), null);
  assert.equal(t('channel.follow', null), null);
});

test('what Streamer.bot says, older and newer', () => {
  const s = fromStreamerBot;
  assert.equal(s('Twitch', 'Follow', { user_name: 'Mira' }).who, 'Mira');
  assert.equal(s('Twitch', 'Sub', { user: { name: 'Mira', login: 'mira' }, durationMonths: 1 }).who, 'Mira');
  assert.equal(s('Twitch', 'ReSub', { displayName: 'Mira', userName: 'mira', cumulativeMonths: 7 }).n, 7);
  assert.equal(s('Twitch', 'GiftBomb', { user: { name: 'Kai' }, total: 10 }).n, 10);
  assert.equal(s('Twitch', 'GiftSub', { displayName: 'Kai', fromSubBomb: true }), null);
  assert.equal(s('Twitch', 'Cheer', { anonymous: true, bits: 50, user: null }).who, '');
  assert.deepEqual(s('YouTube', 'SuperChat', { user: { name: 'Lin' }, decimalAmount: 4.99, amount: '€4.99' }), {
    what: 'tip',
    who: 'Lin',
    n: 4.99,
    tier: 1,
    title: '',
  });
  assert.equal(s('YouTube', 'MembershipGift', { user: { name: 'Lin' }, count: 3 }).n, 3);
  assert.equal(s('Kick', 'MassGiftSubscription', { user: { name: 'Lin' }, recipients: [{}, {}, {}] }).n, 3);
  assert.equal(s('Streamlabs', 'Donation', { from: 'Lin', amount: '12.50' }).n, 12.5);
  assert.equal(s('Twitch', 'ChatMessage', {}), null);
  assert.equal(s('__proto__', 'x', {}), null);
});

test('Streamer.bot: it says hello, wants a password, and is tried again when it was closed', async () => {
  const { all, Socket } = lines(),
    heard = [],
    is = [],
    b = streamerBot({ where: () => ({ port: 8080, password: 'pw' }), tell: x => heard.push(x), state: x => is.push(x), Socket });
  assert.ok(await soon(() => all.length === 1));
  assert.equal(all[0].url, 'ws://127.0.0.1:8080/');
  const authentication = { salt: 'c2FsdA==', challenge: 'Y2g=' };
  all[0].say({ request: 'Hello', authentication });
  assert.equal(all[0].sent[0].authentication, proof('pw', authentication));
  all[0].say({ id: 'proof', status: 'ok' });
  assert.equal(all[0].sent[1].request, 'Subscribe');
  all[0].say({ id: 'mascots', status: 'ok' });
  all[0].say({ event: { source: 'Twitch', type: 'Raid' }, data: { from_broadcaster_user_name: 'Tom', viewers: 42 } });
  all[0].onmessage({ data: 'not json' });
  assert.deepEqual(heard, [{ what: 'raid', who: 'Tom', n: 42, tier: 1, title: '' }]);
  all[0].onclose();
  assert.deepEqual(is, ['on', 'lost']);
  assert.ok(await soon(() => all.length === 2));
  b.stop();
  assert.equal(all[1].closed, true);
});

/* Twitch, as far as we need it */
function office() {
  const asked = [];
  let pending = 1,
    good = 'a1';
  const get = async (url, { body, headers } = {}) => {
    const at = url.replace('https://id.twitch.tv/oauth2/', '').replace('https://api.twitch.tv/helix/', ''),
      f = body instanceof URLSearchParams ? Object.fromEntries(body) : body && JSON.parse(body),
      is = (status, x) => ({ ok: status < 300, status, json: async () => x });
    asked.push([at, f]);
    if (at === 'device') return is(200, { device_code: 'd', user_code: 'ABCD', verification_uri: 'https://www.twitch.tv/activate', interval: 0, expires_in: 60 }); // prettier-ignore
    if (at === 'token' && f.grant_type === 'refresh_token') {
      if (f.refresh_token !== 'r1') return is(400, { message: 'Invalid refresh token' });
      good = 'a2';
      return is(200, { access_token: 'a2', refresh_token: 'r2' });
    }
    if (at === 'token') return pending-- > 0 ? is(400, { message: 'authorization_pending' }) : is(200, { access_token: 'a1', refresh_token: 'r1' }); // prettier-ignore
    if (at === 'revoke') return is(200, {});
    if (headers.Authorization !== `Bearer ${good}`) return is(401, {});
    if (at === 'users') return is(200, { data: [{ id: '7', display_name: 'Dee' }] });
    return is(f.type === 'channel.subscribe' ? 403 : 202, {});
  };
  return { asked, get, stale: () => (good = 'nobody') };
}
const box = (x = null) => ({ get: () => x, set: v => (x = v) });
const welcome = id => ({
  metadata: { message_type: 'session_welcome' },
  payload: { session: { id, keepalive_timeout_seconds: 10 } },
});

test('Twitch: signed in with a code, then it tells', async () => {
  const { all, Socket } = lines(),
    { asked, get } = office(),
    keys = box(),
    is = [],
    heard = [],
    w = twitch({ app: 'id', keys, tell: x => heard.push(x), state: (...x) => is.push(x), Socket, get });
  assert.deepEqual(is, [['out']]);
  await w.sign();
  assert.deepEqual(is[1], ['code', { code: 'ABCD', url: 'https://www.twitch.tv/activate' }]);
  assert.deepEqual(keys.get(), { access: 'a1', refresh: 'r1', id: '7', name: 'Dee' });
  assert.ok(await soon(() => all.length === 1));
  all[0].say(welcome('s1'));
  assert.ok(await soon(() => is.at(-1)[0] === 'on'));
  const subs = asked.filter(([a]) => a === 'eventsub/subscriptions').map(x => x[1]);
  assert.equal(subs.length, 8);
  assert.deepEqual(subs.find(x => x.type === 'channel.raid').condition, { to_broadcaster_user_id: '7' });
  assert.equal(subs[0].transport.session_id, 's1');
  const raid = {
    metadata: { message_type: 'notification', message_id: 'm1', subscription_type: 'channel.raid' },
    payload: { event: { from_broadcaster_user_name: 'Tom', viewers: 3 } },
  };
  all[0].say(raid);
  all[0].say(raid);
  assert.equal(heard.length, 1, 'said twice, told once');

  /* over to another line, and nothing is asked for again */
  const n = asked.length;
  all[0].say({ metadata: { message_type: 'session_reconnect' }, payload: { session: { reconnect_url: 'wss://other' } } });
  assert.equal(all[1].url, 'wss://other');
  assert.equal(all[0].closed, false);
  all[1].say(welcome('s1'));
  assert.equal(all[0].closed, true);
  assert.equal(asked.length, n);

  await w.forget();
  assert.equal(keys.get(), null);
  assert.equal(asked.at(-1)[0], 'revoke');
  assert.equal(all[1].closed, true);
  w.stop();
});

test('Twitch: an old key is renewed once for all, and one that is no good means signing in again', async () => {
  const start = async refresh => {
    const { all, Socket } = lines(),
      o = office(),
      keys = box({ access: 'old', refresh, id: '7', name: 'Dee' }),
      is = [],
      w = twitch({ app: 'id', keys, tell() {}, state: x => is.push(x), Socket, get: o.get });
    assert.ok(await soon(() => all.length === 1));
    all[0].say(welcome('s'));
    assert.ok(await soon(() => is.length));
    w.stop();
    return { keys, is, renewed: o.asked.filter(x => x[0] === 'token').length };
  };
  const a = await start('r1');
  assert.deepEqual([a.keys.get().refresh, a.is.at(-1), a.renewed], ['r2', 'on', 1]);
  const b = await start('stale');
  assert.deepEqual([b.keys.get(), b.is.at(-1)], [null, 'out']);
});
