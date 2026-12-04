---
title: Dealership Creator Common Errors | FWB Studio Docs
description: Dealership Creator troubleshooting for FiveM — no interaction, society purchases refused, doors not locking, test drives and missing pictures.
---

# Dealership Creator — Common Errors

Switch **Settings → General → Debug prints** on while looking for a problem: every step is then written to the server console and to the players' F8 console. Switch it off again afterwards.

---

| Symptom | Cause | Fix |
| :--- | :--- | :--- |
| Nothing happens at display cars, doors or the boss menu | `fwb_interact` (or `cr_interact`) is not running. The console says so on start. | Install fwb_interact (free) and `ensure` it before `fwb_dealerships`. |
| Console: `shared/defaults_data.lua is missing` | The folder was copied without that file. | Download the resource again and replace the whole folder. |
| A society shop refuses every purchase | No banking script answers for the job or gang account. | Run one of the [supported banking scripts](./integrations#banking-society-shops), or fill `bridge/banking/custom.lua`. |
| "No test drive place" in the employee menu | Test drives have no place set up. | Add one in **Settings → Showroom → Test drives**. |
| A door does not lock, or only one half does | The door was moved by the map, or a half was not found. With Debug on, F8 says which half. | Pick that door again in the dealership editor → **Doors**. |
| Vehicles show without a picture | Add-on vehicles have no picture yet. | **Images → Capture**: take the missing ones in game, or set a picture address per vehicle. |
| Two shops stand on the same spot | Another vehicle shop resource is still running. | Stop esx_vehicleshop / qb-vehicleshop. |
| The HUD stays hidden after a restart with a menu open | The HUD script did not answer while the resource stopped. | It comes back on the next start by itself; reconnecting also fixes it. |
| `/fwb_dealerships` shows "no permission" | The player has no `fwb_dealerships.admin` ACE. | Add the `add_ace` line shown on that screen to `server.cfg`. See [Installation](./installation#admin-access). |
