---
title: QB Management Installation | FWB Studio Docs
description: Install QB Management on a FiveM QBCore server - replace the original qb-management, keep your old boss menu spots with old_config, add fwb_interact, oxmysql and your banking resource.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
  <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/package/7848472" target="_blank" rel="noreferrer">Purchase on Tebex</a>
  <a class="fwb-product-hero__buy" href="./configuration">Configure</a>
</div>

# QB Management — Installation

QB Management replaces the original `qb-management` resource. It keeps the same resource name, so scripts that call `qb-management` exports or the `qb-bossmenu` / `qb-gangmenu` events keep working.

## Dependencies

| Resource | Required | Purpose |
| --- | --- | --- |
| `oxmysql` | Yes | Database access, table setup and transactions |
| `qb-core` | Yes | Players, jobs, gangs and money |
| A banking resource | New QBCore only | Society money on New QBCore (qb-banking, Renewed-Banking …). Old QBCore keeps it in the boss menu (`management_funds`), which is still supported |
| `fwb_interact` | For management points | Management points in the world (Press E or Target). `cr_interact` works too |
| An inventory | For item money wash | Reads and takes dirty-money items such as `markedbills`. qb-inventory and many others are supported |
| `fs_notify` or `ox_lib` | Optional | Other notifications. The built-in notify is the default |
| `fmsdk` | Only for FiveManage logs | Sends admin activity to FiveManage |

::: tip fwb_interact and targets
`fwb_interact` is a free FwB resource. Press E or Target for management points is chosen in fwb_interact itself, not in this script. fwb_interact can also replace `qb-target`, see the [Interact docs](/resources/interact/).
:::

If neither `fwb_interact` nor `cr_interact` is running, the console prints a warning and management points cannot be used. The tablets still open through the command, exports and events.

## Install steps

1. **Copy your old config first.** Open the original `qb-management` folder and copy its `config.lua`. In this package, replace `old_config/config.lua` with it, unchanged. This brings your old boss menu and gang menu spots over (see [Old boss menu spots](#old-boss-menu-spots)).
2. **Replace the original.** Delete the original `qb-management` folder and put this one in its place. The folder must be named exactly `qb-management`.
3. **Install fwb_interact** and start it before `qb-management`.
4. Start the resources in this order:

```cfg
ensure oxmysql
ensure qb-core
ensure qb-banking # or your banking resource
ensure fwb_interact
ensure qb-management
```

5. Give yourself access to the admin tablet:

```cfg
add_ace identifier.license:YOUR_LICENSE qb-management.admin allow
```

6. Restart the server, check for a clean start in the console, then run `/qb-management` in game.
7. On the first open, pick the **Job source** in the one-time setup (see [Job source](./configuration#job-source)).

::: info Don't know your license?
Run `/qb-management` without access. The tablet shows your own `add_ace` line with a **Copy** button.
:::

![Admin access needed card with the player's own add_ace line for server.cfg, a Copy button and three short steps](/images/management/16-admin-access.png)

## Old boss menu spots

The original `qb-management` kept its boss and gang menu spots in `Config.BossMenus` and `Config.GangMenus` inside `config.lua`. This package reads that file from `old_config/config.lua`:

- On the **first start**, every spot becomes a sphere management point that only the **boss ranks** of that job or gang can use.
- Spots at `0, 0, 0` (placeholders), jobs or gangs that do not exist, jobs without a boss rank, and spots that already have a point of that job within 1.5 m are skipped. The console says what was added and what was skipped.
- The file is only read, never run as part of the resource.
- Added the file later? Open the admin tablet → **Settings** → **Jobs** → **Import old spots**. Spots that are already there are skipped, so it is safe to press again.

::: warning The shipped file has the stock spots
`old_config/config.lua` ships with the original qb-management defaults (police, ambulance, cardealer and mechanic). If you do not replace it with your own file, those stock spots are added on the first start for the jobs that exist on your server. Delete any you do not want in **Jobs** → job → **Access points**.
:::

## Database

No SQL import is needed. On start the resource creates and updates its own tables (`qb_management_*`). The database user needs normal create and alter rights.

On Old QBCore the `management_funds` table of the original resource is used as is, with the same layout.

## Existing scripts

Scripts written for the original resource keep working without changes:

```lua
exports['qb-management']:AddMoney('mechanic', 500)
exports['qb-management']:GetGangAccount('ballas')
TriggerEvent('qb-bossmenu:client:OpenMenu')
```

See [Integrations](./integrations) for the full list.
