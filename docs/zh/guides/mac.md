# Mac 桌面上的吉祥物

[English](../../guides/mac.md) · **中文** · [日本語](../../ja/guides/mac.md) · [Español](../../es/guides/mac.md) · [Français](../../fr/guides/mac.md) · [Deutsch](../../de/guides/mac.md) · [Русский](../../ru/guides/mac.md) · [Português](../../pt/guides/mac.md)

一个独立的应用：无论你用什么程序，它们都会沿着程序坞和窗口的上边缘走。

<img src="../../guides/images/mac.gif" width="800" alt="Mac 桌面：Salty 乘着一个移动的窗口，Rollo 走在另一个窗口上，Bruno 和 Gus 走在程序坞上">

这是第一个测试版，适用于 macOS 13 及更新版本。我们在测试电脑上试过 macOS 15 和 26，但没有试过每一台 Mac。

## 安装

1. 打开[下载页面](https://github.com/DumiFlex/pixel-mascots/releases?q=desktop)，选择最新版本：
   - **使用 Apple 芯片的 Mac（M1 或更新）：** 以 `mac-arm64.dmg` 结尾的文件。
   - **使用 Intel 处理器的 Mac：** 以 `mac-x64.dmg` 结尾的文件。苹果菜单的**关于本机**里写着你用的是哪一种。
2. 打开它，把 **Pixel Mascots** 拖到**应用程序**里。
3. 从那里启动。没有人付钱请 Apple 检查过它，所以第一次 Mac 会拒绝打开：点**完成**，打开**系统设置 › 隐私与安全性**，向下滚动，点 Pixel Mascots 旁边的**仍要打开**。每个版本只需要做一次。
4. 会有一个窗口问谁搬进来。

自己构建的方法在[它的 README](../../../desktop/README.md#working-on-it) 里（英文）。

## 第一步

- 点击吉祥物挠它痒痒，把它拖到任何地方，右键点击（或按住 Control 键点击）或按旁边的三个点会打开一个小菜单：可以马上复制或分享的照片、零食、服装、相册、安静一会儿，还有它的面板。菜单栏里的图标也能打开面板，还可以让大家都离开，直到你叫它们回来。
- **Settings › Places** 里有它们可以使用的屏幕，还可以逐个程序选择。**Settings › App** 里可以设置是否在登录时启动，以及使用 Control 或 Option 的快捷键。
- 当游戏或电影等占满屏幕时，它们会离开，之后再回来。
- 面板的 **Care** 里有 **Keep this moment**：把它们刚才做的事做成明信片、照片或收藏卡。可以拖到聊天或文件夹里，或按 **Share** 打开带有隔空投送、信息和邮件的共享菜单。
- 面板里的 **Time** 有带休息的专注计时器和提醒。
- 你在用 Claude Code、Codex 或 OpenCode 吗？**Settings › Behaviour › News from coding tools** 会给它们各配一只吉祥物。工具工作时它也工作，工具向你提问时它来叫你，做完了它会告诉你。每个工具默认都是关闭的，打开之前你会先看到要写进它设置里的内容。在 Codex 里，之后请输入 `/hooks` 并允许这些行。一切都留在你的 Mac 上。

它不需要任何权限：不要辅助功能，也不要屏幕录制。所以少了一件它们在 Windows 上会做的事：它们不能摇晃你的窗口。

## 更新和移除

有新版本时，它们中的一只会给你送来一个包裹，面板里的 **Download** 会下载它。用菜单栏里的图标退出应用，打开新文件，再把它拖到**应用程序**里替换旧的。为此，应用每天向 GitHub 查询一次；不会发送任何关于你的信息。要移除，先在它的设置里关掉编程工具和 **Open at login**，退出后把它移到废纸篓。等级和衣服会留在 `~/Library/Application Support/Pixel Mascots`；不想要了就删除那个文件夹。

## 如果有问题

- **它们站着不动：** Mac 的设置里打开了**减弱动态效果**。**Settings › App** 里有个开关，可以让它们照样动。
- **它们避开某个程序：** 看看 **Settings › Places** 的最下面。
- **它们不跟着音乐跳舞：** 这需要 macOS 14.2 或更新版本，以及以音乐闻名的程序，比如音乐或 Spotify。

它知道你的哪些信息、是怎么做的，都在[它的 README](../../../desktop/README.md)（英文）里。
