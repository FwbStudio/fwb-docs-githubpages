---
title: Qbox Management Overview | FWB Studio Docs
description: Features of FwB Management for FiveM Qbox (qbx_management replacement), with job and gang boss tablets, ranks, salaries, society money, money wash, management points, logging, themes and ten languages.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
  <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/package/7848474" target="_blank" rel="noreferrer">Purchase on Tebex</a>
  <a class="fwb-product-hero__buy" href="./installation">Install</a>
</div>

# Qbox Management

**Qbox Management** is a complete redesign and drop-in replacement for `qbx_management`. Job and gang bosses get one tablet for their staff, ranks, money, money wash and logs. Server admins get a second tablet for every job and gang, the providers and the settings. Players, jobs and gangs stay in `qbx_core`; society money stays in your banking resource.

![Boss tablet Overview page with the business balance, workforce, the boss's own rank and the management tools](/images/management/01-boss-overview.png)

## Main features

- **Boss tablet** with the pages Overview, Employees, Ranks & salaries, Business account, Money wash and Logs.
- **Gangs** get the same pages as jobs: members, ranks, gang money, money wash, logs and management points. Gangs have no salaries.
- **Admin tablet** (Jobs, Bridge, Logs, Settings): search, sort, create, rename and remove jobs, gangs and ranks, set labels and salaries, and place management points.
- **Boss rank editing**: bosses can add and remove ranks below their own (on by default, switchable for the server and per job).
- **Job source** choice: the tablet may change every job and gang, or only the ones made in it. `qbx_core/shared/jobs.lua` and `gangs.lua` are never written.
- **Moving from the original**: groups saved by the original `qbx_management` are imported once, its boss and gang menu spots come over from `old_config/server.lua`, and its exports and open events keep working.
- **Society money** through your banking resource (Renewed-Banking by default). Every deposit and withdrawal is checked by reading the balance again and can never run twice.
- **Money wash queue**: fixed or amount-based times, limits, an optional processing cut, and recovery after a restart.
- **Management points**: sphere, existing-prop or placed-prop terminals with per-rank and per-action permissions, used through [fwb_interact](/resources/interact/).
- **Logging** to Discord, FiveManage or your own logger, without player IP data. Bosses can add up to 10 private Discord webhooks per business.
- **Themes**: FwB (default), Dark Grey, White and Fluid Glass. The admin picks one theme for the whole server.
- **Built-in notify** at the right middle of the screen; fs_notify, Qbox notifications or ox_lib can be picked instead.
- **Ten languages**, switched live from the tablet.
- **0.00 ms when idle**: no idle loops, everything reacts to Qbox events.

## Package

| Package | Resource folder | Version | Framework |
| --- | --- | --- | --- |
| **Qbox Management** | `qbx_management` | 1.1 | Qbox (`qbx_core`) |

FwB Management is also available for ESX (`esx_society`) and QBCore (`qb-management`).

::: warning Folder name matters
The folder must be named exactly `qbx_management` and the server must run `qbx_core`. Under any other name, or when `es_extended` is on the server, the resource stays off and prints one console line saying why.
:::

**Languages:** English, Arabic, Dutch, French, German, Polish, Brazilian Portuguese, Russian, Spanish and Turkish.

## Boss tablet

A boss opens the tablet at a management point, or through any script that opens the boss or gang menu (see [Integrations](./integrations)). Each page only shows the actions that player's rank and the point allow.

| Page | What it does |
| --- | --- |
| Overview | Balance, staff count, your rank and the tools you can use |
| Employees | Hire nearby players, promote, demote and remove staff or members |
| Ranks & salaries | Rank labels and salaries; add and remove ranks below your own |
| Business account | Deposit, withdraw and see recent transactions |
| Money wash | Queue dirty money and follow each wash until it is paid |
| Logs | Private Discord webhooks for this business |

### Ranks

- Bosses may add and remove ranks **below their own**. A boss never removes their own rank.
- Adding a rank on a priority that is already used moves that rank and every rank above it up by one, after a warning that lists each rank old → new. Employees move with their rank.
- Removing a rank moves its members down one rank. When it was the lowest rank, they become unemployed (jobs) or get no gang (gangs).
- Limits: 100 ranks per job, priority up to 1000.

![Ranks will move up warning listing each rank that moves one priority up, with the boss's own rank marked](/images/management/05-ranks-move-up-warning.png)

## Qbox stays in charge

- Players are identified by `citizenid`. Hiring, firing and rank changes use `qbx_core`'s own functions, which save online and offline players.
- Qbox players can hold more than one job and gang. A member shows in every job they hold, not only their primary one. Firing removes the player from that job.
- Jobs and gangs made or changed in the tablet are added to `qbx_core` at every start and kept in the database.

## Documentation

- [Installation](./installation)
- [Configuration](./configuration)
- [Commands](./commands)
- [Client exports](./exports/client)
- [Server exports](./exports/server)
- [Integrations and compatibility](./integrations)
- [Common errors](./common-errors)
