---
title: VIP Shop Commands | FWB Studio Docs
description: FWB VIP Shop commands for FiveM — the /fwb_vipshop admin command with its ACE and the player /vipshop command for ESX, QBCore and Qbox.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
</div>

# VIP Shop — Commands

---

::: details /fwb_vipshop
Opens the shop in edit mode, with the **Settings** button for everything else.

### Permission
Requires the `fwb_vipshop.admin` ACE. A player without it sees a screen with their own `add_ace` line and a copy button.

```cfg
add_ace identifier.license:YOUR_LICENSE fwb_vipshop.admin allow
```
:::

::: details /vipshop
Opens the shop. Every player with a character loaded can use it.

Rename it or turn it off in **Settings → Opening**. Players can also open the shop with a [shortcut key](./configuration#shortcut-key), `F4` by default.
:::
