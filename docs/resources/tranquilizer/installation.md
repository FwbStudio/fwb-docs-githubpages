---
title: Install FS Tranquilizer, FiveM Hospital Script | FWB Studio Docs
description: How to install FS Tranquilizer on a FiveM server. Requirements, ox_target or qb-target, inventory item, admin permission and server.cfg for ESX, QBCore and Qbox.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
  <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/package/7444827" target="_blank" rel="noreferrer">Purchase on Tebex</a>
</div>

# Tranquilizer — Installation

## Dependencies

| Resource | Required | Notes |
| :--- | :--- | :--- |
| ESX, QBCore or Qbox | Yes | Your server framework |
| `ox_target` or `qb-target` | Yes | Players start the injection with it |
| `oxmysql` | Yes | Saves running treatments |
| Ambulance script | No | See the [supported ambulance scripts](./overview#supported-ambulance-scripts). Without one, the built-in death check is used |

---

## 1. Add the item

The item is `tranquilizer_kit`. Open `fs_tranquilizer/[INSTALL_ME_FIRST]/items/` and use the file for **your** inventory:

| File | Where it goes |
| :--- | :--- |
| `ox_inventory.lua` | `ox_inventory/data/items.lua` |
| `qb-core.lua` | `qb-core/shared/items.lua` |
| `ak47_inventory.lua` | `ak47_inventory/shared/items.lua` |
| `esx_items.sql` | Run it in your database |

Then copy the picture from `[INSTALL_ME_FIRST]/images/` to your inventory's image folder.

---

## 2. Add the admin permission

Put one of these in your `server.cfg`:

```lua
# Your admin group
add_ace group.admin "fs_tranquilizer.admin" allow

# Or only one player
add_ace identifier.license:YOUR_LICENSE "fs_tranquilizer.admin" allow
```

---

## 3. Install steps

1. Create a folder named `[fs]` inside your server's `resources/` folder.
2. Put `fs_tranquilizer` in it: `resources/[fs]/fs_tranquilizer`.
3. Add the item and the permission from the steps above.
4. In your `server.cfg`, start it after your framework, `oxmysql`, your target script and your ambulance script:

```lua
ensure oxmysql

# make sure everything the script needs is started above this line
ensure [fs]
```

5. Restart your server. The database table is created by itself.
6. Type `/fs_tranquilizer` in game and set up your hospitals, beds and timers. See [Configuration](./configuration).
