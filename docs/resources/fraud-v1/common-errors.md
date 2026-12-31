---
title: Fraud System v1 Common Errors & FAQ | FWB Studio Docs
description: Frequently asked questions, troubleshooting, and common error fixes for FiveM Fraud System v1 script.
---

# Fraud System v1 — Common Errors & FAQ

Have a question or encounter an issue while running **fwb_fraud_v1**? Check the common questions and error solutions below.

---

### ❓ Q: The script does not start, or nothing shows at the shops and devices?

::: danger Cause
`fwb_interact` is missing or not running. **fwb_fraud_v1** needs it.
:::

::: tip Solution
1. Install [FWB Interact](/resources/interact/) and keep the folder name `fwb_interact`.
2. Start it in `server.cfg` before `fwb_fraud_v1`, after your framework and inventory.
3. With Target chosen in `/fwb_interact`, hold your target key and aim at the shop ped or device.
:::

---

### ❓ Q: Item icons are missing or blank in context menus?

::: danger Cause
`Config.ImagePath` in `fwb_fraud_v1/config/config.lua` is set to an incorrect inventory icon directory for your server setup.
:::

::: tip Solution
1. Open `fwb_fraud_v1/config/config.lua`.
2. Update `Config.ImagePath` to match your inventory system image path:
   - For `ox_inventory`: `'nui://ox_inventory/web/images/'`
   - For `qs-inventory`: `'nui://qs-inventory/html/images/'`
3. Restart `fwb_fraud_v1`.
:::

---

### ❓ Q: Generator turns off immediately or placed equipment loses power?

::: danger Cause
`Config.InfinteFuel` is set to `false`, and the generator has no fuel in its tank. It also stops when the fuel runs out.
:::

::: tip Solution
1. Hold a petrol can (`WEAPON_PETROLCAN`) next to the generator, choose **Start Fueling** and stay there for 16 seconds. Then start it.
2. If you want generators to run infinitely without requiring fuel cans, open `fwb_fraud_v1/config/config.lua` and set `Config.InfinteFuel = true`.
:::

---

### ❓ Q: **Insert card** or `/insertcc` at ATMs does not work?

::: danger Cause
The player is not standing close enough to a supported ATM prop (`prop_atm_01`, `prop_fleeca_atm`, etc.) or the cloned card item name in `Config.Items.clonnedcard` does not match your inventory.
:::

::: tip Solution
1. Stand directly in front of a supported ATM prop listed in `Config.Atm.models`.
2. Open `fwb_fraud_v1/config/config.lua` and verify that `Config.Items.clonnedcard` matches your inventory item registration (`fs_clonnedcard`).
3. **Insert card** shows only for a cloned card. For a forged cheque, type `/insertcc`.
:::

---

### 💬 Need More Help?

If your issue or question isn't listed here, feel free to open a ticket in our official Discord community:

👉 **[Join FWB Studio Discord](https://discord.gg/fwbstudio)**
