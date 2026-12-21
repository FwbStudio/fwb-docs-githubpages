---
title: Bodybag Common Errors | FWB Studio Docs
description: Bodybag v2.3 common errors for FiveM, ESX, QBCore and Qbox servers.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
  <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/package/7426479" target="_blank" rel="noreferrer">Purchase on Tebex</a>
</div>

# Bodybag — Common Errors

## Installation and gameplay

| Symptom | What to check |
| --- | --- |
| Repeating rename warning | Rename the resource folder to exactly `fs_bodybag` and restart it. |
| Admin access denied | Grant `fs_bodybag.admin` using ACE permissions. Framework admin rank alone does not replace the ACE check. |
| Settings database loading or unavailable | Check oxmysql, your SQL connection and database permissions. No manual SQL import is needed. |
| Bodybag item does nothing | Install the correct item definition, start inventory first, and verify the item is enabled and its whitelist permits the player. |
| No interaction on a bag, grave, ashes or shopkeeper | Make sure `fwb_interact` is started before Bodybag (the console warns when it stops). Press E or target is chosen in **/fwb_interact**. Static disposal also needs the matching enabled location. |
| Bury anywhere is unavailable | Enable it on the item and check soil-only settings, required tools and player/process state. |
| Could not prepare the character outcome | Check Last World verification when deletion is off, or character-table/deletion compatibility when it is on. |
| Skeleton body unavailable | Install/start `fs_mlo_lastworld` for the configured burned-body model. Disposal can finish without that display, but ashes cannot be collected from a missing prop. |
| Cannot collect ashes or grave reward | Check the reward toggle, ready/expiry timer, required items, inventory capacity and reward item definition. |
| Player still has a reuse cooldown | This survives bag removal, disposal and reconnects. Review or clear it in Active Players. |
| Saved values differ from defaults | SQL settings override first-install defaults. Edit and save through the admin menu. |

## Character deletion and recovery

Character deletion is permanent. No backup is made and deleted characters cannot be restored. A **deletion queued** log is not confirmation that deletion completed; check for **Character Deleted**, and check the server console when a deletion fails.

| Situation | Action |
| --- | --- |
| Related table cannot be mapped | Unresolvable related groups are preserved. A dependency preventing deletion of the main character record must be resolved before disposal can complete. |
| Character deletion failed | Failed deletions are reported in the server console and are not retried automatically. Fix the stated cause before disposing of that character again. |
| Uncertain inventory or payment result | Verify actual inventory/balance before making a correction. Mark resolved records the decision; it does not grant an automatic refund. |

## Frequently asked questions

<details>
<summary>Is ox_lib required?</summary>

No. Bodybag has its own notification and progress bar, used by default; ox_lib is an option for both. oxmysql and fwb_interact are required.

</details>

<details>
<summary>Where are the old config files and SQL installer?</summary>

Use /fs_bodybag to configure server settings. SQL tables are created by server-side Lua. Do not import old configuration over this version.

</details>

<details>
<summary>What happens if a player brings another body to an occupied funeral location?</summary>

The resource checks location/process availability before starting another disposal. Wait for the occupied funeral display or process to finish before reusing that spot.

</details>

## Support

Contact [FwB Studio on Discord](https://discord.gg/sPqkfQHPAa) with your framework, inventory, ambulance provider, resource version and relevant error text. Do not post database credentials or webhook URLs.

