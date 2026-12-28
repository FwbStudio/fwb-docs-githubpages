---
title: VIP Shop Server Exports | FWB Studio Docs
description: FWB VIP Shop server exports for FiveM — AddCoins, TakeCoins, GetCoins, AddXP, AddTiers, GetPass, SetPremium and SetPass for ESX, QBCore and Qbox scripts.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="../">Preview</a>
</div>

# VIP Shop — Server Exports

All exports are **server side**. `source` is the player's server ID, and the player must be online.

| Export | What it does |
| :--- | :--- |
| `GetCoins` | Reads the balance |
| `AddCoins` | Gives coins |
| `TakeCoins` | Takes coins |
| `AddXP` | Gives Royal Pass XP |
| `AddTiers` | Moves the player some tiers further |
| `GetPass` | Reads the player's Royal Pass |
| `SetPremium` | Turns premium on or off |
| `SetPass` | Sets which pass the player has |

---

## Coins

::: details GetCoins(source)
Returns the player's coins. The answer can be up to 2 seconds old, so use `TakeCoins` to check if someone can pay.

```lua
local coins = exports.fwb_vipshop:GetCoins(source)
```
:::

::: details AddCoins(source, amount)
Gives coins, in whole numbers from 1. Returns `true` when they are saved. The purchase log shows which script gave them.

```lua
exports.fwb_vipshop:AddCoins(source, 50)
```
:::

::: details TakeCoins(source, amount)
Takes all of the coins or none. Returns `false` when the player has too few.

```lua
if exports.fwb_vipshop:TakeCoins(source, 100) then
    -- paid: give the player what they bought
end
```
:::

---

## Royal Pass

`AddXP` and `AddTiers` return `false` while no season is running.

::: details AddXP(source, amount, limit)
Gives XP. Players with a paid pass get more, by the season's multiplier. Returns `true` and the XP they really got, or `false`.

* `amount` — from 1 to 1000000.
* `limit` — optional. `'playtime'` or `'driving'` counts the XP for that daily limit. Left out, no daily limit is used.

```lua
local ok, xp = exports.fwb_vipshop:AddXP(source, 250)

exports.fwb_vipshop:AddXP(source, 50, 'driving') -- counts for today's driving limit
```
:::

::: details AddTiers(source, count)
Moves the player `count` tiers further, never past the last one. Returns `true`, or `false` when they are at the last tier already.

```lua
exports.fwb_vipshop:AddTiers(source, 1)
```
:::

::: details GetPass(source)
Returns the player's progress, or `nil` while the pass is closed.

| Field | Type | What it is |
| :--- | :--- | :--- |
| `level` | number | The tiers they reached |
| `xp` | number | Their XP this season |
| `pass` | string | `'none'`, `'premium'` or `'complete'` |
| `premium` | boolean | `true` with either paid pass |
| `left` | number or nil | XP to the next tier; `nil` at the last one |
| `daily` | table or nil | Today's XP per source, and `reset`: seconds until the limits start over |

```lua
local pass = exports.fwb_vipshop:GetPass(source)
if pass and pass.premium then
    print(('Tier %d'):format(pass.level))
end
```
:::

::: details SetPremium(source, on)
Turns premium on or off without coins. `false` also removes a complete pass. Returns `true` or `false`.

```lua
exports.fwb_vipshop:SetPremium(source, true)
```
:::

::: details SetPass(source, pass)
Sets the pass to `'none'`, `'premium'` or `'complete'` without coins. Returns `true` or `false`.

```lua
exports.fwb_vipshop:SetPass(source, 'complete')
```
:::
