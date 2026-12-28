---
title: VIP Shop Packages & Categories | FWB Studio Docs
description: Set up the FWB VIP Shop on FiveM — edit mode, categories and subcategories, selling for VIP Coins, daily drops, a free Daily Reward box, the cart and the stash.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
</div>

# VIP Shop — Shop & Packages

Type `/fwb_vipshop`. You see the shop as your players do, in **edit mode**. Press **See as player** to look at it without the edit buttons.

[![The shop in edit mode with its six main buttons marked](/images/vip-shop/guide/shop-edit-mode.webp)](/images/vip-shop/guide/shop-edit-mode.webp){target="_blank"}

| Button | What it does |
| :--- | :--- |
| **1** Add category | A new tab, see [Categories](#categories) |
| **2** Daily Reward | The free box, see [Daily Reward](#daily-reward) |
| **3** Royal Pass | Opens the season, see [Royal Pass](./royal-pass) |
| **4** Settings | Colors, Tebex, Discord and more, see [Configuration](./configuration) |
| **5** See as player | Hides the edit buttons |
| **6** Get packages | Brings in your packages from Tebex, see [Tebex Setup](./tebex#make-packages-on-tebex) |

---

## Categories

[![The tabs in edit mode: 1 the handle to drag a tab, 2 the gear with its settings, 3 Add category](/images/vip-shop/guide/category-tools.webp){width=640}](/images/vip-shop/guide/category-tools.webp){target="_blank"}

**1** drag a tab to move it, **2** open its settings, **3** add a new one.

Press **Add category** and fill in:

| Field | What it is |
| :--- | :--- |
| **Category name** | The name of the tab |
| **Icon** | The picture beside the name. Pick one of 24; until you do, the usual one for its kind is used |
| **Sells** | **For VIP Coins**, or one of your Tebex categories for real money |
| **These are packs of VIP Coins** | Only for real money. Each package gives coins |
| **Subcategories** | Optional, see below |
| **Discord role** | Comes with every package in it that has no role of its own |

[![New category: 1 name, 2 icon, 3 what it sells, 4 Save](/images/vip-shop/guide/category-new.webp){width=640}](/images/vip-shop/guide/category-new.webp){target="_blank"}

* **Order** — hold a tab and drag it. Tabs can go above or below the **Main Page**.
* **Empty tabs** — players see a tab once something in it is for sale.
* **Delete** — see [Delete a category](#delete-a-category).
* **Coins or real money** — you can't switch a category that still has packages, because the prices would no longer be right.

### Subcategories

Subcategories split one category into smaller tabs at the top of its page, for example `Sports` and `SUV` inside `Vehicles`.

1. Open the category in edit mode and press **Add subcategory** at the top of its page. You can have up to 12.

   [![Add subcategory at the top of a category](/images/vip-shop/guide/subcategory-add.webp)](/images/vip-shop/guide/subcategory-add.webp){target="_blank"}
2. Give each one a name and drag them into order. Press **Save**.
3. Edit a package and pick its **Subcategory**. **Show in all of them** keeps it visible in every one.

If you remove a subcategory, its packages stay in the category. Players don't see an empty subcategory.

### Delete a category

Open the category's settings and press **Delete**. The button then says how many packages go with it. Press it again to delete them all. Players keep what they bought.

[![Edit category: 1 what Delete does, 2 the button asks to click again](/images/vip-shop/guide/category-delete.webp){width=640}](/images/vip-shop/guide/category-delete.webp){target="_blank"}

| The category sells | What happens to its packages |
| :--- | :--- |
| For real money | They leave your shop only. Nothing is deleted on Tebex. You can [add them again](./tebex#take-packages-out-of-the-shop). |
| For VIP Coins | They are deleted **for good**. Move the ones you want to keep to another category first. |

---

## Sell Something for Coins

These packages exist only in your shop. Tebex never sees them.

1. Open a tab that sells for coins and press **Add package**.

   [![A tab in edit mode: 1 the tab, 2 Add package, 3 Edit on a package you already have](/images/vip-shop/guide/package-add.webp)](/images/vip-shop/guide/package-add.webp){target="_blank"}

   **1** the tab, **2** add a package, **3** change one you already have.
2. Fill in the name and the price in whole coins.
3. Choose **What the player gets**:

| Reward | What to fill in |
| :--- | :--- |
| **Item** | Pick it from your inventory's list and set how many. The name, picture and text are filled in for you |
| **Cash** | The amount, and whether it goes to the bank or to cash |
| **Vehicle** | See [Vehicles](#vehicles) |

4. Add a **description** and a **picture** if you like. A picture is a link or the name of a file of yours, see [Pictures and Logo](./configuration#pictures-and-logo). Items and standard GTA vehicles have one already.
5. Set **How many are left** if the package is limited, see below.
6. Press **Save**.

[![New package: 1 What the player gets, 2 the item, 3 the price, 4 how many are left, 5 Save](/images/vip-shop/guide/package-new-item.webp){width=640}](/images/vip-shop/guide/package-new-item.webp){target="_blank"}

Click the **Item** field to choose from your inventory:

[![Choose an item: 1 search by name, 2 click the item](/images/vip-shop/guide/item-picker.webp){width=640}](/images/vip-shop/guide/item-picker.webp){target="_blank"}

### Limited stock

**How many are left** is the number of times a package can still be bought, by all players together.

* **Empty** means no limit.
* It goes down by itself with every purchase. Players see, for example, `10 left`, and at 0 **Sold out**.
* To sell more, type a new number.
* A package that is sold out isn't dealt as a new daily drop.

Only packages sold for coins have this. For real money, set the limit on Tebex. The shop can't show how many are left there, because Tebex doesn't tell it.

### Vehicles

You add a vehicle the same way everywhere: as a package, in the Daily Reward and in the Royal Pass.

| Field | What to fill in |
| :--- | :--- |
| **Label** | The name players see, such as `Sultan RS` |
| **Spawn name** | The name the game uses to spawn it, such as `sultanrs` |
| **Picture** | A link or a file name, see [Pictures and Logo](./configuration#pictures-and-logo). Empty: the picture of a standard GTA vehicle, or a default one |
| **Garage** | The name your garage script uses. Empty: the standard one |

[![New vehicle package: 1 Vehicle under What the player gets, 2 label, 3 spawn name, 4 garage, 5 Save](/images/vip-shop/guide/package-vehicle.webp){width=640}](/images/vip-shop/guide/package-vehicle.webp){target="_blank"}

If the game doesn't know the spawn name, you see a warning below it. You can still save, for example when the vehicle's resource isn't running yet. Check the spelling first, because the shop doesn't stop you from selling a wrong name.

A vehicle is saved in the player's garage with a new plate that starts with `VIP`. It doesn't spawn on the street. Leave **Garage** empty for the standard one: `SanAndreasAvenue` on ESX, `pillboxgarage` on QBCore and Qbox. If your garage script uses other names, type yours.

The shop doesn't hand out keys. Your garage or key script gives them when the player takes the vehicle out, as with any other vehicle they own.

---

## Daily Drops

Each player gets their own cards every day. They turn a card over and pay less for that package until midnight, by your server's clock. The discount stays for the whole day, however many they buy.

1. In edit mode, open **Daily drops** on the main page and press **Add to the drops**.

   [![Daily drops on the main page: 1 Add to the drops, 2 Drop settings](/images/vip-shop/guide/drops-add.webp)](/images/vip-shop/guide/drops-add.webp){target="_blank"}
2. Pick packages, then set their **rarity** and **discount** (1 to 90%). Only packages sold for coins can be a drop.

   [![Add to the drops: 1 tick packages, 2 rarity, 3 discount, 4 Add](/images/vip-shop/guide/drops-pick.webp){width=640}](/images/vip-shop/guide/drops-pick.webp){target="_blank"}
3. Press **Drop settings** to change the rest:

| Setting | Default |
| :--- | :--- |
| Players get daily drops | On |
| Cards per player and day | 5 (1 to 10) |
| How often Legendary comes (0 to 100) | 5 |
| How often Epic comes | 15 |
| How often Rare comes | 30 |
| How often Common comes | 50 |

[![Drop settings: 1 on or off, 2 cards per player and day, 3 how often each rarity comes, 4 Save](/images/vip-shop/guide/drops-settings.webp){width=640}](/images/vip-shop/guide/drops-settings.webp){target="_blank"}

For drops, the **rarity** decides how often a card comes. Each takes 0 to 100, with one decimal if you need it. 100 is common, 0.1 is the rarest and 0 never comes. The numbers are compared with each other: 50 comes twice as often as 25. The percent you see there is approximate, because a player never gets the same drop twice in one day.

* Until you add a drop, or when drops are off, players see a mix of your packages there.
* A player's cards are dealt the first time they open the shop that day. Changes count for cards that aren't dealt yet. Your own cards are dealt again right away.

## Daily Reward

Every player can open **one free box a day**. The boxes run past, slow down, and the one that stops in the middle is theirs. Each player gets one box a day, shared by all their characters, and the next one comes at midnight by your server's clock.

1. In edit mode, press **Daily Reward** in the top bar.
2. Press **Add a reward** and choose an item, cash, a vehicle or coins.

   [![Daily Reward in edit mode: 1 on or off for players, 2 Add a reward, 3 Edit a reward](/images/vip-shop/guide/reward-list.webp)](/images/vip-shop/guide/reward-list.webp){target="_blank"}
3. Set its **rarity**, which is only how it looks, and its [**chance**](#how-the-chance-works), which is how often it comes up.
4. Press **Save**, or **Save and add another**.

   [![New daily reward: 1 the reward, 2 rarity, 3 chance, 4 Save](/images/vip-shop/guide/reward-new.webp){width=640}](/images/vip-shop/guide/reward-new.webp){target="_blank"}

* The window opens by itself the first time a player opens the shop that day. If they close it, it stays away for that day unless they rejoin, and the button in the top bar still opens it. It doesn't open by itself for admins in edit mode.
* You can add up to 60 rewards. Players see the Daily Reward once there is at least one.
* The switch in the same window turns it on or off for players.
* Coins go straight to the balance. Everything else lands in the [stash](#the-stash).
* Players see the chance of every reward in the window.

### How the chance works

The chance is a number from **0.1 to 100**, with at most one decimal (such as 2.5). **Higher comes up more often, lower is rarer**: 100 is the most common, 0.1 is the rarest.

It is not a percentage by itself. The real chance is **the reward's number divided by the sum of all rewards' numbers**. For example:

| Reward | Chance you set | Real chance | If 1,000 players open their box |
| :--- | :--- | :--- | :--- |
| Water | 100 | 50% | about 500 get it |
| $5,000 | 60 | 30% | about 300 get it |
| 50 VIP Coins | 30 | 15% | about 150 get it |
| A car | 10 | 5% | about 50 get it |
| **Total** | **200** | **100%** | |

* If all rewards have the same number, they all come up equally often. With only one reward, everyone gets it.
* When you add or remove a reward, the real chance of all the others changes too. Edit mode shows the real chance on every reward, and while you type a chance, the hint below it shows the real percent and "about 1 in" how many boxes.
* Add each reward once and give common ones a higher number. Before and while the box opens, common rewards pass by several times.
* 100 is not a guarantee: with other rewards in the list, those come up too.
* To make something very rare, give it **0.1**. That is 1 in 1,000 only when all your numbers add up to **100**. If they add up to 200 it is 1 in 2,000, and if they add up to 264 it is about 1 in 2,640.

::: warning Keep it free
Tebex doesn't allow selling random rewards. The script has no way to sell extra boxes, so don't build one around it.
:::

---

## The Cart

One cart holds coin packages and real money packages, and each part has its own pay button. A cart holds up to 20 different packages, and up to 10 of each.

[![The cart: 1 Pay with VIP Coins, 2 Pay with Tebex](/images/vip-shop/guide/player-cart.webp){width=640}](/images/vip-shop/guide/player-cart.webp){target="_blank"}

---

## The Stash

Things bought with coins, Tebex packages with a shop reward, and things from the Daily Reward land in the player's **stash**.

* The stash belongs to the player. Any of their characters can claim from it, and the character they are playing gets the thing.
* If an item doesn't fit in the inventory, it stays in the stash until there is room.
* Packs of coins skip the stash and go straight to the balance.

[![The stash: 1 Open stash, 2 Claim](/images/vip-shop/guide/player-stash.webp)](/images/vip-shop/guide/player-stash.webp){target="_blank"}
