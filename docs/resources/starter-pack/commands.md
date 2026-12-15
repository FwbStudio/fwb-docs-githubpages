---
title: Starter Pack Commands | FWB Studio Docs
description: Starter Pack commands for FiveM — the /fwb_starterpack admin panel and its ACE permission, and where players open their menu.
---

# Starter Pack — Commands

Starter Pack has one command: the admin panel. Players have no command; they open their menu at a pickup person.

---

## In-Game Commands

::: details /fwb_starterpack
Opens the admin panel: Overview, Packs, Welcome, Pickup, City tour, Daily, VIP and Settings.

### Syntax
```
/fwb_starterpack
```

### Permission
Requires the `fwb_starterpack.admin` ACE. A player without it sees a screen with their own `add_ace` line and a copy button.

```lua
add_ace group.admin fwb_starterpack.admin allow
# or
add_ace identifier.license:your_license_here fwb_starterpack.admin allow
```

The command name can be changed in **Settings → General**.
:::

---

## Where Players Go

| Place | What it opens |
| :--- | :--- |
| A pickup person | The player menu (Daily rewards, My pack), collecting the starter vehicle, and the intro when it is set to start there |

Other scripts (a phone app, a spawn selector) can open the menu or start the intro with the [exports](./exports/client).
