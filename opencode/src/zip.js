/* desktop/src/flat/zip.js for a place that has node: many times as quick (opencode/build.mjs puts it there) */
import { promisify } from 'node:util';
import { deflate as press, inflate as unfold } from 'node:zlib';

const bytes = b => new Uint8Array(b.buffer, b.byteOffset, b.length);
export const deflate = async l => bytes(await promisify(press)(l, { level: 6 }));
export const inflate = async l => bytes(await promisify(unfold)(l));
