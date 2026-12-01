---
title: QB Management Common Errors & FAQ | FWB Studio Docs
description: Troubleshoot QB Management on FiveM QBCore - folder name, ACE access, fwb_interact, banking, Old and New QBCore money, job source, old boss menu spots, money wash and logging.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
  <a class="fwb-product-hero__buy" href="./installation">Install</a>
</div>

# QB Management — Common Errors & FAQ

## The console says "Not started"

::: danger Cause
The folder is not named exactly `qb-management`, qb-core is not on the server, or the server runs `qbx_core` or `es_extended`.
:::

::: tip Solution
Name the folder `qb-management` and run it on QBCore. The console line says which of the three it is. On Qbox use `qbx_management`, on ESX use `esx_society`.
:::

## The admin command says I have no access

::: danger Cause
Your license does not have the ACE `qb-management.admin` (or the ACE set in **Settings**).
:::

::: tip Solution
Run `/qb-management`, press **Copy** on the **Admin access needed** card, paste the line in `server.cfg` on its own line and restart (or run it in the live console):

```cfg
add_ace identifier.license:YOUR_LICENSE qb-management.admin allow
```

The ACE only protects the admin tablet. Boss access comes from the player's QBCore job or gang and its boss rank.
:::

## "fwb_interact is not running: management points cannot be used"

::: danger Cause
Neither `fwb_interact` nor `cr_interact` is started.
:::

::: tip Solution
Install `fwb_interact` and `ensure` it before `qb-management`. Press E or Target is set in fwb_interact. The points are added again by themselves when fwb_interact starts.
:::

## The tablet asks "Which jobs can this menu change?"

That is the one-time **Job source** setup. Pick **Every job and gang** or **Only the ones made here**; the other tabs unlock after that. You can change it later in **Settings** → **Jobs**. See [Job source](./configuration#job-source).

## A job says "Read-only here. Edit it in qb-core/shared/jobs.lua"

The job source is **Only the ones made here**, and this job comes from the Lua file. Change it in the file, or switch the job source to **Every job and gang**. Hiring, firing, money and access points still work on read-only jobs.

## My old boss menu spots are missing

::: danger Cause
`old_config/config.lua` was not replaced with your old qb-management `config.lua` before the first start, or the job has no boss rank.
:::

::: tip Solution
Copy your old `config.lua` into `old_config/` unchanged, then open **Settings** → **Jobs** → **Import old spots**. Spots at `0, 0, 0`, unknown jobs or gangs and jobs without a boss rank are skipped; the console lists them.
:::

## Police, ambulance, cardealer or mechanic got points I didn't place

The shipped `old_config/config.lua` holds the original qb-management default spots, and they were imported on the first start. Delete the points you don't want in **Jobs** → job → **Access points**.

## "No society banking provider is available"

::: danger Cause
New QBCore is used but no supported bank is running, or the selected bank is stopped.
:::

::: tip Solution
Start your bank (for example `qb-banking`) before `qb-management` and pick it, or **Auto**, in **Bridge** → **Society Banking**. If your server keeps society money in the boss menu, choose **Old QBCore – money in boss menu** in **Settings** → **QBCore version**. While a bank is installed but stopped, money actions are blocked on purpose so money never ends up in two places.
:::

## Society balances look wrong after moving to New QBCore

Money from `management_funds` is moved to the bank once, when New QBCore is active. If the bank was still loading, the move is tried again later. A move that was cut off is reported in the console for review and is never paid twice.

## Money wash says there is not enough dirty money

Check **Settings** → **Money wash** → **Dirty money type** and the item or account name. The default is `markedbills` bags with their worth in metadata. Make sure **Bridge** → **Inventory** shows your inventory as running.

## Discord or FiveManage logs don't arrive

::: tip Solution
Pick the method in the admin **Logs** tab. For Discord, paste a valid webhook URL. For FiveManage, start and set up `fmsdk`. For custom logging, fill in `bridge/logging/custom/server.lua` and make `available()` return `true`.
:::

## Can I run the original qb-management too?

No. This package replaces it and must own the `qb-management` folder name.

## Need more help?

Join the [FWB Studio Discord](https://discord.gg/fwbstudio) and send the full server console error and the providers shown in **Bridge**.
