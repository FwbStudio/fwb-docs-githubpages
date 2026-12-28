---
title: VIP Shop & Royal Pass Overview | FWB Studio Docs
description: VIP Shop features — FiveM donator shop with Tebex checkout, VIP Coins, daily drops, a daily reward, a stash, a Royal Pass with premium and complete passes, Discord roles and an in-game editor for ESX, QBCore and Qbox.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
</div>

# VIP Shop & Royal Pass

### 💎 VIP Shop – Donator Shop, VIP Coins & Royal Pass

Players browse your shop in game, pay with your own coins or with real money on Tebex, and claim what they bought on the character they want. The **Royal Pass** gives them a season of rewards to unlock by playing and driving.

There is **no config file**. Everything is set in game with `/fwb_vipshop` and saved in the database, which creates its tables on first start. Only two secrets go in `server.cfg`: your Tebex key and, if you want Discord roles, your bot's token.

Works on **ESX**, **QBCore** and **Qbox**, detected automatically.

| Package | |
| :--- | :--- |
| Folder | `fwb_vipshop` |
| Version | v1.0 |
| Frameworks | ESX, QBCore, Qbox |
| Admin command | `/fwb_vipshop` |
| Player command | `/vipshop` (can be renamed or turned off) |
| Shortcut key | `F4` (can be changed or turned off) |
| Database | `oxmysql`, tables made on first start |
| Languages | 11 included, such as English, German, French, Spanish and Arabic; add your own in `locale/` ([Languages](./configuration#language)) |

---

#### 🛒 The Shop

* **Categories and subcategories** — a tab for each category, with its own icon, and smaller tabs at the top of its page if you want them.
* **VIP ranks as tall cards** — with their own color, a **Most popular** ribbon and a check mark for each perk.
* **Limited stock** — sell only so many of a coin package. Players see how many are left.
* **Two ways to pay** — packages for your coins, and packages for real money from your Tebex store. One cart holds both.
* **Tebex checkout** — opens in the player's own browser. What they paid for arrives by itself, also when they were offline.
* **Redeem** — a player can type the transaction ID from Tebex's email if a purchase did not arrive.
* **Rewards** — items, cash or bank money, and vehicles saved in the player's garage.
* **Search, newest packages and recently bought** — recent purchases show a number, never a player's name.

#### 🪙 VIP Coins

* Your shop's own currency, under any name you like.
* One balance per player, shared by all their characters.
* Sell packs of coins on Tebex, give them as Royal Pass rewards, or give them from [another script](./exports/server).

#### 🎁 Daily Drops

* Every player gets their own face-down cards each day. Each one hides a package with a discount that lasts until midnight.
* You pick the packages, their rarity and their discount.

#### 📦 Stash

* Bought things wait in the player's stash until they claim them. The character they are playing at that moment gets them.
* A full inventory loses nothing: the item stays in the stash.

#### 👑 Royal Pass

* A season of up to 200 tiers, each with a **free** reward, a **premium** reward or both.
* XP for playtime and for driving, each with its own daily limit.
* **Premium pass** — opens the premium rewards and gives more XP.
* **Complete pass** — also reaches every tier at once.

See [Royal Pass](./royal-pass).

#### 🎰 Daily Reward

* One free box a day for every player, with a random reward from your own list: items, cash, vehicles or coins.
* You set the rarity and the chance of each reward.

#### 💬 Discord Roles

* Your own bot gives a role for a package, a whole category or a paid pass. See [Discord Roles](./discord-roles).

#### 🛠️ Admin

* **Edit on the shop itself** — `/fwb_vipshop` opens the same shop your players see, with edit buttons on it.
* **Players** — give or take coins and XP, change someone's pass, or reset it.
* **Purchases** — who bought what, when, what they paid and which character got it.
* **Logs in Discord** — the same in a channel of yours, with a switch for each kind. See [Logs in Discord](./configuration#logs-in-discord).
* **10 color schemes**, or your own two colors.
* **Your own logo and pictures** — by link, or as files in one folder. See [Pictures and Logo](./configuration#pictures-and-logo).

#### 🔓 Open Files

* The `bridge/` folder (frameworks, inventories, notifications and color schemes) and the `locale/` folder. See [Integrations](./integrations).

---

## More

* [Installation](./installation)
* [Tebex Setup](./tebex)
* [Shop & Packages](./shop)
* [Royal Pass](./royal-pass)
* [Discord Roles](./discord-roles)
* [Configuration](./configuration)
* [Commands](./commands)
* [Exports](./exports/server)
* [Common Errors](./common-errors)
