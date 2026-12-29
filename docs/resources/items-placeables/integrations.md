---
title: Items Placeables Integrations | FWB Studio Docs
description: Items Placeables bridges for FiveM — supported frameworks, inventories and notifications of fwb_placeables, and how to add your own in the open bridge folder.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
  <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/package/7426487" target="_blank" rel="noreferrer">Purchase on Tebex</a>
</div>

# Items Placeables — Integrations

The **Bridge** page of `/fwb_placeables` shows the scripts it works with. Leave them on **Automatic** to use the first supported one that runs, or pick one yourself. If the one you picked isn't running, the script goes back to automatic.

---

## Supported Scripts

| Kind | Supported |
| :--- | :--- |
| Framework | ESX (`es_extended`), QBCore (`qb-core`), Qbox (`qbx_core`) |
| Inventory | `ox_inventory`, `qb-inventory`, `ps-inventory`, `lj-inventory`, `pappu-inventorynp`, `jpr-inventory`, `qs-inventory`, `codem-inventory`, `core_inventory`, `ak47_inventory`, `one_inventory`, `tgiann-inventory`, `origen_inventory`, `jaksam_inventory`, framework |
| Notifications | FWB Notify (`fs_notify`), built in, `ox_lib`, `okokNotify`, framework |
| Interaction | [FWB Interact](/resources/interact/), with Press E or a target |

* On **Automatic**, notifications use FWB Notify when it runs, and the built-in ones otherwise.
* The [36 ready-made items](./item-templates) are written for almost all of these inventories. There is no template for `origen_inventory` and `pappu-inventorynp` yet.
* `codem-inventoryv2` is not supported yet.
* The plain ESX inventory has no item data, so there is no ammo or durability to keep.
* Do players press `E` or use a target? You choose that for all your scripts at once in [FWB Interact](/resources/interact/configuration).

---

## Add Your Own Script

The files in `bridge/` are open, and a new file loads by itself. Restart `fwb_placeables` after a change.

| Your script | What to do |
| :--- | :--- |
| Inventory | Copy a file in `bridge/inventory/`, change the name, the resource and the functions |
| Notifications | Copy a file in `bridge/notify/`, change the name, the resource and the function |
| Modified framework | Change the file in `bridge/framework/` |

### Inventory example

`bridge/inventory/my_inventory.lua`:

```lua
local E = Bridge.register('inventory', 'my_inventory', { resource = 'my_inventory', priority = 20 })
E.client.images = 'nui://my_inventory/html/images/'
if not IsDuplicityVersion() then return end

local inv = exports['my_inventory']

function E.server.items(src) return Bridge.itemList(inv:GetItems(src)) end
function E.server.count(src, name) return inv:GetCount(src, name) or 0 end
function E.server.canCarry(src, name, count) return inv:CanCarry(src, name, count) and true or false end
function E.server.add(src, name, count, metadata) return inv:AddItem(src, name, count, metadata) and true or false end
function E.server.remove(src, name, count, slot) return inv:RemoveItem(src, name, count, slot) and true or false end
```

The names after `inv:` are your inventory's own exports. `add` and `remove` have to return `true` only when it really worked. The top of `bridge/inventory/ox_inventory.lua` explains every function, also the optional ones.

### Notification example

`bridge/notify/my_notify.lua`:

```lua
local E = Bridge.register('notify', 'my_notify', { label = 'My Notify', resource = 'my_notify', priority = 20 })

function E.client.notify(n)
    exports.my_notify:show(n.title, n.description, n.type, n.duration)
end
```

`n.type` is `success`, `info`, `warning` or `error`, and `n.duration` is in milliseconds. The built-in notification has priority 2. Give yours a lower number to use it on **Automatic**, or pick it on the Bridge page.
