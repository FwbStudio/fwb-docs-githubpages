---
title: Items Placeables Commands & Keys | FWB Studio Docs
description: Commands and keys of Items Placeables (fwb_placeables) for FiveM — the /fwb_placeables admin menu with its ACE, the /placeprop player menu, placing, throwing and kicking.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
  <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/package/7426487" target="_blank" rel="noreferrer">Purchase on Tebex</a>
</div>

# Items Placeables — Commands & Keys

---

## Commands

::: details /fwb_placeables
Opens the admin menu. You can rename the command there.

### Permission
Requires the `fwb_placeables.admin` ACE. A player without it sees a screen with their own `add_ace` line and a copy button.

```cfg
add_ace identifier.license:YOUR_LICENSE fwb_placeables.admin allow
```

For a whole group, such as your admins:

```cfg
add_ace group.admin fwb_placeables.admin allow
```
:::

::: details /placeprop
Opens the player menu with everything the player carries and may place. `F9` does the same.

Rename it, change its key or turn it off in the [admin menu](./configuration#settings).
:::

---

## Keys

These are the defaults. Change them on the [Keys page](./configuration#keys). `Shift`, `Ctrl` and the menu keys are fixed.

| When | Key | What it does |
| :--- | :--- | :--- |
| Any time | `F9` | Open or close the player menu |
| In the player menu | `↑` / `↓` or mouse wheel | Choose the item |
| | `←` / `→` | Choose the amount |
| | `Enter` | Place |
| | `Backspace` | Close |
| While placing | Mouse wheel | Turn |
| | `Shift` / `Ctrl` | Turn faster / slower |
| | `↑` / `↓` | Raise / lower |
| | `E` | Place |
| | `H` | Take it in the hand |
| | `Backspace` | Cancel |
| Item in the hand | Left mouse button | Throw, hold for further |
| | `E` | Place it |
| | `G` | Drop it |
| | `Backspace` | Put it in the inventory |
| Looking at a placed item | `E` (hold) | Pick up |
| | `G` (hold) | Kick |

`Esc` and the right mouse button work like `Backspace`.
