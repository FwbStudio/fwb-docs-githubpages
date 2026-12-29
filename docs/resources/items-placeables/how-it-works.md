---
title: Placing, Throwing & Kicking Items | FWB Studio Docs
description: How players place, stack, throw, kick and pick up items as props in FiveM with Items Placeables (fwb_placeables) on ESX, QBCore and Qbox.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
  <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/package/7426487" target="_blank" rel="noreferrer">Purchase on Tebex</a>
</div>

# Placing, Throwing & Kicking

What your players can do, with the default keys. You can change most keys in the [admin menu](./configuration#keys).

---

## Choose an Item

Press `F9` or type `/placeprop`. The menu lists everything the player carries and may place, with cash and dirty money on top.

| Key | In the menu |
| :--- | :--- |
| `↑` / `↓` or mouse wheel | Choose the item |
| `←` / `→` | Choose the amount |
| `Enter` | Place |
| `Backspace` or `F9` | Close |

An item with its own data, such as a weapon, has its own line with its slot number. Exactly that one is placed.

[![The player menu: choose an item and an amount](/images/items-placeables/player-menu.webp){width=320}](/images/items-placeables/player-menu.webp){target="_blank"}

### Amounts

The player can always place **one** or **all** of an item, and every amount you gave a prop. For money the choice starts at the amounts you set, and always has everything they carry.

---

## Place It

The preview follows where the player looks.

| Key | While placing |
| :--- | :--- |
| Mouse wheel | Turn |
| `↑` / `↓` | Raise / lower |
| `Shift` / `Ctrl` | Turn faster / slower |
| `E` | Place |
| `H` | Take it in the hand instead |
| `Backspace` | Cancel |

| Line around the prop | Meaning |
| :--- | :--- |
| Teal | It fits here |
| Red | It doesn't fit here |

* The item leaves the inventory only when it is placed. Cancelling costs nothing.
* A prop goes on another object only when it is not bigger than that object.
* With **Keep placing** on, the next one starts right away while the player has more.

---

## Take It in the Hand

Press `H` while placing. Small items sit in one hand, big ones are carried with both.

| Key | With an item in the hand |
| :--- | :--- |
| Left mouse button | Throw. Hold it longer to throw further |
| `E` | Place it, with the preview |
| `G` | Drop it |
| `Backspace` | Put it back in the inventory |

* Props with a side longer than 1 metre are too big for the hand. You can change that size.
* Heavy and big items don't fly as far.
* Items of 3 kg and more land with a thud and dust, and leave a crack on hard ground for 2 minutes.
* A player who gets in a car, falls over or leaves the server drops what they hold.

---

## Pick It Up

Look at an item and hold `E`. The item under the crosshair gets a line around it, and its name shows. Keep holding to pick up the next one you look at.

* **Big items go into the hands first**, if they can be carried. Press `Backspace` to put them in the inventory.
* **No room?** The item stays where it is.
* Does your server use a target in [FWB Interact](/resources/interact/configuration)? Then one click is enough.

Who can pick an item up is set [for each item](./configuration#who-can-pick-it-up).

---

## Kick It

Look at an item on the ground and hold `G`. The longer, the harder. If another player stands in front, within 15 metres, the item goes to them.

Big items are pushed instead of kicked. Items on a vehicle can't be kicked. With a target, a click gives a medium kick.

---

## After a Restart

Placed items are saved and come back where they were. Items you marked **Gone after a restart** are not saved, and what was in them is gone too.

::: warning After a server crash
Items are safe over a normal restart. If the server crashes, an item that was placed or picked up just before it can be lost or doubled, because some inventories save players only every few minutes. ox_inventory does it every 5 minutes.
:::

Props are only in the world while a player is near, so many placed items don't slow the server down.
