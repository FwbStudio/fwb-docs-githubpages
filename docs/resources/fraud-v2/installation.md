---
title: Fraud System v2 Installation | FWB Studio Docs
description: Install Fraud System v2 on FiveM — dependencies, items setup, and server.cfg.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
  <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/package/7426477" target="_blank" rel="noreferrer">Purchase on Tebex</a>
</div>

# Fraud System v2 — Installation

## Dependencies

| Resource | Required | Notes |
| --- | --- | --- |
| `fwb_interact` | Yes | [FWB Interact](/resources/interact/) is free. Players use the shops, buyers, ATMs and devices with it. |
| Framework | Yes | `es_extended`, `qb-core` or `qbx_core`. |
| Inventory | Optional | `ox_inventory`, `qs-inventory`, `qb-inventory` and others are found automatically, or your framework's own is used. |
| `fs_notify` | Optional | [FWB Notify](/resources/notify/) is used by itself when it runs. Without it, the script shows its own notifications. |

The server must run with **OneSync** on. There is no database to import.

Fraud v1 and v2 use the same item names: run only one of them.

## Items & inventory setup

Open `fwb_fraud_v2/INSTALL_ME_FIRST`:

* `items/` has the 24 items for `ox_inventory`, `qs-inventory`, `ak47_inventory` and `qb-core`. Copy the block for **your** inventory into its item list.
* `images/` has the pictures. Copy them into your inventory's picture folder.

<div class="fwb-items">
  <div class="fwb-item"><img src="/images/fraud-v2/items/fs_generator.png" alt="Generator" loading="lazy"><b>Generator</b><code>fs_generator</code></div>
  <div class="fwb-item"><img src="/images/fraud-v2/items/fs_laptop.png" alt="Laptop" loading="lazy"><b>Laptop</b><code>fs_laptop</code></div>
  <div class="fwb-item"><img src="/images/fraud-v2/items/fs_skimmer.png" alt="Card Skimmer" loading="lazy"><b>Card Skimmer</b><code>fs_skimmer</code></div>
  <div class="fwb-item"><img src="/images/fraud-v2/items/fs_printer.png" alt="Printer" loading="lazy"><b>Printer</b><code>fs_printer</code></div>
  <div class="fwb-item"><img src="/images/fraud-v2/items/fs_cardshark.png" alt="Card Shark" loading="lazy"><b>Card Shark</b><code>fs_cardshark</code></div>
  <div class="fwb-item"><img src="/images/fraud-v2/items/fs_clonejack.png" alt="Clone Jack" loading="lazy"><b>Clone Jack</b><code>fs_clonejack</code></div>
  <div class="fwb-item"><img src="/images/fraud-v2/items/fs_doppel.png" alt="Doppel" loading="lazy"><b>Doppel</b><code>fs_doppel</code></div>
  <div class="fwb-item"><img src="/images/fraud-v2/items/fs_contractphone.png" alt="Contract Phone" loading="lazy"><b>Contract Phone</b><code>fs_contractphone</code></div>
  <div class="fwb-item"><img src="/images/fraud-v2/items/fs_fraudtablet.png" alt="Fraud Tablet" loading="lazy"><b>Fraud Tablet</b><code>fs_fraudtablet</code></div>
  <div class="fwb-item"><img src="/images/fraud-v2/items/fs_nfccard.png" alt="NFC Card" loading="lazy"><b>NFC Card</b><code>fs_nfccard</code></div>
  <div class="fwb-item"><img src="/images/fraud-v2/items/fs_infousb.png" alt="Info USB" loading="lazy"><b>Info USB</b><code>fs_infousb</code></div>
  <div class="fwb-item"><img src="/images/fraud-v2/items/fs_clonnedcard.png" alt="Cloned Card" loading="lazy"><b>Cloned Card</b><code>fs_clonnedcard</code></div>
  <div class="fwb-item"><img src="/images/fraud-v2/items/fs_whiteslip.png" alt="White Slip" loading="lazy"><b>White Slip</b><code>fs_whiteslip</code></div>
  <div class="fwb-item"><img src="/images/fraud-v2/items/fs_stolencard.png" alt="Stolen Card" loading="lazy"><b>Stolen Card</b><code>fs_stolencard</code></div>
  <div class="fwb-item"><img src="/images/fraud-v2/items/fs_forgedcheque.png" alt="Forged Cheque" loading="lazy"><b>Forged Cheque</b><code>fs_forgedcheque</code></div>
  <div class="fwb-item"><img src="/images/fraud-v2/items/fs_cardstock.png" alt="Card Stock" loading="lazy"><b>Card Stock</b><code>fs_cardstock</code></div>
  <div class="fwb-item"><img src="/images/fraud-v2/items/fs_giftcard.png" alt="Gift Card" loading="lazy"><b>Gift Card</b><code>fs_giftcard</code></div>
  <div class="fwb-item"><img src="/images/fraud-v2/items/fs_clonnedgiftcard.png" alt="Cloned Gift Card" loading="lazy"><b>Cloned Gift Card</b><code>fs_clonnedgiftcard</code></div>
  <div class="fwb-item"><img src="/images/fraud-v2/items/fs_softslip.png" alt="Soft Slip" loading="lazy"><b>Soft Slip</b><code>fs_softslip</code></div>
  <div class="fwb-item"><img src="/images/fraud-v2/items/fs_lotteryticket.png" alt="Lottery Ticket" loading="lazy"><b>Lottery Ticket</b><code>fs_lotteryticket</code></div>
  <div class="fwb-item"><img src="/images/fraud-v2/items/fs_clonnedlotteryticket.png" alt="Cloned Lottery Ticket" loading="lazy"><b>Cloned Lottery Ticket</b><code>fs_clonnedlotteryticket</code></div>
  <div class="fwb-item"><img src="/images/fraud-v2/items/fs_blankcard.png" alt="Blank Card" loading="lazy"><b>Blank Card</b><code>fs_blankcard</code></div>
  <div class="fwb-item"><img src="/images/fraud-v2/items/fs_stoleninfoslip.png" alt="Stolen Info Slip" loading="lazy"><b>Stolen Info Slip</b><code>fs_stoleninfoslip</code></div>
  <div class="fwb-item"><img src="/images/fraud-v2/items/fs_clonnedsocialcard.png" alt="Cloned Social Card" loading="lazy"><b>Cloned Social Card</b><code>fs_clonnedsocialcard</code></div>
</div>

The generator needs a petrol can (`WEAPON_PETROLCAN`). If no shop on your server sells one, remove the `--` in front of the **Fuel Can** line of the electronics shop in `config/config.lua`.

## Install steps

1. Create a category folder named `[fs]` inside your server's `resources/` directory (`resources/[fs]/`).
2. Place `fwb_interact` and `fwb_fraud_v2` in it. **Don't rename the folders.**
3. Complete **Items & inventory setup** above.
4. Change `fwb_fraud_v2/config/config.lua` to your liking.
5. Add the folder to `server.cfg` **after** your framework and inventory:

```cfg
ensure es_extended        # or qb-core / qbx_core
ensure ox_inventory       # your inventory
ensure [fs]
```

6. Restart your server and check the server console for clean startup prints.

## Press E or Target

Type `/fwb_interact` to choose between Press E and Target for every script on your server. Fraud System has no setting of its own for this.

## Police alerts

The jobs that get an alert are in `config.policealert.jobs` (`police` and `sheriff`). They must match your framework's job names exactly. A supported dispatch script is found automatically; without one, the script shows its own alert.

## Upgrade from v2.5

1. Install `fwb_interact`.
2. Keep a copy of your `config/config.lua`, `locales/en.lua`, `client/unlocked.lua` and `server/unlocked.lua`.
3. Delete the old `fs_fraud` folder, put in the new `fwb_fraud_v2` one, then put those files back into it. They still work. Don't run both.
4. If your `server.cfg` starts `fs_fraud` by name, change it to `fwb_fraud_v2`.
5. If you had changed `Dispatch` in `client/unlocked.lua`, make that change in `server/unlocked.lua` instead. The alert is sent from the server now.
6. On QBCore and Qbox, set your dirty money item in `bridge/init.lua` (`Bridge.dirtyMoney`).
7. Restart the server.

The items stay the same.

## Files You Can Change

| File | What it is for |
| --- | --- |
| `config/config.lua` | Shops, prices, chances, fuel and items |
| `locales/en.lua` | All texts. For another language, copy it and set `Bridge.language` in `bridge/init.lua` |
| `bridge/themes.lua` | Colours: FwB, Dark Grey, White and Fluid Glass, or your own |
| `bridge/init.lua` | Which framework, inventory, notification, dispatch, HUD and progress bar to use, and your dirty money item |
| `bridge/progress/` | The progress bars you can choose. The script's own bar is the default |
| `client/unlocked.lua` | Minigames, where devices may be placed and the texts above them |
| `server/unlocked.lua` | The police alert, and where devices may be placed |
