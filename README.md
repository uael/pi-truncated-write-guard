# pi-truncated-write-guard

Pi's `read` returns at most 2,000 lines or 50 KB of a file, and ends the text with a note such as `[Showing lines 1-1459 of 3280 (50.0KB limit). Use offset=1460 to continue.]`. In a codemode script, that note is part of the string. A script that changes the string and gives it to `write` cuts the file at that line.

This extension refuses each `write` whose content, and each `edit` whose `newText`, holds that note, and tells the model to change the file with `edit` or a script instead. It also covers calls made from a codemode script.

## Install

```sh
pi install git:github.com/uael/pi-truncated-write-guard
```

## Use

Nothing to call. A refused call tells the model why, and how to change the file instead.

A file that must hold the note itself, such as a test of this extension, is written with `bash`.
