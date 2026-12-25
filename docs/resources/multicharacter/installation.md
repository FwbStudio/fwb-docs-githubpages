---
title: Multicharacter Installation | FWB Studio Docs
description: Install FWB Multicharacter on FiveM — dependencies, replacing esx_multicharacter, qb-multicharacter or the Qbox character menu, server.cfg order and the fwb_multicharacter.admin ACE.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
  <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/package/7910028" target="_blank" rel="noreferrer">Purchase on Tebex</a>
</div>

# Multicharacter — Installation

## Dependencies

| Resource | Required | Notes |
| :--- | :--- | :--- |
| `oxmysql` | Yes | The database. Tables are created on first start; there is nothing to import. |
| Framework | Yes | `es_extended`, `qb-core` or `qbx_core`. |
| `fwb_mlo_multicharacter` | Recommended | The studio map the six studio scenes stand in. Without it, players see the city scene or your own scenes. |
| Appearance script | Optional | Dresses the characters in the scene and opens the creator for new ones. See [Supported Scripts](./supported-scripts). [FWB Appearance](/resources/appearance/) works best. |
| Housing script | Optional | Homes on the spawn map. See [Supported Scripts](./supported-scripts). |
| Inventory | Optional | For starter items: 12 inventories are supported. See [Supported Scripts](./supported-scripts#inventories-starter-items). With any other, the framework's own item functions are used. |

---

## Install Steps

1. Put `fwb_multicharacter` and `fwb_mlo_multicharacter` in your `resources` folder.
2. Stop the character menu you use now (see your framework below).
3. Add it to `server.cfg` **after** `oxmysql`, your framework, your appearance script and your housing script:

```cfg
ensure oxmysql
ensure es_extended        # or qb-core / qbx_core
ensure fwb_appearance     # your appearance script
ensure fwb_mlo_multicharacter   # the studio map
ensure fwb_multicharacter
```

4. Give yourself the admin menu:

```cfg
add_ace identifier.license:YOUR_LICENSE fwb_multicharacter.admin allow
```

Without this ACE the menu doesn't open: the player sees a screen with their own `add_ace` line and a copy button.

5. Restart the server, join, and type `/fwb_multicharacter`. The setup wizard opens the first time. Every setting is explained on [Configuration](./configuration).

::: warning Don't restart the studio map
Start `fwb_mlo_multicharacter` with the server and leave it running. Restarting a map while players stand in it can crash their game. `fwb_multicharacter` itself can be restarted at any time.
:::

---

## Your Framework

### ESX

* Remove or park `esx_multicharacter`. Don't run both.
* In `es_extended/shared/config/main.lua` set:

```lua
Config.Multichar = true
```

`fwb_multicharacter` provides the name `esx_multicharacter`, so scripts that need it keep working. If ESX is not in multicharacter mode, the server console says so at start. The events `esx_multicharacter` sends at spawn and logout are sent for you, and `esx_multicharacter:relog` still works.

### QBCore

* Remove or park `qb-multicharacter` and `qb-spawn`. Character select and the spawn map are both done by `fwb_multicharacter`, and the events they send (`QBCore:Client:OnPlayerLoaded`, the house and garage data, `qb-multicharacter:client:chooseChar` on logout and others) are sent for you.

### Qbox

* Turn off Qbox's own character menu in `qbx_core/config/client.lua`:

```lua
characters = {
    useExternalCharacters = true,
    -- ...
}
```

The events of Qbox's own menu are sent for you as well.

---

## Languages

The script ships in 11 languages: English (`en`), Arabic (`ar`), German (`de`), Spanish (`es`), French (`fr`), Italian (`it`), Dutch (`nl`), Polish (`pl`), Portuguese (`pt`), Russian (`ru`) and Turkish (`tr`).

Pick one in the admin menu: **Settings → Language**. It is used for the whole server: the player screens, the admin menu and the messages.

The files are in `locale/` and are open to edit:

* **Change a word** — open your language's file (e.g. `locale/de.lua`) and change the text on the right of the `=`. Keep every `%s`: the script puts a name or a number there.
* **Add a language** — copy `locale/de.lua` to a new file (e.g. `locale/sv.lua`), change `Locales.de` to the new code (`Locales.sv`), set its `_name` and translate the text. Restart the script; it then shows in the Language list.
* A line you leave out shows in English.

Names you type yourself (spawn places, scenes, texts you changed on the registration form) are not translated.

---

## Sell Slots on Tebex

1. Open `/fwb_multicharacter` → **Extra slots → Tebex** and set how many slots the package gives.
2. In Tebex, open your package → **Game server commands** and add the two lines the page shows:

| When | Command |
| :--- | :--- |
| Purchase | `multicharacter_tebex add {id} 2 {transaction}` |
| Refund, chargeback, expiry | `multicharacter_tebex remove {id} 2 {transaction}` |

3. Set both to run even when the player is offline.

`2` is the number of slots. Tebex fills in `{id}` (the buyer's Cfx.re account) and `{transaction}`. The command works only from the server console and Tebex, never for players.

::: warning Tell your buyers: use the same Cfx.re account
The slots go to the **Cfx.re account** used at the Tebex checkout. The player must be signed in to FiveM with that **same Cfx.re account**. Put this in your package's description:

> Log in at checkout with the same Cfx.re account you use in FiveM, or the slots won't show in game.
:::

### What happens if the account isn't linked?

| Situation | What happens | What to do |
| :--- | :--- | :--- |
| The player was offline or never joined the server | Nothing is lost. The slots are saved and are there when they join. | Nothing |
| FiveM isn't linked to a Cfx.re account | The slots are saved, but don't show in game yet. | The player links **the account they paid with** in FiveM's settings, restarts FiveM and joins again. The slots then show by themselves. |
| They paid with another Cfx.re account | The slots belong to that other account. | The player signs in to FiveM with the account they paid with. Or an admin gives the slots by hand in **Extra slots → Given by hand** and removes the bought ones. |
| The player was online while buying | The slots show the next time the character list opens. | `/logout`, or join again |
| Refund, chargeback or expiry | The bought slots are taken back. Characters in those slots are locked, not deleted. | Nothing |

Every purchase is listed in **Extra slots → Tebex → Bought in Tebex** with its Cfx.re id. If a purchase isn't there, check in Tebex that the command was sent and that it is set to run while the player is offline.

---

## Logs

Open `/fwb_multicharacter` → **Logs**, paste a **Discord webhook**, a **Fivemanage key** or both, and tick what to log: deleted characters, new characters and Tebex slots. Deleted characters are also always kept in the database table `fwb_multicharacter_deletes`.

---

::: tip Updating
Keep your own copy of the `bridge/` and `locale/` folders (hooks, housing, appearance, starter items, logs, texts). Everything you set in the admin menu is in the database and stays.
:::
