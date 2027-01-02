---
title: Carwipe Integrations | FWB Studio Docs
description: Garages, impounds, frameworks, notifications, Discord and the open files of Carwipe (fwb_carwipe) for FiveM on ESX, QBCore and Qbox.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
  <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/package/7426481" target="_blank" rel="noreferrer">Purchase on Tebex</a>
</div>

# Carwipe — Integrations

Everything you can read and change yourself is in the `bridge/` folder.

| File | What is in it |
| :--- | :--- |
| `bridge/garage/garages.lua` | The garages and impounds it knows |
| `bridge/garage/custom.lua` | Your own garage |
| `bridge/framework/` | ESX, QBCore and Qbox |
| `bridge/notify/` | Notifications |
| `bridge/hooks.lua` | Your own code before, during and after a wipe |
| `bridge/webhook.lua` | Your Discord webhook |
| `bridge/remove.lua` | How a vehicle is taken off the map |
| `bridge/themes.lua` | The looks of the menu |

The texts are in `locale/`.

---

## Garages and Impounds

The first one that runs is used, or the one you pick on the **Bridge** page.

| Cars can go to | Garages |
| :--- | :--- |
| The garage and the impound | `blaze_garages`, `codem-garagesv2`, `EC_garage`, `esx_advancedgarage`, `esx_garage`, `fivegarage`, `luke_garages`, `lunar_garage`, `MojiaGarages`, `mono_garage`, `msk_garage`, `qb-garage`, `qb-garages`, `qbx_garages`, `rhd_garage`, `ss-garage`, `ubi-garage` |
| Only the garage | `cd_garage`, `esx_garageinstance`, `htb_garage`, `jg-advancedgarages`, `kr_garages`, `mGarage`, `neon-garage`, `op-garages`, `six-garages`, `v_garage`, `zth_garages` |
| Only the impound | `as-garages`, `aty_garage_v2`, `drs_garages`, `okokGarage`, `qs-advancedgarages`, `tgiann-realparking`, `tx_garage`, `vms_garagesv2`, `zloma_garages` |

Is your garage not in the list? Add it yourself, or open a ticket.

### Your Own Garage

Open `bridge/garage/custom.lua`, remove the dashes in front of the example and fill in your garage:

```lua
table.insert(Garages, 1, {
    resource = 'my_garage',              -- the folder name of your garage
    out = 'stored = 0',                  -- how the database says "this car is out"
    garage = { set = 'stored = 1' },     -- what is written to put it in the garage
    impound = function(car)              -- or an export of your garage
        return exports['my_garage']:ImpoundVehicle(car.plate) ~= false
    end,
})
```

`car` has `vehicle`, `netId`, `plate`, `model` and `owner`. Every field is explained at the top of `garages.lua`. Leave out `garage` or `impound` if your garage doesn't have it. Restart the script: the **Bridge** page shows your garage.

---

## Trunk and Glovebox

`ox_inventory` and `qb-inventory` save these by plate in the database, not in the vehicle. A player's car has its things when it comes back from the garage or the impound.

---

## Discord

1. In Discord: channel settings → **Integrations** → **Webhooks** → **New Webhook** → **Copy Webhook URL**
2. Paste it between the quotes in `bridge/webhook.lua` and restart the script
3. Turn on **Message on Discord** on the **History** page

The webhook stays on the server. Players never get it.

---

## Your Own Code

`bridge/hooks.lua` has these functions. An error in one of them shows in the console and never stops the wipe.

| Function | When |
| :--- | :--- |
| `WipeStartNotification(seconds)` | The countdown starts |
| `CarWipeStarted()` | The wipe starts |
| `CanWipeVehicle(vehicle, plate, owned)` | For each vehicle. Return `false` and it stays |
| `BeforeSuccessfullyWiped(vehicle, plate, owned)` | Right before a vehicle is removed |
| `AfterSuccessfullyWiped(plate, owned, goal)` | Right after. `goal` is `'garage'`, `'impound'` or `'remove'` |
| `CarWipeFinished(removed)` | The wipe is done |

From another script, use the [exports and events](./exports/server).

---

## Persistent Vehicles

`AdvancedParking` is told when a vehicle is removed, so it doesn't bring it back. For another script of this kind, add its call in `bridge/remove.lua`.
