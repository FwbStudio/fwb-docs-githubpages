---
title: Gun Jamming Configuration | FWB Studio Docs
description: Every setting of Gun Jamming v2.0 (fwb_gunjamming) in the in-game admin menu for FiveM — jam and unjam chance per weapon, add-on guns, accidental fire, causes, jobs, theme and language.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
  <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/package/7426484" target="_blank" rel="noreferrer">Purchase on Tebex</a>
</div>

# Gun Jamming — Configuration

There is **no config file**. Type `/fwb_gunjamming`, change what you want and press **Save**. It applies at once for every player; no restart is needed. **Discard** puts everything back to the last save.

| Page | What you set there |
| :--- | :--- |
| [Jamming](#jamming) | Jamming on or off, accidental fire, sounds, jobs and how a jam is cleared |
| [Causes](#causes) | Rain, water and overheating |
| [Weapons](#weapons) | Which guns can jam, and how often |
| [Settings](#settings) | Theme, language and admin command |
| [Bridge](#bridge) | The framework |

---

## Jamming

[![The General tab of the Jamming page](/images/gun-jamming/jamming.webp)](/images/gun-jamming/jamming.webp){target="_blank"}

| Setting | Default | What it does |
| :--- | :--- | :--- |
| **Guns can jam** | On | Off: no gun on the server jams |
| **Accidental fire sound** | On, 25% | See [below](#accidental-fire) |
| **Jam sounds** | On | A click when a gun jams, and gun sounds while the player clears it |
| **Guns never jam for** | Nobody | See [below](#jobs-whose-guns-never-jam) |

### Accidental fire

While a player clears a jam, the gun can go off by accident. The percentage beside the switch says how often: **100%** is every time, **25%** is about one in four, at random.

* Each weapon has its **own sound**. Players nearby hear it too.
* It goes straight up and **hits nobody**.
* It **uses no bullet**, and an empty gun never goes off.

### Jobs whose guns never jam

1. Choose **Certain jobs** at **Guns never jam for** and press **Choose jobs**.
2. Tick the jobs on the left, up to 30. On QBCore and Qbox, gangs work too.
3. Click a job and choose its grades on the right, or keep **All grades**.
4. Press **Done**, then **Save**.

Is a job not in the list? Type its name in the search. It then counts for every grade.

[![Choosing jobs on the left and their grades on the right](/images/gun-jamming/jobs.webp)](/images/gun-jamming/jobs.webp){target="_blank"}

### Clearing a jam

[![The Clearing a jam tab: key, time and the small game, with what players see](/images/gun-jamming/clearing.webp)](/images/gun-jamming/clearing.webp){target="_blank"}

| Setting | Default | What it does |
| :--- | :--- | :--- |
| **Key** | `E` | Players press it to clear the jam. It is the same for every player |
| **Time** | 1.5 s | How long clearing takes, 0.5 to 15. The player can keep walking |
| **Small game** | Off | Players press the key at the right moment first |
| **Hits needed** | 2 | How many times in a row, 1 to 5 |
| **Speed** | 2 | 1 is slow, 5 is very fast |
| **Size of the zone** | 20% | Bigger is easier, 8 to 50 |

---

## Causes

While one of these is there, a gun jams **twice as often**. Two at the same time don't count double, and it never goes above 100%. When a gun jams meanwhile, the key hint shows the reason.

[![The Causes page: rain, water and overheating](/images/gun-jamming/causes.webp)](/images/gun-jamming/causes.webp){target="_blank"}

| Cause | Default | What it does |
| :--- | :--- | :--- |
| **Rain** | On | It rains and the player is outside. In a car the gun stays dry, on a bike it doesn't |
| **Water** | On, 60 s | After swimming the gun is wet for this long, 5 to 600 seconds |
| **Overheating** | On | After this many bullets without a break the gun is hot: 90, from 5 to 500. It is cold again after 20 seconds, from 1 to 300 |

Water and heat never break a gun. They only make it jam more often.

---

## Weapons

Only the guns in this list can jam.

[![The Weapons page: each gun with its jam chance and unjam chance](/images/gun-jamming/weapons.webp)](/images/gun-jamming/weapons.webp){target="_blank"}

| Setting | Range | What it does |
| :--- | :--- | :--- |
| **Jam chance** | 0 to 100% | How often a bullet jams the gun. 1% is about 1 jam in 100 bullets, 100% jams on every bullet |
| **Unjam chance** | 1 to 100% | How often clearing works. At 100% it always works. Lower: it can fail and the player tries again |
| **Can jam** | On or off | Off: the gun stays in the list but doesn't jam |

The list starts with `WEAPON_PISTOL` (jam chance 100%) and `WEAPON_COMBATPISTOL` (30%). Both have an unjam chance of 100%.

::: tip Which number is right?
For a server where players shoot a lot, start low, for example at 1 or 2%, and raise it if jams are too rare.
:::

### Add a gun

1. Press **Add a gun**.
2. Type its spawn name, for example `WEAPON_SMG`. Add-on guns work the same way.
3. Press **Verify**. The menu checks that the gun exists on your server.
4. Press **Add**. It starts with a jam chance of 30% and an unjam chance of 100%.
5. Set its chances and press **Save**.

[![Adding a gun: the name was verified and can be added](/images/gun-jamming/add-gun.webp)](/images/gun-jamming/add-gun.webp){target="_blank"}

To take a gun out of the list, press the bin at the end of its line and then **Save**.

---

## Settings

[![The Settings page: theme, language and admin command](/images/gun-jamming/settings.webp)](/images/gun-jamming/settings.webp){target="_blank"}

| Setting | Default | What it does |
| :--- | :--- | :--- |
| **Theme** | FwB | The look of the menu and the key hints: FwB, Dark Grey, White or Fluid Glass |
| **Language** | English | For every player on the server |
| **Admin command** | `/fwb_gunjamming` | Opens this menu |

### Language

These 11 are included: English, Arabic, Dutch, French, German, Italian, Polish, Portuguese, Russian, Spanish and Turkish.

To change a text, open the language's file in `locale/`, such as `locale/de.lua`, change the text on the right and restart the script.

To add a language:

1. Copy `locale/en.lua` to a new file, for example `locale/sv.lua`.
2. Change `Locales['en']` to `Locales['sv']` and translate the texts on the right. Keep every `%s`: the script fills them in.
3. Restart the script and pick the language in the menu.

A text you leave out shows in English.

---

## Bridge

The framework the script works with. Leave it on **Automatic** to use the one that runs, or pick it yourself. If the one you picked isn't running, the script goes back to automatic.

---

## Open Files

These files are open. Restart `fwb_gunjamming` after a change.

| File | What you can change |
| :--- | :--- |
| `bridge/default/animation.lua` | The animation and the sounds while a player clears a jam |
| `bridge/themes.lua` | The themes. Copy one block, give it a new `id` and `label` and change the colors. It then shows in the menu |
| `bridge/framework/` | One file for each framework, for a modified framework |
| `locale/` | The texts, one file for each language |
