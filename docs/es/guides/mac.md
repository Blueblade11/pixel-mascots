# Las mascotas en tu Mac

[English](../../guides/mac.md) · [中文](../../zh/guides/mac.md) · [日本語](../../ja/guides/mac.md) · **Español** · [Français](../../fr/guides/mac.md) · [Deutsch](../../de/guides/mac.md) · [Русский](../../ru/guides/mac.md) · [Português](../../pt/guides/mac.md)

Una app propia: caminan por el Dock y el borde superior de tus ventanas, uses el programa que uses.

<img src="../../guides/images/mac.gif" width="800" alt="Un escritorio de Mac: Salty va montado en una ventana que se mueve, Rollo camina sobre otra, Bruno y Gus caminan por el Dock">

Es una primera versión de prueba para macOS 13 y posteriores. Se ha probado con macOS 15 y 26 en ordenadores de prueba, no en todos los Mac.

## Instalación

1. Abre las [descargas](https://github.com/DumiFlex/pixel-mascots/releases?q=desktop) y elige la versión más reciente:
   - **Mac con chip de Apple (M1 o posterior):** el archivo que termina en `mac-arm64.dmg`.
   - **Mac con procesador Intel:** el archivo que termina en `mac-x64.dmg`. Cuál tienes lo dice **Acerca de este Mac** en el menú Apple.
2. Ábrelo y arrastra **Pixel Mascots** a **Aplicaciones**.
3. Ábrela desde allí. Nadie ha pagado a Apple para que la revise, así que tu Mac se niega la primera vez: pulsa **Aceptar**, abre **Ajustes del Sistema › Privacidad y seguridad**, baja y pulsa **Abrir igualmente** junto a Pixel Mascots. Solo hace falta una vez por versión.
4. Una ventana pregunta quién se muda.

Cómo compilar la app tú está en [su README](../../../desktop/README.md#working-on-it) (en inglés).

## Primeros pasos

- Haz clic en una mascota para hacerle cosquillas, arrástrala adonde quieras, haz clic derecho (o clic con la tecla Control pulsada) o pulsa los tres puntos a su lado para un pequeño menú: una foto que puedes copiar o compartir al momento, un snack, un atuendo, el libro, silencio y su panel. El icono de la barra de menús también tiene el panel, y las manda a todas fuera hasta que las traigas de vuelta.
- **Settings › Places** tiene las pantallas que pueden usar y una opción para cada programa. **Settings › App** dice si arrancan al iniciar sesión, y tiene atajos con Control u Opción.
- Cuando algo llena la pantalla, un juego o una película, se van y vuelven después.
- **Care** en el panel tiene **Keep this moment**: una postal, una foto o un cromo de lo que acaban de hacer. Arrástralo a un chat o a una carpeta, o pulsa **Share** para el menú de compartir con AirDrop, Mensajes y Mail.
- **Time** en el panel tiene un temporizador de concentración con pausas, y recordatorios.
- ¿Trabajas con Claude Code, Codex u OpenCode? **Settings › Behaviour › News from coding tools** le da una mascota a cada uno. Trabaja mientras trabaja el programa, te llama cuando te pregunta algo y te avisa cuando termina. Todo está apagado hasta que lo enciendas, y antes ves qué se escribe en los ajustes del programa. En Codex, escribe después `/hooks` y permite las líneas. Todo se queda en tu Mac.

No pide ningún permiso: ni el de Accesibilidad ni el de Grabación de pantalla. Por eso falta una cosa que hacen en Windows: no pueden sacudir tus ventanas.

## Actualizar y quitar

Cuando hay una versión nueva, una de ellas te trae un paquete, y **Download**, en el panel, la descarga. Cierra la app con el icono de la barra de menús, abre el archivo nuevo y arrástralo otra vez a **Aplicaciones**, en lugar del viejo. Para eso la app pregunta a GitHub una vez al día; no se envía nada sobre ti. Para quitarla, apaga en sus ajustes las herramientas de programación y **Open at login**, ciérrala y muévela a la papelera. Los niveles y la ropa se quedan en `~/Library/Application Support/Pixel Mascots`; borra esa carpeta si ya no los quieres.

## Si algo va mal

- **No se mueven:** **Reducir movimiento** está activado en los ajustes de tu Mac. **Settings › App** tiene un interruptor para que se muevan igualmente.
- **Evitan un programa:** mira al final de **Settings › Places**.
- **No bailan con la música:** hace falta macOS 14.2 o posterior y un programa conocido por la música, como Música o Spotify.

Lo que sabe de ti, y cómo está hecha, está en [su README](../../../desktop/README.md) (en inglés).
