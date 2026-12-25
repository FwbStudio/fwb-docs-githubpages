---
title: Multicharacter Overview | FWB Studio Docs
description: Multicharacter features — FiveM character select with scene peds, wallet and stats cards, registration, starting looks, a plane arrival, a GTA map spawn picker with homes and spawn pictures, music, 11 languages, Tebex slots and an admin menu.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
  <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/package/7910028" target="_blank" rel="noreferrer">Purchase on Tebex</a>
</div>

# Multicharacter

### 👥 Multicharacter – Character Select, Registration & Map Spawn Picker

Players see their characters standing in a scene, pick one, and choose where to start on the GTA map. New players fill in a short form, make their look and pick their first spawn place.

There is **no config file**. Everything is set in game with `/fwb_multicharacter` and saved in the database, which creates its tables on first start.

Works on **ESX**, **QBCore** and **Qbox**, detected automatically.

| Package | |
| :--- | :--- |
| Folder | `fwb_multicharacter` |
| Version | v1.0 |
| Frameworks | ESX, QBCore, Qbox |
| Also needed for the studio scenes | `fwb_mlo_multicharacter` (the studio map) |
| Admin command | `/fwb_multicharacter` |
| Player command | `/logout` (can be renamed or turned off) |
| Database | `oxmysql`, tables made on first start |
| Languages | English, Arabic, Dutch, French, German, Italian, Polish, Portuguese, Russian, Spanish, Turkish ([Languages](./installation#languages)) |

---

#### 🎬 Character Select

* **Characters in a scene** — every character stands in the scene in their own clothes. Click a ped, or a slot, and the camera moves to them.
* **Character card** — a wallet card (cash, bank, dirty money), age, time played, vehicles owned, and kills, deaths and K/D.
* **7 built-in scenes** — six in the studio (all five rooms, Heart room, Neon room, Neon room 2, Pink room, Bunny room) and one in the city (Vinewood overlook). Admins can turn each one on or off, set it up again in game, or reset it. Built-in scenes can't be deleted.
* **Your own scenes** — place the peds, their poses and the camera in game. One scene for everyone, or a random one each time.
* **Your logo** — replace one picture to show your server's logo ([how](./configuration#change-the-logo)).
* **Empty slots** — picking an empty slot moves the camera to the place where its character will stand.
* **HUD** — your HUD stays hidden until the player stands in the world ([supported HUDs](./supported-scripts#hud)).
* **Music** — smooth, quiet R&B plays from the character list until the player spawns. Players can **stop it or change its volume** on every one of these screens, and their choice is remembered. The admin can turn it off, set the volume or use a link to another sound file.
* **Character photos** — a face photo on every character card.
* **Delete** — players can delete their own characters (the admin can turn this off). The character is removed from every table that holds it, also those of your other scripts ([how it works](./editable-files/server#deleting-characters)). Every delete is logged, with an optional Discord webhook.

#### 📝 Registration

* **Form** — a citizen registration form with first and last name, date of birth, sex, height, a signature and (if you want) nationality. The admin sets the allowed name length, age and height.
* **Your own form design** — change its texts, colours, seal and stamp in the admin menu, or copy a prompt that lets an AI redesign it.
* **Starting look** — the admin can save a starting look for men and women (**Use my current look** or **Set in game**). New characters start in it in the creator.
* **Starter items** — given once, at the first spawn: the framework's own list or your own.
* **Plane arrival** — a new character lands in Los Santos in GTA Online's arrival cutscene, then stands at the place they picked. Players skip it with **Enter** (shown at the bottom right), and the admin can turn it off.

#### 🗺️ Spawn Picker

* **The GTA map** — Satellite, Map and Print layers in HD, with a pin for every place.
* **Last location** — always the default for an existing character.
* **Homes** — every home the character owns or has a key to, read from your housing script.
* **Spawn places** — five places with pictures are ready on a new install: Legion Square, Medical Center, Mission Row Police Station, Sandy Shore and Clothing Shop. Change or delete them, or add your own in game and take a picture of each; **Get defaults** brings deleted ones back.
* **Who can use a place** — new characters, returning characters or both, and only some jobs, gangs, players or ACE groups if you want.
* **Your own spawn picker** — switch the built-in one off and open yours instead (open file).

#### 😴 Logout

* **`/logout`** — players go back to their characters without leaving the server. Rename it, turn it off, or allow it while dead in **Settings**.
* **Sleep and wake up** — the character lies down to sleep on logout, and wakes up on the next login. The admin can turn this off.

#### 🛠️ Admin Menu

* **`/fwb_multicharacter`** — a first-time setup wizard, then pages for characters, extra slots, new characters, the registration form, spawn places, scenes, housing, photos, logs and settings.
* **Slots** — every player gets **5** on a new install; change the number, or give extra slots to a player or an ACE group.
* **Sell slots on Tebex** — the buyer gets them automatically, also when offline. See [Tebex Slots](./installation#sell-slots-on-tebex).
* **Characters** — find any character, rename it, teleport to its player, give the player more slots, or delete it.
* **Logs** — new characters, deletes and Tebex slots, sent to Discord, Fivemanage or both.
* **Themes** — FwB, Dark Grey, White and Fluid Glass. Add your own in `bridge/themes.lua`.

#### 🔓 Open Files

* The whole `bridge/` folder stays open: frameworks, appearance scripts, housing scripts, inventory, starter items, tables to delete or keep, logs, hooks, music, the HUD, the plane arrival and the spawn picker. The language files in `locale/` are open too.
* See [Configuration](./configuration), [Supported Scripts](./supported-scripts), [Add Your Own Script](./add-your-own-script), [Editable Files](./editable-files/server) [Commands](./commands) and [Exports](./exports/server).
