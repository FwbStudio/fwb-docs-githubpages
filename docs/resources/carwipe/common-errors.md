---
title: Carwipe Common Errors | FWB Studio Docs
description: Carwipe (fwb_carwipe) troubleshooting for FiveM — vehicles that stay or disappear, garages, permissions, Discord and the old config.lua.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
  <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/package/7426481" target="_blank" rel="noreferrer">Purchase on Tebex</a>
</div>

# Carwipe — Common Errors

The server console names most setup problems. Look there first.

## Setup

| Symptom | Cause | Fix |
| :--- | :--- | :--- |
| "OneSync is off: no vehicle can be removed" | The server doesn't know any vehicle without it. | Turn on OneSync in txAdmin. |
| "the database could not be reached" | `oxmysql` isn't running or can't connect. | Check your database settings. Until then nothing can be saved. |
| `/fwb_carwipe` shows "Permission denied" | You don't have the `fwb_carwipe.admin` ACE. | Copy the line on that screen into `server.cfg` and restart the server. |
| `/carwipe` says you have no permission | No job, group, ACE or player matches. | Check the [Commands page](./configuration#commands). |

## Vehicles

| Symptom | Cause | Fix |
| :--- | :--- | :--- |
| Empty cars stay after a wipe | By default only **broken** vehicles are removed. | Choose **All empty and NPC vehicles**. |
| Some empty cars still stay | Somebody used them in the last 10 minutes. | Lower **Unused for**, or wait. |
| NPC cars are back right after a wipe | The game makes new traffic by itself. | That is normal. Use a script that lowers NPC traffic if you want less. |
| Cars of players stay | No known garage runs, or it refused the car. | Look at the **Bridge** page and the console. |
| A vehicle stays everywhere | Its model or plate is protected, or its type is on **Never remove**. | Check **Protected** and **Vehicle types**. |
| The automatic wipe doesn't come | **Only when it is needed** is on and there are too few vehicles or players. | Lower the numbers. |
| The console says a garage has "no column" | Your garage table is different from the original. | [Add it yourself](./integrations#your-own-garage). |

## Other

| Symptom | Cause | Fix |
| :--- | :--- | :--- |
| **Message on Discord** can't be turned on | There is no webhook yet. | Paste it into `bridge/webhook.lua` and restart the script. |
| The old `config.lua` changed nothing | The same file is taken over only once. | Change the settings in the menu. |

---

### 💬 Need More Help?

Open a ticket in our Discord: **[Join FWB Studio Discord](https://discord.com/invite/sPqkfQHPAa)**
