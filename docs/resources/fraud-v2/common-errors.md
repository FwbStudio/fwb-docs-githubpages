---
title: Fraud System v2 Common Errors & FAQ | FWB Studio Docs
description: Frequently asked questions, troubleshooting, and common error fixes for FiveM Fraud System v2 script.
---

# Fraud System v2 — Common Errors & FAQ

Have a question or encounter an issue while running **fwb_fraud_v2**? Check the common questions and error solutions below.

---

### ❓ Q: The script does not start, or nothing shows at the shops and devices?

::: danger Cause
`fwb_interact` is missing or not running. **fwb_fraud_v2** needs it.
:::

::: tip Solution
1. Install [FWB Interact](/resources/interact/) and keep the folder name `fwb_interact`.
2. Start it in `server.cfg` before `fwb_fraud_v2`, after your framework and inventory.
3. With Target chosen in `/fwb_interact`, hold your target key and aim at the shop ped or device.
:::

---

### ❓ Q: Scam equipment fails to operate or shows "No Power"?

::: danger Cause
`config.generator` in `fwb_fraud_v2/config/config.lua` is set to `true`, but no generator is placed nearby the generator is more than 10 metres away, or it is off or out of fuel.
:::

::: tip Solution
1. Place a generator (`fs_generator`) near your scam machines and ensure it is refueled with a petrol can (`WEAPON_PETROLCAN`), then start it.
2. If you prefer laptops (`fs_laptop`) to act directly as the power source without requiring a generator, open `fwb_fraud_v2/config/config.lua` and set `config.generator = false`.
:::

---

### ❓ Q: Black-market shops fail to charge black/dirty money?

::: danger Cause
`blackmoney = true` is set in `config.Shops`, but the script does not know your server's dirty money item. On ESX it is always the account `black_money`; on QBCore and Qbox it is an item.
:::

::: tip Solution
1. Open `fwb_fraud_v2/bridge/init.lua`.
2. Set your item in `Bridge.dirtyMoney`. Use `worth = true` when one item is a bag with a value (`markedbills`), or `worth = false` when one item is $1.
3. Restart `fwb_fraud_v2`.
:::

---

### ❓ Q: Contract phone fails to trigger drop call locations?

::: danger Cause
The player item name in `config.Items.contractphone` does not match the item registered in your inventory, or the player is not using the contract phone item correctly.
:::

::: tip Solution
1. Open `fwb_fraud_v2/config/config.lua` and verify `config.Items.contractphone = 'fs_contractphone'`.
2. Verify that `fs_contractphone` is registered in your inventory items table.
3. Check `config.contract_phone.points` to ensure vector4 drop locations are accessible.
:::

---

### 💬 Need More Help?

If your issue or question isn't listed here, feel free to open a ticket in our official Discord community:

👉 **[Join FWB Studio Discord](https://discord.gg/fwbstudio)**
