---
title: Carwipe Installation | FWB Studio Docs
description: Install Carwipe v2.0 (fwb_carwipe) on FiveM — requirements, server.cfg and the admin permission for ESX, QBCore and Qbox.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
  <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/package/7426481" target="_blank" rel="noreferrer">Purchase on Tebex</a>
</div>

# Carwipe — Installation

::: tip Coming from v1.5 or older?
Follow [Upgrade from v1.5](./upgrade). Save your `config.lua` **before** you replace the folder.
:::

## Dependencies

| Resource | Required | Notes |
| :--- | :--- | :--- |
| `oxmysql` | Yes | The database. Tables are created on first start; there is nothing to import. |
| Framework | Yes | `es_extended`, `qb-core` or `qbx_core`. |
| OneSync | Yes | Without it the server doesn't know any vehicle. |
| Garage | Optional | For sending cars of players to the impound or the garage. See [Integrations](./integrations#garages-and-impounds). |
| `fs_notify` | Optional | [FWB Notify](/resources/notify/) is used by itself when it runs. Without it, the script shows its own notifications. |

`fs_bridge` and `ox_lib` are **not** needed by this script any more.

---

## Install Steps

1. Put `fwb_carwipe` in your `resources` folder. **Don't rename the folder.**
2. Add it to `server.cfg` **after** `oxmysql`, your framework and your garage:

```cfg
ensure oxmysql
ensure es_extended        # or qb-core / qbx_core
ensure esx_garage         # your garage
ensure fwb_carwipe
```

3. Give yourself the admin menu:

```cfg
add_ace identifier.license:YOUR_LICENSE fwb_carwipe.admin allow
```

Not sure what your license is? Type `/fwb_carwipe` without this line. The screen shows your own line with a **Copy** button.

4. Restart the server, join, and type `/fwb_carwipe`.

---

## Check These First

1. **Bridge** page: does it show your garage? If not, see [Your own garage](./integrations#your-own-garage).
2. **Car wipe → What**: by default only **broken** vehicles are removed. Choose **All empty and NPC vehicles** to clear everything.
3. **Protected**: add the plates and models that must never go.
