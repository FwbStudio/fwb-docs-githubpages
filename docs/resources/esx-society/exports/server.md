---
title: ESX Society Server Exports | FWB Studio Docs
description: Server exports and event hooks of ESX Society (FwB Management) for FiveM ESX - register societies, read society data, open the boss tablet and run your own code after hires, fires, deposits and money washes.
---

# ESX Society — Server Exports

::: details GetSociety

Returns the registered society for a job name, or `nil` when there is none.

```lua
local society = exports['esx_society']:GetSociety('mechanic')

if society then
    print(society.label, society.account, society.datastore)
end
```

The table holds the society `name`, `label`, `account`, `datastore`, `inventory`, the registration `data` and some account state fields.

:::

::: details registerSociety

Registers a society with the original ESX argument order.

```lua
exports['esx_society']:registerSociety(name, label, account, datastore, inventory, data)
```

| Name | Type | Required | Notes |
| --- | --- | --- | --- |
| `name` | `string` | Yes | ESX job name |
| `label` | `string` | Yes | Display label |
| `account` | `string` | Yes | Usually `society_<job>` |
| `datastore` | `string` | Yes | Usually `society_<job>` |
| `inventory` | `string` | Yes | Kept for compatibility only |
| `data` | `table` | No | For example `{ type = 'public' }` |

Returns `true` when registered. Registering the same society twice returns `false` and prints the usual "society already registered" warning.

```lua
local registered = exports['esx_society']:registerSociety(
    'mechanic', 'Mechanic',
    'society_mechanic', 'society_mechanic', 'society_mechanic',
    { type = 'public' }
)
```

`RegisterSociety` is the same export with a capital R. The event `esx_society:registerSociety` also works.

:::

::: details OpenBossMenu

Opens the boss tablet for a player from a server script. The player must still be a boss of that ESX job.

```lua
exports['esx_society']:OpenBossMenu(playerId, jobName, close, options)
```

| Name | Type | Required | Notes |
| --- | --- | --- | --- |
| `playerId` | `number` | Yes | Player server ID |
| `jobName` | `string` | No | ESX job; defaults to the player's own job |
| `close` | `boolean` | No | Passed to the client close handling |
| `options` | `table` | No | Limits the boss sections: `checkBal`, `withdraw`, `deposit`, `wash`, `employees`, `salary`, `grades` |

Options set here are enforced on the server. While this tablet is open, the client event cannot swap it for a full one.

```lua
local opened = exports['esx_society']:OpenBossMenu(source, 'mechanic', true, {
    wash = false,
    grades = true,
})
```

Returns `true` when the tablet was opened, otherwise `false`.

:::

## Event hooks

`bridge/events/server.lua` is unlocked. Its functions are empty and run on the server **after** a successful action. Put your own code in the ones you need. They only report what happened: calling them does not hire, fire or move money, and their return value cannot undo the action.

| Hook | Arguments |
| --- | --- |
| `OnHire` | `playerId, jobName, employeeIdentifier, grade, info` |
| `OnFire` | `playerId, jobName, employeeIdentifier, previousGrade, info` |
| `OnPromote` | `playerId, jobName, employeeIdentifier, oldGrade, newGrade, info` |
| `OnDemote` | `playerId, jobName, employeeIdentifier, oldGrade, newGrade, info` |
| `OnDeposit` | `playerId, jobName, amount, balanceAfter, accountName, info` |
| `OnWithdraw` | `playerId, jobName, amount, balanceAfter, accountName, info` |
| `OnMoneyWash` | `playerId, jobName, amount, washId, durationSeconds, info` |
| `OnMoneyWashed` | `playerId, jobName, amount, balanceAfter, accountName, info` |
| `OnMoneyWashCommission` | `playerId, jobName, amount, balanceAfter, accountName, info` |
| `OnFireEmployees` | `playerId, jobName, firedCount, info` |
| `OnAction` | `actionName, playerId, jobName, info` |

- `playerId` is the server ID of the player who did the action, or `0` when offline or the console (for example a wash that finished while the player was offline).
- `info` holds extra details such as `actorIdentifier`, `actorName`, `operationId` (when there is one), `occurredAt` and `details`.
- `OnAction` runs after the named hook and also covers other actions (jobs, ranks, points, webhooks, settings).
- Firing everyone at once calls `OnFireEmployees`, not one `OnFire` per employee.
- Hooks are best effort. Use `info.operationId` to skip duplicates when your side effect matters.

```lua
function ManagementServerEvents.OnHire(playerId, jobName, employeeIdentifier, grade, info)
    print(('%s hired %s into %s at grade %s'):format(info.actorName, employeeIdentifier, jobName, grade))
end
```

`bridge/events/client.lua` has no hooks; it only shows how to send your own client event from a server hook. Restart `esx_society` after editing these files.
