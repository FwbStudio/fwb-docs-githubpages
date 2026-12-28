---
title: VIP Shop Tebex Setup | FWB Studio Docs
description: Connect FWB VIP Shop to Tebex on FiveM — secret key, categories and packages, coin packs, commands, checkout, Cfx.re accounts, redeeming a transaction ID and refunds.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
</div>

# VIP Shop — Tebex Setup

You only need this page to sell for **real money**. The shop reads your packages and prices from Tebex and opens the checkout. Tebex doesn't let a script create packages, so you make those on Tebex.

---

## Connect Your Store

You need a Tebex store made for **FiveM**. The secret key links it to your server.

1. Open **[Game Servers on Tebex](https://creator.tebex.io/game-servers)** and sign in. In the menu it is under **Integrations → Game Servers**.

   [![Game Servers on Tebex: 1 Game Servers in the menu, 2 Connect Game Server, 3 Instructions on a server you already have](/images/vip-shop/guide/tebex-real-servers.webp)](/images/vip-shop/guide/tebex-real-servers.webp){target="_blank"}

   **1** Game Servers in the menu, **2** connect a new server, **3** your server is already in the list? Press **Instructions** beside it and go on with step 3.

2. Press **Connect Game Server**, type a name for your server and press **Continue**. If Tebex asks how to connect, choose **Plugin**. You don't have to download anything.

   [![Create Game Server on Tebex: 1 the name, 2 Continue](/images/vip-shop/guide/tebex-real-create.webp)](/images/vip-shop/guide/tebex-real-create.webp){target="_blank"}

3. Tebex shows a line with your secret key. Press **Copy Command**.

   [![The instructions on Tebex: 1 the line with the secret key, 2 Copy Command](/images/vip-shop/guide/tebex-real-key.webp)](/images/vip-shop/guide/tebex-real-key.webp){target="_blank"}

   *The key in this picture is fake. Yours is different.*

4. Paste the line into `server.cfg`. It looks like this:

```cfg
sv_tebexSecret "YOUR_SECRET_KEY"
```

5. Restart the server, then [test it](#test-tebex). If Tebex is still waiting on its page, press **Continue** there.

The game helps too. Type `/fwb_vipshop` and open **Settings → Tebex**:

[![Settings, Tebex: 1 the line for server.cfg with a copy button, 2 the link to Game Servers on Tebex, 3 Test Tebex](/images/vip-shop/guide/tebex-settings.webp)](/images/vip-shop/guide/tebex-settings.webp){target="_blank"}

**1** copies the line for `server.cfg`, **2** opens the Tebex page with your key, **3** tests it.

::: danger Keep the key secret
Never show it in a screenshot, a video or a support ticket.
:::

On the first start with a key, the shop brings in the packages you already have on Tebex, each in a category with the same name as on Tebex.

::: warning One key per live server
Don't use the same key on a test server. Both servers would read the same payments and could both give the purchase.
:::

::: info Older payments
The shop only gives payments made **after** it was connected. Older ones were already handled by whatever you used before.
:::

---

## Test Tebex

Type `/fwb_vipshop` and open **Settings → Tebex**. The test runs when you open the page, and again when you press **Test Tebex**. It only reads from Tebex and buys nothing.

| Step | A check mark means |
| :--- | :--- |
| **Secret key** | Tebex accepts your key. It also shows which line in `server.cfg` the key is from. |
| **Store** | The shop found your store. Check that the name and currency are yours. |
| **Packages** | How many packages the shop can sell. |
| **Purchases** | The shop can see what players buy. |

The test stops at the first step that fails and tells you what to do. Your key is never shown there and never sent to a player's game.

[![Test Tebex with a check mark on every step](/images/vip-shop/guide/tebex-test-ok.webp)](/images/vip-shop/guide/tebex-test-ok.webp){target="_blank"}

---

## Make Packages on Tebex

1. On Tebex, make a **category**, for example `Vehicles`.
2. Make your **packages** in it, with a name, price, picture and description.
3. In game, type `/fwb_vipshop` and press **Get packages** under the tabs.

   [![The Get packages button under the tabs in edit mode](/images/vip-shop/guide/tebex-get-packages.webp)](/images/vip-shop/guide/tebex-get-packages.webp){target="_blank"}

New packages appear in the shop. Do this again whenever you add a package or change a price on Tebex. Names, texts and pictures you changed in game are kept; only the price is taken over again.

### Pick packages yourself

1. In edit mode press **Add category**.
2. Under **Sells**, pick the Tebex category. Each Tebex category can be used by one tab.

   [![New category: 1 a Tebex category picked under Sells, 2 Save](/images/vip-shop/guide/tebex-category.webp){width=640}](/images/vip-shop/guide/tebex-category.webp){target="_blank"}
3. Open the new tab, press **Add package**, tick the ones you want and press **Add**.

   [![Add packages: 1 tick a package, 2 Add](/images/vip-shop/guide/tebex-pick.webp){width=640}](/images/vip-shop/guide/tebex-pick.webp){target="_blank"}

---

## What the Player Gets

Open a package in edit mode and look at **What the player gets**:

| Choice | What happens |
| :--- | :--- |
| **Set on Tebex** | The commands you set on the Tebex package run, as usual. |
| Item, cash, vehicle or coins | The shop gives it. Items, money and vehicles go to the player's [stash](./shop#the-stash). |

[![Edit package: the list under What the player gets](/images/vip-shop/guide/tebex-package-reward.webp){width=640}](/images/vip-shop/guide/tebex-package-reward.webp){target="_blank"}

::: warning Not both
If you pick a reward in the shop, remove the commands that give the same thing from the package on Tebex. Otherwise the player gets it twice.
:::

---

## VIP Ranks as Tall Cards

A real money category is shown as tall cards side by side, made for VIP ranks, when:

* players see **2 to 8 packages** in it, and
* every package has a **description of at least two lines**. Each line becomes a point with a check mark.

[![VIP ranks as tall cards in edit mode](/images/vip-shop/guide/tebex-vip-cards.webp)](/images/vip-shop/guide/tebex-vip-cards.webp){target="_blank"}

Open a package in edit mode to change its card:

| Field | What it does |
| :--- | :--- |
| **Color of its card** | **Automatic**, one of the ready colors, or **Your own** |
| **Most popular in its category** | Puts a **Most popular** ribbon on the card. Only one package per category has it: turning it on takes it off the others |

### Subscriptions

A package that is a subscription on Tebex shows the word **subscription** under its price. The shop can't show how often it is charged, because Tebex only says that on its checkout. Does a package you added earlier not show it yet? Press **Get packages** once.

---

## Sell Packs of Coins

A new shop starts with a **VIP Coins** tab for this.

1. On Tebex, make a category (for example `VIP Coins`) with a package for each pack.
2. In edit mode, open the settings of the **VIP Coins** tab with the gear beside it and pick that Tebex category under **Sells**. **These are packs of VIP Coins** must be on.

   [![The VIP Coins category: 1 its Tebex category under Sells, 2 These are packs of VIP Coins is on, 3 Save](/images/vip-shop/guide/tebex-coin-category.webp){width=640}](/images/vip-shop/guide/tebex-coin-category.webp){target="_blank"}
3. Press **Add package**, tick your packs and type how many coins each one gives.

   [![Add coin packs: 1 tick the pack and type its coins, 2 Add](/images/vip-shop/guide/tebex-coin-pick.webp){width=640}](/images/vip-shop/guide/tebex-coin-pick.webp){target="_blank"}

A pack without a number of coins stays hidden from players. The coins go straight to the player's balance, so coin packs need no commands on Tebex.

---

## How Players Pay

1. The player puts packages in the cart and presses **Pay with Tebex**.
2. The Tebex checkout opens in their own browser.
3. After paying, the purchase arrives by itself, usually within a minute.

If the player is offline, the purchase waits until they join.

### The Cfx.re account

Tebex knows FiveM players by their **Cfx.re account**. Players must link one in FiveM's settings and join again before they can pay. If someone buys on your store's website, they must use the same Cfx.re account they play with.

### Redeem a purchase

If a purchase didn't arrive, the player presses **Redeem** in the shop and enters the transaction ID from Tebex's email. It starts with `tbx-`. A payment can only be given once. After 5 wrong IDs the player has to wait 10 minutes.

[![Redeem a purchase: 1 the transaction ID, 2 Redeem now](/images/vip-shop/guide/player-redeem.webp){width=640}](/images/vip-shop/guide/player-redeem.webp){target="_blank"}

---

## Packages That Aren't on Tebex

After **Get packages**, the shop lists real money packages that Tebex doesn't have or has switched off. Players can't buy them. For each one choose:

* **Sync to Tebex** — shows the name, price and text to copy. Make the package on Tebex with the **same name**, then press **I made them, get packages**. They are linked by name.
* **Delete** — removes it from the shop.

[![Not on Tebex: 1 Sync to Tebex, 2 Delete, 3 Continue](/images/vip-shop/guide/tebex-missing.webp){width=640}](/images/vip-shop/guide/tebex-missing.webp){target="_blank"}

---

## Take Packages Out of the Shop

* **Hide from players** — the package stays in edit mode, but players don't see it.
* **Delete** — takes the package, or a [whole category](./shop#delete-a-category), out of your shop. Nothing is deleted on Tebex, and **Get packages** doesn't bring it back. After you delete a category, new packages in that Tebex category stay out too.

[![Edit package, at the bottom: 1 Hide from players, 2 Delete](/images/vip-shop/guide/tebex-hide.webp){width=640}](/images/vip-shop/guide/tebex-hide.webp){target="_blank"}

To get a deleted package back, open a category that sells the same Tebex category and press **Add package**. Did you delete the category too? [Make it again](#pick-packages-yourself) first.

If someone still buys a deleted package on your store's website, they get what it gave in the shop.

---

## Refunds and Chargebacks

The shop doesn't take anything back by itself. When a payment is refunded, take the coins back on the [Players](./configuration#players) page, or remove the item or vehicle yourself.
