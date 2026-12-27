---
title: FS Tranquilizer Common Errors | FWB Studio Docs
description: Fixes for common FS Tranquilizer problems on FiveM. No Use Injection option, missing item, wrong bed position and admin menu access on ESX, QBCore and Qbox.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
  <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/package/7444827" target="_blank" rel="noreferrer">Purchase on Tebex</a>
</div>

# Tranquilizer — Common Errors

### The menu says "You don't have permission for this menu"

You don't have the `fs_tranquilizer.admin` permission. The menu shows the exact line for you. Copy it into your `server.cfg` and restart the server. It looks like this:

```lua
add_ace identifier.license:YOUR_LICENSE "fs_tranquilizer.admin" allow
```

### "Use Injection" does not show on a dead player

* Check that `ox_target` or `qb-target` is started.
* The player must be fully dead. It does not show for a player in last stand.
* Check that **Ambulance Bridge** in the menu shows your ambulance script. If not, pick it yourself.

### "You need a Tranquilizer Kit"

The player doesn't have the item, or **Item Name** in the menu is not the same as the item in your inventory. The default is `tranquilizer_kit`. See [Add the item](./installation#_1-add-the-item).

### The patient lies next to the bed, too high or too low

* For a bed prop, change its **Z Offset** and **Heading** in **Beds**. See [Test your beds](./configuration#test-your-beds).
* For a bed that is part of the MLO, turn on **Force Manual** for that bed and pick the position again.

### "No beds available"

All beds are in use, so the patient waits in the queue. Add more operation and recovery beds in **Hospitals**.

---

### 💬 Need more help?

Open a ticket in our Discord: **[Join FWB Studio Discord](https://discord.gg/sPqkfQHPAa)**
