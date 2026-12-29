---
title: Gun Jamming Client Exports | FWB Studio Docs
description: Client exports and events of Gun Jamming (fwb_gunjamming) for FiveM — isJammed, jam, clear, and the jammed and cleared events for ESX, QBCore and Qbox scripts.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="../">Preview</a>
  <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/package/7426484" target="_blank" rel="noreferrer">Purchase on Tebex</a>
</div>

# Gun Jamming — Client Exports

| Name | What it does |
| :--- | :--- |
| [`isJammed`](#exports) | Tells if the gun in the hand is jammed |
| [`jam`](#exports) | Jams the gun in the hand |
| [`clear`](#exports) | Clears the gun in the hand |
| [`fwb_gunjamming:jammed`](#events) | Event: a gun jammed |
| [`fwb_gunjamming:cleared`](#events) | Event: a jam was cleared |

They are for the player whose game runs the code, so call them on the **client**. There are no server exports.

---

## Exports

::: details isJammed()
Returns `true` when the gun in the player's hand is jammed, otherwise `false`.

```lua
if exports.fwb_gunjamming:isJammed() then
    print('This gun is jammed')
end
```
:::

::: details jam()
Jams the gun in the player's hand. Returns `false` when there is no gun in the hand that can jam: it is not in the [Weapons](../configuration#weapons) list, or the player's job never has jams.

```lua
local done = exports.fwb_gunjamming:jam()
```
:::

::: details clear()
Clears the jam at once, without the player doing anything. Returns `false` when the gun in the hand is not jammed.

```lua
exports.fwb_gunjamming:clear()
```
:::

---

## Events

::: details fwb_gunjamming:jammed (gun, cause)
A gun of this player jammed.

* `gun` — the hash of the weapon, as a number without a minus.
* `cause` — `'heat'`, `'water'` or `'rain'`. It is `nil` when there was no cause.

```lua
AddEventHandler('fwb_gunjamming:jammed', function(gun, cause)
    if gun == (joaat('WEAPON_PISTOL') & 0xFFFFFFFF) then
        print('The pistol jammed', cause)
    end
end)
```
:::

::: details fwb_gunjamming:cleared (gun)
The jam was cleared, by the player or by the `clear` export.

* `gun` — the hash of the weapon, as a number without a minus.

```lua
AddEventHandler('fwb_gunjamming:cleared', function(gun)
    print('Cleared', gun)
end)
```
:::
