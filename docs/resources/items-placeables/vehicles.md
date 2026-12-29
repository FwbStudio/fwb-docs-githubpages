---
title: Vehicles & Trunks — Items Placeables | FWB Studio Docs
description: Load items into trunks, vans and pickups in FiveM with Items Placeables (fwb_placeables) — how items stay with the car, limits, trunk heights and closed vehicles for ESX, QBCore and Qbox.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
  <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/package/7426487" target="_blank" rel="noreferrer">Purchase on Tebex</a>
</div>

# Vehicles & Trunks

Players can put items in and on vehicles: in a trunk, in the back of a van, on a pickup bed. The items drive along.

---

## Load a Vehicle

1. Stand behind the vehicle and [start placing](./how-it-works#choose-an-item).
2. Look into the trunk. It opens by itself.
3. Place the item with `E`. The trunk shuts again when you are done, if it was shut before.

To take something out, go to the trunk and choose **Open trunk**, then pick the item up. **Close trunk** hides the load again.

* **Locked vehicles** can't be loaded while they are shut.
* **Nothing sticks out.** The prop is moved away from the walls. If it is too big, it is refused.
* **A shut trunk hides its items.** Nobody sees them or can take them until it is open.
* A closed van or truck is loaded from the back.

---

## Items Stay With the Car

Items belong to the **number plate** of the vehicle.

| What happens | Where the items go |
| :--- | :--- |
| A player's own car goes into the garage or disappears | They wait, and are back when a car with that plate shows up |
| The server restarts | The same |
| The car was sold or deleted while it was away | They drop where the car was last |
| Another kind of car has the plate now | They drop next to it |
| An NPC, job or rented car disappears | They drop where the car was |
| The car explodes | They fall out |
| The vehicle tips on its side or roof | They fall out, unless it is a closed vehicle or the trunk is shut |

A car counts as a player's own when its plate is in `owned_vehicles` (ESX) or `player_vehicles` (QBCore and Qbox).

---

## Settings

Open `/fwb_placeables` and go to **Vehicles**.

| Setting | Default | What it does |
| :--- | :--- | :--- |
| **Items per vehicle** | 20 | How many placed items one vehicle can carry. 0 means no limit |
| **Stacking in vehicles** | On | Items can stand on other items in a vehicle |
| **Trunks** | None | Vehicles whose trunk needs another height or limit, or is blocked |
| **Closed vehicles** | 40 vans and trucks | Their load stays inside when they tip over |

### Items float or sink in a trunk

Some vehicles, mostly add-on ones, have a trunk floor that is not where the game says it is. Set it by eye:

1. Stand somewhere with room around you and add the vehicle under **Trunks**, by its spawn name.
2. Press **Set in game**. The menu hides, and the vehicle appears with its trunk open. Only you see it.
3. Move the strip to the height where items should stand. A sample box stands on it.
4. Press `E` to use this height, then **Save** in the menu.

| Key | While setting the height |
| :--- | :--- |
| `↑` / `↓` | Raise / lower |
| `Shift` / `Ctrl` | Faster / slower |
| Mouse | Look around |
| `E` | Use this height |
| `Backspace` | Cancel |

[![The Trunks tab, with Set in game, the height and the limit of a vehicle](/images/items-placeables/trunks.webp)](/images/items-placeables/trunks.webp){target="_blank"}

You can also type the **Height** yourself, from -1 to 1 metre.

### A limit for one vehicle

Fill in **Limit** next to the vehicle under **Trunks**, from 1 to 200. It is used instead of **Items per vehicle**. Leave it empty to use the general limit.

### Block a trunk

Add the vehicle under **Trunks** and turn on **Blocked**. Nothing can be placed in it.

### Closed vehicles

Add your own vans and trucks by their spawn name. The usual closed vehicles of the game are in the list already.
