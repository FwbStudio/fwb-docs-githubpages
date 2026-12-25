---
title: Multicharacter Configuration | FWB Studio Docs
description: Configure FWB Multicharacter for FiveM in game — change the select screen music, slots, scenes, spawn places and pictures, the registration form, logout, themes, photos and logs.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
  <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/package/7910028" target="_blank" rel="noreferrer">Purchase on Tebex</a>
</div>

# Multicharacter — Configuration

There is **no config file to edit**. Everything is set in game with `/fwb_multicharacter` and saved in the database. Press **Save** and it applies; no restart is needed. A few things that need code live in open files under `bridge/`.

---

## First Setup

The first time an admin opens the menu, a setup wizard walks through the main choices: slots, new characters, spawn places, scene and housing. You can skip it: the script already runs on safe defaults.

---

## Admin Menu Pages

| Page | What you set there |
| :--- | :--- |
| **Overview** | Counts, activity of the last 7 days, newest characters and the setup steps still to do |
| **Characters** | Find a character; rename it, teleport to its player, give the player more slots, retake its photo or delete it |
| **Extra slots** | More slots for a player or an ACE group, and [Tebex](./installation#sell-slots-on-tebex) |
| **New characters** | Starting looks, name length, age, height and nationality |
| **Registration form** | The form's texts, colours, seal and stamp |
| **Spawn places** | Where players can start |
| **Scene** | Where the characters stand while a player chooses |
| **Housing** | Which housing script the homes come from |
| **Photos** | Where character photos are kept, and taking the missing ones |
| **Logs** | Discord, Fivemanage and what gets logged |
| **Settings** | Theme, slots for every player, language, music, logout, plane arrival, sleep, sounds and the select screen's cards |

---

## Change the Logo

The logo at the top left of the select screen, the spawn map and the setup wizard is one picture:

`fwb_multicharacter/web/build/assets/logo.png`

1. Make your logo a square `.png` with a see-through background, 256 × 256 pixels for example.
2. Name it `logo.png` and replace the file.
3. Restart the script and join again.

::: tip
Keep a copy of your logo: an update of the script puts the original picture back.
:::

The text next to it is the language file's: `sel_title` in `locale/<your language>.lua` (`Choose your character`).

---

## Change the Music

Smooth, quiet R&B plays from the character list until the player goes into the world.

### With a link (no files needed)

1. Open `/fwb_multicharacter` → **Settings → Select screen music**.
2. Paste a **direct** `https://` link to an `.mp3` or `.ogg` file.
3. Press **Listen** to check it, set the **Volume** and press **Save**.

YouTube, Spotify and SoundCloud pages can't be played. If the link stops working, players hear the script's own track.

### With your own file

1. Put your `.mp3` or `.ogg` file in `fwb_multicharacter/web/music/`.
2. Open `bridge/music.lua` and write its name:

```lua
SelectMusic = {
    enabled = true,
    file = 'my-track.mp3', -- a file in web/music/; nil = only a link plays
    volume = 20,           -- 0 to 100, until you change it in the admin menu
    fadeIn = 2500,         -- milliseconds
    fadeOut = 2000,
}
```

3. Leave the link in **Settings** empty and restart `fwb_multicharacter`. Because you added a file, run `refresh` first.

### Turn it off

**Select screen:** switch **Select screen music** off in the admin menu, or set `enabled = false` under `SelectMusic` in `bridge/music.lua`. The players' music control is then hidden too.

**Plane arrival:** set `enabled = false` under `PlaneMusic` in the same file.

### The plane scene's music

It plays GTA Online's own music for that scene. To play your own file instead, open `bridge/music.lua`:

```lua
PlaneMusic = {
    enabled = true,          -- false = the scene plays without music
    file = 'my-track.mp3',   -- a file in web/music/; nil = GTA Online's own music
    volume = 20,             -- 0 to 100, for your file
    start = 'FM_INTRO_START',
    stop = 'AC_STOP',
}
```

A script can't set the volume of GTA's own music: it follows the music volume in each player's GTA audio settings.

Restart `fwb_multicharacter` after a change in the file.

### What players can do

Players have a small control in the top right corner of the character list, the registration form and the spawn map: **stop / play** and **volume**. Their choice is remembered on their PC and wins over the server's volume.

::: tip
Only use music you have the rights to. The track that comes with the script is made by FWB Studio.
:::

The menus' click sounds are a separate switch: **Settings → Menu sounds**.

---

## Slots

| Setting | Default |
| :--- | :--- |
| Slots for every player | 5 (up to 20) |
| Show locked slots | On, 1 locked slot shown |
| Players may delete their characters | On |

These three are on **Settings**. Extra slots are added on top for a player or an ACE group, on the **Extra slots** page.

---

## Scenes

| To do | How |
| :--- | :--- |
| Always use one scene, or a random one | **Scene → Which place** |
| Turn a built-in scene on or off | The switch on its row |
| Change a scene | **Run setup**: drag a character to move it, turn the mouse wheel to turn it, pick a pose, set the cameras, then **Save** |
| Make your own | **Add a place**, choose how many characters it holds, then **Set up in game** |
| Undo your changes to a built-in scene | **Reset** |

The 7 built-in scenes can't be deleted. The six studio scenes need `fwb_mlo_multicharacter` running.

---

## Spawn Places

| To do | How |
| :--- | :--- |
| Add a place | **Add a spawn place**, give it a name, then **Place in game** |
| Take its picture | **Take picture**: move the free camera, `Enter` takes the picture, `Esc` cancels |
| Choose who sees it | **New characters**, **Returning characters** or **Both**; the **Allowlist** limits it to jobs, gangs, players or ACE groups |
| Choose where a new character's map opens | **Open new characters' map here** |
| Bring back deleted default places | **Get defaults** |
| Offer the last location and homes | **Offer last location** and **Offer homes** |

---

## New Characters

| Setting | Default |
| :--- | :--- |
| Letters in a name | 2 to 16 |
| Age | 18 to 90 |
| Height | 150 to 210 cm |
| Ask for nationality | Off |

**Starting look:** press **Use my current look** to save what you are wearing, or **Set in game** to make it in your appearance script's editor. **Set in game** needs an appearance script with an editor that doesn't save. `fwb_appearance` and `illenium-appearance` can have a starting look of their own; the page then shows you which file it is in.

**Items:** new characters get the items in `bridge/starter.lua`. See [Starter items](./editable-files/server#starter-items).

---

## Registration Form

Change the texts, colours, seal and stamp, with a live preview. Texts you don't change follow the server's language.

**Redesign with AI:** describe what you want, press **Copy prompt for AI**, paste it into ChatGPT or Claude, then paste the answer back and press **Use this code**. **Reset to default** undoes everything.

---

## Settings

| Setting | Default | What it does |
| :--- | :--- | :--- |
| Theme | FwB | FwB, Dark Grey, White or Fluid Glass, for every player |
| Language | English | See [Languages](./installation#languages) |
| Select screen music | On, 20% | See [Change the Music](#change-the-music) |
| Menu sounds | On | Soft clicks |
| Show dirty money | On | On the wallet card |
| Show kills and deaths | On | The K/D bar |
| Plane arrival for new characters | On | GTA Online's arrival cutscene, after the player picked a spawn place; **Enter** skips it |
| Sleep on logout, wake up on login | On | The character lies down on logout and gets up on login |
| Logout command | On, `/logout` | Its name, on or off |
| Also while dead | Off | Lets a dead player log out |

### Add a theme

Open `bridge/themes.lua`, copy one block, give it a new `id` and `label`, change the colours and restart the resource. It then shows in the theme list.

### Change the plane arrival or the sleep animation

Open `bridge/intro.lua`: the passengers and their clothes, and the sleep animation and its length. The plane scene's music is in [`bridge/music.lua`](#the-plane-scene-s-music).

---

## Photos

A face photo of each character is taken by itself for the admin pages. Keep them on **this server** (files in `web/images`, nothing to set up) or on **Fivemanage** (paste a **Media** key). **Take missing photos** makes the ones for characters whose player hasn't been on.
