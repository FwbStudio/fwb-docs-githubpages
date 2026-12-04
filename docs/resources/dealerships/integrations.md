---
title: Dealership Creator Integrations | FWB Studio Docs
description: Dealership Creator bridges for FiveM — frameworks, notifications, progress bars, text UI, vehicle keys, fuel, weather, HUD, banking, logs and themes.
---

# Dealership Creator — Integrations

Everything outside the script goes through a bridge in `bridge/`. On **auto**, the first one that is running is used; pick another in **Settings → General → Bridges**. Every file in `bridge/` is open to edit, and a new file dropped in a folder loads on restart.

---

## Bridges

| Kind | Folder | Supported |
| :--- | :--- | :--- |
| Framework | `bridge/framework/` | ESX, QBCore, Qbox |
| Notifications | `bridge/notify/` | **Built in** (default), framework, ox_lib, okokNotify, mythic_notify, fs_notify |
| Progress bar | `bridge/progressbar/` | **Built in** (default), ox_lib, esx_progressbar, progressbar (QB), fwb_hud, none |
| Text UI | `bridge/textui/` | **Built in** (default), ox_lib, esx_textui, okokTextUI, qb-core |
| Interaction | `bridge/target/` | fwb_interact (or cr_interact): Press E, or Target through ox_target / qb-target / qtarget |
| Vehicle keys | `bridge/keys/` | fwb_vehiclekeys, qb-vehiclekeys, qbx_vehiclekeys, qs-vehiclekeys, mk_vehiclekeys, wasabi_carlock, none |
| Fuel | `bridge/fuel/` | ox_fuel, LegacyFuel, cdn-fuel, lc_fuel, ps-fuel, native |
| Weather | `bridge/weather/` | cd_easytime, qb-weathersync, qbx_weathersync, native (clear sky and fixed time while the picture studio takes pictures) |
| HUD | `bridge/hud/` | fwb_hud, native (the HUD is hidden while a menu is open) |
| Banking | `bridge/banking/` | qb-banking, Renewed-Banking, wasabi_banking, okokBanking, esx_addonaccount, qb-management, custom |
| Logs | `bridge/logs/custom.lua` | Your own Lua function (Logs page → Send to: Custom) |

### Banking (society shops)

Society shops charge a job or gang account through the banking bridge. With no banking script, a society purchase is refused and the server console says so. For a banking script that isn't listed, fill `bridge/banking/custom.lua` (`balance`, `remove`, `add`).

### Vehicle keys

The buyer gets the owner's key; test drives and truck jobs give a temporary key that is taken back afterwards. With `fwb_vehiclekeys`, owners always have their key even without this bridge.

---

## Themes

`bridge/themes.lua` holds the menus' themes: **FwB** (default), **Dark Grey**, **White** and **Fluid Glass**. The admin picks one in **Settings → General → Theme**, and it is used for every player.

To add your own, copy one block, give it a new `id` and `label`, change the colours and restart the resource:

```lua
{
    id = 'ocean', label = 'Ocean',
    accent = '#39d2ff',
    panel = { '#111c2e', '#090f1c' }, surface = '#14213a',
    text = '#eef4fb', muted = '#8496b0',
},
```

`light = true` makes a light menu, `fluid = true` the glass look with the flowing highlight.
