/* Are you typing? Nobody tells us of keys. We only know how long ago you last did something, asked once a second, and when the
   pointer last did: when it wasn't the pointer, it was a key. But a click or a turn of the wheel with the pointer at rest looks
   the same for once. That doesn't matter, except in a game with them (`playing`): that ends when you type, so there it has to be
   so twice in a row. */
export const STILL = 1200; // ms

export function typing() {
  let n = 0;
  /* idle: seconds since you did anything. still: ms since the pointer did */
  return (idle, still, playing) => {
    n = idle < 1 && still > STILL ? n + 1 : 0;
    return n > (playing ? 1 : 0);
  };
}
