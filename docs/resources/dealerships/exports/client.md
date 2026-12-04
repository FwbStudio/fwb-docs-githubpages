---
title: Dealership Creator Client Exports | FWB Studio Docs
description: Client-side exports for Dealership Creator on FiveM — IsTestDriving and IsMenuOpen, so HUDs, phones and other menus can stand down.
---

# Client Exports

Call these from any client script.

::: details IsTestDriving
Is this player in a test drive right now?

```lua
if exports.fwb_dealerships:IsTestDriving() then return end
```
:::

::: details IsMenuOpen
Is a dealership menu open (shop, boss menu, employee menu, admin)? Phones and other menus can wait until it closes.

```lua
if exports.fwb_dealerships:IsMenuOpen() then return end
```
:::
