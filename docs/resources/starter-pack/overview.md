---
title: Starter Pack & Daily Rewards Overview | FWB Studio Docs
description: Starter Pack features — FiveM new player intro with a city tour, welcome screen and rules, starter packs with money, items and vehicles, pickup NPCs, a daily rewards calendar with streaks, surprise and mystery days, male / female and VIP rewards for ESX, QBCore and Qbox.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
  <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/" target="_blank" rel="noreferrer">Purchase on Tebex</a>
</div>

# Starter Pack & Daily Rewards

### 🎁 Starter Pack – Welcome New Players, Bring Them Back Every Day

A new character arrives in the city and gets a short **camera tour** of the places that matter, a **welcome screen** with your server's info and rules, and a **starter pack** they pick themselves: money, items and a vehicle. The vehicle waits at a **pickup person**, who also opens the player's own menu with **daily rewards**: a calendar that pays out one reward a day and keeps a streak.

There is **no config file**. Everything is set in game with `/fwb_starterpack` and saved in the database, which creates its tables on first start.

Works on **ESX**, **QBCore** and **Qbox**, detected automatically.

Supports **FiveM for GTAV Enhanced** as well as normal FiveM. If something does not work on Enhanced, contact us on [Discord](https://discord.gg/fwbstudio).

---

| Package | |
| :--- | :--- |
| Folder | `fwb_starterpack` |
| Version | v1.1 |
| Frameworks | ESX, QBCore, Qbox |
| Admin command | `/fwb_starterpack` (renamable) |
| Database | `oxmysql`, tables made on first start |
| Languages | English, Arabic, German, Spanish, French, Italian, Dutch, Polish, Portuguese (Brazil), Russian, Turkish (Settings → General → Language; add your own in `locale/`) |

---

## What's New in v1.1

* **FWB Notify** is used by itself when it runs and Notifications is on Auto. Without it, the built-in notifications show.
* **Less work in the background** — the pickup people are made once instead of being checked for all the time.
* **Smoother restarts on full servers** — players' data is loaded one after another over about a minute, not all at the same moment.
* **New "Permission denied" screen** with the player's own `add_ace` line.
* **To update:** replace the `fwb_starterpack` folder and restart the server. If you edited files in `bridge/` or `locale/`, move your changes over to the new files. Your settings and player data stay in the database.

---

#### 🎬 The Intro for New Characters

* **City tour** — camera stops that fly from one shot to the next, each with a title and a short text. Set every shot in game with the **free camera tool**. Players can skip it (your choice). Soft built-in music, your own `.mp3` / `.ogg` file in `music/`, or none.
* **Welcome screen** — your welcome cards, your **rules** (the player ticks that they read them), the starter pack pick and a last page with what they got. A **Join our Discord** button when you set a link.
* **When it starts** — right after the new character spawns, or the first time they talk to a Starter Pack person. Another script (for example a spawn selector) can start it too.
* **Players who were already on the server** when the script is first installed don't get the intro. See [Give the Intro to Existing Players](./installation#give-the-intro-to-existing-players).

#### 📦 Starter Packs

* **As many packs as you like** (up to 8), each with a name, icon, colour, text and rewards: **money** (cash, bank, dirty money), **items** and weapons (picked from your inventory's item list, with pictures) and **vehicles**.
* **How packs are given** — the player picks one, everyone gets the same pack, or off.
* **Once per** character, or once per player (license) whatever character they make.
* **Vehicles** wait at a pickup point (spawned there with the key) or go straight into the garage. Plates follow your format (e.g. `NEW 0000`).

#### 🧍 Pickup People

* NPCs you place in game, each with an optional map blip and a car spot.
* Players collect their starter vehicle there and open their **player menu** (Daily rewards, My pack).

#### 📅 Daily Rewards

* A **calendar** of up to 60 days; one reward a day, claimed in the player menu. The server's clock decides, never the player's.
* **Each day** can hold several rewards, be a **Mystery box** (one of its rewards by chance), a **Big day** (gold in the calendar) or a **Surprise** (hidden until the player claims it).
* **Day rules:**

| Rule | Choices |
| :--- | :--- |
| Order of the days | As set, for everyone · Own random order per player |
| After the last day | Start again · Start again in a new order · Keep the last day · End |
| A missed day | Back to day 1 · The streak waits · A few days allowed (1–7) |
| A new day starts at | Hour and time zone |
| Shuffled days | Big days stay in place (on / off) |

* A note on login when today's reward is waiting.

#### 👫 Male, Female and VIP Rewards

* Every reward in a pack or a day can be for **both**, **male only** or **female only**, and / or **VIP only**. City tour stops can be male or female only too.
* Players see rewards that aren't for them **locked** ("Female only", "VIP only") and never get them.
* A whole pack can be for both, male only or female only. A pack for the other sex shows on the welcome screen as a locked card with a big female / male sign and "Female only" / "Male only".
* **VIP** — everyone with an ACE (`fwb_starterpack.vip` by default) and / or players you pick from the online list in the **VIP** page (saved by license).

#### ⚙️ Admin

* **Pages** — Overview, Packs, Welcome, Pickup, City tour, Daily, VIP and Settings.
* **Reset for everyone** — give the intro to players who were already on the server, or start everything again (packs, tour, daily streaks).
* **Themes** — FwB, Dark Grey, White and Fluid Glass. The admin picks one for the whole server; add your own in `bridge/themes.lua`.
* **FWB Notify by itself** when it runs, with built-in notifications and a built-in progress bar otherwise, or your own through Settings → Bridges.
* **11 languages** — the admin picks one for the whole server in Settings → General → Language. It changes the player screens, the admin menu and the messages. See [Languages](./installation#languages).

#### ⚡ Built for Big Servers

* Nothing runs while nobody uses it: no loops waiting in the background.
* Settings are kept in memory; every claim is checked on the server and written so it can never be claimed twice.

---

## More

* [Installation](./installation)
* [Commands](./commands)
* [Integrations](./integrations)
* [Common Errors](./common-errors)
