---
title: Qbox Management Common Errors & FAQ | FWB Studio Docs
description: Fix common FwB Management problems on FiveM Qbox - folder name, admin ACE, fwb_interact, banking, gang money, old qbx_management spots, Job source and qbx:cleanPlayerGroups.
---

# Qbox Management — Common Errors & FAQ

## "Not started: this resource must be named …"

::: danger Cause
The folder is not named exactly `qbx_management`.
:::

::: tip Solution
Rename the folder to `qbx_management` and use that name in your `ensure` line.
:::

## "… is the Qbox copy, but this server runs es_extended" / "… but qbx_core is not on this server"

::: danger Cause
This package only runs on Qbox. It stays off when `qbx_core` is missing or when `es_extended` is on the server.
:::

::: tip Solution
Use the package for your framework: `esx_society` for ESX, `qb-management` for QBCore, `qbx_management` for Qbox.
:::

## The admin command says I have no access

::: danger Cause
Your identifier does not have the ACE `qbx_management.admin` (or the ACE set in Settings).
:::

::: tip Solution
Open `/qbx_management`, press **Copy** on the access card and paste the line into `server.cfg` on its own line. Restart the server, or run the line in the live console:

```cfg
add_ace identifier.license:YOUR_LICENSE qbx_management.admin allow
```

The ACE only protects the admin tablet. Boss access comes from the player's Qbox job or gang and its boss rank.
:::

## "fwb_interact is not running: management points cannot be used"

::: danger Cause
Neither `fwb_interact` nor `cr_interact` is started, so management points cannot be added.
:::

::: tip Solution
Install [fwb_interact](/resources/interact/) (free) and `ensure` it before `qbx_management`. If it starts later, every point is added again by itself.
:::

## Press E / Target is not the way I want

Press E or Target is set in fwb_interact, not in this resource. Change it there.

## Society money is not available

::: danger Cause
No banking resource is running, or the bank picked in **Bridge > Society Banking** is installed but stopped. Money actions are then blocked on purpose.
:::

::: tip Solution
Start your banking resource before `qbx_management`, or pick **Auto** or the bank you use. See [Banking](./integrations#banking).
:::

## Gang money does not work

Some banks have no gang accounts (Wasabi, SD, FSG, AK47, CRM and Kartik Banking). Use a bank that has them, such as Renewed-Banking, or add your own in `bridge/banking/`. See [Banking](./integrations#banking).

## Members of jobs made in the tablet are gone after a restart

::: danger Cause
`qbx_core`'s `qbx:cleanPlayerGroups` is on. It removes members of those jobs at start, before this resource adds the jobs.
:::

::: tip Solution
Turn `qbx:cleanPlayerGroups` off (its default).
:::

## My old boss menu spots did not come over

::: danger Cause
`old_config/server.lua` still holds the shipped defaults, the file was added after the first start, or spots were skipped.
:::

::: tip Solution
1. Copy the original `qbx_management` `config/server.lua` into `old_config/server.lua`, unchanged.
2. In the admin tablet open **Settings > Jobs > Import old spots**.
3. Check the console. Skipped spots are listed: "job or gang not found" (the job or gang does not exist) or "no boss rank" (give the job a boss rank). Spots at `0, 0, 0` and spots that already have a point within 1.5 m are left out.
4. "Could not read old_config/server.lua" means the file has a Lua error. Copy the original file again.
:::

## "This job comes from the Lua file. Edit it there."

::: danger Cause
Job source is set to **Only the ones made here**, so jobs and gangs from `qbx_core/shared/jobs.lua` and `gangs.lua` are read-only in the tablet.
:::

::: tip Solution
Edit that job in the Lua file, or set **Settings > Jobs > Job source** to **Every job and gang**. See [Job source](./configuration#job-source).
:::

## Will the tablet change my jobs.lua or gangs.lua?

No. Those files are never written. Tablet changes are stored in the database and added to `qbx_core` at every start.

## Where are my groups from the original qbx_management?

They are imported once from its `management_groups` table, the first time this resource has no saved groups. The console shows "Imported N group(s) from the original qbx_management."

## The admin tablet only shows "Which jobs can this menu change?"

That is the one-time Job source setup. Pick a choice and press **Continue**; the other tabs unlock.

## Players see the wrong theme

The admin picks one theme for everyone in **Settings > Appearance > Default theme**. Players have no theme switch.

## Discord or FiveManage logs do not arrive

::: danger Cause
The Discord webhook URL is missing, `fmsdk` is not running, or the custom bridge says it is not ready.
:::

::: tip Solution
Pick the method in the admin **Logs** tab. Add a valid Discord webhook, or start and set up `fmsdk`. For custom logging, fill in `bridge/logging/custom/server.lua` and make `available()` return `true`.
:::

## I see few lines in the console

Routine start-up and provider lines only show with **Settings > Debug logging** on. Warnings and errors always show.

## Can I run the original qbx_management too?

No. This resource replaces it and uses the same folder name.

## Need more help?

Join the [FWB Studio Discord](https://discord.gg/fwbstudio) and send the full console error and the providers you use.
