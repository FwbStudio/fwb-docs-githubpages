---
title: Fraud System v1 Common Errors & FAQ | FWB Studio Docs
description: Frequently asked questions, troubleshooting, and common error fixes for FiveM Fraud System v1 script.
---

# Fraud System v1 — Common Errors & FAQ

::: info Version 1.10 is coming soon
These pages describe v1.10, which is not out yet. The download is still v1.9, which needs `fs_bridge` and `ox_lib`. Using it now? See the [v1.9 pages](https://github.com/FwbStudio/fwb-docs-githubpages/tree/eff30b1/docs/resources/fraud-v1).
:::

Have a question or encounter an issue while running **fs_fraud_v1**? Check the common questions and error solutions below.

---

### ❓ Q: The script does not start, or nothing shows at the shops and devices?

::: danger Cause
`fwb_interact` is missing or not running. **fs_fraud_v1** needs it.
:::

::: tip Solution
1. Install [FWB Interact](/resources/interact/) and keep the folder name `fwb_interact`.
2. Start it in `server.cfg` before `fs_fraud_v1`, after your framework and inventory.
3. With Target chosen in `/fwb_interact`, hold your target key and aim at the shop ped or device.
:::

---

### ❓ Q: Item icons are missing or blank in context menus?

::: danger Cause
`Config.ImagePath` in `fs_fraud_v1/config/config.lua` is set to an incorrect inventory icon directory for your server setup.
:::

::: tip Solution
1. Open `fs_fraud_v1/config/config.lua`.
2. Update `Config.ImagePath` to match your inventory system image path:
   - For `ox_inventory`: `'nui://ox_inventory/web/images/'`
   - For `qs-inventory`: `'nui://qs-inventory/html/images/'`
3. Restart `fs_fraud_v1`.
:::

---

### ❓ Q: Generator turns off immediately or placed equipment loses power?

::: danger Cause
`Config.InfinteFuel` is set to `false`, and the generator has no fuel in its tank. It also stops when the fuel runs out.
:::

::: tip Solution
1. Hold a petrol can (`WEAPON_PETROLCAN`) next to the generator, choose **Start Fueling** and stay there for 16 seconds. Then start it.
2. If you want generators to run infinitely without requiring fuel cans, open `fs_fraud_v1/config/config.lua` and set `Config.InfinteFuel = true`.
:::

---

### ❓ Q: Insertion command `/insertcc` at ATMs does not work?

::: danger Cause
The player is not standing close enough to a supported ATM prop (`prop_atm_01`, `prop_fleeca_atm`, etc.) or the cloned card item name in `Config.Items.clonnedcard` does not match your inventory.
:::

::: tip Solution
1. Stand directly in front of a supported ATM prop listed in `Config.Atm.models`.
2. Open `fs_fraud_v1/config/config.lua` and verify that `Config.Items.clonnedcard` matches your inventory item registration (`fs_clonnedcard`).
3. Verify that `/insertcc` is typed correctly in chat.
:::

---

### 💬 Need More Help?

If your issue or question isn't listed here, feel free to open a ticket in our official Discord community:

👉 **[Join FWB Studio Discord](https://discord.gg/fwbstudio)**
