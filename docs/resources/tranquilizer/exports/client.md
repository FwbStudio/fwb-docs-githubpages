---
title: FS Tranquilizer Client Exports | FWB Studio Docs
description: Client exports of FS Tranquilizer for FiveM. Check if a player is in hospital treatment from your own ESX, QBCore or Qbox script.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="../">Preview</a>
  <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/package/7444827" target="_blank" rel="noreferrer">Purchase on Tebex</a>
</div>

# Tranquilizer — Client Exports

::: details isplayerintranquilizer(playerId)
Returns `true` while the player is in treatment, or `false`.

* `playerId` — optional. The player's server ID. Left out, it checks yourself.

```lua
-- yourself
local inTreatment = exports.fs_tranquilizer:isplayerintranquilizer()

-- another player
local inTreatment = exports.fs_tranquilizer:isplayerintranquilizer(playerId)
```
:::

Export names are all lowercase.

---

## Run your own code

You can add your own code to these functions in `bridge/unlock/client.lua`:

| Function | When it runs |
| :--- | :--- |
| `OnInjectionInjectedSuccessfully(targetPed)` | You injected a player |
| `OnOperationStart(hospitalKey, slotIndex)` | You are placed on an operation bed |
| `OnOperationFinished(hospitalKey, slotIndex)` | The operation ends and recovery starts |
| `OnPlayerBackNormal()` | You can move again |
