---
title: VIP Shop Integrations | FWB Studio Docs
description: FWB VIP Shop bridges for FiveM — supported frameworks, inventories and notifications, and how to add your own in the open bridge folder.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
</div>

# VIP Shop — Integrations

**Settings → Bridge** shows the scripts the shop works with. Leave them on **Automatic** to use the first supported one that runs, or pick one yourself. If the one you picked isn't running, the shop goes back to automatic.

[![The Bridge page: the framework, notifications and inventory in use](/images/vip-shop/guide/settings-bridge.webp)](/images/vip-shop/guide/settings-bridge.webp){target="_blank"}

---

## Supported Scripts

| Kind | Supported |
| :--- | :--- |
| Framework | ESX (`es_extended`), QBCore (`qb-core`), Qbox (`qbx_core`) |
| Notifications | FWB Notify (`fs_notify`), built in, `ox_lib`, `okokNotify`, `mythic_notify`, framework |
| Inventory | `ox_inventory`, `qb-inventory`, `ps-inventory`, `lj-inventory`, `jpr-inventory`, `qs-inventory`, `codem-inventory`, `core_inventory`, `ak47_inventory`, `one_inventory`, `tgiann-inventory`, `origen_inventory`, framework |

On **Automatic**, notifications use FWB Notify when it runs, and the built-in ones otherwise.

There is nothing to set for vehicle keys. Bought vehicles are saved in the garage, and your garage or key script gives the keys when they are taken out.

---

## Add Your Own Script

The files in `bridge/` are open. Restart `fwb_vipshop` after a change.

| Your script | What to do |
| :--- | :--- |
| Inventory | Add one line to `LIST` in `bridge/inventory.lua` |
| Notifications | Copy a file in `bridge/notify/`, change the name, the resource and the function |
| Modified framework | Change `bridge/framework/<name>/server.lua` |

### Inventory example

```lua
{ 'my-inventory', function(inv, src, item, count, metadata)
    return inv:GiveItem(src, item, count, metadata)
end },
```

`inv` is your inventory's exports. Return `false` when the item was not given: the player then keeps it in the stash. In the same file, `ITEMS` and `PICTURES` tell the item picker where your items and their pictures are.

### Notification example

```lua
local E = Bridge.register('notify', 'my_notify', { label = 'My Notify', resource = 'my_notify', priority = 20 })

function E.notify(src, msg, kind, duration)
    TriggerClientEvent('my_notify:show', src, msg, kind, duration)
end
```

`kind` is `success`, `info` or `error`. With **Automatic**, the lowest `priority` that runs is used.
