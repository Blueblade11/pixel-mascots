/* The Mac's own menu for sharing: AirDrop, Messages, Mail and whatever else somebody has there. It gets one picture, and what
   you choose in it is between you and the Mac. */
import { ShareMenu } from 'electron';

let menu = null; // or it is tidied away while it is open
export const can = () => true,
  busy = () => false;
/* x, y: the middle of the picture on the desktop. closed: called when the menu has gone again */
export async function share(file, title, x, y, closed, win) {
  const { x: left, y: top } = win.getBounds();
  menu = new ShareMenu({ filePaths: [file] });
  menu.popup({ browserWindow: win, x: Math.round(x - left), y: Math.round(y - top), callback: closed });
}
