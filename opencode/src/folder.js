/* Where the book of moments of OpenCode is kept: beside its own files, which are in the same place on every system. The terminal has
   mascots of its own, and so a book of its own */
import path from 'node:path';
import { homedir } from 'node:os';

export const folder = (env = process.env, home = homedir(), name = 'book') =>
  path.join(env.XDG_DATA_HOME || path.join(home, '.local', 'share'), 'opencode', 'pixel-mascots', name);
