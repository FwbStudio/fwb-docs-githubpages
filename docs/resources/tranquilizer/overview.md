---
title: FS Tranquilizer Overview, FiveM Medical Script | FWB Studio Docs
description: FS Tranquilizer features for FiveM. Hospital treatment with injection, operation and recovery beds. Works with ESX, QBCore, Qbox and popular ambulance scripts.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
  <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/package/7444827" target="_blank" rel="noreferrer">Purchase on Tebex</a>
</div>

# Tranquilizer

**FS Tranquilizer** is a FiveM medical script for roleplay servers that want more than an instant revive. A dead player gets an injection, goes into surgery at the hospital, and wakes up in a recovery bed. It works next to your ambulance or EMS script on **ESX**, **QBCore** and **Qbox**.

---

## How it works

1. **Injection** — target a dead player and choose **Use Injection**. You need a Tranquilizer Kit.
2. **Operation** — the patient is moved to an operation bed at the closest hospital with a free bed, with doctor NPCs around them.
3. **Recovery** — the patient rests in a recovery bed until the timer ends, then can move again.

If all beds are full, the patient waits in the hospital queue until one is free.

::: info Who can be injected
The player must be fully dead. A player in last stand can't be injected.
:::

---

## Key features

* **In-game admin menu** — change timers, the item, hospitals, beds and permissions with `/fs_tranquilizer`, without a restart.
* **Two hospitals included** — Pillbox Hill Hospital and Ocean's Hospital are set up as examples.
* **Your own hospitals** — add a hospital or MLO with operation beds, recovery beds and doctor NPCs.
* **Bed detection** — comes with a list of GTA, Gabz and G&N bed props.
* **Treatment is saved** — reconnecting or a server restart does not end it early. The patient goes back into treatment for the time that is left.
* **Patient overlay** — shows the stage, hospital and time left. It can be moved, resized and made see-through.
* **Medical bulletin** — a breaking news headline tells the server who is under care.
* **Six languages** — English, Arabic, German, Spanish, French and Portuguese.

---

## Supported ambulance scripts

The script finds your ambulance script by itself, or you pick it in the menu.

| Ambulance script | Resource |
| :--- | :--- |
| ESX Ambulance Job | `esx_ambulancejob` |
| QB Ambulance Job | `qb-ambulancejob` |
| Wasabi Ambulance v1 and v2 | `wasabi_ambulance` |
| AK47 Ambulance Job | `ak47_ambulancejob` |
| TK Ambulance Job | `tk_ambulancejob` |
| P Ambulance Job | `p_ambulancejob` |
| No ambulance script | Built-in death check |

Using another one? Add it in `bridge/ambulance/custom`. That folder is open.

---

## Package

| Package | Resource Folder | Frameworks | Category |
| :--- | :--- | :--- | :--- |
| **Script Package** | `fs_tranquilizer` | ESX, QBCore, Qbox | FiveM Script |

---

## Documentation

- [Installation](./installation) — requirements, item, permission and server.cfg
- [Configuration](./configuration) — every setting in the admin menu
- [Commands](./commands) — the admin command
- [Client exports](./exports/client) and [Server exports](./exports/server) — for developers
- [Common Errors](./common-errors) — fixes for common problems
