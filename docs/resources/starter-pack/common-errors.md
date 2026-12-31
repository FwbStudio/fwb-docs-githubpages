---
title: Starter Pack Common Errors | FWB Studio Docs
description: Starter Pack troubleshooting for FiveM — no intro for old players, pickup people without an option, missing item pictures, dirty money and admin access.
---

# Starter Pack — Common Errors

Switch **Settings → General → Debug** on while looking for a problem: every step is then written to the server console and to the players' F8 console. Switch it off again afterwards.

---

| Symptom | Cause | Fix |
| :--- | :--- | :--- |
| Players who were already on the server get no intro and no pack screen | On the first start, every character already in the database is marked as an existing player. | **Settings → General → Reset for everyone → Existing players**. See [Installation](./installation#give-the-intro-to-existing-players). |
| Your own test character gets no intro | It was in the database before the first start. | Make a new character, or use **Reset for everyone**. |
| Nothing happens at a pickup person | `fwb_interact` is not running. The console says so. | Install fwb_interact (free) and `ensure` it before `fwb_starterpack`. |
| Console: oxmysql is not running | The database resource starts after this one, or not at all. | `ensure oxmysql` before `fwb_starterpack`. |
| After a script restart, "Collect my vehicle" is missing at first | Each player's data is loaded again within about a minute. | Wait up to a minute, or rejoin. |
| Items show without a picture | Your inventory has no picture for that item, or no supported inventory runs. | Add the picture to your inventory, or pick your inventory in **Settings → Bridges**. |
| QBCore: dirty money gives hundreds of bags | The item keeps its value in its metadata but is given as a count. | **Settings → Rewards → Dirty money counts as → One item with worth**. See [Installation](./installation#dirty-money). |
| A reward shows "Female only" / "VIP only" to a player | The reward is set for female characters or VIP players only. | Change it to **Both** (or switch the crown off) in the pack or day popup. |
| `/fwb_starterpack` shows "no permission" | The player has no `fwb_starterpack.admin` ACE. | Add the `add_ace` line shown on that screen to `server.cfg`. See [Installation](./installation#admin-access). |
