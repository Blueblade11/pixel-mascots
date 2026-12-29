# Les mascottes sur ton Mac

[English](../../guides/mac.md) · [中文](../../zh/guides/mac.md) · [日本語](../../ja/guides/mac.md) · [Español](../../es/guides/mac.md) · **Français** · [Deutsch](../../de/guides/mac.md) · [Русский](../../ru/guides/mac.md) · [Português](../../pt/guides/mac.md)

Une app à elles : elles marchent sur le Dock et le long du bord supérieur de tes fenêtres, quel que soit le programme.

<img src="../../guides/images/mac.gif" width="800" alt="Un bureau de Mac : Salty voyage sur une fenêtre qui bouge, Rollo marche sur une autre, Bruno et Gus marchent sur le Dock">

C’est une première version de test pour macOS 13 et plus récent. Elle a été essayée avec macOS 15 et 26 sur des ordinateurs de test, pas sur tous les Mac.

## Installation

1. Ouvre les [téléchargements](https://github.com/DumiFlex/pixel-mascots/releases?q=desktop) et prends la version la plus récente :
   - **Mac avec une puce Apple (M1 ou plus récente) :** le fichier qui finit par `mac-arm64.dmg`.
   - **Mac avec un processeur Intel :** le fichier qui finit par `mac-x64.dmg`. Le menu Apple, sous **À propos de ce Mac**, dit lequel tu as.
2. Ouvre-le et fais glisser **Pixel Mascots** dans **Applications**.
3. Lance-la depuis ce dossier. Personne n’a payé Apple pour la vérifier, alors ton Mac refuse la première fois : clique sur **Terminé**, ouvre **Réglages Système › Confidentialité et sécurité**, descends et clique sur **Ouvrir quand même** à côté de Pixel Mascots. Il ne faut le faire qu’une fois par version.
4. Une fenêtre demande qui emménage.

Pour compiler l’app toi-même, vois [son README](../../../desktop/README.md#working-on-it) (en anglais).

## Premiers pas

- Clique sur une mascotte pour la chatouiller, fais-la glisser où tu veux, fais un clic droit (ou un clic en maintenant la touche Contrôle) ou clique sur les trois points à côté pour un petit menu : une photo à copier ou à partager tout de suite, un en-cas, une tenue, le livre, le calme et son panneau. L’icône de la barre des menus contient aussi le panneau, et les fait toutes partir jusqu’à ce que tu les rappelles.
- **Settings › Places** contient les écrans qu’elles peuvent utiliser et un choix par programme. **Settings › App** dit si elles démarrent à l’ouverture de session, et contient des raccourcis avec Contrôle ou Option.
- Quand quelque chose remplit l’écran, un jeu ou un film, elles le quittent et reviennent après.
- **Care**, dans le panneau, contient **Keep this moment** : une carte postale, une photo ou une carte à collectionner de ce qu’elles viennent de faire. Fais-la glisser dans une discussion ou un dossier, ou clique sur **Share** pour le menu de partage avec AirDrop, Messages et Mail.
- **Time**, dans le panneau, contient un minuteur de concentration avec des pauses, et des rappels.
- Tu travailles avec Claude Code, Codex ou OpenCode ? **Settings › Behaviour › News from coding tools** donne une mascotte à chacun. Elle travaille tant que l’outil travaille, t’appelle quand il te demande quelque chose et te prévient quand il a fini. Tout est désactivé tant que tu ne l’actives pas, et tu vois d’abord ce qui est écrit dans les réglages de l’outil. Dans Codex, tape ensuite `/hooks` et autorise les lignes. Tout reste sur ton Mac.

Elle ne demande aucune autorisation : ni Accessibilité, ni Enregistrement de l’écran. C’est pourquoi il manque une chose qu’elles font sous Windows : elles ne peuvent pas secouer tes fenêtres.

## Mettre à jour et supprimer

Quand il y a une nouvelle version, l’une d’elles t’apporte un colis, et **Download** dans le panneau la télécharge. Quitte l’app avec l’icône de la barre des menus, ouvre le nouveau fichier et fais-le glisser à nouveau dans **Applications**, à la place de l’ancien. Pour cela, l’app interroge GitHub une fois par jour ; rien n’est envoyé sur toi. Pour la supprimer, désactive dans ses réglages les outils de programmation et **Open at login**, quitte-la et mets-la à la corbeille. Niveaux et vêtements restent dans `~/Library/Application Support/Pixel Mascots` ; supprime ce dossier si tu n’en veux plus.

## Si quelque chose cloche

- **Elles ne bougent pas :** **Réduire les animations** est activé dans les réglages de ton Mac. **Settings › App** a un interrupteur pour qu’elles bougent quand même.
- **Elles évitent un programme :** regarde tout en bas de **Settings › Places**.
- **Elles ne dansent pas sur la musique :** il faut macOS 14.2 ou plus récent et un programme connu pour la musique, comme Musique ou Spotify.

Ce qu’elle sait de toi, et comment elle est faite, est dans [son README](../../../desktop/README.md) (en anglais).
