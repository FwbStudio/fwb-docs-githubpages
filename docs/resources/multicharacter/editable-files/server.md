---
title: Multicharacter Server Editable Files | FWB Studio Docs
description: FWB Multicharacter open server files — hooks, starter items, inventory, tables to delete or keep, logs, languages, housing and appearance bridges.
---

# Multicharacter — Editable Files (Server)

The whole `bridge/` folder and the language files in `locale/` are open (not escrowed). Keep your copy when you update.

| File | What it is for |
| :--- | :--- |
| `bridge/hooks/server.lua` | Your own rules: stop or change actions, react to events |
| `bridge/starter.lua` | Items a new character gets at its first spawn |
| `bridge/inventory.lua` | How starter items are given (add your inventory here) |
| `bridge/delete.lua` | Which tables are cleaned or kept when a character is deleted |
| `bridge/logs.lua` | Your own logger, next to Discord and Fivemanage (set in the admin menu) |
| `bridge/housing/<script>/server.lua` | One folder per housing script ([Supported Scripts](../supported-scripts#housing-scripts)) |
| `bridge/appearance/<script>/server.lua` | One folder per appearance script ([Supported Scripts](../supported-scripts#appearance-scripts)) |
| `bridge/framework/<esx, qbcore, qbox>/server.lua` | The framework code, if your framework is modified |
| `bridge/spawns.lua` | The spawn places a new install starts with, also behind **Get defaults** (pictures in `bridge/spawns/`) |
| `bridge/scenes.lua` | The 7 built-in scenes |
| `bridge/intro.lua` | The plane arrival and the sleep / wake-up animations |
| `bridge/compat/server.lua` | Old events of `esx_multicharacter` and `qb-multicharacter` that are still answered |
| `locale/<code>.lua` | The texts in each language ([Languages](../installation#languages)) |
| `bridge/themes.lua` | The menu themes |

---

## Hooks — `bridge/hooks/server.lua`

**`before.<name>(data)`** runs before something happens. `return false` stops it, `return false, 'Text'` stops it and shows the player the text. You may change the fields marked *changeable*.

In every hook, `source` is the player's server id (integer), `id` the character's id (string: ESX `char1:<license>`, QBCore / Qbox the citizenid) and `account` the player's license (string).

| Hook | Runs when | Other data | Changeable |
| :--- | :--- | :--- | :--- |
| `openSelect` | The select screen is about to open. `false` kicks the player with your text | — | — |
| `slots` | The player's slots are counted | `slots`: integer | `slots` |
| `selectData` | The character cards are about to be sent | `characters`: list of [cards](#a-character-card) | `characters` |
| `play` | A player presses Play | `character`: table (`firstname`, `lastname`, `dob`, `sex`, `job`, `jobName`, `grade`, `cash`, `bank`, `dirty` ...) | — |
| `create` | The registration form was sent and checked | `slot`: integer, `details`: `{ firstname, lastname, dob = 'DD/MM/YYYY', sex = 'm' / 'f', height, nationality }` | `details` |
| `delete` | A character is about to be deleted | `admin`: boolean, `true` = by an admin | — |
| `spawnData` | The spawn map's places are about to be sent | `isNew`: boolean, `last`: `{ x, y, z }` or nil, `homes`, `places`: lists | `homes`, `places` |
| `spawn` | A place was picked | `isNew`: boolean, `place`: `'last'`, a home's id or a place's id, `position`: `{ x, y, z, h }` | `position` |
| `starterItems` | Starter items are about to be given | `items`: list of `{ item, count, metadata }` | `items` |
| `adminAction` | An admin changes something in the menu | `action`: string, e.g. `'settings:save'`, `payload`: table | — |

#### A character card

`id`, `slot`, `firstname`, `lastname`, `dob`, `sex`, `height`, `job` (label), `grade` (label), `cash`, `bank`, `dirty`, `vehicles`, `kills`, `deaths`, `playtime` (minutes), `lastPlayed` (unix time, 0 = never).

**`after.<event>(data)`** runs after something happened. Each is also sent as the server event `fwb_multicharacter:<event>`.

| Event | data |
| :--- | :--- |
| `selectOpened` | `source, account, characters` |
| `created` | `source, account, id, slot, details` |
| `loaded` | `source, account, id, isNew` (boolean) |
| `deleted` | `id, name, source` (nil when an admin or another script did it)`, admin` (boolean)`, by, reason` |
| `unloaded` | `source, id` |
| `died` | `source, id, killer` (server id or nil)`, killerId` (character id or nil) |

```lua
-- A police character can only be played by players with the police ACE
function before.play(data)
    if data.character.jobName == 'police' and not IsPlayerAceAllowed(data.source, 'group.police') then
        return false, 'Ask a supervisor to unlock this character.'
    end
    return true
end
```

---

## Starter items — `bridge/starter.lua` {#starter-items}

```lua
StarterItems = {
    useFrameworkList = true, -- QBCore / Qbox: also give QBCore.Shared.StarterItems
    items = {
        { item = 'phone', count = 1 },
        { item = 'id_card', count = 1, metadata = function(c) return { firstname = c.firstname, lastname = c.lastname } end },
    },
}
```

Given **once**, when the new character first stands in the world. ESX already gives its own `Config.StartingInventoryItems`; keep only one of the two lists. `StarterItems.forCharacter(character)` can give different items per character.

---

## Inventories — `bridge/inventory.lua` {#inventories}

[12 inventories](../supported-scripts#inventories-starter-items) are listed; the first one that runs gives the item. When none runs, or its call fails, the framework gives it. Add yours as one line in `Inventory.list`:

```lua
{ 'my-inventory', function(inv, src, item, count, metadata) return inv:GiveItem(src, item, count, metadata) end },
```

| Argument | Type | What it is |
| :--- | :--- | :--- |
| `inv` | table | The exports of that resource |
| `src` | integer | The player's server id |
| `item` | string | The item's name |
| `count` | integer | 1 or more |
| `metadata` | table or nil | The item's extra data |

Return `false` when the item was not given. Put your line above `ox_inventory` and `qb-inventory`: other inventories can answer to those names too.

---

## Deleting characters — `bridge/delete.lua` {#deleting-characters}

Automatic on ESX, QBCore and Qbox: every table with an `identifier`, `owner` or `citizenid` column is found by itself, also those of your other scripts, and this character's rows are deleted. Other characters of the same player are not touched.

* `tables` — delete these too: tables whose column has another name, with that column.
* `keep` — whitelist: tables of your other scripts that are never touched.
* `columns` — the column names that are searched for.

```lua
CharacterDelete = {
    tables = {
        { table = 'my_garage', column = 'char_owner' },
    },
    keep = {
        'my_ban_list',
    },
    columns = { 'identifier', 'owner', 'citizenid' },
}

function CharacterDelete.after(id, info)
    exports['my-phone']:DeleteNumber(id)
end
```

::: warning
The framework's default tables can't be whitelisted: `users` on ESX, and the framework's own list on QBCore and Qbox (`players`, `player_vehicles`, `playerskins` …). To keep one of the QBCore / Qbox tables, take it out of the framework's list and add it to `keep`: `playertables` in `qb-core/server/player.lua`, `characterDataTables` in `qbx_core/config/server.lua`.
:::

Every delete is written to the table `fwb_multicharacter_deletes` (who, by whom, why, when).

---

## Logs — `bridge/logs.lua`

The Discord webhook, the Fivemanage key and what gets logged are set in the admin menu ([Logs](../installation#logs)). This file is for your own logger:

```lua
-- event = 'created', 'deleted' or 'tebex'; fields = { { 'Character', 'Jamal Rivers' }, ... }
function Logs.custom(event, title, fields)
    exports.my_logger:Add(event, title, fields)
end
```

---

## Adding a housing or appearance script

Every function with its arguments, types and an example is on [Add Your Own Script](../add-your-own-script).
