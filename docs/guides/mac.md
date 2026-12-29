# The mascots on your Mac

**English** · [中文](../zh/guides/mac.md) · [日本語](../ja/guides/mac.md) · [Español](../es/guides/mac.md) · [Français](../fr/guides/mac.md) · [Deutsch](../de/guides/mac.md) · [Русский](../ru/guides/mac.md) · [Português](../pt/guides/mac.md)

An app of their own: they walk along the Dock and the top edges of your windows, whatever program you use.

<img src="images/mac.gif" width="800" alt="A Mac desktop: Salty rides on a window that moves, Rollo walks on another, Bruno and Gus walk on the Dock">

It is a first test version for macOS 13 and newer. It was tried on macOS 15 and 26 on test computers, not on every Mac.

## Install

1. Open the [downloads](https://github.com/DumiFlex/pixel-mascots/releases?q=desktop) and take the newest version:
   - **Mac with Apple silicon (M1 or newer):** the file that ends in `mac-arm64.dmg`.
   - **Mac with an Intel processor:** the file that ends in `mac-x64.dmg`. Which one you have is in the Apple menu under **About This Mac**.
2. Open it and drag **Pixel Mascots** into **Applications**.
3. Start it from there. Nobody has paid Apple to check it, so your Mac refuses the first time: press **Done**, open **System Settings › Privacy & Security**, scroll down and press **Open Anyway** next to Pixel Mascots. You only do this once for each version.
4. A window asks who moves in.

How to build it yourself is in [its README](../../desktop/README.md#working-on-it).

## First steps

- Click a mascot to tickle it, drag it anywhere, right-click it (or click it with Control held down) or press the three dots beside it for a small menu: a photo you can copy or share right away, a snack, an outfit, the book, quiet for now, and its panel. The icon in the menu bar has the panel too, and sends everybody away until you bring them back.
- **Settings › Places** has the screens they may use and a choice for each program. **Settings › App** has whether they start when you log in, and shortcuts with Control or Option.
- When something fills the screen, a game or a film, they leave it and come back afterwards.
- **Care** in the panel has **Keep this moment**: a postcard, a photo or a collecting card of what they just did. Drag it into a chat or a folder, or press **Share** for the share menu with AirDrop, Messages and Mail.
- **Time** in the panel has a focus timer with breaks, and reminders.
- Do you work with Claude Code, Codex or OpenCode? **Settings › Behaviour › News from coding tools** gives each of them a mascot. It works while the tool works, calls you when the tool asks you something, and tells you when it is done. Every tool is off until you switch it on, and you see first what is written into its settings. In Codex, type `/hooks` afterwards and allow the lines. Everything stays on your Mac.

It asks for no permissions: not for Accessibility, not for Screen Recording. That is why one thing is missing that they do on Windows: they can’t shake your windows.

## Update and remove

When there is a new version, one of them brings you a parcel, and **Download** in the panel gets it. Quit the app with the icon in the menu bar, open the new file and drag it into **Applications** again, in the place of the old one. For that the app asks GitHub once a day; nothing about you is sent. To remove it, switch off the coding tools and **Open at login** in its settings, quit it and move it to the Trash. Levels and clothes stay in `~/Library/Application Support/Pixel Mascots`; delete that folder if you don’t want them anymore.

## If something is off

- **They stand still:** **Reduce motion** is on in your Mac’s settings. **Settings › App** has a switch to move all the same.
- **They avoid a program:** look under **Settings › Places**, at the end.
- **They don’t dance to music:** that needs macOS 14.2 or newer, and a program that is known for music, like Music or Spotify.

What it knows about you, and how it is built, is in [its README](../../desktop/README.md).
