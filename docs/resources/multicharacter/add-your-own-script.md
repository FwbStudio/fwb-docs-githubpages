---
title: Multicharacter — Add Your Own Script | FWB Studio Docs
description: Connect an appearance, housing or inventory script to FWB Multicharacter — every bridge function with its arguments, types, return values and examples.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
  <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/package/7910028" target="_blank" rel="noreferrer">Purchase on Tebex</a>
</div>

# Multicharacter — Add Your Own Script

If your script isn't on [Supported Scripts](./supported-scripts), connect it with an open file. You never change the locked code, and every function you leave out has a fallback.

| Your script | Copy | Then |
| :--- | :--- | :--- |
| Appearance / clothing | `bridge/appearance/_template` | Rename the folder to your script's name |
| Housing | `bridge/housing/_template` | Rename the folder to your script's name |
| Inventory | — | Add one line in `bridge/inventory.lua` |
| Framework (modified) | — | Change `bridge/framework/<name>/server.lua` and `client.lua` |

Run `refresh` and restart `fwb_multicharacter` after adding files.

---

## Appearance Script

In both `server.lua` and `client.lua`, change `_template` to your script's name and set:

| Field | Type | What it is |
| :--- | :--- | :--- |
| `resource` | string | Your appearance script's resource name. Empty = the folder is skipped |
| `order` | integer | When several appearance scripts run, the lowest is used |

### The look: `entry`

`looks()` on the server returns one `entry` per character. The client functions get the same `entry` back.

| Field | Type | What it is |
| :--- | :--- | :--- |
| `entry.raw` | any | Your script's own saved data, unchanged |
| `entry.look` | table or nil | The same look in the [FwB format](#the-fwb-look-format). Leave it out if you only have `raw` |
| `entry.model` | string or number | The ped model, e.g. `'mp_m_freemode_01'` |

### Server functions

| Function | Arguments | Returns | When it runs |
| :--- | :--- | :--- | :--- |
| `looks(characters)` | `characters`: list of `{ id, sex, look, lookModel }` | `{ [id] = entry }` | Before the select screen shows. A character you leave out gets the framework's skin data |
| `deleted(id)` | `id`: string | — | A character was deleted: remove its look from your own table |
| `allowCreator(src)` | `src`: integer, server id | — | A new character is about to open your creator. For creators that ask for money or permission |
| `startLook(sex)` | `sex`: `'m'` or `'f'` | table or nil | Only with `ownStartLook`: your script's own starting look |

`ownStartLook = { file = 'config.lua', setting = 'Config.StartingClothes' }` is a table, not a function. It tells the admin menu that your script has its own starting look, and where.

::: tip Why some supported scripts don't have every function
`deleted` isn't needed when the look is in the framework's own tables: the framework removes it. `allowCreator` is only needed by creators that ask before saving. Each supported script's file says at the top which functions it leaves out, and why.
:::

```lua
AppearanceBridges.server['my-appearance'] = {
    resource = 'my-appearance',
    order = 5,

    looks = function(characters)
        local ids, out = {}, {}
        for _, c in ipairs(characters) do ids[#ids + 1] = c.id end
        local rows = MySQL.query.await('SELECT owner, model, data FROM my_appearance WHERE owner IN (?)', { ids })
        for _, r in ipairs(rows) do out[r.owner] = { raw = json.decode(r.data), model = r.model } end
        return out
    end,

    deleted = function(id)
        MySQL.update('DELETE FROM my_appearance WHERE owner = ?', { id })
    end,
}
```

### Client functions

| Function | Arguments | Returns | Left out or `false` |
| :--- | :--- | :--- | :--- |
| `openCreator(sex, model, done)` | `sex`: `'m'` / `'f'` · `model`: string · `done`: call it once, `done(true)` = saved, `done(false)` = cancelled | boolean: is it open | `creatorAfterSpawn` runs instead |
| `creatorAfterSpawn(sex)` | `sex` | — | For creators that can't tell when they close |
| `loadPlayer(entry)` | `entry`, or nil without a saved look | boolean: dressed | The script puts on `entry.look` |
| `dressPed(ped, entry)` | `ped`: integer, the ped's handle · `entry` | boolean: dressed | The script puts on `entry.look` |
| `startLook(look, sex)` | `look`: the admin's starting look, or what your server `startLook` returned · `sex` | boolean: done | The script puts it on |
| `readPlayer()` | — | a look in the FwB format, or nil | The script reads it from the ped |
| `editLook(done)` | `done(true)` = finished, `done(false)` = cancelled | boolean: is it open | **Set in game** isn't offered |
| `restore()` | — | boolean: done | The look the admin wore before is put back |

```lua
AppearanceBridges.client['my-appearance'] = {
    resource = 'my-appearance',
    order = 5,

    openCreator = function(sex, model, done)
        exports['my-appearance']:OpenCreator(function(saved) done(saved == true) end)
        return true
    end,

    loadPlayer = function(entry)
        if not entry or not entry.raw then return false end
        exports['my-appearance']:ApplyToPlayer(entry.raw)
        return true
    end,

    dressPed = function(ped, entry)
        if not entry.raw then return false end
        exports['my-appearance']:ApplyToPed(ped, entry.raw)
        return true
    end,
}
```

### The FwB look format

| Field | Data |
| :--- | :--- |
| `model` | string, e.g. `'mp_f_freemode_01'` |
| `heritage` | `{ mother = 0-45, father = 0-45, shapeMix = 0.0-1.0, skinMix = 0.0-1.0 }` |
| `face` | 20 numbers from -1.0 to 1.0 |
| `overlays` | `['0'-'12'] = { style = -1 (none) to 255, opacity = 0.0-1.0, color = 0-63 }` |
| `hair` | `{ style, texture, color = 0-63, highlight = 0-63 }` |
| `eyeColor` | 0 to 31 |
| `components` | `['0'-'11', not '2'] = { drawable, texture }` |
| `props` | `['0'-'13'] = { drawable = -1 (none) or a number, texture }` |
| `tattoos` | list of `{ collection = 'mpbeach_overlays', overlay = 'MP_Bea_M_Back_000' }` |

---

## Housing Script

Fill in `server.lua`; there is no client file.

| Field or function | Type | What it is |
| :--- | :--- | :--- |
| `H.name` | string | An id, e.g. `'my_housing'`. Empty = the folder is skipped |
| `H.label` | string | The name in the admin menu |
| `H.resource` | string | The housing script's resource name |
| `H.order` | integer | The lowest comes first |
| `H.homes(charId)` | function | Returns the list of homes the character owns or has a key to |
| `H.detect()` | function, optional | Returns `true` when the script is on this server. Left out: its resource is started |
| `H.count()` | function, optional | Returns how many homes are owned, for the admin menu |

Each home that `homes` returns:

| Field | Type | |
| :--- | :--- | :--- |
| `id` | string or number | Unique in your housing script |
| `label` | string | The name on the map card |
| `address` | string, optional | The line under it |
| `role` | `'owner'` or `'key'` | Owns it, or only has a key |
| `x`, `y`, `z` | number | The front door |
| `h` | number, optional | Heading |

```lua
function H.homes(charId)
    local out = {}
    local rows = MySQL.query.await('SELECT id, label, door FROM my_houses WHERE owner = ?', { charId }) or {}
    for _, r in ipairs(rows) do
        local d = json.decode(r.door)
        out[#out + 1] = { id = r.id, label = r.label, role = 'owner', x = d.x, y = d.y, z = d.z, h = d.w }
    end
    return out
end
```

`charId` is `char1:<license>` on ESX and the citizenid on QBCore / Qbox.

---

## Inventory

One line in `bridge/inventory.lua`. See [Inventories](./editable-files/server#inventories).

---

## Framework Functions

`bridge/framework/<esx, qbcore, qbox>/server.lua` holds everything the script asks of the framework. Change one only when your framework is modified; keep its arguments and what it returns.

| Function | Returns |
| :--- | :--- |
| `F.account(src)` | The player's license, without `license:` |
| `F.characters(account, maxSlot, src)` | The list of characters |
| `F.login(src, id)` | `true`, or `false` and an error |
| `F.create(src, account, slot, info)` | `true` and the new id, or `false` and an error |
| `F.delete(id, src)` | `true` when deleted |
| `F.logout(src)` | — |
| `F.loaded(src)` | The id of the loaded character, or nil |
| `F.sourceOf(id)` | The server id of the player on that character, or nil |
| `F.info(id)` | `{ firstname, lastname, account }`, or nil |
| `F.rename(id, first, last)` | `true` when renamed |
| `F.addItem(src, item, count, metadata)` | `true` when given |
| `F.starterItems()` | The framework's own starter list |
| `F.lastPosition(src)`, `F.defaultSpawn()` | `{ x, y, z, h }` |
| `F.job(src)` | The job's name and grade |
| `F.jobs()` | Every job with its grades |
| `F.vehicles(ids)` | `{ [id] = number of vehicles }` |

The arguments and types of every function are written above it in `bridge/framework/esx/server.lua`.
