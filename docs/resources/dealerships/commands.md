---
title: Dealership Creator Commands | FWB Studio Docs
description: Dealership Creator commands for FiveM — the /fwb_dealerships admin panel and its ACE permission.
---

# Dealership Creator — Commands

Dealership Creator has one command: the admin panel. Everything players do goes through the dealership itself (display cars, the boss menu, the employee desk, doors and the job board), with fwb_interact.

---

## In-Game Commands

::: details /fwb_dealerships
Opens the control centre: overview, dealerships, stock, vehicles, images, categories and brands, finance, logs and settings. The first time, it opens the setup.

### Syntax
```
/fwb_dealerships
```

### Permission
Requires the `fwb_dealerships.admin` ACE. A player without it sees a screen with their own `add_ace` line and a copy button.

```lua
add_ace group.admin fwb_dealerships.admin allow
# or
add_ace identifier.license:your_license_here fwb_dealerships.admin allow
```

The command name and the ACE can be renamed in **Settings → General → Commands**.
:::

---

## Where Players Go

| Place | What it opens |
| :--- | :--- |
| A display car | Its card: buy, finance, test drive, browse the shop, show another car here |
| Boss menu spot | The boss menu (player-owned shops), or buying a shop that is for sale |
| Employee desk | The employee menu, and clocking in / out when the shop uses the desk for duty |
| Job board | Truck deliveries waiting for a driver |
| Doors | Lock / unlock (who may is set per door) |
