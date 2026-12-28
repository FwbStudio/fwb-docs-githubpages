---
title: VIP Shop Royal Pass | FWB Studio Docs
description: Set up the Royal Pass in FWB VIP Shop for FiveM — a battle pass with free and premium tiers, XP for playtime and driving, daily limits, the premium and complete pass, and new seasons.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
</div>

# VIP Shop — Royal Pass

The Royal Pass is a season of rewards. Players earn XP, reach tiers and claim each reward themselves. Progress belongs to the player and is shared by all their characters; a claimed reward goes to the character they are playing.

---

## Build Your First Season

1. Type `/fwb_vipshop` and open the **Royal Pass**.

   [![The Royal Pass button at the top of the shop](/images/vip-shop/guide/pass-open.webp)](/images/vip-shop/guide/pass-open.webp){target="_blank"}
2. Press **New tier** and add a reward. A tier can have a free reward, a premium reward or both, up to 200 tiers.
3. Press **Season settings** and set the days, the XP and the prices.
4. Turn on the switch so it says **Open to players**.

[![The Royal Pass in edit mode: 1 New tier, 2 Season settings, 3 the Open to players switch, 4 New season](/images/vip-shop/guide/pass-editor.webp)](/images/vip-shop/guide/pass-editor.webp){target="_blank"}

**1** add a tier, **2** season settings, **3** open or close the pass, **4** [start a new season](#when-a-season-ends).

A new pass is closed: only admins see it. Players see it once it is open **and** has a tier. This is what they get:

[![The Royal Pass as a player sees it](/images/vip-shop/guide/player-pass.webp)](/images/vip-shop/guide/player-pass.webp){target="_blank"}

---

## Rewards

| Reward | Notes |
| :--- | :--- |
| Item | Picked from your inventory's list |
| Cash | To the bank or to cash |
| Vehicle | Saved in the garage, see [Vehicles](./shop#vehicles) |
| VIP Coins | Added to the player's balance |

Each reward also has a name, a text, a [picture](./configuration#pictures-and-logo) and a **rarity** (Common to Legendary), which sets its look.

### Add a reward

Press **New tier**:

[![New tier: 1 the reward, 2 the tier number, 3 the premium switch, 4 Save](/images/vip-shop/guide/pass-reward-new.webp){width=640}](/images/vip-shop/guide/pass-reward-new.webp){target="_blank"}

**1** what the player gets, **2** which tier it is, **3** on for the premium row and off for the free row, **4** save.

### Change or move a reward

Click a reward and its buttons appear:

[![The buttons on a reward: 1 move earlier, 2 edit, 3 copy, 4 move later, 5 the plus on an empty side](/images/vip-shop/guide/pass-reward-tools.webp)](/images/vip-shop/guide/pass-reward-tools.webp){target="_blank"}

**1** move it one tier earlier, **2** edit, **3** copy, **4** move it one tier later. **5** adds a reward to the empty side of a tier.

---

## Season Settings

Press **Season settings** in edit mode:

[![Season settings, upper part, with the main fields marked](/images/vip-shop/guide/pass-settings.webp){width=640}](/images/vip-shop/guide/pass-settings.webp){target="_blank"}

**1** open to players, **2** days left, **3** XP per tier, **4** price of the premium pass, **5** sell a complete pass, **6** its price, **7** save.

Scroll down for the XP:

[![Season settings, lower part: 1 XP for playtime, 2 XP for driving, 3 how long the last tier takes, 4 Save](/images/vip-shop/guide/pass-settings-xp.webp){width=640}](/images/vip-shop/guide/pass-settings-xp.webp){target="_blank"}

**1** XP for playtime, **2** XP for driving, **3** how many days the last tier takes with these numbers, **4** save.

| Setting | Default | What it does |
| :--- | :--- | :--- |
| Season number | 1 | What players see |
| Days left | 30 | Starts counting when you first open the pass |
| XP per tier | 1000 | |
| **XP for playtime** | 100 XP every 10 minutes | Only counts with a character loaded |
| Most XP in one day (playtime) | 600 | |
| **XP for driving** | 50 XP every 5 km | For the driver of a car, bike or boat with the engine on |
| Most XP in one day (driving) | 400 | |
| Premium XP, times | 1.5 | More XP for players with a paid pass |

* **0 XP** turns that way of earning off.
* **0 as a daily limit** means no limit.
* The daily limits are counted **before** the premium multiplier and start over at midnight, by your server's clock.
* With the defaults, playing and driving give at most 1000 XP a day: one tier.

Other scripts can give XP too, for example for a mission. See [Exports](./exports/server).

---

## The Two Paid Passes

Both are bought with **VIP Coins**. To earn real money with them, [sell packs of coins](./tebex#sell-packs-of-coins).

| | Premium pass | Complete pass |
| :--- | :--- | :--- |
| Opens the premium rewards | Yes, of the tiers a player has reached | Yes, all of them |
| Reaches every tier at once | No | Yes |
| More XP | Yes | Yes |
| Sold by default | No, set a price first | No, turn on **Sell a complete pass** |
| Name | Your season's title | Your own, `Complete Pass` by default |

* A premium price of **0** means it isn't sold.
* The complete pass must cost **more** than premium. A player who already has premium pays only the difference.
* Players still claim every reward one by one.
* If you stop selling the complete pass, players who own it keep it.
* Each paid pass can give a [Discord role](./discord-roles), which is taken back when the season ends.

---

## When a Season Ends

When the time is up, nobody earns XP and the passes are no longer sold. Players can still claim what they reached, until you close the pass or start a new season.

**New season** starts the same tiers again with the next season number.

[![New season: 1 the days, 2 Start the season](/images/vip-shop/guide/pass-new-season.webp){width=640}](/images/vip-shop/guide/pass-new-season.webp){target="_blank"}

::: danger This can't be undone
A new season sets every player back to zero: XP, claimed rewards and paid passes are gone. Your tiers stay.
:::

---

## Change One Player's Pass

**Settings → Players**: give or take XP, set the pass to none, premium or complete, or reset it. The player must be online.

See the picture under [Players](./configuration#players).
