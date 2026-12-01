---
title: QB Management Commands | FWB Studio Docs
description: Commands and ACE permission for the QB Management admin tablet on FiveM QBCore servers.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
  <a class="fwb-product-hero__buy" href="./configuration">Configure</a>
</div>

# QB Management — Commands

## Player command

| Command | Access | Description |
| --- | --- | --- |
| `/qb-management` | ACE `qb-management.admin` | Opens the admin tablet |

This is the only command. Give access in `server.cfg`:

```cfg
add_ace identifier.license:YOUR_LICENSE qb-management.admin allow
```

The command name and the ACE are changed in **Settings** → **Resource access**. Restart `qb-management` after changing them.

![Admin access needed card with the player's own add_ace line for server.cfg, a Copy button and three short steps](/images/management/16-admin-access.png)

A player without access sees an **Admin access needed** card with their own `add_ace` line and a **Copy** button. Paste the line in `server.cfg` on its own line, then restart the server or run it in the live console.

## Boss and gang menus

The ACE only protects the admin tablet. Bosses open their tablet at a management point, or through scripts that use the [exports](./exports/server) or the old [qb-bossmenu / qb-gangmenu events](./integrations#events). Boss access comes from the player's live QBCore job or gang and its boss rank.
