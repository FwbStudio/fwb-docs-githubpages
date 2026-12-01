---
title: ESX Society Client Exports | FWB Studio Docs
description: Client exports of ESX Society (FwB Management) for FiveM ESX - open the boss tablet from your job scripts and add boss menu items.
---

# ESX Society — Client Exports

::: details OpenBossMenu

Opens the boss tablet for a society. The server checks that the local player is a boss of that ESX job.

```lua
exports['esx_society']:OpenBossMenu(society, close, options)
```

| Name | Type | Required | Notes |
| --- | --- | --- | --- |
| `society` | `string` | Yes | ESX job name (lowercase letters, numbers, `_`) |
| `close` | `function` or `nil` | No | Called when the menu closes |
| `options` | `table` or `nil` | No | Turns boss menu sections on or off |

Option keys: `checkBal`, `withdraw`, `deposit`, `wash`, `employees`, `salary`, `grades`. A key you leave out stays on.

Returns `true` when the request was sent, `false` when the society name is invalid. The server still decides whether the tablet opens.

```lua
exports['esx_society']:OpenBossMenu('mechanic', function(data, menu)
    menu.close()
end, {
    wash = false,
    grades = true,
})
```

The original client event also works:

```lua
TriggerEvent('esx_society:openBossMenu', 'mechanic', nil, { wash = false })
```

:::

::: details AddBossMenuItem

Adds a custom item to the boss menu definition (kept for scripts written for the original esx_society).

```lua
local itemId = exports['esx_society']:AddBossMenuItem({
    id = 'company_reports',
    icon = 'fas fa-file-lines',
    title = 'Company reports',
    value = 'company_reports',
})
```

Returns the item ID (`id`, else `name`, else a number), or `false` when the argument is not a table.

:::

::: details RemoveBossMenuItem

Removes an item added with `AddBossMenuItem`.

```lua
exports['esx_society']:RemoveBossMenuItem('company_reports')
```

Returns `true`.

:::
