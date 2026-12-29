---
title: Items Placeables Configuration | FWB Studio Docs
description: Every setting of Items Placeables v2.0 (fwb_placeables) in the in-game admin menu for FiveM — items and props, jobs, placing, throwing, kicking, vehicles, keys, colors, language and the Bridge page.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
  <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/package/7426487" target="_blank" rel="noreferrer">Purchase on Tebex</a>
</div>

# Items Placeables — Configuration

There is **no config file**. Type `/fwb_placeables`, change what you want and press **Save**. It applies at once for every player; no restart is needed. **Discard** puts everything back to the last save.

::: info Version 2.0 is coming soon
These pages describe v2.0, which is not out yet. The download is still v1.2 (`fs_placeables`). Using it now? See the [v1.2 pages](https://github.com/FwbStudio/fwb-docs-githubpages/tree/9e125f0/docs/resources/items-placeables).
:::

| Page | What you set there |
| :--- | :--- |
| [Items](#items) | The items, their props and who can pick them up |
| [Placing](#placing) | Distance, stacking, picking up and colors |
| [Throw and kick](#throw-and-kick) | How far and how hard |
| [Vehicles](#vehicles) | Limits, trunks and closed vehicles |
| [Keys](#keys) | The keys while placing and holding an item |
| [Settings](#settings) | Theme, language, commands and the player menu |
| [Bridge](#bridge) | The scripts it works with, and dirty money |

---

## Items

Each item in the list has its own prop and rules.

[![The Items page: the list on the left, the chosen item beside it](/images/items-placeables/items.webp)](/images/items-placeables/items.webp){target="_blank"}

| Setting | Default | What it does |
| :--- | :--- | :--- |
| **Prop** | The default prop | The name of the prop in the game, such as `prop_cs_burger_01`. The menu says if it exists |
| **Props for other amounts** | None | Another prop from a certain amount on, such as a money bag from 100,000 |
| **Who can pick it up** | Everyone | See [below](#who-can-pick-it-up) |
| **Can be thrown** | On | Players can take it in the hand and throw it |
| **Can be kicked** | On | Players can kick it |
| **Gone after a restart** | Off | It is not saved. What is in it is gone too |

### Items that are not in the list

By default players can place **everything** they carry. An item that is not in the list uses the default prop, and a weapon uses its own.

* **Only the items on the Items page** — turn this on to allow only the items in your list.
* **Blocked items** — items players can never place.

### Who can pick it up

| Choice | Who |
| :--- | :--- |
| **Everyone** | Every player, also when the one who placed it has left |
| **Only who placed it** | The character who placed it |
| **Certain jobs** | Players with one of the jobs you choose. On QBCore and Qbox, gangs work too |

#### Choose the jobs and grades

1. Choose **Certain jobs** and press **Choose jobs**.
2. Tick the jobs on the left, up to 30 for one item.
3. Click a job and choose its grades on the right, or keep **All grades**.
4. Press **Done**, then **Save**.

Is a job not in the list? Type its name in the search. It then counts for every grade.

[![Choosing jobs on the left and their grades on the right](/images/items-placeables/jobs.webp)](/images/items-placeables/jobs.webp){target="_blank"}

---

## Placing

[![The Placing page with its tabs Placing, Pick up and Colours](/images/items-placeables/placing.webp)](/images/items-placeables/placing.webp){target="_blank"}

| Setting | Default | What it does |
| :--- | :--- | :--- |
| **Placing distance** | 2 m | How far from the player a prop can be placed, 1 to 50. Vehicles can always be reached from 4.5 m |
| **Default prop** | `hei_prop_heist_box` | Used when an item has no prop of its own |
| **Rotate speed** | 1.5 | Turning left and right, 0.1 to 10 |
| **Height speed** | 0.01 | Raising and lowering, 0.001 to 0.2 |
| **Keep placing** | On | After placing one, the next starts while the player has more |
| **Stacking outside vehicles** | On | Items can stand on other items and props |

### Pick up

| Setting | Default | What it does |
| :--- | :--- | :--- |
| **Hold to pick up** | 0.5 s | How long `E` is held, 0 to 5. 0 means one press. With a target one click is enough |
| **Clean up old items** | 0 days | Removes items nobody placed or moved for this many days, up to 365. 0 means never. Items in vehicles are left alone |

::: warning Cleaned up items are gone
What was in them does not go back to the player.
:::

### Colors

| Setting | Default | What it does |
| :--- | :--- | :--- |
| **It fits here** | `#7edcc8` | The line around the prop while placing |
| **It does not fit** | `#eb5f5f` | The same line where the prop can't go |
| **Looked at** | `#7edcc8` | The line around the item a player can pick up |
| **Outline** | 160 | How strong these lines are, 0 to 255. 0 means no line |
| **Preview strength** | 185 | How solid the preview is, 40 to 255. Lower is more see-through |

---

## Throw and Kick

[![The Throw and kick page, with the force bar players see](/images/items-placeables/throw.webp)](/images/items-placeables/throw.webp){target="_blank"}

| Throw | Default | What it does |
| :--- | :--- | :--- |
| **Throw** | On | Players can take items in the hand |
| **Slowest throw** | 4 m/s | A short press |
| **Fastest throw** | 14 m/s | The bar is full |
| **Biggest prop** | 1 m | The longest side of a prop that fits in the hand. Weapons always fit |
| **Wait time** | 2 s | Before the next item can be taken in the hand |

| Kick | Default | What it does |
| :--- | :--- | :--- |
| **Kick** | On | Players can kick placed items |
| **Weakest kick** | 4 m/s | A short press |
| **Strongest kick** | 18 m/s | The bar is full |
| **Lift** | 1.5 | How much the prop goes up, 0 to 10 |
| **Pass distance** | 15 m | A player this close in front gets the pass. 0 means always straight ahead |
| **Wait time** | 1 s | Between two kicks of the same prop |

Speeds go from 1 to 40. Turn throwing or kicking off for one item on the [Items](#items) page.

---

## Vehicles

Items per vehicle, stacking in vehicles, trunk heights, blocked trunks and closed vehicles. See [Vehicles & Trunks](./vehicles#settings).

---

## Keys

The keys while placing and holding an item. They are the same for every player.

[![The Keys page, with the key hints players see](/images/items-placeables/keys.webp)](/images/items-placeables/keys.webp){target="_blank"}

| Key for | Default |
| :--- | :--- |
| **Rotate left** / **Rotate right** | Mouse wheel up / down |
| **Move up** / **Move down** | `↑` / `↓` |
| **Place** | `E` |
| **Cancel** | `Backspace` |
| **Take in hand** | `H` |
| **Throw** | Left mouse button |
| **Drop** | `G` |
| **Kick** | `G` |

The key to pick up is `E`.

---

## Settings

[![The Settings page: theme, language and admin command](/images/items-placeables/settings.webp)](/images/items-placeables/settings.webp){target="_blank"}

| Setting | Default | What it does |
| :--- | :--- | :--- |
| **Theme** | FwB | The look of the menus, notifications and key hints: FwB, Dark Grey, White or Fluid Glass |
| **Language** | English | For every player on the server |
| **Admin command** | `/fwb_placeables` | Opens this menu |
| **Use the player menu** | On | Players open a list of their items and pick one to place |
| **Command** | `/placeprop`, on | Opens the player menu. It has its own switch |
| **Key** | `F9`, on | Opens it too. It has its own switch |

[![The Player menu tab: the command and the key, each with its own switch](/images/items-placeables/settings-player.webp)](/images/items-placeables/settings-player.webp){target="_blank"}

::: tip Changing the player menu's key
FiveM remembers a key per player. A new key works for players who join for the first time after the change. Everyone else changes it in the game under **Settings → Key Bindings → FiveM**.
:::

### Language

These 11 are included: English, Arabic, Dutch, French, German, Italian, Polish, Portuguese, Russian, Spanish and Turkish.

To change a text, open the language's file in `locale/`, such as `locale/de.lua`, change the text on the right and restart the script.

To add a language:

1. Copy `locale/en.lua` to a new file, for example `locale/sv.lua`.
2. Change `Locales['en']` to `Locales['sv']` and translate the texts on the right. Keep every `%s`: the script fills them in.
3. Restart the script and pick the language in the menu.

A text you leave out shows in English.

### Add a theme

Open `bridge/themes.lua`, copy one block, give it a new `id` and `label`, change the colors and restart the script. It then shows in the menu. Leave `default = true` out of your copy.

---

## Bridge

The framework, inventory and notification the script works with. Leave them on **Automatic** to use the first supported one that runs, or pick one yourself. See [Integrations](./integrations).

[![The Bridge page: framework, inventory and notifications](/images/items-placeables/bridge.webp)](/images/items-placeables/bridge.webp){target="_blank"}

### Dirty money

Only for QBCore and Qbox, where dirty money is an item. On ESX the `black_money` account is used.

| Setting | Default | What it does |
| :--- | :--- | :--- |
| **Item** | `markedbills` | The name of your dirty money item |
| **Each item holds its value** | On | On: an item carries its own amount. Off: one item is worth 1 |
