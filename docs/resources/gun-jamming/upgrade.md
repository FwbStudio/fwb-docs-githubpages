---
title: Upgrade Gun Jamming from v1 to v2.0 | FWB Studio Docs
description: Upgrade Gun Jamming from fs_gunjamming v1 to fwb_gunjamming v2.0 on FiveM — the new name, taking over your old config.lua with every weapon, and what is new.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
  <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/package/7426484" target="_blank" rel="noreferrer">Purchase on Tebex</a>
</div>

# Upgrade from v1

Version 2.0 has a **new name**: `fs_gunjamming` is now `fwb_gunjamming`. Your old `config.lua` is taken over by itself, with every weapon and its chances.

---

## Upgrade Steps

1. **Copy your old file** `fs_gunjamming/config/config.lua` to a safe place.
2. **Delete the `fs_gunjamming` folder** and put `fwb_gunjamming` in its place. Don't run both.
3. **Put your old file** in the new script, as `fwb_gunjamming/config/config.lua`. Next to `fxmanifest.lua` works too.
4. **Change `server.cfg`**: `fs_gunjamming` becomes `fwb_gunjamming`, after `oxmysql` and your framework. Add your admin line:

```cfg
ensure fwb_gunjamming

add_ace identifier.license:YOUR_LICENSE fwb_gunjamming.admin allow
```

5. **Restart the server.** The console says how many weapons were taken over:

```text
[fwb_gunjamming] config/config.lua was taken over (12 weapons). From now on everything is set in game with /fwb_gunjamming; the file is not needed any more.
```

6. Type `/fwb_gunjamming`, look through **Weapons**, and delete the old `config/config.lua`.

---

## What Is Taken Over

| In your old `config.lua` | In the new menu |
| :--- | :--- |
| `config.Weapons` | **Weapons**: every gun with its jam chance and unjam chance, add-on guns too |
| `config.Whitelistedjobs` | **Guns never jam for**: these jobs, with every grade |
| `config.Shoot` | **Accidental fire sound**: `true` becomes 100%, `false` turns it off |
| `config.Language` | **Language**, if v2.0 has it |

* **Your file wins.** Its weapons replace the list in the menu, also when you saved weapons there before. Settings that are not in the file stay as they are.
* **The same file counts only once.** What you change in the menu afterwards stays, even when the file is still there. If you change the file and restart, it is taken over again.

The notification settings and your old texts are not taken over. Version 2.0 shows a key hint instead of notifications, and its texts are in `locale/`.

---

## Update From v2.0 to v2.1

When a gun jams in the rain, when wet or overheated, the key hint now shows the reason, for example **Jammed due to rain**. A normal jam shows no reason. Your settings stay.

Replace the whole folder and restart the server. If you changed texts in `locale/`, copy your changes into the new files.

---

## What's New in v2.0

**New**

* In-game admin menu instead of `config.lua`, with 11 languages and 4 themes
* Add a gun by its spawn name, with a check that it exists on your server
* Rain, water and overheating make guns jam twice as often
* Jobs whose guns never jam can be limited to certain grades
* A key hint and a progress bar while clearing
* Sounds when a gun jams and while it is cleared
* An optional small game to clear a jam
* Exports and events for your own scripts

**Changed**

* The name: `fwb_gunjamming`
* It only needs `oxmysql` and your framework
* The accidental shot has the gun's own sound. It hits nobody and uses no bullet
* No notifications: the key hint tells the player what to do
