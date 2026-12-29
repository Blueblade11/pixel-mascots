/* What they do when something happens on your stream: from how much on which celebration plays. Only the choosing; how the
   celebrations look is in ../src/cheers */
import { WHAT } from './heard.js';

/* the small ones stay on the ground, the big ones lie over the whole window for some seconds */
export const ANY = 'any', // always another one of the small ones
  SMALL = ['hello', 'balloon', 'rocket', 'bubbles', 'flowers', 'plane', 'ride', 'treat', 'gift', 'disco', 'cheer'],
  BIG = ['move', 'act', 'show'],
  PLAYS = [...SMALL, ...BIG],
  CHOICES = [ANY, ...PLAYS];
export const STEPS = 8, // so many steps are enough for any event
  MOST = 1e6;

const steps = (...l) => l.map(([play, from = 1, tier = 0]) => ({ from, tier, play }));
/* ready-made, for whoever doesn't want to set anything */
export const MIXES = {
  calm: {
    follow: steps(['hello']),
    sub: steps(['balloon'], ['flowers', 6]),
    gift: steps(['gift'], ['disco', 5]),
    bits: steps(['treat', 100]),
    tip: steps(['bubbles']),
    raid: steps(['plane', 2]),
    points: [],
  },
  lively: {
    follow: steps(['any']),
    sub: steps(['plane'], ['move', 3], ['act', 12], ['act', 1, 3]),
    gift: steps(['gift'], ['move', 3], ['act', 5], ['show', 20]),
    bits: steps(['treat', 100], ['disco', 500], ['act', 1000]),
    tip: steps(['flowers'], ['act', 20]),
    raid: steps(['cheer', 2], ['move', 5]),
    points: steps(['any']),
  },
  show: {
    follow: steps(['any']),
    sub: steps(['move'], ['act', 3], ['show', 12], ['show', 1, 3]),
    gift: steps(['move'], ['act', 3], ['show', 10]),
    bits: steps(['any', 1], ['act', 100], ['show', 1000]),
    tip: steps(['act'], ['show', 20]),
    raid: steps(['move', 2]),
    points: steps(['any']),
  },
};
export const MIX = 'lively';

const whole = (v, a, b, usual) => (Number.isFinite(v) ? Math.min(b, Math.max(a, Math.round(v))) : usual);
/* the smallest amount first, and those for a higher tier last. Two for the very same are one */
const cleanSteps = l => {
  const out = new Map();
  for (const s of Array.isArray(l) ? l.slice(0, STEPS) : []) {
    if (!s || !CHOICES.includes(s.play)) continue;
    const x = { from: whole(s.from, 1, MOST, 1), tier: whole(s.tier, 0, 3, 0), play: s.play };
    out.set(`${x.tier} ${x.from}`, x);
  }
  return [...out.values()].sort((a, b) => a.tier - b.tier || a.from - b.from);
};
export function cleanCheers(raw) {
  const s = raw && typeof raw === 'object' ? raw : {},
    yes = (k, usual) => (typeof s[k] === 'boolean' ? s[k] : usual);
  return {
    on: yes('on', false),
    bot: yes('bot', false), // Streamer.bot tells us
    port: whole(s.port, 1, 65535, 8080),
    twitch: yes('twitch', false), // or Twitch itself
    mix: s.mix === 'own' || Object.hasOwn(MIXES, s.mix) ? s.mix : MIX,
    own: Object.fromEntries(WHAT.map(k => [k, cleanSteps(Array.isArray(s.own?.[k]) ? s.own[k] : MIXES[MIX][k])])),
    off: Array.isArray(s.off) ? WHAT.filter(k => s.off.includes(k)) : [],
    says: Object.fromEntries(
      WHAT.map(k => [k, typeof s.says?.[k] === 'string' ? s.says[k].replace(/\p{C}/gu, '').slice(0, 60) : '']).filter(x => x[1]),
    ), // your own words under the name, {n} for how much
    names: yes('names', true), // the names of viewers are shown
    chat: yes('chat', true), // whoever moved in can be told to jump
  };
}
/* the steps that count right now */
export const stepsOf = (cheers, what) => (cheers.mix === 'own' ? cheers.own : MIXES[cheers.mix])[what] || [];
/* what plays for a note of heard.js, '' for nothing. A step for a tier counts before all without one */
export function chosen(cheers, { what, n = 1, tier = 1 }) {
  if (cheers.off.includes(what)) return '';
  const fits = stepsOf(cheers, what).filter(s => n >= s.from && tier >= s.tier);
  return fits.sort((a, b) => b.tier - a.tier || b.from - a.from)[0]?.play || '';
}
/* one of the ready-made ones as the beginning of your own */
export const copied = cheers => JSON.parse(JSON.stringify(cheers.mix === 'own' ? cheers.own : MIXES[cheers.mix]));

/* Many at once: they wait for each other, and people who follow meanwhile share one celebration, so that a flood of follows
   doesn't keep everybody busy for an hour */
const WAITING = 40;
export function queued(l, x) {
  const same = x.what === 'follow' && l.find(q => q.what === 'follow');
  if (same) {
    same.more = (same.more || 0) + 1;
    return l;
  }
  if (l.length >= WAITING) {
    /* the least important one makes room */
    const i = l.findIndex(q => q.what === 'points' || q.what === 'follow');
    l.splice(i < 0 ? l.length - 1 : i, 1);
  }
  l.push(x);
  return l;
}
