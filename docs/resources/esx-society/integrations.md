---
title: ESX Society Integrations & Compatibility | FWB Studio Docs
description: ESX Society (FwB Management) integrations on FiveM ESX - original esx_society events and callbacks, banking bridges, inventories for money wash items, fwb_interact, notify and logging.
---

# ESX Society — Integrations

## Original esx_society surface

Scripts written for the original `esx_society` keep working.

### Events

| Event | Side |
| --- | --- |
| `esx_society:registerSociety` | Server |
| `esx_society:getSociety` | Server |
| `esx_society:getSocieties` | Server |
| `esx_society:checkSocietyBalance` | Server (from client) |
| `esx_society:withdrawMoney` | Server (from client) |
| `esx_society:depositMoney` | Server (from client) |
| `esx_society:washMoney` | Server (from client) |
| `esx_society:putVehicleInGarage` | Server |
| `esx_society:removeVehicleFromGarage` | Server |
| `esx_society:openBossMenu` | Client |

### Server callbacks

`esx_society:isBoss`, `esx_society:getSocietyMoney`, `esx_society:getEmployees`, `esx_society:getJob`, `esx_society:setJob`, `esx_society:setJobSalary`, `esx_society:setJobLabel`, `esx_society:setJobUniform`, `esx_society:getOnlinePlayers`, `esx_society:getVehiclesInGarage`.

Both the classic `ESX.TriggerServerCallback` and the current ESX `xLib.callback` work. Close callbacks work with the current ESX context menu and the older `ESX.UI.Menu`.

Money, employee and salary events still check that the player is a boss of that job, with the same rules as the tablet.

### Garage

The garage events use `esx_datastore` like the original: `getVehiclesInGarage` reads the `garage` list, `putVehicleInGarage` adds a vehicle and `removeVehicleFromGarage` removes the first matching plate. Start `esx_datastore` first and make sure the society's datastore exists.

See also [Client exports](./exports/client) and [Server exports](./exports/server).

## Banking

Society money always goes through the bank chosen in **Bridge > Society Banking**. Auto picks the first running bank in this order:

| Bank | Folder in `bridge/banking/` |
| --- | --- |
| esx_addonaccount (default) | `esx_addonaccount` |
| Renewed-Banking | `Renewed-Banking` |
| Wasabi Banking | `wasabi_banking` |
| SD Banking | `sd_banking` |
| FSG Banking | `fsg_banking` |
| AK47 Banking | `ak47_banking` |
| CRM Banking | `crm-banking` |
| Kartik Banking | `kartik-banking` |
| okokBanking | `okokBanking` |
| fd_banking | `fd_banking` |

- Each job uses the account `society_<job>` unless a job script registered another account name.
- Every deposit and withdrawal is checked by reading the balance again.
- If the chosen bank is installed but stopped, money actions are blocked instead of quietly using another bank.
- When a bank starts after `esx_society`, every society account is set up again.

### Add a bank

1. Copy `bridge/banking/custom/` to `bridge/banking/<your_bank>/`.
2. Fill in `label`, `resource`, `priority` (lower runs first in Auto), `detect`, `balance`, `add` and `remove` (and optionally `accountName` and `ensure`).
3. `add` and `remove` must return `true` only when the money really moved.
4. Restart `esx_society` and pick the bank in **Bridge**.

## Inventories (money wash items)

By default dirty money is the ESX `black_money` account. When an admin sets the money wash to an item instead, the item is taken from the running inventory: `ox_inventory`, `qs-inventory`, `codem-inventory`, `ak47_inventory`, `qb-inventory`, `ps-inventory`, `lj-inventory` or `pappu-inventorynp`, otherwise the normal ESX inventory. It follows ESX's own `CustomInventory` setting when one is set.

## Interaction (fwb_interact)

Management points are used through [`fwb_interact`](/resources/interact/) (free). `cr_interact` works too; when both run, `fwb_interact` is used. ESX Society adds no other interaction (no ox_target / qb-target bridge). Press E or Target is chosen in fwb_interact for all scripts at once.

Points are added again when the interact resource restarts and when the language or point settings change.

## Notify

| Choice | Notes |
| --- | --- |
| Built-in (Auto) | Own toast at the right middle of the screen |
| FS Notify | Needs [`fs_notify`](/resources/notify/) |
| ESX notifications | `esx:showNotification` |
| ox_lib | Needs `ox_lib` |

## Logging

| Provider | Notes |
| --- | --- |
| Discord | Built in, webhook set in the admin **Logs** tab |
| FiveManage | Through `fmsdk` (API key stays in fmsdk) |
| Custom | Fill in `bridge/logging/custom/server.lua` and make `available()` return `true` when your logger is ready |

Player IP identifiers and IP-like values are removed before any provider gets an entry. Each business can also send its own activity to up to 10 Discord webhooks.

## Uniforms

The `esx_society:setJobUniform` callback is still there for skin scripts that use it. The boss tablet has no uniform page of its own.
