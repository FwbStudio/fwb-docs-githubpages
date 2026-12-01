---
title: QB Management Overview | FWB Studio Docs
description: QB Management features for FiveM QBCore servers - job and gang boss tablet, ranks and salaries, society banking, money wash, management points, logging, themes and qb-management compatibility.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
  <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/package/7848472" target="_blank" rel="noreferrer">Purchase on Tebex</a>
  <a class="fwb-product-hero__buy" href="./installation">Install</a>
</div>

# QB Management

**QB Management** is a complete redesign and drop-in replacement for the standard `qb-management` resource on QBCore. Job bosses and gang bosses get one tablet for their business, and server admins get a second tablet to manage every job, gang, rank, management point and setting. Scripts written for the original `qb-management`, `qb-bossmenu` and `qb-gangmenu` keep working.

![Boss tablet overview for Burger Shot with the business balance, number of employees, the boss's rank and a list of the management tools they may use](/images/management/01-boss-overview.png)

## Main features

- **Boss tablet** with Overview, Employees, Ranks & salaries, Business account, Money wash and Logs pages.
- **Gangs** get the same tablet as jobs: members, ranks, gang money, money wash, logs and management points. Gangs have no salaries.
- **Admin tablet** (`/qb-management`) to search, sort, create, rename and delete jobs, gangs and ranks, and to place management points.
- **Boss rank editing:** bosses can add and remove ranks below their own (on by default, switchable for the server and per job).
- **Job source choice:** the tablet may change every job and gang, or only the ones it created. `shared/jobs.lua` and `shared/gangs.lua` are never written.
- **Old boss menu spots** from your old `qb-management` config come over as management points on the first start.
- **Old QBCore or New QBCore:** society money in the boss menu (`management_funds`) or in a bank resource, with a one-time safe move to the bank.
- **Society banking** through the bridge: qb-banking, Renewed-Banking, okokBanking, fd_banking, qs-banking, tgg-banking, wasabi_banking, sd_banking, fsg_banking, ak47_banking, crm-banking, kartik-banking, or your own.
- **Money wash** queue with a fixed time or a time per amount, minimum and maximum amounts, an optional cut, and recovery after a restart.
- **Management points** in the world: sphere, existing map prop or placed prop, each with allowed ranks and allowed actions. Used through [fwb_interact](/resources/interact/).
- **Logging** to Discord, FiveManage or your own logger, with player IP data removed. Each business can add up to 10 private Discord webhooks.
- **Themes:** FwB (default), Dark Grey, White and Fluid Glass. The admin picks one theme for the whole server.
- **Built-in notify** at the right middle of the screen. fs_notify, QBCore notifications or ox_lib can be picked instead.
- **10 languages**, switched live from the tablet.
- **Server checked:** job, rank, point permission, distance, balance and rate limits are checked again on the server. Every money move is checked and can never run twice.
- **0.00 ms when idle:** no idle loops; everything reacts to QBCore events.

## Boss tablet pages

| Page | What bosses do there |
| --- | --- |
| Overview | Balance, number of employees, own rank and the tools this boss may use |
| Employees | Hire nearby players, change ranks, fire employees |
| Ranks & salaries | See every rank, change salaries and labels of lower ranks, add and remove ranks (when allowed) |
| Business account | Deposit, withdraw and see the transaction history |
| Money wash | Queue dirty money and follow pending washes |
| Logs | Add private Discord webhooks for the business and choose what each one receives |

Only the pages a boss is allowed to use are shown. A management point can limit which actions are available there.

## Ranks

- Bosses can add ranks with any priority up to their own. Their own rank always stays above the new one.
- Adding a rank on a priority that is already used moves that rank and every rank above it up by one. A warning lists every rank that moves (old → new) before anything changes. Employees move with their rank.
- Removing a rank moves its members down one rank. When it was the lowest rank, job members become unemployed and gang members leave the gang.
- A boss never removes their own rank or a rank above it.
- Limits: 100 ranks per job, priority up to 1000.

## Package

| Package | Resource folder | Framework | Version |
| --- | --- | --- | --- |
| **QB Management** | `qb-management` | QBCore | 1.1 |

**Languages:** English, Arabic, Dutch, French, German, Polish, Brazilian Portuguese, Russian, Spanish and Turkish.

::: warning Folder name matters
The folder must be named exactly `qb-management` and the server must run QBCore. Under any other name, or on a server that runs ESX or Qbox, the resource stays off and prints one line in the console that says why.
:::

## What stays in QBCore

Players, jobs and gangs stay in qb-core. Society money stays in your bank resource (or in `management_funds` on Old QBCore). The resource stores its own settings, management points, money-wash queue, business webhooks, job and gang changes made in the tablet, and its money-operation records in its own `qb_management_*` tables.

## Documentation

- [Installation](./installation)
- [Configuration](./configuration)
- [Commands](./commands)
- [Client exports](./exports/client)
- [Server exports](./exports/server)
- [Integrations and compatibility](./integrations)
- [Common errors](./common-errors)
