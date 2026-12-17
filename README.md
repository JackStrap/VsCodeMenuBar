# jackmenubar README

This is the extended README for your extension "Jack's Menu Bar". 
After writing up a brief description, we recommend including the following sections.

A Visual Studio Code extension that adds items to the Editor toolbar.
<br />
It's base on [JerryGoyal project](https://github.com/JerryGoyal/Shortcut-Menu-Bar-VSCode-Extension), thanks Jerry!

## Features

This extension adds Save, Save All, Beautify, Toggle Line Comment, Toggle Terminal, and Open Command Palette to the editor toolbar. Beautify formats the selection if there is one, or the whole file otherwise.

![vscodemenubar](https://raw.githubusercontent.com/JackStrap/VsCodeMenuBar/master/images/vsCodeMenuBar.png)

> Tip: Many popular extensions utilize animations. This is an excellent way to show off your extension! We recommend short, focused animations that are easy to follow.

## Requirements

> * `npm install -g generator-code`  
> * `npm install -g @vscode/vsce`

## Extension Settings

Each setting controls whether its button appears in the editor toolbar.

| Button | Setting | Default |
| --- | --- | --- |
| Save | `workbench.action.files.save` | `true` |
| Save All | `workbench.action.files.saveAll` | `true` |
| Beautify | `editor.action.formatSelection` | `true` |
| Toggle Line Comment | `extension.lineComment` | `true` |
| Toggle Terminal | `workbench.action.terminal.toggleTerminal` | `false` |
| Open Command Palette | `workbench.action.showCommands` | `false` |
---

## Build / Compile
> * `npm run compile`
> * `vsce package`
> * `code --install-extension jackmenubar-0.2.0.vsix`
---

## Known Issues

Calling out known issues can help limit users opening duplicate issues against your extension.

## Release Notes

Users appreciate release notes as you update your extension.

### 0.2.0

Updated extension to improve functionality and fix minor issues.

### 0.1.0

Start rendering button at the second group navigation.

### 0.0.1

Initial release of `Jack's Menu Bar`

---

## Following extension guidelines

Ensure that you've read through the extensions guidelines and follow the best practices for creating your extension.

* [Extension Guidelines](https://code.visualstudio.com/api/references/extension-guidelines)

## Working with Markdown

You can author your README using Visual Studio Code. Here are some useful editor keyboard shortcuts:

* Split the editor (`Cmd+\` on macOS or `Ctrl+\` on Windows and Linux).
* Toggle preview (`Shift+Cmd+V` on macOS or `Shift+Ctrl+V` on Windows and Linux).
* Press `Ctrl+Space` (Windows, Linux, macOS) to see a list of Markdown snippets.

## For more information

* [Visual Studio Code's Markdown Support](http://code.visualstudio.com/docs/languages/markdown)
* [Markdown Syntax Reference](https://help.github.com/articles/markdown-basics/)

**Enjoy!**
