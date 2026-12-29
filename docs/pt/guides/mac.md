# Os mascotes no seu Mac

[English](../../guides/mac.md) · [中文](../../zh/guides/mac.md) · [日本語](../../ja/guides/mac.md) · [Español](../../es/guides/mac.md) · [Français](../../fr/guides/mac.md) · [Deutsch](../../de/guides/mac.md) · [Русский](../../ru/guides/mac.md) · **Português**

Um app só deles: eles andam no Dock e na borda de cima das suas janelas, seja qual for o programa.

<img src="../../guides/images/mac.gif" width="800" alt="A mesa de um Mac: Salty vai de carona em uma janela que se move, Rollo anda em outra, Bruno e Gus andam no Dock">

É uma primeira versão de teste para o macOS 13 e mais novos. Foi testada com o macOS 15 e 26 em computadores de teste, não em todos os Macs.

## Instalação

1. Abra os [downloads](https://github.com/DumiFlex/pixel-mascots/releases?q=desktop) e escolha a versão mais recente:
   - **Mac com chip da Apple (M1 ou mais novo):** o arquivo que termina em `mac-arm64.dmg`.
   - **Mac com processador Intel:** o arquivo que termina em `mac-x64.dmg`. Qual é o seu está no menu Apple, em **Sobre Este Mac**.
2. Abra-o e arraste **Pixel Mascots** para **Aplicativos**.
3. Abra o app a partir dali. Ninguém pagou a Apple para verificá-lo, então o seu Mac se recusa na primeira vez: clique em **OK**, abra **Ajustes do Sistema › Privacidade e Segurança**, role para baixo e clique em **Abrir Mesmo Assim** ao lado de Pixel Mascots. Só é preciso fazer isso uma vez por versão.
4. Uma janela pergunta quem se muda.

Como compilar o app você mesmo está no [README dele](../../../desktop/README.md#working-on-it) (em inglês).

## Primeiros passos

- Clique em um mascote para fazer cócegas, arraste para qualquer lugar, clique com o botão direito (ou clique segurando a tecla Control) ou nos três pontos ao lado para um pequeno menu: uma foto que você pode copiar ou compartilhar na hora, um petisco, uma roupa, o livro, silêncio e o painel. O ícone na barra de menus também tem o painel, e manda todos embora até você trazê-los de volta.
- **Settings › Places** tem as telas que eles podem usar e uma opção para cada programa. **Settings › App** diz se começam quando você inicia a sessão, e tem atalhos com Control ou Option.
- Quando algo ocupa a tela toda, um jogo ou um filme, eles saem e voltam depois.
- **Care**, no painel, tem **Keep this moment**: um cartão-postal, uma foto ou uma figurinha do que eles acabaram de fazer. Arraste para um chat ou uma pasta, ou clique em **Share** para o menu de compartilhamento com AirDrop, Mensagens e Mail.
- **Time**, no painel, tem um temporizador de foco com pausas, e lembretes.
- Você trabalha com Claude Code, Codex ou OpenCode? **Settings › Behaviour › News from coding tools** dá um mascote a cada um. Ele trabalha enquanto a ferramenta trabalha, chama você quando ela pergunta algo e avisa quando termina. Tudo fica desligado até você ligar, e antes você vê o que é escrito nas configurações da ferramenta. No Codex, digite depois `/hooks` e permita as linhas. Tudo fica no seu Mac.

Ele não pede nenhuma permissão: nem Acessibilidade, nem Gravação de Tela. Por isso falta uma coisa que eles fazem no Windows: não podem sacudir as suas janelas.

## Atualizar e remover

Quando há uma versão nova, um deles traz um pacote para você, e **Download**, no painel, baixa a versão. Encerre o app pelo ícone na barra de menus, abra o arquivo novo e arraste-o de novo para **Aplicativos**, no lugar do antigo. Para isso o app pergunta ao GitHub uma vez por dia; nada sobre você é enviado. Para remover, desligue nas configurações dele as ferramentas de programação e **Open at login**, encerre o app e mova-o para o Lixo. Níveis e roupas ficam em `~/Library/Application Support/Pixel Mascots`; apague essa pasta se não quiser mais.

## Se algo não estiver certo

- **Eles não se mexem:** **Reduzir movimento** está ligado nos ajustes do seu Mac. **Settings › App** tem um botão para que se mexam mesmo assim.
- **Eles evitam um programa:** veja no fim de **Settings › Places**.
- **Eles não dançam com a música:** isso precisa do macOS 14.2 ou mais novo e de um programa conhecido por música, como Música ou Spotify.

O que ele sabe sobre você, e como é feito, está no [README dele](../../../desktop/README.md) (em inglês).
