---
title: Fraud System v1 Installation | FWB Studio Docs
description: Install Fraud System v1 on FiveM — dependencies, items setup, and server.cfg.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
  <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/package/7426478" target="_blank" rel="noreferrer">Purchase on Tebex</a>
</div>

# Fraud System v1 — Installation

## Dependencies

| Resource | Required | Notes |
| --- | --- | --- |
| `fwb_interact` | Yes | [FWB Interact](/resources/interact/) is free. Players use the shops and devices with it. |
| Framework | Yes | `es_extended`, `qb-core` or `qbx_core`. |
| Inventory | Optional | `ox_inventory`, `qs-inventory`, `qb-inventory` and others are found automatically, or your framework's own is used. |
| `fs_notify` | Optional | [FWB Notify](/resources/notify/) is used by itself when it runs. Without it, the script shows its own notifications. |

There is no database to import for the script itself.

Players hear a running generator only with **OneSync** on. The generator that is silent when off needs game build **2060** or newer.


## Items & inventory setup

Open `fwb_fraud_v1/Install_Me_First`:

* `items/` has the 10 items for `ox_inventory`, `qs-inventory`, `ak47_inventory` and `qb-core`. Copy the block for **your** inventory into its item list.
* `sql/` has the job for ESX (`esx-job.sql`) and QBCore (`qb-core.lua`). You only need it with `Config.JobOnly = true`.
* `imges/` has the pictures. Copy them into your inventory's picture folder.

<div class="fwb-items">
  <div class="fwb-item"><img src="/images/fraud-v1/items/fs_generator.png" alt="Generator" loading="lazy"><b>Generator</b><code>fs_generator</code></div>
  <div class="fwb-item"><img src="/images/fraud-v1/items/fs_laptop.png" alt="Laptop" loading="lazy"><b>Laptop</b><code>fs_laptop</code></div>
  <div class="fwb-item"><img src="/images/fraud-v1/items/fs_skimmer.png" alt="Skimmer" loading="lazy"><b>Skimmer</b><code>fs_skimmer</code></div>
  <div class="fwb-item"><img src="/images/fraud-v1/items/fs_printer.png" alt="Printer" loading="lazy"><b>Printer</b><code>fs_printer</code></div>
  <div class="fwb-item"><img src="/images/fraud-v1/items/fs_blankcard.png" alt="Blank Card" loading="lazy"><b>Blank Card</b><code>fs_blankcard</code></div>
  <div class="fwb-item"><img src="/images/fraud-v1/items/fs_usb.png" alt="Info USB" loading="lazy"><b>Info USB</b><code>fs_usb</code></div>
  <div class="fwb-item"><img src="/images/fraud-v1/items/fs_clonnedcard.png" alt="Cloned Card" loading="lazy"><b>Cloned Card</b><code>fs_clonnedcard</code></div>
  <div class="fwb-item"><img src="/images/fraud-v1/items/fs_whiteslip.png" alt="White Slip" loading="lazy"><b>White Slip</b><code>fs_whiteslip</code></div>
  <div class="fwb-item"><img src="/images/fraud-v1/items/fs_stolencard.png" alt="Stolen Card" loading="lazy"><b>Stolen Card</b><code>fs_stolencard</code></div>
  <div class="fwb-item"><img src="/images/fraud-v1/items/fs_forgedcheque.png" alt="Forged Check" loading="lazy"><b>Forged Check</b><code>fs_forgedcheque</code></div>
</div>

The generator needs a petrol can (`WEAPON_PETROLCAN`). If no shop on your server sells one, remove the `--` in front of the **Fuel Can** line of shop `[1]` in `config/config.lua`.


## Install steps

1. Create a category folder named `[fs]` inside your server's `resources/` directory (`resources/[fs]/`).
2. Place `fwb_interact` and `fwb_fraud_v1` in it. **Don't rename the folders.**
3. Complete **Items & inventory setup** above.
4. Change `fwb_fraud_v1/config/config.lua` to your liking.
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
3. Delete the old `fs_fraud_v1` folder, put in the new `fwb_fraud_v1` one, then put those files back into it. They still work. Don't run both.
4. On QBCore and Qbox, set your dirty money item in `bridge/init.lua` (`Bridge.dirtyMoney`).
5. Restart the server.

The items stay the same.

## Files You Can Change

| File | What it is for |
| --- | --- |
| `config/config.lua` | Shops, prices, chances, fuel and items |
| `locales/language.lua` | All texts |
| `bridge/themes.lua` | Colours: FwB, Dark Grey, White and Fluid Glass, or your own |
| `bridge/init.lua` | Which framework, inventory, notification, dispatch, HUD and progress bar to use, and your dirty money item |
| `bridge/progress/` | The progress bars you can choose. The script's own bar is the default |
| `server/unlocked.lua` | The police alert |
| `client/unlocked.lua` | Notifications and the texts above devices |
