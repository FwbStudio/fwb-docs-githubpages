---
title: FS Tranquilizer Server Exports | FWB Studio Docs
description: Server exports of FS Tranquilizer for FiveM. Start, end or check a hospital treatment from your own ESX, QBCore or Qbox script.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="../">Preview</a>
  <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/package/7444827" target="_blank" rel="noreferrer">Purchase on Tebex</a>
</div>

# Tranquilizer — Server Exports

| Export | What it does |
| :--- | :--- |
| `forcetranquilizer` | Starts the treatment |
| `forceendtranquilizer` | Ends the treatment |
| `isplayerintranquilizer` | Checks if a player is in treatment |

Export names are all lowercase. `playerId` is the player's server ID, and the player must be online.

---

::: details forcetranquilizer(playerId)
Sends the player straight to a hospital bed. No item or injection is needed.

Returns `true`, or `false` and a reason: `invalid_target`, `character_not_ready`, `already_active`, `no_hospitals` or `not_ready`.

```lua
local ok, reason = exports.fs_tranquilizer:forcetranquilizer(playerId)

if not ok then
    print(reason)
end
```
:::

::: details forceendtranquilizer(playerId)
Ends the treatment right away, so the player can move again.

Returns `true`, or `false` and a reason: `invalid_target`, `character_not_ready`, `not_active` or `not_ready`.

```lua
local ok, reason = exports.fs_tranquilizer:forceendtranquilizer(playerId)
```
:::

::: details isplayerintranquilizer(playerId)
Returns `true` while the player is in treatment or waiting in the queue, or `false`.

```lua
if exports.fs_tranquilizer:isplayerintranquilizer(playerId) then
    print('This player is in treatment')
end
```
:::

---

## Run your own code

You can add your own code to these functions in `bridge/unlock/server.lua`:

| Function | What you can do with it |
| :--- | :--- |
| `CanInjectTranquilizer(source, target)` | Return `false` to stop a player from using the injection, for example everyone who is not EMS |
| `CanTakeInjection(source, target)` | Return `false` to protect a player from the injection |
| `OnInjectionInjectedSuccessfully(actorSource, targetSource)` | Run code after an injection, for example a log |
| `OnPlayerBackNormal(source)` | Run code when a player can move again, for example give crutches |
