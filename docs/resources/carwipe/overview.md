---
title: Carwipe Overview | FWB Studio Docs
description: Carwipe (fwb_carwipe) for FiveM — automatic car wipes that send player cars to the impound, with an in-game admin menu, zones, history and Discord log for ESX, QBCore and Qbox.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
  <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/package/7426481" target="_blank" rel="noreferrer">Purchase on Tebex</a>
</div>

# Carwipe

Keeps the streets of your server free of abandoned vehicles, and sends the cars of your players to the impound instead of deleting them. Everything is set in game with `/fwb_carwipe`.

## Features

* **Automatic wipe** on a timer, or only when there are enough vehicles and players
* **Cars of players** go to the impound or back to the garage. [37 garages](./integrations#garages-and-impounds) are supported
* **Only unused vehicles**: nobody used them for the minutes you set
* **NPC traffic** can be removed too, together with its drivers
* **Owners are told** before the wipe, with a marker on the map, and afterwards where their car is
* **Zones** where nothing is removed, or with their own rules and their own timer
* **Rules per vehicle type**: cars, motorcycles, boats, planes and trailers
* **Protected** models and plates
* **History** of every wipe, with a search by plate, and a message on Discord
* **11 languages** and **4 themes**

## Package

| Package | Resource folder | Frameworks |
| :--- | :--- | :--- |
| **Carwipe v2.0** | `fwb_carwipe` | ESX, QBCore, Qbox |

## Documentation

- [Installation](./installation)
- [Upgrade from v1.5](./upgrade)
- [Configuration](./configuration)
- [Commands](./commands)
- [Integrations](./integrations) — garages, frameworks, notifications, Discord and your own code
- Exports — [Client](./exports/client) / [Server](./exports/server)
- [Common Errors](./common-errors)
