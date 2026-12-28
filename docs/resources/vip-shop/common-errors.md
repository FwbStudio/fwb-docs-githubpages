---
title: VIP Shop Common Errors | FWB Studio Docs
description: FWB VIP Shop troubleshooting for FiveM — missing Tebex key, purchases that don't arrive, hidden packages, Royal Pass not showing, Discord roles and vehicles.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
</div>

# VIP Shop — Common Errors

The server console names most setup problems. Look there first.

---

## Setup

| Symptom | Cause | Fix |
| :--- | :--- | :--- |
| Console says the resource must be named `fwb_vipshop` | The folder was renamed. | Rename it back, use that name in `server.cfg` and restart. |
| Console says "No framework found" | No supported framework is running. | Start `es_extended`, `qb-core` or `qbx_core` before `fwb_vipshop`. |
| The shop doesn't start and the console names `fwb_interact` | [FWB Interact](/resources/interact/) is missing. | Install it and start it before `fwb_vipshop`. |
| `/fwb_vipshop` shows "Permission denied" | You don't have the `fwb_vipshop.admin` ACE. | Copy the line on that screen into `server.cfg` and restart the server. |
| "Pick your character first" | No character is loaded yet. | Open the shop after you spawn. |
| `/vipshop` does nothing | It was renamed or turned off. | Check **Settings → Opening**. |
| The shortcut key does nothing | It is turned off, the player picked another key, or another script uses the same key. | Check **Settings → Opening**, and the player's **Settings → Key Bindings → FiveM**. |
| Nothing happens at a shop point | `fwb_interact` isn't running. | Start it. The console also warns when it stops. |

## Tebex

| Symptom | Cause | Fix |
| :--- | :--- | :--- |
| "There is no Tebex secret key in server.cfg yet" | The key is missing, or another script has the only right to read it. | Add `sv_tebexSecret`. If it is there, add `fwb_vipshop_tebexSecret` too. See [Secrets](./installation#secrets-in-server-cfg). |
| "Tebex does not accept the secret key" | The key is wrong or was replaced. | Copy it again from Tebex, restart the server and [test it](./tebex#test-tebex). |
| "Tebex did not answer as expected" | Tebex is slow or down. | Wait a minute and press **Test Tebex** again. |
| "Your store has no packages yet" | There is nothing the shop can sell on Tebex. | [Make packages on Tebex](./tebex#make-packages-on-tebex), then test again. |
| Players don't see a package | It is hidden, not on Tebex, has no reward, or is a coin pack without coins. | Open edit mode: the package's card says why. |
| "Link your Cfx.re account" at checkout | The player has no Cfx.re account linked in FiveM. | They link it in FiveM's settings and join again. |
| A payment didn't arrive | It was made with another Cfx.re account, before the shop was connected, or Tebex hasn't confirmed it. | Use [Redeem](./tebex#redeem-a-purchase) and look at **Purchases**. |
| A player gets something twice | The package has a reward in the shop **and** commands on Tebex. | [Keep one of the two](./tebex#what-the-player-gets). |
| **Get packages** leaves out a package | You deleted it, or its category, in the shop before. | [Add it again](./tebex#take-packages-out-of-the-shop) with **Add package**. |
| "Tebex can not sell this together with the rest" | Tebex doesn't allow that package in a shared cart. | The player buys it on its own. |

## Rewards

| Symptom | Cause | Fix |
| :--- | :--- | :--- |
| "This does not fit in your inventory" | The inventory is full, or the item doesn't exist there. | Make room and claim again. If it keeps failing, check the item's name. |
| "Your game does not know this spawn name" | The spawn name is wrong, or the car's resource isn't running. | Check the spawn name in the car's `vehicles.meta`. |
| A bought vehicle isn't in the garage | Your garage script uses other garage names. | Type your garage's name in the package. See [Vehicles](./shop#vehicles). |
| Players don't see the Daily Reward | It is off or has no rewards. | Add a reward and turn it on. See [Daily Reward](./shop#daily-reward). |
| The player has no keys for a bought vehicle | The shop doesn't give keys. | Take it out of the garage: your garage or key script gives them. See [Vehicles](./shop#vehicles). |
| "Sold out" on a coin package | Its stock is used up. | Type a new number in **How many are left**, or empty it for no limit. See [Limited stock](./shop#limited-stock). |
| An item shows a default picture | Its picture isn't in your inventory's image folder. | Fill in **Picture** in the package. |
| Your own picture or logo doesn't show | The file is in another folder, the name is spelled differently, or the script wasn't restarted. | Check the folder and the capitals, then type `refresh` and `ensure fwb_vipshop` in the server console. See [Pictures and Logo](./configuration#pictures-and-logo). |

## Royal Pass

| Symptom | Cause | Fix |
| :--- | :--- | :--- |
| Players don't see the Royal Pass | It is closed or has no tiers. | Add a tier and switch it to **Open to players**. |
| No XP for driving | OneSync is off, the player isn't the driver, or it is an aircraft. | Turn on OneSync. Cars, bikes and boats count. |
| XP stops during the day | The daily limit is reached. | Change it in **Season settings**; 0 means no limit. |
| "The complete pass has to cost more than premium" | Its price is the same or lower. | Set a higher price. |

## Discord

| Symptom | Cause | Fix |
| :--- | :--- | :--- |
| "Discord does not accept the token" | The token is wrong or was reset. | Copy a new one from the bot's page and restart the server. |
| A role can't be picked | It is above the bot's role, belongs to a bot, or gives staff rights. | Drag the bot's role above it. Staff roles are never given. |
| The player is told to open Discord | The Discord app wasn't open when FiveM started. | They open Discord, restart FiveM and press **Claim**. |
| No logs arrive in Discord | No webhook is saved, or the switch for it is off. | Open **Settings → Logs**, press **Send a test** and check the switches. See [Logs in Discord](./configuration#logs-in-discord). |
| "Discord no longer knows this webhook" | The webhook was deleted in Discord. | Make a new one, paste it in **Settings → Logs** and press **Save**. |
