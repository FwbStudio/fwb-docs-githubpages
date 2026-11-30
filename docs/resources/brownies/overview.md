---
title: Brownies Overview | FWB Studio Docs
description: Brownies features — FiveM weed shop business (player-owned or automatic), boss and employee menus, growing, lab, hookah lounge with coal and hoses, dance poles, TVs, doors, plus rolling, smoking, edibles, vapes, bongs and effects.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
  <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/" target="_blank" rel="noreferrer">Purchase on Tebex</a>
</div>

# Brownies: Grow, Roll & Smoke

### 🌿 Weed Shop Business, Growing, Rolling & Smoking

Brownies is two resources sold together:

* **`fwb_brownies`** — the business: shop, staff, growing, lab, hookah lounge, dance poles, TVs and doors.
* **`fwb_rollsmoke`** — makes the items usable: open boxes, roll, smoke, eat, vape and use a portable bong, with effects.

There is **no config file to fill in**. Everything is set in game (`/fwb_brownies` and `/fwb_rollsmoke`) and saved in the database. The tables are created on first start.

Works on **ESX**, **QBCore** and **Qbox**, detected automatically.

| Package | |
| :--- | :--- |
| Folders | `fwb_brownies`, `fwb_rollsmoke` |
| Version | v1.0 |
| Frameworks | ESX, QBCore, Qbox |
| Inventories (both resources) | `ox_inventory`, `qb-inventory`, `ps-inventory`, `lj-inventory`, `qs-inventory`, `codem-inventory`, `ak47_inventory`, or your own in the `custom` bridge |
| Extra inventories (fwb_brownies only) | `core_inventory`, `origen_inventory`, `tgiann-inventory` |
| Items | 206 items with pictures, one install covers both resources |

---

## 🏪 The Business (`fwb_brownies`)

#### 👑 Ownership

Picked in the setup wizard. You can switch later by running the setup again.

| Mode | What it means |
| :--- | :--- |
| **Player-owned** (default) | The admin adds owners. Owners hire staff and run everything: register, stock, growing, lab, doors and the business money. |
| **Automatic** | No owner, no staff. Players buy at the shop by themselves, fill hookahs themselves and use the dance poles. Stock refills for free (every 30 minutes, up to 50 per item by default) and sale money goes to no account. |

#### 🛒 Shop & Register

* **Customer shop** — players open the shop at a shop spot and buy what is in stock.
* **Point of sale** — staff sell to a customer standing close, at the shop spot or a register spot.
* **Economy** — pick **Hard**, **Medium** or **Rich** and every shop price is set from it. Owners can set their own prices inside the limits the admin allows.

#### 💼 Boss & Employee Menus

* **Boss menu** — overview, shop items, business account, sales report, stock, order stock, plants, lab, hookah tables, dance poles, employees, roles, salaries, duty records, doors, activity log and business settings.
* **Employee menu** — my shift, orders, stock and order stock. Each employee only sees the pages their role allows.
* **Roles** — create roles with their own permissions, icon and salary.
* **Salaries** — paid manually, automatically or both (per duty time or per finished shift), from the business account, to bank or cash.
* **Duty** — staff clock in at a duty spot. Leaving the business zone clocks them out.

#### 📦 Stock, Order Stock & Stash

* **Stock** — one shared business stock, open at every stock spot.
* **Order stock** — staff order items in, paid from the business account.
* **Stash** — one shared employee stash (100 slots) at every stash spot. Items keep their data.

#### 🌱 Growing

* Grow spots in our own pots, or map plants swapped for them (scan an area to turn every weed plant inside into a grow spot).
* Staff take seeds, plant water and fertiliser at a **Growing items** spot.
* Seven growth stages, then a harvest of 1 to 10 by default. Growth time and items are set on the **Plants** page.

#### 🧪 Lab

* Lab stations where staff turn harvested weed into the flavour weed bags (and grabba) that `fwb_rollsmoke` rolls with.
* Recipes are edited in game on **Lab & recipes**.

#### 💨 Hookah Lounge

* Hookah tables with their own hookahs or bongs and seats.
* **Coal heaters** — players buy hookah coal at the shop, heat it at a heater, and put the hot coal on a hookah. A hookah only smokes while its coal burns.
* **Water** — a hookah needs water (hookah water from the shop, or the normal `water` item).
* **Hoses** — a seated player attaches a hose to a hookah and pays once for it. Staff set the price per hookah; several players can share one.
* The effects of a puff come from `fwb_rollsmoke`.

#### 💃 Dance Poles

* Players dance at a pole already in the map, one you place, or a marked spot for a pole that is part of the building.

#### 📺 TVs

* Anyone inside pastes a link at a TV and it plays for everyone near it, in sync.
* YouTube, Twitch, Kick, Vimeo, Dailymotion, Streamable and direct video links.
* Sound is built in. xSound and some 3D sound resources can be picked instead (see [Editable Files](./editable-files/client)).

#### 🚪 Doors

* The admin aims at a door and saves it: single, double, garage, sliding or double sliding.
* The boss picks which roles can open each door. Doors can lock again by themselves.

#### 🛠️ Admin Setup

* **Setup wizard** — opens the first time: business name, ownership, economy, framework & inventory, business parts and locations.
* **Business parts** — turn shop, register, stock, stash, plants, lab, hookah, poles and doors on or off.
* **Setup tools** — every spot is placed in game: place a prop, pick a prop that is already in the map, or mark a spot.
* **Clean up** — hide map props inside an area (for example, MLO clutter).
* **Default layout** — a shipped layout loads on first start. You can also save your own layout as the default.
* **Themes** — FwB, Dark Grey, White and Fluid Glass. The admin picks one for the whole server. Add your own in `bridge/themes.lua`.
* **Built-in notify and progress bar**, used by default. Others can be picked on the **Bridges** page.
* **9 languages** — English, German, French, Spanish, Portuguese (Brazil), Dutch, Polish, Turkish and Italian. The admin picks one for the whole server (brownies: **Settings → Language**, rollsmoke: **Command & access → Language**). Add your own in `locales/`.

---

## 🚬 Roll & Smoke (`fwb_rollsmoke`)

* **Open boxes** — a pack opens into its wraps, papers or pre-rolls.
* **Roll** — one wrap or paper plus one weed flavour makes one smoke (wraps, papers and grabba leaf).
* **Smoke** — blunts, joints and pre-rolls need a lighter. While smoking: left mouse to puff, right mouse to throw, **G** to give, **R** to switch mouth / hand.
* **Eat** — gummies, brownies and other edibles.
* **Vape** — fill a vape device with a flavour (or mix flavours), then take hits. The device keeps its charge.
* **Portable bong** — pack it with weed, then hit it with a lighter.
* **Lighters** — each spark spends one use (100 for a cheap lighter, 250 for a premium one).
* **Effects** — screen colours, camera, walk styles, boosts, body effects, status changes, world effects, hack visions and music. Puffs build up the dose.
* **Effect wizard** — sets every item's effects at once from **Light**, **Mixed** or **Powerful**, with extras. Each item can also be edited on its own timeline.
* **Effect timer HUD** — shows what is active and how long it lasts. The admin can turn it off, move it and set its opacity.
* **Admin tablet** (`/fwb_rollsmoke`) — tabs for Boxes, Wraps, Weed, Grabba, Smoke, Edible, Vapes, Vape Flavours, Bong and Tools, plus Bridge and Settings. Props in the hand are adjusted with a gizmo.
* **Same themes and built-ins** — the same four themes (picked by the admin for the whole server, list in its own `bridge/themes.lua`), and its own built-in notify and progress bar.

---

See [Installation](./installation), [Editable Files](./editable-files/server) and [Common Errors](./common-errors).
