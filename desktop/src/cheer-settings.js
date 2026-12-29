/* What they do when something happens on your stream, in the settings: who tells them, and for every event from how much on
   which celebration plays */
import { MIXES, PLAYS, STEPS, copied, stepsOf } from '../main/cheers.js';
import { WHAT } from '../main/heard.js';
import { thumb } from './cheers/thumb.js';

const MARK = {
  follow: '#74d06a',
  sub: '#ff5f8f',
  gift: '#d08b45',
  bits: '#ffb52e',
  tip: '#ffe07a',
  raid: '#4b9bff',
  points: '#9b7bff',
};
/* of these there is no more or less */
const PLAIN = ['follow', 'points'];
const SAID = {
  follow: 'heardFollow',
  sub: 'heardSubs',
  gift: 'heardGifts',
  bits: 'heardBits',
  tip: 'heardTip',
  raid: 'heardRaids',
};
/* the next step: twice as much, with what is a little bigger */
export function nextStep(l) {
  const last = l.filter(s => !s.tier).at(-1),
    i = last ? PLAYS.indexOf(last.play) : -1;
  return { from: last ? last.from * 2 : 1, tier: 0, play: PLAYS[Math.min(PLAYS.length - 1, i + 1)] };
}

export const cheerSettings = (kit, { own, desktop }) => {
  const { React, h, t, useStore, Field, Switch, OneOf } = kit,
    say = (what, x) => desktop.say('stream', what, x);
  /* A picture that was made already is copied, so the same one can be there twice */
  const Thumb = ({ play, raid, one, line, off, click }) => {
    const ref = React.useRef();
    React.useEffect(() => {
      if (!one) return;
      const p = thumb(play, raid, one, line),
        c = ref.current;
      c.width = p.width;
      c.height = p.height;
      c.getContext('2d').drawImage(p, 0, 0);
    }, [play, raid, one?.pack.id, JSON.stringify(one?.dress)]);
    const name = t('tryStep', { play: t(raid && play === 'move' ? 'play_moveRaid' : `play_${play}`) });
    return h(
      'button',
      { type: 'button', className: 'pxm-thumb', disabled: off, title: name, 'aria-label': name, onClick: click },
      h('canvas', { ref, 'aria-hidden': true }),
    );
  };
  /* written down when you are done with it, not after every letter */
  const Write = ({ now, set, number, ...more }) =>
    h('input', {
      key: now,
      className: `pxm-text${number ? ' pxm-number' : ''}`,
      type: 'text',
      inputMode: number ? 'numeric' : undefined,
      defaultValue: now,
      onKeyDown: e => e.key === 'Enter' && e.target.blur(),
      onBlur: e => {
        const v = e.target.value.trim();
        if (!number) return v !== String(now) && set(v);
        const n = Math.round(Number(v.replace(',', '.')));
        if (n >= 1 && n !== now) set(n);
        else e.target.value = now;
      },
      ...more,
    });
  const Pick = ({ now, list, set, ...more }) =>
    h(
      'select',
      { className: 'pxm-choice', value: now, onChange: e => set(e.target.value), ...more },
      list.map(([id, name]) => h('option', { key: id, value: id }, name)),
    );

  function Ears({ off, c, set }) {
    const e = own().ears,
      word = (k, x) => t(`ear_${x}`, { code: e.code, name: e.name });
    return h(
      React.Fragment,
      null,
      e.can &&
        h(Switch, {
          label: t('ear_twitch'),
          help: c.twitch && e.twitch ? word('twitch', e.twitch === 'on' && e.name ? 'onAs' : e.twitch) : t('ear_twitchHelp'),
          off,
          on: c.twitch,
          set: twitch => set({ twitch }),
        }),
      e.can &&
        c.twitch &&
        h(
          'div',
          { className: 'pxm-step' },
          e.twitch === 'code'
            ? [
                h('button', { key: 1, type: 'button', className: 'pxm-go', onClick: () => say('twitch') }, t('earOpen')),
                h('button', { key: 2, type: 'button', onClick: () => say('leave') }, t('earLeave')),
              ]
            : e.twitch === 'out'
              ? h('button', { type: 'button', className: 'pxm-go', disabled: off, onClick: () => say('sign') }, t('earSign'))
              : h('button', { type: 'button', disabled: off, onClick: () => say('forget') }, t('earForget')),
        ),
      h(Switch, {
        label: t('ear_bot'),
        help: c.bot && e.bot ? word('bot', e.bot) : t('ear_botHelp'),
        off,
        on: c.bot,
        set: bot => set({ bot }),
      }),
      c.bot &&
        h(
          'div',
          { className: 'pxm-step' },
          h('span', null, t('earPort')),
          h(Write, { now: c.port, number: true, disabled: off, 'aria-label': t('earPort'), set: port => set({ port }) }),
          h('span', null, t('earPassword')),
          h(Write, {
            now: '',
            type: 'password',
            disabled: off,
            style: { flex: 1 },
            placeholder: t(e.locked ? 'earLocked' : 'earNone'),
            'aria-label': t('earPassword'),
            set: x => say('password', x),
          }),
          e.locked && h('button', { type: 'button', disabled: off, onClick: () => say('password', '') }, t('earUnlock')),
        ),
    );
  }

  function Event({ what, off, c, set, one }) {
    const l = stepsOf(c, what),
      on = !c.off.includes(what),
      turn = React.useRef(0),
      raid = what === 'raid',
      name = p => t(raid && p === 'move' ? 'play_moveRaid' : `play_${p}`),
      change = steps => set({ mix: 'own', own: { ...copied(c), [what]: steps } }),
      edit = (i, x) => change(l.map((s, j) => (j === i ? { ...s, ...x } : s))),
      play = s => s && say('try', { what, n: s.from, play: s.play, title: what === 'points' ? t('what_points') : '' }),
      line = SAID[what] ? t(SAID[what], { n: '{n}' }) : '';
    return h(
      'section',
      { className: 'pxm-event', style: { '--mark': MARK[what] } },
      h(
        'header',
        null,
        h('i', { 'aria-hidden': true }),
        h('b', null, t(`what_${what}`)),
        on &&
          l.length > 0 &&
          h('button', { type: 'button', disabled: off, onClick: () => play(l[turn.current++ % l.length]) }, t('tryIt')),
        h('input', {
          type: 'checkbox',
          role: 'switch',
          className: 'pxm-switch',
          'aria-label': t(`what_${what}`),
          disabled: off,
          checked: on,
          onChange: e => set({ off: e.target.checked ? c.off.filter(x => x !== what) : [...c.off, what] }),
        }),
      ),
      on &&
        l.map((s, i) =>
          h(
            'div',
            { key: `${s.tier} ${s.from}`, className: 'pxm-step' },
            h(
              'span',
              { className: 'pxm-when' },
              PLAIN.includes(what)
                ? t('every')
                : [
                    !s.tier && h('span', { key: 1 }, t('fromOn')),
                    !s.tier &&
                      h(Write, {
                        key: 2,
                        now: s.from,
                        number: true,
                        disabled: off,
                        'aria-label': `${t('fromOn')} (${t(`unit_${what}`)})`,
                        set: from => edit(i, { from }),
                      }),
                    what === 'sub'
                      ? h(Pick, {
                          key: 3,
                          now: s.tier,
                          disabled: off,
                          'aria-label': t('tierFrom'),
                          list: [0, 2, 3].map(x => [x, t(`tier_${x}`)]),
                          set: x => edit(i, { tier: Number(x), from: 1 }),
                        })
                      : h('span', { key: 4 }, t(`unit_${what}`)),
                  ],
            ),
            h(Thumb, { play: s.play, raid, one, line: '', off, click: () => play(s) }),
            h(Pick, {
              now: s.play,
              disabled: off,
              'aria-label': t('play_'),
              list: PLAYS.map(p => [p, name(p)]),
              set: p => edit(i, { play: p }),
            }),
            h(
              'button',
              {
                type: 'button',
                className: 'pxm-x',
                disabled: off,
                title: t('stepOff'),
                'aria-label': t('stepOff'),
                onClick: () => change(l.filter((_, j) => j !== i)),
              },
              '×',
            ),
          ),
        ),
      on && !l.length && h('small', null, t('stepsNone')),
      on && what === 'tip' && c.twitch && !c.bot && h('small', null, t('tipsBot')),
      on &&
        l.length < (PLAIN.includes(what) ? 1 : STEPS) &&
        h(
          'button',
          { type: 'button', className: 'pxm-more', disabled: off, onClick: () => change([...l, nextStep(l)]) },
          `+ ${t('stepAdd')}`,
        ),
      on &&
        l.length > 0 &&
        what !== 'points' &&
        h(
          'label',
          { className: 'pxm-says' },
          h('span', null, t('says')),
          h(Write, {
            now: c.says[what] || '',
            disabled: off,
            maxLength: 60,
            placeholder: line,
            title: t('saysHelp', { n: '{n}' }),
            set: x => set({ says: { ...c.says, [what]: x } }),
          }),
        ),
    );
  }

  return function Cheers({ off, lead }) {
    const s = useStore(),
      c = own().stream.cheers,
      set = x => say('set', { cheers: { ...c, ...x } }),
      one = lead && { pack: lead, dress: lead.dress(s.wears(lead), s.save.pets[lead.id].colour) };
    return h(
      React.Fragment,
      null,
      h(Switch, { label: t('cheers'), help: t('cheersHelp'), off, on: c.on, set: on => set({ on }) }),
      c.on &&
        h(
          'div',
          { className: 'pxm-cheers' },
          h(Field, { label: h('b', null, t('cheersFrom')) }),
          h(Ears, { off, c, set }),
          h(OneOf, {
            label: t('mix'),
            help: t('mixHelp'),
            off,
            now: c.mix,
            list: [...Object.keys(MIXES), 'own'].map(x => [x, t(`mix_${x}`)]),
            set: mix => set({ mix }),
          }),
          WHAT.map(what => h(Event, { key: what, what, off, c, set, one })),
          h(Switch, {
            label: t('cheerNames'),
            help: t('cheerNamesHelp'),
            off,
            on: c.names,
            set: names => set({ names }),
          }),
          h(Switch, { label: t('cheerChat'), help: t('cheerChatHelp'), off, on: c.chat, set: chat => set({ chat }) }),
        ),
    );
  };
};
