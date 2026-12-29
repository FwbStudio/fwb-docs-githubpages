---
title: Fraud System v1 Installation | FWB Studio Docs
description: Install Fraud System v1 on FiveM — dependencies, items setup, and server.cfg.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
  <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/package/7426478" target="_blank" rel="noreferrer">Purchase on Tebex</a>
</div>

# Fraud System v1 — Installation

::: info Version 1.10 is coming soon
These pages describe v1.10, which is not out yet. The download is still v1.9, which needs `fs_bridge` and `ox_lib`. Using it now? See the [v1.9 pages](https://github.com/FwbStudio/fwb-docs-githubpages/tree/eff30b1/docs/resources/fraud-v1).
:::

## Dependencies

| Resource | Required | Notes |
| --- | --- | --- |
| `fwb_interact` | Yes | [FWB Interact](/resources/interact/) is free. Players use the shops and devices with it. |
| Framework | Yes | `es_extended`, `qb-core` or `qbx_core`. |
| Inventory | Optional | `ox_inventory`, `qs-inventory`, `qb-inventory` and others are found automatically, or your framework's own is used. |
| `fs_notify` | Optional | [FWB Notify](/resources/notify/) is used by itself when it runs. Without it, the script shows its own notifications. |

There is no database to import for the script itself. `fs_bridge` and `ox_lib` are **not** needed any more. Other scripts may still need them, so don't remove them just for this.


## Items & inventory setup

Open `fs_fraud_v1/Install_Me_First`:

* `items/` has the 10 items for `ox_inventory`, `qs-inventory`, `ak47_inventory` and `qb-core`. Copy the block for **your** inventory into its item list.
* `sql/` has the job for ESX (`esx-job.sql`) and QBCore (`qb-core.lua`). You only need it with `Config.JobOnly = true`.
* `imges/` has the pictures. Copy them into your inventory's picture folder.

The generator needs a petrol can (`WEAPON_PETROLCAN`). If no shop on your server sells one, remove the `--` in front of the **Fuel Can** line of shop `[1]` in `config/config.lua`.


## Install steps

1. Create a category folder named `[fs]` inside your server's `resources/` directory (`resources/[fs]/`).
2. Place `fwb_interact` and `fs_fraud_v1` in it. **Don't rename the folders.**
3. Complete **Items & inventory setup** above.
4. Change `fs_fraud_v1/config/config.lua` to your liking.
5. Add the folder to `server.cfg` **after** your framework and inventory:

```cfg
ensure es_extended        # or qb-core / qbx_core
ensure ox_inventory       # your inventory
ensure [fs]
```

6. Restart your server after completing configuration and installation, and check the server console for clean startup prints.

## Press E or Target

Type `/fwb_interact` to choose between Press E and Target for every script on your server. Fraud System has no setting of its own for this.

## Upgrade from v1.9

1. Install `fwb_interact`.
2. Keep a copy of your `config/config.lua`, `locales/language.lua`, `client/unlocked.lua` and `server/unlocked.lua`.
3. Replace the `fs_fraud_v1` folder with the new one, then put those files back. They still work.
4. On QBCore and Qbox, dirty money is set in `bridge/init.lua` now (`Bridge.dirtyMoney`), not in `fs_bridge`.
5. Restart the server.

The items stay the same.

## Files You Can Change

| File | What it is for |
| --- | --- |
| `config/config.lua` | Shops, prices, chances, fuel and items |
| `locales/language.lua` | All texts |
| `bridge/themes.lua` | Colours: FwB, Dark Grey, White and Fluid Glass, or your own |
| `bridge/init.lua` | Which framework, inventory, notification and dispatch to use (found automatically) and dirty money |
| `server/unlocked.lua` | The police alert |
| `client/unlocked.lua` | Notifications and the texts above devices |
