# Harmonyy

Harmonyy is an Android music player for the files already on your phone: folders and subfolders, synced lyrics, widgets, three themes and an app icon you can change.

**[Get Harmonyy](https://imaz444.github.io/harmonyy/)** or see [all versions](https://github.com/imaz444/harmonyy/releases).

It needs Android 8.0 or later. It is not on Google Play. This repository holds only the downloads.

## Install

1. On your phone, download the `.apk` file from the [website](https://imaz444.github.io/harmonyy/) or from [Releases](https://github.com/imaz444/harmonyy/releases).
2. Open the file. Android asks whether your browser may install apps. Allow it and go back.
3. Tap **Install**, then open Harmonyy and allow access to your music, or choose a folder.

To update, download the new version and open it the same way. Don't uninstall the old one first: that deletes your favorites, playlists and saved lyrics.

## Check the download

Compare the file's SHA-256 with the one on the website.

| System | Command |
|---|---|
| Windows (PowerShell) | `Get-FileHash .\Harmonyy-*.apk` |
| macOS | `shasum -a 256 Harmonyy-*.apk` |
| Linux | `sha256sum Harmonyy-*.apk` |

Something wrong, or a question? [Open an issue](https://github.com/imaz444/harmonyy/issues).

## Licence

Free to use, not open source: see [LICENSE.txt](LICENSE.txt). Libraries and fonts made by others are listed in [THIRD-PARTY.txt](THIRD-PARTY.txt).
