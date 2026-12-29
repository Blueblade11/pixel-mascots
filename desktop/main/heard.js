/* What happened on a stream, whoever told us, as one short note:
     { what: 'follow' | 'sub' | 'gift' | 'bits' | 'tip' | 'raid' | 'points', who, n, title }
   who: the name, '' for somebody who wants to stay unknown. n: months, subscriptions, bits, viewers; for a tip the amount.
   Everything in it comes from strangers, so names are cut to size and nothing but plain letters is left of them. */
export const WHAT = ['follow', 'sub', 'gift', 'bits', 'tip', 'raid', 'points'];
const LONG = 25; // letters: Twitch allows no longer names

/* control letters, those that turn the writing around or can't be seen, and stacks of accents that climb out of a line */
export const plain = (x, most = LONG) => {
  if (typeof x !== 'string') return '';
  const s = [...x.normalize('NFC').replace(/[\p{C}\p{Zl}\p{Zp}]/gu, '').replace(/(\p{M}{2})\p{M}+/gu, '$1')]; // prettier-ignore
  return (s.length > most ? `${s.slice(0, most - 1).join('')}…` : s.join('')).replace(/\s+/g, ' ').trim();
};
/* a link in a name is there to be read by viewers */
const LINK = /(https?:|www\.|\b[\w-]+\.(com|net|org|tv|gg|ru|xyz|io|me|live|shop|link)\b)/i;
const nameOf = l => {
  const s = plain(l.find(x => typeof x === 'string' && x.trim()));
  return LINK.test(s) ? '' : s;
};
const count = (...l) => {
  const n = l.map(x => (typeof x === 'string' ? parseFloat(x) : x)).find(Number.isFinite);
  return n > 0 ? Math.min(n, 1e6) : 0;
};
const note = (what, who, n = 1, title = '') => ({ what, who, n, title: plain(title, 60) });

/* ---- from Twitch itself (EventSub) ---- */
/* what we ask for: version, what of your channel it is about, and which permission it needs. All of them only read */
export const ASKS = {
  'channel.follow': { version: '2', of: id => ({ broadcaster_user_id: id, moderator_user_id: id }), scope: 'moderator:read:followers' },
  'channel.subscribe': { version: '1', scope: 'channel:read:subscriptions' },
  'channel.subscription.message': { version: '1', scope: 'channel:read:subscriptions' },
  'channel.subscription.gift': { version: '1', scope: 'channel:read:subscriptions' },
  'channel.cheer': { version: '1', scope: 'bits:read' },
  'channel.raid': { version: '1', of: id => ({ to_broadcaster_user_id: id }) },
  'channel.channel_points_custom_reward_redemption.add': { version: '1', scope: 'channel:read:redemptions' },
}; // prettier-ignore
export const SCOPES = [...new Set(Object.values(ASKS).flatMap(a => a.scope || []))];
export const conditionOf = (type, id) => (ASKS[type].of || (x => ({ broadcaster_user_id: x })))(id);
export function fromTwitch(type, e) {
  if (!e || typeof e !== 'object') return null;
  const who = e.is_anonymous ? '' : nameOf([e.user_name, e.user_login]);
  switch (type) {
    case 'channel.follow':
      return note('follow', who);
    case 'channel.subscribe':
      return e.is_gift ? null : note('sub', who); // whoever gave it is thanked, once for all of them
    case 'channel.subscription.message':
      return note('sub', who, count(e.cumulative_months) || 1);
    case 'channel.subscription.gift':
      return note('gift', who, count(e.total) || 1);
    case 'channel.cheer':
      return note('bits', who, count(e.bits) || 1);
    case 'channel.raid':
      return note('raid', nameOf([e.from_broadcaster_user_name, e.from_broadcaster_user_login]), count(e.viewers) || 1);
    case 'channel.channel_points_custom_reward_redemption.add':
      return note('points', who, count(e.reward?.cost) || 1, e.reward?.title);
    default:
      return null;
  }
}

/* ---- from Streamer.bot, which knows many more places ---- */
export const EVENTS = {
  Twitch: ['Follow', 'Sub', 'ReSub', 'GiftSub', 'GiftBomb', 'Cheer', 'Raid', 'RewardRedemption'],
  YouTube: ['NewSubscriber', 'NewSponsor', 'MembershipGift', 'SuperChat', 'SuperSticker'],
  Kick: [
    'Follow',
    'Subscription',
    'Resubscription',
    'GiftSubscription',
    'MassGiftSubscription',
    'KicksGifted',
    'RewardRedemption',
  ],
  StreamElements: ['Tip'],
  Streamlabs: ['Donation'],
  Kofi: ['Donation'],
};
const SAME = {
  follow: ['Follow', 'NewSubscriber'],
  sub: ['Sub', 'ReSub', 'NewSponsor', 'Subscription', 'Resubscription'],
  gift: ['GiftSub', 'GiftBomb', 'MembershipGift', 'GiftSubscription', 'MassGiftSubscription'],
  bits: ['Cheer', 'KicksGifted'],
  tip: ['SuperChat', 'SuperSticker', 'Tip', 'Donation'],
  raid: ['Raid'],
  points: ['RewardRedemption'],
};
/* Its older versions put the name beside the rest, the newer ones into `user`; not every event is described, so we look in all
   the places it can be */
export function fromStreamerBot(source, type, d) {
  if (!Object.hasOwn(EVENTS, source) || !EVENTS[source].includes(type) || !d || typeof d !== 'object') return null;
  const what = WHAT.find(k => SAME[k].includes(type)),
    u = [d.user, d.from, d.gifter].find(x => x && typeof x === 'object') || {},
    who =
      d.isAnonymous || d.anonymous || d.is_anonymous
        ? ''
        : nameOf([
            d.from_broadcaster_user_name,
            u.name,
            u.displayName,
            d.displayName,
            d.user_name,
            d.userName,
            d.username,
            d.from_name,
            d.fromName,
            d.from,
            d.name,
            u.login,
          ]);
  switch (what) {
    case 'sub':
      return note(what, who, count(d.cumulativeMonths, d.cumulative_months, d.months, u.monthsSubscribed) || 1);
    case 'gift':
      if (d.fromSubBomb || d.fromGiftBomb) return null; // one of many, and those were told of together
      return note(what, who, count(d.total, d.gifts, d.count, Array.isArray(d.recipients) ? d.recipients.length : NaN) || 1);
    case 'bits':
      return note(what, who, count(d.bits, d.kicks, d.gift?.amount, d.amount) || 1);
    case 'tip':
      return note(what, who, count(d.decimalAmount, d.amount, d.tip?.amount, d.donation?.amount) || 1);
    case 'raid':
      return note(what, who, count(d.viewers, d.viewerCount) || 1);
    case 'points':
      return note(what, who, count(d.reward?.cost) || 1, d.reward?.title);
    default:
      return note(what, who);
  }
}
