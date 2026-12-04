---
title: Dealership Creator Installation | FWB Studio Docs
description: Install Dealership Creator on FiveM — dependencies, server.cfg order, the fwb_dealerships.admin ACE and the first-time setup.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
  <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/" target="_blank" rel="noreferrer">Purchase on Tebex</a>
</div>

# Dealership Creator — Installation

## Dependencies

| Resource | Required | Notes |
| :--- | :--- | :--- |
| `oxmysql` | Yes | The database. Tables are created on first start; there is nothing to import. |
| Framework | Yes | `es_extended`, `qb-core` or `qbx_core`. |
| `fwb_interact` | Yes (Free) | How players use display cars, the boss menu, the employee desk, doors and the job board: **Press E** by default. `cr_interact` works too. |
| Target | Optional | `ox_target`, `qb-target` or `qtarget`, only if you pick **Target** instead of Press E. It goes through fwb_interact. |
| Banking | Optional | Needed for **society shops** that charge a job or gang account: `qb-banking`, `Renewed-Banking`, `wasabi_banking`, `okokBanking`, `esx_addonaccount` or `qb-management`. |
| Vehicle keys | Optional | `fwb_vehiclekeys`, `qb-vehiclekeys`, `qbx_vehiclekeys`, `qs-vehiclekeys`, `mk_vehiclekeys` or `wasabi_carlock`. |
| Fuel, weather, HUD | Optional | Picked automatically when running. See [Integrations](./integrations). |

There are no items to add.

---

## Install Steps

1. Create a category folder named `[fs]` inside your server's `resources/` directory if you haven't already (`resources/[fs]/`).
2. Place the `fwb_dealerships` folder into `resources/[fs]/fwb_dealerships`. Keep the folder name.
3. Stop any other vehicle shop resource (esx_vehicleshop, qb-vehicleshop…) so two shops don't stand on the same spot.
4. Add the resource to your `server.cfg` **after** your framework and `oxmysql`:

```lua
ensure oxmysql
ensure es_extended      # or qb-core / qbx_core
ensure fwb_interact
ensure fwb_dealerships
```

5. Give yourself admin access ([Admin Access](#admin-access)) and restart the server.
6. In game, run `/fwb_dealerships`. The first time, the **setup** opens ([First Start](#first-start)).

---

## Admin Access

The admin panel needs the `fwb_dealerships.admin` ACE. Without it, the player sees a screen with their own `add_ace` line and a copy button.

```lua
add_ace group.admin fwb_dealerships.admin allow
# or
add_ace identifier.license:your_license_here fwb_dealerships.admin allow
```

The command and the ACE can be renamed in **Settings → General → Commands**.

---

## First Start

The setup asks two things:

1. **What kind of server?** — Serious RP, Standard or Casual. This sets the starting prices, financing and test drive settings; everything can be changed later.
2. **Your vehicles** — import them from:

| Source | Best for |
| :--- | :--- |
| Framework files | QBCore / Qbox `shared/vehicles.lua` |
| Database tables | ESX `vehicles` / `vehicle_categories` or any table with spawn names |
| Game scan | Add-on vehicles the game has loaded |
| GTA's default vehicles | All 876 base-game vehicles with pictures, brand and performance |
| Empty | Add vehicles yourself later |

Then **New dealership** in the control centre walks you through your first shop and its in-game setup.

---

## Database

These tables are created on first start:

| Table | What is in it |
| :--- | :--- |
| `fwb_dealer_config` | Settings, vehicles, dealerships |
| `fwb_dealer_state` | Stock, owners, staff, shop accounts |
| `fwb_dealer_sales` | Every sale |
| `fwb_dealer_finance` | Financing contracts |
| `fwb_dealer_log` | The activity log |

Bought cars go into your framework's owned vehicles table (`owned_vehicles` on ESX, `player_vehicles` on QBCore / Qbox). The table and columns can be changed in **Settings → Sales → After a sale**.
