---
title: VIP Shop & Royal Pass Installation | FWB Studio Docs
description: Install FWB VIP Shop on FiveM — dependencies, server.cfg order, the fwb_vipshop.admin ACE, the Tebex secret key and the Discord bot token for ESX, QBCore and Qbox.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
</div>

# VIP Shop — Installation

## Dependencies

| Resource | Required | Notes |
| :--- | :--- | :--- |
| `oxmysql` | Yes | The database. Tables are created on first start; there is nothing to import. |
| Framework | Yes | `es_extended`, `qb-core` or `qbx_core`. |
| `fwb_interact` | Yes | [FWB Interact](/resources/interact/) is free. Players use it to open the shop at a shop point. |
| OneSync | For driving XP | The server measures how far players drive. |
| Tebex store | Optional | For packages that cost real money. Without it, you can still sell for coins. |
| Discord bot | Optional | For [Discord roles](./discord-roles). |
| Inventory | Optional | 12 inventories are supported, or your framework's own. See [Integrations](./integrations). |
| `fs_notify` | Optional | [FWB Notify](/resources/notify/) is used by itself when it runs. Without it, the shop shows its own notifications. |

---

## Install Steps

1. Put `fwb_vipshop` in your `resources` folder. **Don't rename the folder**: other scripts find it by this name.
2. Add it to `server.cfg` **after** `oxmysql`, your framework, your inventory and `fwb_interact`:

```cfg
ensure oxmysql
ensure es_extended        # or qb-core / qbx_core
ensure ox_inventory       # your inventory
ensure fwb_interact
ensure fwb_vipshop
```

3. Give yourself the admin menu:

```cfg
add_ace identifier.license:YOUR_LICENSE fwb_vipshop.admin allow
```

Not sure what your license is? Type `/fwb_vipshop` without this line. The screen shows your own line with a **Copy** button.

[![The screen an admin without access sees: their own add_ace line with a Copy button](/images/vip-shop/guide/denied.webp)](/images/vip-shop/guide/denied.webp){target="_blank"}

4. Add your secrets (see below). Skip the ones you don't use.
5. Restart the server, join, and type `/fwb_vipshop`.

---

## Secrets in server.cfg

| Setting | For | Needed |
| :--- | :--- | :--- |
| `sv_tebexSecret` | Selling for real money | Only with a Tebex store |
| `fwb_vipshop_discordToken` | Discord roles | Only with a Discord bot |
| `fwb_vipshop_tebexSecret` | The same Tebex key again | Only if the shop still says the key is missing |

```cfg
sv_tebexSecret "YOUR_SECRET_KEY"
set fwb_vipshop_discordToken "YOUR_BOT_TOKEN"
```

Where to get them, with pictures: [Tebex key](./tebex#connect-your-store) and [Discord bot token](./discord-roles#make-the-bot).

Is `sv_tebexSecret` already in your `server.cfg`? Then leave it. If the shop still can't read it, another script has the only right to that setting. Add this line too, with the same key:

```cfg
set fwb_vipshop_tebexSecret "YOUR_SECRET_KEY"
```

::: danger Keep these secret
Use `set`, never `setr`: `setr` sends the value to every player's game. Don't share a `server.cfg` or a screenshot with your key or token in it. If one leaks, make a new one at Tebex or Discord right away.
:::

---

## First Steps in Game

1. **Settings** (the gear in edit mode) → choose your [colors, language and coin name](./configuration).
2. [Connect Tebex](./tebex), [test it](./tebex#test-tebex) and add your packages.
3. Add things to [sell for coins](./shop#sell-something-for-coins).
4. Build your [Royal Pass](./royal-pass) and open it to players.

---

::: tip Updating
Keep your own copy of `web/images/` (your [pictures and logo](./configuration#pictures-and-logo)), and of the `bridge/` and `locale/` folders if you changed them. Everything you set in game stays. It is in the database, except the [Logs page](./configuration#logs-in-discord), which is in your server's `db` folder.
:::
