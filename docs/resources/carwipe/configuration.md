---
title: Carwipe Configuration | FWB Studio Docs
description: Every setting of Carwipe v2.0 (fwb_carwipe) in the in-game admin menu for FiveM — wipe timer, smart wipe, unused vehicles, player cars, NPC traffic, vehicle types, zones, history and Discord.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
  <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/package/7426481" target="_blank" rel="noreferrer">Purchase on Tebex</a>
</div>

# Carwipe — Configuration

There is **no config file**. Type `/fwb_carwipe`, change what you want and press **Save**. It applies at once; no restart is needed.

| Page | What you set there |
| :--- | :--- |
| [Car wipe](#car-wipe) | When a wipe comes and what it removes |
| [Zones](#zones) | Places where nothing is removed, or with their own rules |
| [Protected](#protected) | Models and plates that are never removed |
| [History](#history) | What was removed, and the Discord message |
| [Commands](#commands) | The two commands and who may use them |
| [Settings](#settings) | Theme, language and the admin command |
| [Bridge](#bridge) | The framework, garage and notifications it works with |

---

## Car Wipe

**Wipe now** starts one by hand, with the countdown or at once without a message. During the countdown the button is **Stop**.

### When

| Setting | Default | What it does |
| :--- | :--- | :--- |
| **Automatic car wipe** | On, 60 min | The time between two wipes, 5 to 1440 minutes, counted from the last one |
| **Only when it is needed** | Off | The wipe waits until there are enough vehicles and players |
| **Vehicles, at least** | 200 | All vehicles on the server count, also NPC traffic |
| **Players, at least** | 0 | 0 means the number of players doesn't matter |
| **Tell owners about their cars** | On | A message and a marker on the map before the wipe, and a message afterwards where the car is |
| **Countdown** | 120 s | How long before the wipe players are told. 0 means no countdown |

### What

| Setting | Default | What it does |
| :--- | :--- | :--- |
| **What is removed** | Broken vehicles only | Or **All empty and NPC vehicles** |
| **Unused for** | 10 min | Only vehicles nobody used for this long. 0 means all of them |
| **Cars of players** | To the impound | Or **Back to the garage**, **Keep them where they are**, **Only remove them** |
| **Broken below** | 15 % | Engine health at which a vehicle counts as broken |

A vehicle with a player in it always stays.

::: tip NPC traffic
With **All empty and NPC vehicles**, NPC vehicles are removed with their drivers and don't wait for **Unused for**. Vehicles and NPCs that were created by a script, such as missions and jobs, are not treated as NPC traffic. The game fills the streets with new traffic by itself afterwards.
:::

::: warning Cars of players
If your garage can't do what you chose, the other one is used. If there is no known garage, or it refuses the car, the car **stays where it is**. Only **Only remove them** takes cars off the map without telling the garage.
:::

### Vehicle Types

Cars, motorcycles and bicycles, boats, planes and helicopters, and trailers can each have their own rule: like the general rule, broken only, all, or never.

**Which rule counts:** a safe zone and the protected list always come first, then **Never remove** for a type, then the rules of a zone, then the rule of the type, and last the general rule.

---

## Zones

A zone is made where you stand. Up to 300 zones are possible.

| Setting | What it does |
| :--- | :--- |
| **Name**, **Radius** | Admins can go up to 2000 m |
| **What happens in it** | **Nothing is removed**, or **Its own rules** |
| **Own wipe every** | Only with its own rules: a wipe just for this place. 0 means together with the normal one |
| **Show on the map** | Every player sees the circle |
| **Only for admins** | Players with the zone command can't remove it |

On the tab **Size and colour** you set the radius a new zone starts with, the biggest radius for players who are not admins, and how the circles look on the map.

---

## Protected

* **Models** — type the spawn name and press **Verify**. It has to exist on your server.
* **Plates** — a vehicle stays when its plate **starts** with one of these. `POLICE` also protects `POLICE12`.

---

## History

Every wipe with the time, who started it and how many vehicles went where. Click one to see its vehicles, or search a plate. Cars of players are always listed, of all others up to 500 for each wipe.

| Setting | Default | What it does |
| :--- | :--- | :--- |
| **Keep the history for** | 14 days | 0 means no history |
| **Message on Discord** | Off | After every wipe, with the plates of player cars. [Set your webhook](./integrations#discord) first |

---

## Commands

For each of the two [commands](./commands): its name, and who may use it. One match is enough.

| Setting | What to enter |
| :--- | :--- |
| **Jobs** | **Choose jobs** opens the jobs of your server with their grades |
| **Admin groups** | Groups of your framework, such as `admin` |
| **ACE permissions** | Permissions from your `server.cfg` |
| **Single players** | **Choose players** opens everyone who is online. For someone who is offline, type an identifier (`license:...`, `discord:...`) or a character id |

---

## Settings

| Setting | Default | What it does |
| :--- | :--- | :--- |
| **Theme** | FwB | FwB, Dark Grey, White or Fluid Glass |
| **Language** | English | For every player on the server |
| **Admin command** | `/fwb_carwipe` | Opens this menu |

English, Arabic, Dutch, French, German, Italian, Polish, Portuguese, Russian, Spanish and Turkish are included. To change a text, edit its file in `locale/` and restart the script. To add a language, copy `locale/en.lua`, change the code in `Locales['en']` and translate the texts on the right. Keep every `%s`.

To add a theme, copy a block in `bridge/themes.lua` and give it a new `id` and `label`.

---

## Bridge

The framework, garage and notifications the script works with. Leave them on **Automatic** to use the first supported one that runs. See [Integrations](./integrations).
