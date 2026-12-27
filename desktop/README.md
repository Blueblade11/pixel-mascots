# Pixel Mascots for Windows and Linux

The same mascots, living on your desktop instead of in a page. They walk along the taskbar and the top edges of your windows. A first test version, for Windows 10 and 11 and for Linux. How to get it: the guides for [Windows](../docs/guides/windows.md) and [Linux](../docs/guides/linux.md).

## What they do there

- **Ride along** when you move a window, and fall off when you pull it away hard or shake it.
- **Play catch** from one window to another, and **hide behind** one.
- **Have a look** at a window you have just opened.
- **Leave a screen** that shows something in full screen, a game or a film, and come back afterwards.
- **Shake a window** they come down on, if they are heavy and you switch it on: Salty most, then Brick and Moby. It moves a few pixels for a third of a second and ends where it was. On the taskbar it is the window in front. Maximised windows and programs that are left alone never shake.
- **Gus takes your pointer**, if you let him (Settings › Behaviour, off from the start): now and then he flies a round with it. Pull the mouse and he pulls back; a firm pull has it back in about half a second, and he never holds on for longer than two and a half. Never while you drag, type, play a game or have something in full screen, on whichever screen.
- **Dance** while music plays, get hungry with a low battery, go to bed early at night, and welcome you back.
- **Focus with you.** Start the timer under **Time** in the panel, or in the menu of the icon by the clock. One of them brings an hourglass and works beside you while the others sleep, and nobody plays or dances meanwhile. In the break they all get up and have something. It goes on after a restart; an hourglass that ran out long ago is just over.
- **Remind you.** Write down what and when under **Time**, once, every day or Monday to Friday. Somebody brings a letter with it, and it lies there until you press **Done** or **In 10 minutes**. When you can't see them (nobody is out, something fills the screen, or it is quiet hours), Windows shows it as a notification, and the letter comes when they are back.
- **Keep a moment.** **Keep this moment**, under **Care** in the panel or in the menu of the icon by the clock, still has the last ten seconds and picks the best picture in them. Save it as a postcard, an instant photo or a collecting card, as a PNG or a GIF, or copy it. What you caught decides which card it is, and an easter egg shines.
- **Fill a book.** What you keep goes into the book of moments: a page for every day, with room for a few words of yours, and pockets for the cards of each mascot.
- **Keep you company** while you type: they look to the window you write in, one types along now and then, and you get a nod after a long stretch.
- **Get post** while you work: a snail brings a bundle after 15 active minutes and another after 90 more, with snacks, sometimes coins, and now and then something to wear.

Clicks go through to your windows, except on a mascot itself. Click one to tickle it, drag it anywhere, right-click it for its panel. The icon by the clock opens the panel too, and its menu sends everybody away or brings them back. That is the same switch as **Show mascots**, the first setting: the app remembers it, and while nobody is out it looks at nothing. When you ask a mascot for something and it stands behind the panel, the panel closes, so you can see it.

**Settings › Places** has the screens they may use, and says at its end for every program whether they may stand on its edges or stay off it. DeepSeek Harness is left alone from the start, because it can have mascots of its own. When you use it in a browser, the browser is the program.

**Settings › App** has start with Windows and hiding them from recordings. It also has two shortcuts, both off until you choose the keys: one sends everybody away or brings them back, one keeps the moment. And it saves a **backup**, one file with their progress, your settings, the reminders and the book, and goes back to one. What was there before is kept as `before the backup.mascots` in the folder of the app. With animations turned off in Windows they hold still; then the app asks once whether they may move all the same, and there is a switch for it.

## On Linux

How much of that works depends on what the desktop lets a program know. The settings leave out what doesn't.

|                                                      | X11 (Xfce, Cinnamon, MATE …) | KDE Plasma 6, Wayland | GNOME and others, Wayland |
| ---------------------------------------------------- | ---------------------------- | --------------------- | ------------------------- |
| Bottom and top of the screen                         | yes                          | yes                   | yes                       |
| On windows, riding along, catch, hiding              | yes                          | yes                   | no                        |
| Leave a screen that is filled                        | yes                          | yes                   | for some                  |
| Look at the pointer                                  | yes                          | yes                   | only over them            |
| Keep you company while you type                      | yes                          | yes                   | no                        |
| Gus takes the pointer, windows shake                 | yes                          | no                    | no                        |
| Shortcuts for sending them away and keeping a moment | yes                          | no                    | no                        |
| Music, reminders, timer, start when logging in       | yes                          | yes                   | yes                       |

Under Wayland the app runs through XWayland, because a Wayland program may neither choose where it stands nor stay above the others. KDE tells it about windows through a small script that runs inside KWin while the app does. GNOME has nothing like it without an extension.

## What it knows about you

Only from the outside: where windows are, which program they belong to, which one is in front, where the pointer is, whether something plays, how long ago you last did something (the snail post goes by that too), and which programs Windows takes for games. It never reads titles or contents, never listens to the keyboard, moves your pointer only if you allow Gus to, and moves your windows only for the short shake you can switch on. It connects to one thing: once a day it asks GitHub for the newest version of this app, and sends nothing about you. **Settings › App › Tell me about new versions** turns that off. Its own window lies over your screens, but screenshot programs that let you pick a window, ShareX for example, pass it over. Only while you type in the panel can ShareX see it. The timer, your reminders and the book stay on this computer. A picture of a moment is drawn from the mascots themselves, in front of a landscape of ours; the app never takes a picture of your screen, and what a reminder says is never on a card. For a shortcut Windows tells the app that these keys were pressed, and nothing about any others. Settings and progress are in `%APPDATA%\Pixel Mascots\mascots`.

## Working on it

```bash
npm ci                  # in the repository, once
cd desktop && npm ci
npm start               # on Windows or Linux
npm run dist            # on Windows: the installer and a zip, in desktop/dist
npm run dist:linux      # on Linux: the AppImage and the .deb
```

| File               | What it does                                                                                                                                                                                                                                                                                                      |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `main/main.js`     | One see-through window over all screens, the tray, and what the page gets to know                                                                                                                                                                                                                                 |
| `main/win.js`      | Asks Windows (through [koffi](https://koffi.dev)) for windows, screens and the pointer                                                                                                                                                                                                                            |
| `main/linux.js`    | The same questions on Linux, with `main/x11.js` for the X server, `main/kwin.js` and `main/kwin-script.js` for KDE under Wayland, `main/bus.js` for music and the lock screen, `main/apps.js` for names and icons of programs, and `main/work.js` for the room beside the panels. Tested in `test/linux.test.mjs` |
| `main/places.js`   | Works out edges, floors, and which screens are free. Tested in `test/desktop.test.mjs`                                                                                                                                                                                                                            |
| `main/shaker.js`   | Shakes a window for a moment and puts it back                                                                                                                                                                                                                                                                     |
| `main/thief.js`    | When Gus may have your pointer, and when he has to let go                                                                                                                                                                                                                                                         |
| `main/media.js`    | Whether music plays, in a process of its own                                                                                                                                                                                                                                                                      |
| `main/timer.js`    | The focus timer and the reminders: what is due and what comes next. Tested in `test/timer.test.mjs`                                                                                                                                                                                                               |
| `main/newest.js`   | Picks the newest version of this app, and the right file of it, from the releases on GitHub                                                                                                                                                                                                                       |
| `main/journal.js`  | What is in the book, one file for each moment. Tested in `test/moments.test.mjs`                                                                                                                                                                                                                                  |
| `main/backup.js`   | Everything in one file, and back again                                                                                                                                                                                                                                                                            |
| `main/pictures.js` | What may be saved or copied                                                                                                                                                                                                                                                                                       |
| `src/desk.js`      | The places the player sees: an element per edge, moved along with the real window                                                                                                                                                                                                                                 |
| `src/reach.js`     | Under Wayland: says which spots take a click, everything else goes to the window behind                                                                                                                                                                                                                           |
| `src/life.js`      | Everything they do because they live on a desktop                                                                                                                                                                                                                                                                 |
| `src/focus.js`     | What they do about the timer and the reminders. Tested in `test/focus.test.mjs`                                                                                                                                                                                                                                   |
| `src/time.js`      | The page **Time** in the panel. `src/glass.js` and `src/letter.js` draw the hourglass and the letter                                                                                                                                                                                                              |
| `src/moments.js`   | Remembers how everybody stood in the last ten seconds. `src/pick.js` finds the best of it                                                                                                                                                                                                                         |
| `src/pictures/`    | Draws postcards, photos, cards and the book, and writes GIFs                                                                                                                                                                                                                                                      |
| `src/album.js`     | The book on the screen, and the window **Keep this moment**. `src/shelves.js` says what goes where                                                                                                                                                                                                                |
| `src/diary.js`     | Notices what happens on a day, for its page in the book                                                                                                                                                                                                                                                           |
| `src/ask.js`       | The question whether they may move although animations are off in Windows                                                                                                                                                                                                                                         |
| `src/settings.js`  | The app's own part of the settings. The rest of the panel is the plugin's                                                                                                                                                                                                                                         |
| `try/try.mjs`      | Tries the built app on a real Windows. Runs for every pull request that changes something here                                                                                                                                                                                                                    |
| `try/session.sh`   | The same on Linux: starts Xfce, GNOME or KDE where nobody sees it, and runs `try/try.mjs` in it                                                                                                                                                                                                                   |
| `try/look.mjs`     | Looks at it on a computer somebody works on: every screen, at its own scale, without the real pointer                                                                                                                                                                                                             |
| `try/focus.mjs`    | Tries the focus timer and a reminder, also while somebody works                                                                                                                                                                                                                                                   |
| `try/moments.mjs`  | Tries keeping a moment, the book, saving, the backup and the shortcuts                                                                                                                                                                                                                                            |
| `try/parcel.mjs`   | Has the snail bring a bundle in the built app, clicks on it and films what happens                                                                                                                                                                                                                                |

The `desktop` workflow builds the files for Windows and Linux and keeps them with the run.

A release: raise `version` in `package.json` and `package-lock.json`, and write what is new under that version in [CHANGELOG.md](CHANGELOG.md), on `dev`. When `dev` goes into `main`, the `desktop-release` workflow builds that version for both, tries it on Windows and puts it on GitHub as `desktop-v` and the version. A version that is out already is left alone.
