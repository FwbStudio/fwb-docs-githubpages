---
title: ESX Society Commands | FWB Studio Docs
description: Commands and admin ACE permission for ESX Society (FwB Management) on FiveM ESX servers.
---

# ESX Society — Commands

ESX Society has one command: the one that opens the admin tablet.

| Command | Access | Description |
| --- | --- | --- |
| `/esx_society` | ACE `esx_society.admin` | Opens the admin tablet (Jobs, Bridge, Logs, Settings) |

Give yourself access in `server.cfg`:

```cfg
add_ace identifier.license:YOUR_LICENSE esx_society.admin allow
```

You do not need to look up your license: run `/esx_society` in game and the tablet shows your exact line with a **Copy** button.

![Admin access needed card showing the add_ace line to paste into server.cfg](/images/management/16-admin-access.png)

The command name and the ACE can be changed in **Settings > Resource access**. Restart `esx_society` after changing them. The command only works for players, not from the server console.

## Boss menu

Bosses do not use a command. They open the boss tablet:

- at a management point (through `fwb_interact`), or
- from a job script that calls the `OpenBossMenu` export or the `esx_society:openBossMenu` event (see [Client exports](./exports/client)).
