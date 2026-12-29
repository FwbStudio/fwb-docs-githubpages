---
title: Gun Jamming Installation | FWB Studio Docs
description: Install Gun Jamming v2.0 (fwb_gunjamming) on FiveM — dependencies, server.cfg order, the fwb_gunjamming.admin ACE and your first gun for ESX, QBCore and Qbox.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
  <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/package/7426484" target="_blank" rel="noreferrer">Purchase on Tebex</a>
</div>

# Gun Jamming — Installation

::: tip Do you have v1?
Follow [Upgrade from v1](./upgrade) instead. It keeps your weapons and their chances.
:::

## Dependencies

| Resource | Required | Notes |
| :--- | :--- | :--- |
| `oxmysql` | Yes | The database. The table is created on first start; there is nothing to import. |
| Framework | Yes | `es_extended`, `qb-core` or `qbx_core`. |

There are no items to add.

---

## Install Steps

1. Put `fwb_gunjamming` in your `resources` folder. **Don't rename the folder.**
2. Add it to `server.cfg` **after** `oxmysql` and your framework:

```cfg
ensure oxmysql
ensure es_extended        # or qb-core / qbx_core
ensure fwb_gunjamming
```

3. Give yourself the admin menu:

```cfg
add_ace identifier.license:YOUR_LICENSE fwb_gunjamming.admin allow
```

Not sure what your license is? Type `/fwb_gunjamming` without this line. The screen shows your own line with a **Copy** button.

[![The Permission denied screen with your own line and a Copy button](/images/gun-jamming/denied.webp)](/images/gun-jamming/denied.webp){target="_blank"}

4. Restart the server, join, and type `/fwb_gunjamming`.

---

## Try It

The Pistol starts with a jam chance of **100%**, so you see a jam right away: every bullet jams it.

1. Take a Pistol and shoot once.
2. Press `E` to clear the jam.
3. Type `/fwb_gunjamming`, open **Weapons** and set the chances you want. **1%** is about one jam in 100 bullets.
4. Press **Save**.

---

## Next

* [Weapons](./configuration#weapons) — chances and add-on guns
* [Configuration](./configuration) — every setting in the menu

::: tip Updating
Keep your own copy of the `bridge/` and `locale/` folders if you changed them. Your settings stay: they are in the database.
:::
