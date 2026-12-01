---
title: ESX Society Overview | FWB Studio Docs
description: ESX Society (FwB Management) features for FiveM ESX servers - boss tablet, employees, boss rank editing, society banking bridges, money washing, management points, themes, logging and 10 languages.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
  <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/package/7694521" target="_blank" rel="noreferrer">Purchase on Tebex</a>
  <a class="fwb-product-hero__buy" href="./installation">Install</a>
</div>

# ESX Society

**ESX Society** is the ESX package of FwB Management: a drop-in replacement for the standard `esx_society`. It keeps the original registration event, callbacks, money and garage events and the `OpenBossMenu` exports, and replaces the old menus with one tablet for bosses and admins.

![Boss tablet overview of Burger Shot: balance, workforce, the boss's rank and the management tools](/images/management/01-boss-overview.png)

## Package

| Package | Resource folder | Framework | Version |
| --- | --- | --- | --- |
| **ESX Society** | `esx_society` | ESX (`es_extended`) | 1.1 |

::: warning Folder name matters
The folder must be named exactly `esx_society`, and the server must run ESX. Under any other name, or on a QBCore / Qbox server, the resource stays off and prints one line in the console saying why. Do not run the original `esx_society` at the same time.
:::

Also available for QBCore (`qb-management`) and Qbox (`qbx_management`).

## Boss tablet

Bosses (ESX grade name `boss` or `owner`) open the tablet from a management point or from a job script. It has these pages:

| Page | What it does |
| --- | --- |
| **Overview** | Balance, number of employees, your rank and the tools you may use |
| **Employees** | Search staff, hire nearby players, promote, demote and remove |
| **Ranks & salaries** | Rename ranks, set salaries, add and remove ranks below your own |
| **Business account** | Deposit, withdraw and see recent transactions |
| **Money wash** | Queue dirty money and follow each wash until it is paid |
| **Logs** | Up to 10 Discord webhooks per business, each with its own event list |

A boss only sees the tools their rank and the management point allow.

## Boss rank editing

- Bosses may add and remove ranks **below their own**. This is on by default for the whole server (Settings > Boss menu) and can be set per job on the admin job page (server default / allowed / not allowed).
- A boss can never add a boss rank and never removes their own rank.
- Adding a rank on a priority that is already used first shows a warning with every rank that moves (old → new). After you confirm, that rank and every rank above it move up by one, and their employees move with them.
- Removing a rank moves its members down one rank. When it was the lowest rank they get the unemployed fallback job.
- Limits: 100 ranks per job, priority up to 1000.

![Ranks will move up warning listing Operations Director 2 to 3 and Supervisor 1 to 2](/images/management/05-ranks-move-up-warning.png)

## Admin tablet

Admins open it with `/esx_society` (ACE `esx_society.admin`). Tabs:

- **Jobs** – search, sort, create, rename and delete jobs; edit ranks and salaries; place management points; fire all employees of a job.
- **Bridge** – language, notify and society banking.
- **Logs** – the server's log provider (Discord, FiveManage or custom).
- **Settings** – command, ACE, fallback job, debug logs, boss rank editing, theme, money wash and placement defaults.

## Main features

- Every ESX job becomes a society at start, with a normal `society_<job>` account.
- Society money always goes through the selected banking bridge (esx_addonaccount by default, 9 other banks supported, plus a custom template).
- Every deposit and withdrawal is checked and can never run twice.
- Money wash with fixed or amount-based times, limits, an optional cut and recovery after a restart.
- Management points as a sphere, an existing map prop or a placed prop, each with allowed ranks and allowed actions. Used through `fwb_interact` (Press E or Target is chosen in fwb_interact).
- Four themes (FwB, Dark Grey, White, Fluid Glass); the admin picks one for the whole server.
- Built-in notify at the right middle of the screen; fs_notify, ESX notify or ox_lib can be picked instead.
- Logging to Discord, FiveManage or your own logger, without player IP data.
- Ten languages, switched live: English, Arabic, Dutch, French, German, Polish, Brazilian Portuguese, Russian, Spanish and Turkish.
- No idle loops: 0.00 ms when nobody uses it. Job, rank, point permission, distance, balance and rate limits are checked on the server.

## What stays in ESX

Jobs, grades and employees stay in the normal ESX tables. Society money stays in your banking resource. Society garage data stays in `esx_datastore`. ESX Society only stores its own settings, management points, money-wash queue, business webhooks and money-operation records.

This is not a stock or item-storage system. The `inventory` value passed when a society registers is only kept for compatibility.

## Documentation

- [Installation](./installation)
- [Configuration](./configuration)
- [Commands](./commands)
- [Client exports](./exports/client)
- [Server exports](./exports/server)
- [Integrations](./integrations)
- [Common errors](./common-errors)
