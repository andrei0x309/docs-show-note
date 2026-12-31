---
title: Back Up and Restore
description: Export and import Show Note JSON backups.
sidebar:
  label: Back Up and Restore
  order: 3
---

Show Note stores notes locally; it does not automatically sync them between devices. Export a backup and keep it somewhere safe before uninstalling the app, clearing its data, or switching devices.

## Export notes

1. Open **Settings** from the home screen.
2. Tap **Export notes**.
3. Use the Android share sheet to save or send the JSON file to a location you control.

The export contains your notes, not your display preferences. Backups are not encrypted and may contain sensitive text.

## Import notes

1. Open **Settings** and tap **Import notes**.
2. Select a Show Note JSON backup using the file picker.
3. Check the message displayed by the app and return to the home screen to see your notes.

Import adds notes with new IDs. Notes whose IDs already exist are skipped, not overwritten, so an older backup will not replace your current edits. An invalid or empty backup is rejected.
