---
title: Fraud System v1 Overview | FWB Studio Docs
description: Fraud System v1 features and setup overview for FiveM. FiveM fraud script v1 ESX QBCore.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
  <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/package/7426478" target="_blank" rel="noreferrer">Purchase on Tebex</a>
</div>

# Fraud System v1

### 💳 Fraud System – Scam Your Way to the Top

Run a full underground fraud operation on your FiveM server with placeable gear, cloned cards, forged documents, and shady shops. Fraud System v1 is the classic FWB fraud stack — perfect for servers that want a proven criminal economy without the expanded v2 item set.

Works on **ESX**, **QBCore** and **Qbox**, detected automatically.

Supports **FiveM for GTAV Enhanced** as well as normal FiveM. If something does not work on Enhanced, contact us on [Discord](https://discord.gg/fwbstudio). If its props do not show there, press **Upgrade** on the script on the Assets page of your [Cfx.re Portal](https://portal.cfx.re/assets/granted-assets), then download it again.

#### ⚙️ Key Features

* **Placeable Equipment** — Set up laptops, printers, skimmers, and generators anywhere on the map.
* **Card Cloning & Forgery** — Clone cards, print slips, and forge cheques through multi-step RP.
* **Generator Power** — Fuel-based generators keep your scam setup running with configurable consumption.
* **Black-Market Shops** — Sell tools and buy stolen data from configurable NPC vendors.
* **Press E or Target** — Shops and devices are used through [FWB Interact](/resources/interact/), which decides between Press E and Target for your whole server.
* **Job Restrictions** — Optionally lock the entire system to a scammer job or gang role.

#### 💼 Perfect For:

* Criminal and scammer RP
* Underground economy servers
* Gang territories with illegal side hustles
* Servers wanting a lighter fraud footprint than v2
* Players who enjoy slow-burn, high-reward crime

💬 **All configs and locales included**.
📦 Easy to install. Drag, drop, and configure.
🧠 Built for immersive FiveM servers.

## Package

| Package | Resource Folder | Frameworks | Category |
| --- | --- | --- | --- |
| **Script Package v1.10** | `fwb_fraud_v1` | ESX, QBCore, Qbox | FiveM Script |

It also needs [`fwb_interact`](/resources/interact/), which is free.

## How It Works

1. Buy a generator, laptop, printer, skimmer and the materials at the three shops.
2. Use each device from your inventory to place it. The laptop and generator must stand within 7 metres of the skimmer and the printer.
3. Fill the generator with a petrol can (16 seconds) and start it.
4. **Cloned card:** put a blank card in the skimmer, then work on the laptop with an info USB. **Forged cheque:** put a white slip in the printer, then work on the laptop with a stolen card.
5. Win the minigame, wait for the bar to fill and take the result out of the machine.
6. **Cloned card:** choose **Insert card** at an ATM (it shows only while you have one), or type `/insertcc`. **Forged cheque:** type `/insertcc` at an ATM, or sell it to the banker.

Only the player who placed a device can use, move or pick it up. Placed devices are gone after a restart or when the player leaves, and are not given back.

## What's New in v1.10

* Shops, the banker, all devices and the ATMs are used through FWB Interact.
* The server decides every item, price and payout, and keeps the generator's fuel.
* The generator can be heard by everyone nearby while it runs, and is silent when it is off.
* The script has its own notifications, progress bar, key hints and shop menu, with four themes.
* `config/config.lua` is the same as in v1.9.

## Documentation

- [Installation](./installation) — dependencies, items, and setup
- [Configuration](./configuration)
- [Common Errors](./common-errors)
