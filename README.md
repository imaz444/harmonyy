# Harmonyy

Harmonyy is an Android music player for your own files: folders and subfolders, synced lyrics, widgets, mixes, three themes and an app icon you can change. It speaks English and Arabic.

Harmonyy for PC lets the phone play the music on your Windows computer over your home Wi-Fi.

**[Get Harmonyy](https://imaz444.github.io/harmonyy/)** or see [all versions](https://github.com/imaz444/harmonyy/releases).

It needs Android 8.0 or later. It is not on Google Play. This repository holds only the downloads.

## Install

1. On your phone, download the `.apk` file from the [website](https://imaz444.github.io/harmonyy/) or from [Releases](https://github.com/imaz444/harmonyy/releases).
2. Open the file. Android asks whether your browser may install apps. Allow it and go back.
3. Tap **Install**, then open Harmonyy and allow access to your music, or choose a folder.

To update, download the new version and open it the same way. Don't uninstall the old one first: that deletes your favorites, playlists and saved lyrics.

## Harmonyy for PC

Download `Harmonyy-PC-<version>-setup.exe` from the [website](https://imaz444.github.io/harmonyy/#pc) on a 64-bit Windows 10 or 11 computer. It is not code-signed, so Windows may warn about an unknown publisher: choose **More info**, then **Run anyway**. Add your music folder and scan the code in its window with your phone's camera. Both must be on the same Wi-Fi.

## Check the download

Compare the file's SHA-256 with the one on the website.

| System | Command |
|---|---|
| Windows (PowerShell) | `Get-FileHash .\Harmonyy-*` |
| macOS | `shasum -a 256 Harmonyy-*.apk` |
| Linux | `sha256sum Harmonyy-*.apk` |

Something wrong, or a question? [Open an issue](https://github.com/imaz444/harmonyy/issues).

## Licence

Free to use, not open source: see [LICENSE.txt](LICENSE.txt). Libraries and fonts made by others are listed in [THIRD-PARTY.txt](THIRD-PARTY.txt) and, for the PC program, [THIRD-PARTY-PC.txt](THIRD-PARTY-PC.txt).
