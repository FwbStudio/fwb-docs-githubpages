---
title: Qbox Management Commands | FWB Studio Docs
description: The admin command and ACE permission of FwB Management for FiveM Qbox (qbx_management).
---

# Qbox Management — Commands

## Admin command

| Command | Access | Description |
| --- | --- | --- |
| `/qbx_management` | ACE `qbx_management.admin` | Opens the admin tablet |

```cfg
add_ace identifier.license:YOUR_LICENSE qbx_management.admin allow
```

- The command name and the ACE are changed in **Settings** (Admin command, ACE permission). Restart the resource after changing them.
- The command only works for players, not from the server console.
- Without access, the tablet shows a card with your own `add_ace` line and a **Copy** button. Paste it into `server.cfg` on its own line, then restart the server or run it in the live console.

![Admin access needed card with the player's own add_ace line, a Copy button and the steps copy, paste in server.cfg and restart](/images/management/16-admin-access.png)

## Boss and gang menus

There is no player command for the boss tablet. Bosses open it at a management point, or through a script that calls the open events or exports (see [Integrations](./integrations)). The ACE only protects the admin tablet; boss access comes from the player's live Qbox job or gang and its boss rank.
