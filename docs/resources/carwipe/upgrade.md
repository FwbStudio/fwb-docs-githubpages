---
title: Upgrade Carwipe from v1.5 to v2.0 | FWB Studio Docs
description: Upgrade Carwipe from fs_carwipe v1.5 to fwb_carwipe v2.0 on FiveM — the new name, taking over your old config.lua, old exports and what works differently.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
  <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/package/7426481" target="_blank" rel="noreferrer">Purchase on Tebex</a>
</div>

# Upgrade from v1.5

Version 2.0 has a **new name**: `fs_carwipe` is now `fwb_carwipe`. Your old `config.lua` is taken over by itself, and scripts that use the old exports keep working.

---

## Upgrade Steps

1. **Copy your old file** `fs_carwipe/config/config.lua` to a safe place. Do this first.
2. **Delete the `fs_carwipe` folder** and put `fwb_carwipe` in its place. Don't run both.
3. **Put your old file** in the new script, as `fwb_carwipe/config/config.lua`.
4. **Change `server.cfg`**: `fs_carwipe` becomes `fwb_carwipe`, after `oxmysql`, your framework and your garage. Add your admin line:

```cfg
ensure fwb_carwipe

add_ace identifier.license:YOUR_LICENSE fwb_carwipe.admin allow
```

5. **Restart the server.** The console says that the file was taken over.
6. Type `/fwb_carwipe`, look through the settings, and delete the old `config/config.lua`.

`fs_bridge` is not needed for this script any more. Keep it if another script on your server uses it.

---

## What Is Taken Over

The wipe time, `onlybroken`, the safe zones, protected models and plates, both commands and who may use them. The same file is taken over only once: what you change in the menu afterwards stays.

Your own code in `server/unlocked.lua` is not taken over. Copy what you wrote yourself into the functions with the same name in `bridge/hooks.lua`, not the whole file.

---

## What Works Differently

| In v1.5 | In v2.0 |
| :--- | :--- |
| `onlybroken = true` did nothing: every empty car was removed | It works. To clear everything again, choose **All empty and NPC vehicles** |
| Cars of players were deleted | They go to the impound. Without a known garage they stay where they are |
| Every empty car was removed at once | Only vehicles nobody used for 10 minutes. Set **Unused for** to 0 to turn that off |
| Settings in `config.lua` | Settings in `/fwb_carwipe` |

---

## Scripts That Use the Old Name

`exports['fs_carwipe']:whitelistvehicle(...)` and `exports['fs_carwipe']:WipeCars(...)` keep working. Use `exports.fwb_carwipe` in new code. Everything that is new in v2.0 has only the new name.
