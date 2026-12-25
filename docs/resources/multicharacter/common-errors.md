---
title: Multicharacter Common Errors | FWB Studio Docs
description: FWB Multicharacter troubleshooting for FiveM — two character menus, locked studio scenes, ESX and Qbox settings, missing starter items, logout and music.
---

# Multicharacter — Common Errors

The server console names most setup problems when the script starts. Look there first.

---

| Symptom | Cause | Fix |
| :--- | :--- | :--- |
| Two character menus open at once | Your old character menu still runs. | Stop `esx_multicharacter` or `qb-multicharacter` with `qb-spawn`. On Qbox, set `useExternalCharacters = true`. See [Installation](./installation#your-framework). |
| Console says "Wrong resource name" every 3 seconds | The script's folder was renamed. Other scripts look for it by its name. | Rename the folder back to `fwb_multicharacter`, use that name in `server.cfg` and restart the server. |
| ESX: console says ESX is not in multicharacter mode | `Config.Multichar` is `false`. | Set `Config.Multichar = true` in `es_extended/shared/config/main.lua` and restart the server. |
| Studio scenes are locked, players see the city scene | `fwb_mlo_multicharacter` is not running. | Add it to your resources and start it with the server. |
| `/fwb_multicharacter` shows "no access" | The player has no `fwb_multicharacter.admin` ACE. | Add the `add_ace` line shown on that screen to `server.cfg`. |
| New characters get no starter items | The item's name doesn't exist in your inventory, or the list in `bridge/starter.lua` is empty. | Use the exact item names. See [Starter items](./editable-files/server#starter-items). |
| ESX: starter items are given twice | They are in `Config.StartingInventoryItems` and in `bridge/starter.lua`. | Keep one of the two lists. |
| A player bought slots on Tebex but doesn't see them | FiveM isn't linked to the Cfx.re account they paid with. The slots are saved. | They link that account in FiveM and join again. See [Tebex accounts](./installation#what-happens-if-the-account-isn-t-linked). |
| `/logout` does nothing or runs another script | It is turned off, or another script has the same command. | **Settings → Logout command**: turn it on or rename it. |
| Your own music link doesn't play | It is a page (YouTube, Spotify, SoundCloud), not a sound file. | Use a direct `https://` link to an `.mp3` or `.ogg` file. |
| The music bar is not there in the clothing creator | The creator is another script's screen. | Players set the music before it: a stopped track stays stopped. |
| The HUD shows on the character list or during the plane arrival | Your HUD isn't in `bridge/hud.lua`, or it is `qb-hud`, `ps-hud` or `qbx_hud`. | Add it, or make the small change written there. See [HUD](./supported-scripts#hud). |
| No plane arrival for a new character | It is turned off, or the cutscene didn't start. | **Settings → Plane arrival for new characters**. If it is on, the player's F8 console says why it was skipped. |
| Rows of a deleted character stay in one of your tables | That table keeps the character under another column name. | Add it to `tables` in `bridge/delete.lua`. See [Deleting characters](./editable-files/server#deleting-characters). |
| Homes don't show on the spawn map | Your housing script isn't supported or isn't running. | Check the **Housing** page of the admin menu and [Supported Scripts](./supported-scripts#housing-scripts). |
