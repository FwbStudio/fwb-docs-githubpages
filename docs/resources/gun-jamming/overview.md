---
title: Gun Jamming Overview | FWB Studio Docs
description: Gun Jamming v2.0 features — jam and unjam chance per weapon, add-on guns, rain, water and overheating, and an in-game admin menu for FiveM servers on ESX, QBCore and Qbox.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
  <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/package/7426484" target="_blank" rel="noreferrer">Purchase on Tebex</a>
</div>

# Gun Jamming

### 🔫 Gun Jamming – When Firepower Fails

A gun can jam with every bullet. The trigger is then dead until the player presses a key and clears it. You choose which guns can jam and how often.

There is **no config file**. Everything is set in game with `/fwb_gunjamming` and saved in the database, which creates its table on first start.

Works on **ESX**, **QBCore** and **Qbox**, detected automatically.

Supports **FiveM for GTAV Enhanced** as well as normal FiveM. If something does not work on Enhanced, contact us on [Discord](https://discord.gg/fwbstudio).

| Package | |
| :--- | :--- |
| Folder | `fwb_gunjamming` (`fs_gunjamming` before v2.0) |
| Version | v2.1 |
| Frameworks | ESX, QBCore, Qbox |
| Admin command | `/fwb_gunjamming` (can be renamed) |
| Key to clear a jam | `E` (can be changed) |
| Needs | `oxmysql` |
| Languages | 11 included; add your own in `locale/` ([Languages](./configuration#language)) |

Coming from v1? See [Upgrade from v1](./upgrade).

---

#### 🎯 Weapons

* **Each gun has its own chances** — how often it jams, and how often clearing it works.
* **Only the guns you choose** — a gun that is not in the list never jams. It starts with the Pistol and the Combat Pistol.
* **Add-on guns** — add them by spawn name. **Verify** checks that the gun exists on your server.

#### 🌧️ Causes

* **Rain, water and overheating** — a gun jams twice as often while it rains, after swimming, or after many bullets without a break. Each one can be turned off.

#### ✋ Clearing a Jam

* **One key** — the player presses `E` and can keep walking while the gun is cleared.
* **Accidental fire** — the gun can go off while it is cleared, with its own sound. It hits nobody and uses no bullet.
* **Small game** — optional. Players press the key at the right moment first.

#### 🛠️ Admin

* **In-game menu** — changes apply at once for everyone.
* **Jobs whose guns never jam** — for example the police, also for certain grades only.
* **4 themes** for the menu and the key hints.

#### 🔓 Open Files

* The `bridge/` folder (frameworks, themes, animation and sounds) and the `locale/` folder. See [Customize](./configuration#open-files).
* [Exports and events](./exports/client) for your own scripts.

---

## How It Works

1. The player shoots a gun that is in your [Weapons](./configuration#weapons) list.
2. Every bullet can jam it, by the gun's own **jam chance**. The player hears a click and the trigger stops working.
3. The key hint **Clear the jam** shows on the screen. If rain, water or overheating was there, it also says so, for example **Jammed due to rain**. The player presses `E`.
4. The animation plays while the bar fills. By default it takes 1.5 seconds.
5. The gun works again, or stays jammed if the **unjam chance** failed. Then the player tries again.

A player who puts the gun away or falls down halfway has to start again. The jam stays with that type of gun until it is cleared or the player leaves the server.

---

## More

* [Installation](./installation)
* [Upgrade from v1](./upgrade)
* [Configuration](./configuration)
* [Exports and events](./exports/client)
* [Common Errors](./common-errors)
