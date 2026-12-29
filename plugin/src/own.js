/* Mascots and clothes people add themselves: what is here, and a place to drop a new one. */
import { wornAs } from '../../player/clothes.js';
const SITE = 'https://dumiflex.github.io/pixel-mascots/';
export function createOwn({ React, h, t, useStore, Portrait, Alive, Pic, cut }) {
  /* what is wrong with a file, and where in it */
  const Problems = ({ list }) =>
    h(
      React.Fragment,
      null,
      h(
        'ul',
        { className: 'pxm-problems' },
        list.slice(0, 8).map((p, i) => h('li', { key: i }, p.at && h('code', null, p.at), p.at && ' ', p.text)),
      ),
      list.length > 8 && h('p', null, t('ownMore', { n: list.length - 8 })),
    );
  const SHOW = ['idle', 'walk', 'writing', 'waiting', 'done', 'failed', 'asleep', 'party'];
  /* Clothes that were dropped, on those who live here. They aren't in the wardrobe yet: everybody tries them on for the length
     of a picture, under another name, so what may be there already stays as it is */
  function Tried({ clothes }) {
    const s = useStore(),
      [l, setL] = React.useState(null);
    React.useEffect(() => {
      const c = { ...clothes, id: 'trying-on' },
        { kind, id } = wornAs(c),
        { remove } = s.dress(c);
      setL(
        s.packs
          .filter(p => p[kind].some(x => x.id === id))
          .map(p => {
            const [wear, colour] = kind === 'wear' ? [id, p.colours[0]?.id] : [p.wear[0].id, id];
            return {
              id: p.id,
              data: cut(p, p.draw(p.states.idle[0], 0, p.dress(wear, colour)), p.body.w + 22, p.body.h + 22, false, true),
            };
          }),
      );
      remove();
    }, [clothes]);
    if (l && !l.length) return h('p', null, t('clothesNobody'));
    return h(
      'div',
      { className: 'pxm-tried' },
      l?.map(x => h('span', { key: x.id }, h(Pic, { data: x.data, max: 64 }), h('small', null, s.nameOf(x.id)))),
    );
  }
  /* mascots people add themselves: what is here, and a place to drop a new one */
  function Own({ off }) {
    const s = useStore(),
      shelf = s.shelf,
      [found, setFound] = React.useState(null),
      [busy, setBusy] = React.useState(false),
      [why, setWhy] = React.useState(''),
      [anim, setAnim] = React.useState('idle'),
      [over, setOver] = React.useState(false),
      [ask, setAsk] = React.useState(null),
      input = React.useRef(null),
      add = React.useRef(null),
      alive = React.useRef(true);
    React.useEffect(() => {
      alive.current = true;
      return () => {
        alive.current = false;
      };
    }, []);
    if (!shelf) return null;
    const doing = async fn => {
      setBusy(true);
      setWhy('');
      try {
        const r = await fn();
        if (alive.current) setFound(r || null);
      } catch (e) {
        if (alive.current) setWhy(t('ownFull', { why: e.message }));
      }
      if (alive.current) setBusy(false);
    };
    const look = files => {
      if (!files.length || busy || off) return;
      setAnim('idle');
      doing(() => shelf.look(files));
    };
    const save = (id, name = id) => {
      const a = Object.assign(document.createElement('a'), {
        href: URL.createObjectURL(new Blob([shelf.bytes(id)], { type: 'application/zip' })),
        download: `${name}.mascot`,
      });
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 10000);
    };
    const drag = on => e => {
      if (![...(e.dataTransfer?.types || [])].includes('Files')) return;
      /* DSH takes files dropped anywhere as attachments */
      e.preventDefault();
      e.stopPropagation();
      setOver(on && !off);
    };
    const item = ({ key, name, by, sure, picture, file }) =>
      h(
        'div',
        { key, className: 'pxm-mine' },
        h('i', null, picture),
        h('span', null, h('b', null, name), by && h('small', null, t('ownBy', { name: by }))),
        ask === key
          ? h(
              'div',
              { className: 'pxm-sure-row', role: 'alertdialog', 'aria-label': t('ownOutOf', { name }) },
              h('div', null, t(sure, { name })),
              h(
                'div',
                { className: 'pxm-row' },
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'pxm-risk',
                    onClick: () => {
                      setAsk(null);
                      doing(() => shelf.remove(key));
                    },
                  },
                  t('ownYes'),
                ),
                h('button', { type: 'button', autoFocus: true, onClick: () => setAsk(null) }, t('ownKeep')),
              ),
            )
          : h(
              'div',
              { className: 'pxm-row' },
              h(
                'button',
                { type: 'button', 'aria-label': t('ownSaveOf', { name }), onClick: () => save(key, file) },
                t('ownSave'),
              ),
              h(
                'button',
                {
                  type: 'button',
                  disabled: off || busy,
                  'aria-label': t('ownOutOf', { name }),
                  onClick: () => setAsk(key),
                },
                t('ownOut'),
              ),
            ),
      );
    const list = s.packs.filter(p => p.custom && !p.from),
      p = found?.pack,
      c = found?.clothes,
      errors = found?.problems.filter(x => x.level === 'error') || [],
      tips = found?.problems.filter(x => x.level !== 'error') || [],
      worn = found?.from === 'clothes',
      extras =
        p &&
        ['wear', 'things', 'foods', 'secrets', 'scenes', 'acts'].filter(
          k => found.mascot[{ wear: 'outfits', scenes: 'together', acts: 'tricks' }[k] || k]?.length,
        ),
      done = () => {
        setFound(null);
        setWhy('');
        add.current?.focus();
      };
    return h(
      'section',
      { className: 'pxm-own' },
      h('p', null, t('ownHelp')),
      h(
        'div',
        { className: 'pxm-row' },
        h('a', { href: `${SITE}make.html`, target: '_blank', rel: 'noreferrer' }, t('ownGuide')),
        h('a', { href: `${SITE}dress.html`, target: '_blank', rel: 'noreferrer' }, t('clothesGuide')),
      ),
      list.map(x =>
        item({
          key: x.id,
          name: s.nameOf(x.id),
          by: x.by,
          sure: 'ownSure',
          picture: h(Portrait, { pack: x, wear: 'plain', colour: 'own', size: 44 }),
        }),
      ),
      shelf.clothes.map(({ key, clothes: c }) => {
        const { kind, id } = wornAs(c),
          who = s.packs.find(p => p[kind].some(x => x.id === id));
        return item({
          key,
          name: c.name,
          by: c.by,
          sure: 'clothesSure',
          file: c.id,
          picture:
            who &&
            h(Portrait, {
              pack: who,
              wear: kind === 'wear' ? id : who.wear[0].id,
              colour: kind === 'wear' ? who.colours[0]?.id : id,
              size: 44,
            }),
        });
      }),
      list.length + shelf.clothes.length > 0 && shelf.ready && !shelf.shared && h('p', null, t('ownHere')),
      shelf.broken.map(x =>
        h(
          'div',
          { key: x.file, className: 'pxm-found' },
          h('b', null, t('ownBroken', { file: x.file })),
          h(Problems, { list: x.problems }),
          h(
            'div',
            { className: 'pxm-row' },
            h('button', { type: 'button', disabled: off, onClick: () => shelf.drop(x.file) }, t('ownOut')),
          ),
        ),
      ),
      h(
        'div',
        {
          className: `pxm-drop${over ? ' pxm-over' : ''}`,
          onDragEnter: drag(true),
          onDragOver: drag(true),
          onDragLeave: e => !e.currentTarget.contains(e.relatedTarget) && setOver(false),
          onDrop: e => {
            drag(false)(e);
            look([...e.dataTransfer.files]);
          },
        },
        found
          ? h(
              'div',
              { className: 'pxm-found', role: 'group', 'aria-label': (p || c)?.name || t(worn ? 'clothesBad' : 'ownBad') },
              c &&
                h(
                  React.Fragment,
                  null,
                  h('b', null, c.name),
                  c.by && h('small', null, t('ownBy', { name: c.by })),
                  c.about && h('p', null, c.about),
                  h(Tried, { clothes: c }),
                  tips.length > 0 && h('div', null, t('ownTips'), h(Problems, { list: tips })),
                  found.old && h('p', null, t('clothesSwap', { name: c.name })),
                  h(
                    'div',
                    { className: 'pxm-row' },
                    h(
                      'button',
                      {
                        type: 'button',
                        className: 'pxm-go',
                        autoFocus: true,
                        disabled: busy,
                        onClick: () => doing(() => shelf.keep(found)),
                      },
                      t(found.old ? 'ownInstead' : 'clothesIn', { name: c.name }),
                    ),
                    h('button', { type: 'button', onClick: done }, t('ownNo')),
                  ),
                ),
              !c &&
                (p
                  ? h(
                      React.Fragment,
                      null,
                      h(
                        'div',
                        { className: 'pxm-meet' },
                        h('div', { className: 'pxm-meet-pic' }, h(Alive, { pack: p, anim, size: 150 })),
                        h(
                          'div',
                          null,
                          h('b', null, p.name),
                          p.by && h('small', null, t('ownBy', { name: p.by })),
                          found.from !== 'mascot' && h('small', null, t(`ownFrom_${found.from}`)),
                          p.about && h('p', null, p.about),
                          h('p', null, t(p.drawn.length === 1 ? 'ownHasOne' : 'ownHas', { n: p.drawn.length })),
                          extras.length > 0 && h('p', null, t('ownExtras', { list: extras.map(k => t(`ownN_${k}`)).join(', ') })),
                        ),
                      ),
                      h(
                        'div',
                        { className: 'pxm-row', role: 'group', 'aria-label': t('ownShow') },
                        SHOW.map(k =>
                          h(
                            'button',
                            { key: k, type: 'button', 'aria-pressed': anim === k, onClick: () => setAnim(k) },
                            t(`ownShow_${k}`),
                          ),
                        ),
                      ),
                      tips.length > 0 && h('div', null, t('ownTips'), h(Problems, { list: tips })),
                      found.old && h('p', null, t('ownInsteadHelp', { name: s.nameOf(p.id) })),
                      h(
                        'div',
                        { className: 'pxm-row' },
                        h(
                          'button',
                          {
                            type: 'button',
                            className: 'pxm-go',
                            autoFocus: true,
                            disabled: busy,
                            onClick: () => doing(() => shelf.keep(found)),
                          },
                          found.old ? t('ownInstead', { name: s.nameOf(p.id) }) : t('ownIn', { name: p.name }),
                        ),
                        h('button', { type: 'button', onClick: done }, t('ownNo')),
                      ),
                    )
                  : h(
                      React.Fragment,
                      null,
                      h('b', null, t(worn ? 'clothesBad' : 'ownBad')),
                      h('p', null, t('ownBadHelp')),
                      h(Problems, { list: errors }),
                      h(
                        'div',
                        { className: 'pxm-row' },
                        h('button', { type: 'button', onClick: () => input.current.click() }, t('ownAdd')),
                        h('button', { type: 'button', autoFocus: true, onClick: done }, t('close')),
                      ),
                    )),
            )
          : h(
              React.Fragment,
              null,
              h('button', { ref: add, type: 'button', disabled: off || busy, onClick: () => input.current.click() }, t('ownAdd')),
              h('small', { className: 'pxm-tip' }, t(busy ? 'ownLooking' : 'ownDrop')),
            ),
        why && h('p', { role: 'alert' }, why),
        h('input', {
          ref: input,
          type: 'file',
          hidden: true,
          multiple: true,
          accept: '.mascot,.zip,.json,.png,.webp',
          onChange: e => {
            const l = [...e.target.files];
            e.target.value = '';
            look(l);
          },
        }),
      ),
    );
  }
  return Own;
}
