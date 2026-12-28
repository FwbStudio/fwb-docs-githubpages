---
title: VIP Shop Configuration | FWB Studio Docs
description: Configure FWB VIP Shop for FiveM in game — colors, language, coin name, command, shortcut key and shop points, player coins, the purchase log, Discord logs and the Bridge page.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
</div>

# VIP Shop — Configuration

There is **no config file to edit**. Type `/fwb_vipshop` and press **Settings**. Press **Save** and the change applies at once for every player; no restart is needed.

| Page | What you set there |
| :--- | :--- |
| **Settings** | Colors, language and the name of your coins |
| **Opening** | How players open the shop |
| **Bridge** | The scripts the shop works with, see [Integrations](./integrations) |
| **Tebex** | Your store's key and a test, see [Tebex Setup](./tebex#test-tebex) |
| **Discord** | Your bot and your Discord server, see [Discord Roles](./discord-roles) |
| **Players** | Coins and Royal Pass of the players online |
| **Purchases** | The log of everything bought |
| **Logs** | Sends the log to a [Discord channel](#logs-in-discord) |

Packages, categories, drops and the Daily Reward are edited [on the shop itself](./shop), and the season [on the Royal Pass](./royal-pass).

[![The Settings page: 1 colors, 2 language, 3 coin name, 4 Save](/images/vip-shop/guide/settings-colors.webp)](/images/vip-shop/guide/settings-colors.webp){target="_blank"}

**1** [colors](#colors), **2** [language](#language), **3** [coin name](#coin-name), **4** save.

---

## Colors

Pick one of the 10 schemes: **Teal** (default), Neon, Ocean, Emerald, Violet, Rose, Crimson, Sunset, Lime or Silver. Every player sees the shop and the Royal Pass in it.

**Your own** lets you choose two colors: **Highlights** and **Buttons**. Color codes look like `#22d3cc`.

### Add a color scheme

Open `bridge/schemes.lua`, copy one line, give it a new `id` and `label`, change the colors and restart the script. It then shows in the list. Only `accent` is needed; the rest is made from it.

```lua
{ id = 'gold', label = 'Gold', accent = '#ffd166', accent2 = '#b7791f', button = '#e0a526', base = '#1a150a' },
```

---

## Pictures and Logo

Every **Picture** field takes one of two things:

* a **link** that starts with `https://`, or
* the **name of a file** you put in `fwb_vipshop/web/images`, such as `sultan.png`.

| Put it in | Pictures of |
| :--- | :--- |
| `web/images/vehicles/` | Vehicles |
| `web/images/items/` | Items and weapons |
| `web/images/packages/` | Everything else: VIP ranks, coin packs, cash and coins |

The hint under the field names the right folder. Type only the file name, without the folder.

After you add or replace files, type this in the server console:

```text
refresh
ensure fwb_vipshop
```

* **File types** — `png`, `webp`, `jpg`, `jpeg`, `gif` or `svg`. Use only letters, numbers, spaces, `-`, `_` and `.` in the name. Capitals count.
* **Size** — about 600 x 400 with a transparent background, under 200 KB each. Every player downloads these files.

### When you leave it empty

| Reward | Picture players see |
| :--- | :--- |
| Item | The one from your inventory |
| Standard GTA vehicle | Its picture from `docs.fivem.net` |
| Everything else | A default picture |

### Default pictures

The default pictures are in `web/images/default/`. Players see one when something has no picture, or when its picture doesn't load. To use your own, replace a file and **keep its name**, then type the two commands above.

| File | Shown for |
| :--- | :--- |
| `vehicle.png` | Vehicles |
| `item.png` | Items |
| `item-common.png`, `item-uncommon.png`, `item-rare.png`, `item-epic.png`, `item-legendary.png` | Items by rarity, in the Royal Pass, the Daily Reward and the daily drops |
| `weapon.png` | Weapons in the shop and the stash. The Royal Pass and the Daily Reward use the item pictures by rarity |
| `cash.png` | Cash |
| `coins.png`, `coins-medium.png`, `coins-large.png` | Small, medium and big coin packs |
| `vip.png` | VIP ranks |
| `package.png` | Everything else |

### Your logo

Replace `web/images/logo.png` with your own and keep the name. It can be up to 1200 pixels wide, with a transparent background. Then type the two commands above.

::: warning Keep this folder when you update
Your pictures, your logo and the default pictures you replaced are only in `web/images`. Copy the folder before you update the script and put it back after.
:::

---

## Coin Name

What your server calls the shop's currency, from 1 to 24 characters. The default is `VIP Coins`. Players see it everywhere in the shop and the Royal Pass.

---

## Language

Pick the language of all menus and messages in **Settings**, under **Language**, and press **Save**. These 11 are included:

English, Arabic, Dutch, French, German, Italian, Polish, Portuguese (Brazil), Russian, Spanish and Turkish.

To change a text, open the language's file in `locale/`, such as `locale/de.lua`, and restart the script.

### Add a language

1. Copy `locale/en.lua` to a new file, for example `locale/sv.lua`.
2. Change `Locales.en` to `Locales.sv`, set `_name` to `Svenska` and translate the texts.
3. Keep every `%s`, `{coins}` and `{COINS}`: the script fills them in.
4. Restart the script and pick the language in **Settings**.

A text you leave out shows in English.

---

## Opening

Players can open the shop in three ways. Each has its own switch, so turn on one, two or all three. All three are on by default.

| Way | Default | What you set |
| :--- | :--- | :--- |
| **Shop command** | `/vipshop` | The name: 2 to 32 small letters, numbers or `_` |
| **Shortcut key** | `F4` | The key: press **Change key**, then the key you want |
| **Shop points** | None yet | People who stand on your map and open the shop, up to 50 |

If all three are off, players can't open the shop. You still can, with `/fwb_vipshop`.

[![The Opening page: 1 to 3 the switches, 4 Change key, 5 Add a person, 6 Save](/images/vip-shop/guide/settings-opening.webp)](/images/vip-shop/guide/settings-opening.webp){target="_blank"}

**1** command on or off, **2** shortcut key on or off, **3** shop points on or off, **4** change the key, **5** add a shop point, **6** save.

### Shortcut key

Players can pick their own key in the game, under **Settings → Key Bindings → FiveM**.

::: warning A new key replaces the players' own
When you change the key here, every player gets the new one, also those who picked their own.
:::

### Add a shop point

1. Press **Add a person**. The menu hides and a person follows where you look.
2. Look at the spot where they should stand, turn them and press `E`.
3. Give the point a name and choose if it shows on the map.
4. Want another person? Type the name of a [ped model](https://docs.fivem.net/docs/game-references/ped-models/). Left empty, the usual person is used.
5. Press **Save**.

| Key | While placing |
| :--- | :--- |
| `E` | Place |
| Scroll | Turn |
| `Z` / `X` | Higher / lower |
| `SHIFT` / `CTRL` | Faster / finer |
| `BACKSPACE` | Cancel |

These keys are also on your screen while you place:

[![The key hints on screen while placing a person](/images/vip-shop/guide/place-keys.webp){width=640}](/images/vip-shop/guide/place-keys.webp){target="_blank"}

**Move** places a person again. Press **Save** after it.

Do players press `E` or use a target? You choose that for all your scripts at once in [FWB Interact](/resources/interact/configuration).

---

## Players

Everyone who is online, with their coins and Royal Pass. Search by name or ID. For each player you can:

* give or take **coins**
* give or take **XP**
* set the **pass** to none, premium or complete
* **reset** their pass

Click **Edit** on a player:

[![One player: 1 coins, 2 XP, 3 the pass, 4 Reset pass](/images/vip-shop/guide/settings-player.webp){width=640}](/images/vip-shop/guide/settings-player.webp){target="_blank"}

---

## Purchases

Every purchase and every change of coins: who, when, what they paid, and which character got it. Filter by real money, coins spent, or given and taken. Click a player for their totals.

| Status | Meaning |
| :--- | :--- |
| Done | The player has it |
| Waiting for the player | Paid on Tebex; they get it when they are on the server |
| In the stash, not claimed yet | The player can claim it in the shop |
| Stopped halfway | The server stopped while it was being given. Ask the player if they got it. If not, press **Put back in stash** |
| Not in the shop | A Tebex package your shop doesn't have. Its Tebex commands still work |

[![The Purchases page: 1 the filters, 2 Put back in stash](/images/vip-shop/guide/settings-purchases.webp)](/images/vip-shop/guide/settings-purchases.webp){target="_blank"}

---

## Logs in Discord

The shop can post what happens in it to a channel on your Discord, so your staff can follow it without opening the game. It uses a **webhook**: an address Discord makes for one channel. You don't need the [bot](./discord-roles) for this.

### Make a webhook in Discord

You need the **Manage Webhooks** permission on your Discord server.

1. Pick a channel only your staff can see. Hold your mouse over it and press the gear, **Edit Channel**.
2. Open **Integrations**, then **Webhooks**, and press **New Webhook**.
3. Click the new webhook and press **Copy Webhook URL**.

Discord explains it with pictures in [Intro to Webhooks](https://support.discord.com/hc/en-us/articles/228383668-Intro-to-Webhooks).

### Put it in the shop

1. Type `/fwb_vipshop` and open **Settings → Logs**.
2. Paste the address and press **Send a test**. A test message appears in your channel.
3. Turn off what you don't want to see there.
4. Press **Save**. Nothing is sent before you save.

[![The Logs page: 1 the webhook, 2 Send a test, 3 what is sent, 4 Save](/images/vip-shop/guide/settings-logs.webp)](/images/vip-shop/guide/settings-logs.webp){target="_blank"}

The shop shows the address as dots, so nobody can read it from your screen.

### What is sent

All nine are on by default. The **Purchases** page always keeps everything, also what you turn off here.

| Switch | What you see in Discord |
| :--- | :--- |
| **Bought with VIP Coins** | Who bought what, and for how much |
| **Claimed from the stash** | Which character got it |
| **Tebex purchases** | Real money purchases, once the player gets them |
| **Redeemed transaction IDs** | Who redeemed which payment |
| **Royal Pass bought** | Premium and the complete pass |
| **Royal Pass rewards** | Every reward a player claims |
| **Daily Reward** | What each player got from the free box |
| **Changes by admins** | Coins an admin gave or took |
| **Changes by other scripts** | Coins other scripts took, and a summary for each script every 10 minutes of what they gave |

* To use another channel, paste its webhook and save. **Remove** stops the logs.
* After you save the webhook, the shop never shows it again. It stays on your server.
* Did you move your server without its `db` folder? Then set up this page again.

::: warning Keep the webhook secret
Anyone who has the address can post in your channel. If it leaks, delete the webhook in Discord and make a new one.
:::
