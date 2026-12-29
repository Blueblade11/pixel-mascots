# Die Maskottchen auf deinem Mac

[English](../../guides/mac.md) · [中文](../../zh/guides/mac.md) · [日本語](../../ja/guides/mac.md) · [Español](../../es/guides/mac.md) · [Français](../../fr/guides/mac.md) · **Deutsch** · [Русский](../../ru/guides/mac.md) · [Português](../../pt/guides/mac.md)

Eine eigene App: Sie laufen auf dem Dock und auf den Oberkanten deiner Fenster, egal welches Programm du benutzt.

<img src="../../guides/images/mac.gif" width="800" alt="Ein Mac-Schreibtisch: Salty fährt auf einem Fenster mit, das sich bewegt, Rollo läuft auf einem anderen, Bruno und Gus laufen auf dem Dock">

Es ist eine erste Testversion für macOS 13 und neuer. Ausprobiert wurde sie mit macOS 15 und 26 auf Testrechnern, nicht auf jedem Mac.

## Installation

1. Öffne die [Downloads](https://github.com/DumiFlex/pixel-mascots/releases?q=desktop) und nimm die neueste Version:
   - **Mac mit Apple-Chip (M1 oder neuer):** die Datei mit der Endung `mac-arm64.dmg`.
   - **Mac mit Intel-Prozessor:** die Datei mit der Endung `mac-x64.dmg`. Welchen du hast, steht im Apple-Menü unter **Über diesen Mac**.
2. Öffne sie und zieh **Pixel Mascots** in den Ordner **Programme**.
3. Starte sie von dort. Niemand hat Apple dafür bezahlt, sie zu prüfen, deshalb weigert sich dein Mac beim ersten Mal: Klicke auf **Fertig**, öffne **Systemeinstellungen › Datenschutz & Sicherheit**, scrolle nach unten und klicke neben Pixel Mascots auf **Dennoch öffnen**. Das ist bei jeder Version nur einmal nötig.
4. Ein Fenster fragt, wer einzieht.

Wie du die App selbst baust, steht in [ihrer README](../../../desktop/README.md#working-on-it) (englisch).

## Erste Schritte

- Klicke auf ein Maskottchen, um es zu kitzeln, zieh es irgendwohin, ein Rechtsklick (oder ein Klick mit gedrückter Control-Taste) oder die drei Punkte daneben öffnen ein kleines Menü: ein Foto, das du gleich kopieren oder teilen kannst, ein Snack, ein Outfit, das Buch, Ruhe und sein Panel. Das Symbol in der Menüleiste hat das Panel auch, und schickt alle weg, bis du sie zurückholst.
- **Settings › Places** hat die Bildschirme, die sie benutzen dürfen, und eine Wahl für jedes Programm. **Settings › App** hat, ob sie beim Anmelden starten, und Tastenkürzel mit Control oder Option.
- Wenn etwas den Bildschirm füllt, ein Spiel oder ein Film, gehen sie weg und kommen danach zurück.
- **Care** im Panel hat **Keep this moment**: eine Postkarte, ein Foto oder eine Sammelkarte von dem, was sie gerade getan haben. Zieh sie in einen Chat oder Ordner, oder öffne mit **Share** das Teilen-Menü mit AirDrop, Nachrichten und Mail.
- **Time** im Panel hat einen Fokus-Timer mit Pausen und Erinnerungen.
- Arbeitest du mit Claude Code, Codex oder OpenCode? **Settings › Behaviour › News from coding tools** gibt jedem davon ein Maskottchen. Es arbeitet, solange das Programm arbeitet, ruft dich, wenn es dich etwas fragt, und sagt Bescheid, wenn es fertig ist. Alles ist aus, bis du es einschaltest, und vorher siehst du, was in die Einstellungen des Programms geschrieben wird. In Codex gibst du danach `/hooks` ein und erlaubst die Zeilen. Alles bleibt auf deinem Mac.

Sie fragt nach keiner Berechtigung: nicht nach Bedienungshilfen, nicht nach Bildschirmaufnahme. Deshalb fehlt eine Sache, die sie unter Windows tun: Sie können deine Fenster nicht wackeln lassen.

## Aktualisieren und entfernen

Gibt es eine neue Version, bringt dir eins von ihnen ein Päckchen, und **Download** im Panel holt sie. Beende die App über das Symbol in der Menüleiste, öffne die neue Datei und zieh sie wieder in **Programme**, an die Stelle der alten. Dafür fragt die App einmal am Tag GitHub; über dich wird nichts gesendet. Zum Entfernen schalte in ihren Einstellungen die Coding-Programme und **Open at login** aus, beende sie und leg sie in den Papierkorb. Level und Kleidung bleiben in `~/Library/Application Support/Pixel Mascots`; lösche den Ordner, wenn du sie nicht mehr willst.

## Wenn etwas nicht stimmt

- **Sie stehen still:** **Bewegung reduzieren** ist in den Einstellungen deines Macs an. **Settings › App** hat einen Schalter, damit sie sich trotzdem bewegen.
- **Sie meiden ein Programm:** Sieh ganz unten unter **Settings › Places** nach.
- **Sie tanzen nicht zu Musik:** Dafür braucht es macOS 14.2 oder neuer und ein Programm, das für Musik bekannt ist, wie Musik oder Spotify.

Was sie über dich weiß und wie sie gebaut ist, steht in [ihrer README](../../../desktop/README.md) (englisch).
