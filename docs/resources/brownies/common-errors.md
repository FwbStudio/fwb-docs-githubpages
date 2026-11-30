---
title: Brownies Common Errors & FAQ | FWB Studio Docs
description: Troubleshooting Brownies on FiveM — fwb_interact not running, no spots, admin permission, missing items, vapes and bongs not keeping their charge, hookah not smoking, TVs not playing.
---

# Brownies — Common Errors & FAQ

---

### ❓ Q: The console says "fwb_interact is not running"

::: danger Cause
Neither `fwb_interact` nor `cr_interact` is started. Every spot in the business goes through it, so nothing can be used.
:::

::: tip Solution
Install [fwb_interact](/resources/interact/) (free) and `ensure` it **before** `fwb_brownies`. If it starts later, every spot is added again by itself.
:::

---

### ❓ Q: No dots or targets show at the business

::: tip Solution
1. Check that `fwb_interact` runs (see above).
2. `/fwb_brownies` → **Overview**: the **Business open** switch must be on. A closed business pauses every spot.
3. Check that the part is turned on in **Business parts** (shop, stash, plants, lab, hookah, poles, doors…).
4. Check that `ox_lib` or `PolyZone` runs. Without a zone engine the script can't tell that you are inside the business.
5. In **Automatic** mode there are no staff spots (boss, employee, duty, stock, stash, doors, plants, lab). Only the shop, hookah lounge and dance poles are used.
:::

---

### ❓ Q: `/fwb_brownies` or `/fwb_rollsmoke` shows a "permission" screen

::: danger Cause
Your account does not have the resource's admin ACE.
:::

::: tip Solution
1. Copy the line the screen shows (it already holds your license).
2. Paste it into `server.cfg`, or give your admin group access:
   ```cfg
   add_ace group.admin fwb_brownies.admin allow
   add_ace group.admin fwb_rollsmoke.admin allow
   ```
3. Restart the server.
:::

---

### ❓ Q: Items show without a name or picture, or can't be used

::: tip Solution
1. Install the items from `fwb_brownies/[Install_Me_First]/items` (one file for your inventory) and copy the pictures from `[images]`. See [Installation → Items](./installation#items).
2. Install them **once**. Adding the same items again from fwb_rollsmoke makes duplicates, and your inventory may refuse to start.
3. Do not add `consume`, `client` or `server` fields: the scripts make the items usable themselves.
4. Restart the server after adding them.
:::

---

### ❓ Q: Vapes, bongs or lighters don't keep their charge

::: danger Cause
Vape hits and flavour, bong fill and lighter uses are stored in the item's data (metadata). Your inventory, or the bridge for it, doesn't keep that data.
:::

::: tip Solution
1. Use an inventory with a bridge in `bridge/inventory/` (ox, qb, ps, lj, qs, codem, ak47) and check it is picked on the **Bridge** tab of `/fwb_rollsmoke`.
2. For another inventory, fill in `bridge/inventory/custom/` and make `addItem` store the metadata.
3. Keep lighters, bongs and vape devices non-stackable (`stack = false` / `unique = true`). Stacked lighters share one use counter.
:::

---

### ❓ Q: "You need a lighter to spark this."

::: tip This is how it works
Blunts, joints, pre-rolls and portable bongs need a lighter from the **Tools** tab in the inventory. Each spark spends one use; the lighter is removed at 0.
:::

---

### ❓ Q: "You cannot use this in a vehicle."

::: tip Solution
Using items in a vehicle is set per tab in `/fwb_rollsmoke` (the gear on each tab). Turn it on there for that kind of item.
:::

---

### ❓ Q: A hookah doesn't smoke

::: tip Solution
A hookah needs all of these:
1. **Flavour** — shisha (or another fill staff allowed) put in by staff.
2. **Hot coal** — buy hookah coal at the shop, heat it at a **coal heater** until 100%, then put it on the hookah. It only smokes while the coal burns.
3. **Water** — hookah water, or the normal `water` item.
4. **A seat** — sit at the table, attach a hose (paid once), then take a puff.

The hookah's card shows its coal and water. **Overview** in `/fwb_brownies` lists tables without a hookah or bong.
:::

---

### ❓ Q: A TV stays black, or a link is refused

::: tip Solution
1. Only YouTube, Twitch, Kick, Vimeo, Dailymotion, Streamable and direct `https` video files (`.mp4`, `.webm`, `.m3u8`…) are allowed. Other web pages are refused.
2. A TV that was already in the map only shows video when its model and screen are known. Add your MLO's TV to `bridge/business_setup/mlo_models.lua` with its screen name. See [Editable Files](./editable-files/client).
3. After a restart every TV is off. Paste the link again.
:::

---

### ❓ Q: I'm an admin but I can't open the doors

::: tip This is how it works
Admins get no door rights. Bosses and the roles the boss ticked on each door open it. To run the business yourself, add yourself as an owner on the **Owners** page.
:::

---

### ❓ Q: Staff go off duty by themselves

::: tip This is how it works
Leaving the business zone clocks an employee out. Check the zone covers the whole building on the **Business zone** page.
:::

---

### ❓ Q: The business is placed wrong, or I use another MLO

::: tip Solution
The shipped layout is made for the Brownies MLO and loads by itself on the first start. On another location, draw the **Business zone** and place every spot again with the setup tools, then use **Business data → Save current layout as the default**. **Load the default layout** puts the shipped layout back (items, staff and settings stay).
:::

---

### ❓ Q: I want the fwb_rollsmoke items back as they were shipped

::: tip Solution
The shipped items are written to the database once. Hand this to whoever runs your database, then restart `fwb_rollsmoke`:

```sql
DELETE FROM fwb_wd_settings WHERE business_key = 'fwb_rollsmoke';
```

This resets every fwb_rollsmoke item, recipe and effect to the defaults.
:::

---

### 💬 Need More Help?

Open a ticket in our Discord:

👉 **[Join FWB Studio Discord](https://discord.gg/fwbstudio)**
