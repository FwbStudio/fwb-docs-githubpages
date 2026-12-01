---
title: ESX Society Common Errors & FAQ | FWB Studio Docs
description: Fix common ESX Society (FwB Management) problems on FiveM ESX - resource not starting, admin ACE access, management points, society banking, job refresh, garage datastore, money wash and logging.
---

# ESX Society — Common Errors & FAQ

## The resource does not start ("Not started")

::: danger Cause
The console shows `[<name>] Not started: ...`. The folder is not named exactly `esx_society`, or the server does not run ESX, or it also runs `qb-core` / `qbx_core`.
:::

::: tip Solution
Rename the folder to `esx_society` and use it on an ESX server only. On QBCore use `qb-management`, on Qbox use `qbx_management`.
:::

## The admin command says I have no access

::: danger Cause
Your identifier does not have the ACE set in Settings (default `esx_society.admin`).
:::

::: tip Solution
Run `/esx_society`, press **Copy** on the card and paste the line into `server.cfg` on its own line, then restart (or run it in the live console):

```cfg
add_ace identifier.license:YOUR_LICENSE esx_society.admin allow
```

ACE only protects the admin tablet. Boss access comes from the player's ESX job and a grade named `boss` or `owner`.
:::

![Admin access needed card with the add_ace line and a Copy button](/images/management/16-admin-access.png)

## I changed the command or ACE and nothing happened

Restart `esx_society`. The new command and ACE are used after the restart.

## Management points do nothing

::: danger Cause
`fwb_interact` (or `cr_interact`) is not running. The console prints: `fwb_interact is not running: management points cannot be used.`
:::

::: tip Solution
Install the free [`fwb_interact`](/resources/interact/) and `ensure` it before `esx_society`. Press E or Target is set in fwb_interact.
:::

## The society balance is unavailable or stays at zero

::: danger Cause
The selected bank is not running, started too late, or the society account does not exist yet.
:::

::: tip Solution
Check **Bridge > Society Banking**. With esx_addonaccount, start it before `esx_society` and make sure its SQL is installed; each job uses `society_<job>`. If a bank is picked by hand but stopped, money actions are blocked on purpose; start it or pick another one. When the bank starts later, the accounts are set up again on their own.
:::

## Creating a job fails: ESX job refresh is unavailable

Your ESX has neither `ESX.RefreshJob()` nor `ESX.RefreshJobs()`. Add the handler from [Manual refresh compatibility](./installation#manual-refresh-compatibility), or update ESX.

## A player's new grade resets, or money and job changes for online players fail

::: danger Cause
The database user could not install the `esx_society_guard_player_state` trigger. The console shows `Player-state revision guard is unavailable.` Money and job changes for online players are then blocked.
:::

::: tip Solution
Give the database user `TRIGGER` permission and restart.
:::

## A boss cannot add or remove ranks

- Boss rank editing may be off: **Settings > Boss menu** (server) or the **Boss ranks** choice on the admin job page.
- Bosses can only add ranks below their own and never add a boss rank.
- A job can have at most 100 ranks, priority up to 1000.
- Removing a rank with people on it also needs the fire / manage employee permission.

## Garage callbacks return no vehicles

::: danger Cause
`esx_datastore` is missing, started too late, or the society's datastore does not exist.
:::

::: tip Solution
Start `esx_datastore` before the job script and `esx_society`, and register the society with the right datastore name, normally `society_<job>`.
:::

## Discord or FiveManage logs do not arrive

::: danger Cause
The provider is not set up: no Discord webhook, `fmsdk` not running, or the custom bridge says it is not available.
:::

::: tip Solution
Pick the provider in the admin **Logs** tab. Add a valid Discord webhook, or start and set up `fmsdk`. For custom logging, fill in `bridge/logging/custom/server.lua` and make `available()` return `true`.
:::

## A money wash is stuck "for operator review"

If the server stopped in the middle of a payout and the result cannot be proven, the wash is not paid automatically, so it can never be paid twice. The console names the wash IDs. Check them in the database before doing anything by hand.

## Can I run the original esx_society too?

No. This resource replaces it and needs the `esx_society` name.

## Does it manage society stock or items?

No. The `inventory` value of a society registration is only kept for compatibility. Use a stock or storage script for items.

## Need more help?

Join the [FWB Studio Discord](https://discord.gg/fwbstudio) and send the full console error, your ESX version and the providers picked in the Bridge tab.
