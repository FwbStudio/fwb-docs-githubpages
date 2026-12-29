---
title: Items Placeables Installation | FWB Studio Docs
description: Install Items Placeables v2.0 (fwb_placeables) on FiveM — dependencies, server.cfg order, the fwb_placeables.admin ACE and your first item for ESX, QBCore and Qbox.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
  <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/package/7426487" target="_blank" rel="noreferrer">Purchase on Tebex</a>
</div>

# Items Placeables — Installation

::: info Version 2.0 is coming soon
These pages describe v2.0, which is not out yet. The download is still v1.2 (`fs_placeables`). Using it now? See the [v1.2 pages](https://github.com/FwbStudio/fwb-docs-githubpages/tree/9e125f0/docs/resources/items-placeables).
:::

::: tip Do you have v1.2?
Follow [Upgrade from v1.2](./upgrade) instead. It keeps your items and settings.
:::

## Dependencies

| Resource | Required | Notes |
| :--- | :--- | :--- |
| `ox_lib` | Yes | Free library, on [GitHub](https://github.com/overextended/ox_lib). |
| `oxmysql` | Yes | The database. Tables are created on first start; there is nothing to import. |
| `fwb_interact` | Yes | [FWB Interact](/resources/interact/) is free. Players use it to pick up and kick placed items. |
| Framework | Yes | `es_extended`, `qb-core` or `qbx_core`. |
| OneSync | Yes | The server makes the props itself, which needs OneSync. |
| Inventory | Optional | 14 inventories are supported, or your framework's own. See [Integrations](./integrations). |
| `fs_notify` | Optional | [FWB Notify](/resources/notify/) is used by itself when it runs. Without it, the script shows its own notifications. |

`fs_bridge` and a target script are **not** needed any more.

---

## Install Steps

1. Put `fwb_placeables` in your `resources` folder. **Don't rename the folder**: other scripts find it by this name.
2. Add it to `server.cfg` **after** `ox_lib`, `oxmysql`, your framework, your inventory and `fwb_interact`:

```cfg
ensure ox_lib
ensure oxmysql
ensure es_extended        # or qb-core / qbx_core
ensure ox_inventory       # your inventory
ensure fwb_interact
ensure fwb_placeables
```

3. Give yourself the admin menu:

```cfg
add_ace identifier.license:YOUR_LICENSE fwb_placeables.admin allow
```

Not sure what your license is? Type `/fwb_placeables` without this line. The screen shows your own line with a **Copy** button.

[![The Permission denied screen with your own line and a Copy button](/images/items-placeables/denied.webp)](/images/items-placeables/denied.webp){target="_blank"}

4. Restart the server, join, and type `/fwb_placeables`.

---

## Your First Item

Players can place everything they carry as soon as the script runs. An item without its own prop shows as a box, the **default prop**. Give it a prop:

1. Type `/fwb_placeables` and open **Items**.
2. Press **Add item** and choose an item of your server.
3. Type the name of a prop, such as `prop_cs_burger_01`. The menu tells you if the prop exists in the game.
4. Press **Save**.
5. Give yourself the item, press `F9`, choose it and press `Enter`.

You can look up prop names on [forge.plebmasters.de](https://forge.plebmasters.de/objects) or [gta-objects.xyz](https://gta-objects.xyz/objects).

Money and weapons have their props already.

---

## Next

* [Configuration](./configuration) — every setting in the menu
* [Ready-made Items](./ready-made-items) — 36 items with pictures for your inventory
* [Right-click Buttons](./right-click-buttons) — **Place** and **Throw / carry** in ox_inventory
* [Place Money Using ox_inventory](./place-money-ox-inventory)

::: tip Updating
Keep your own copy of the `bridge/` and `locale/` folders if you changed them. Your settings and the placed items stay: they are in the database.
:::
