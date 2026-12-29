---
title: Gun Jamming Common Errors | FWB Studio Docs
description: Gun Jamming (fwb_gunjamming) troubleshooting for FiveM — the resource name, guns that jam too often or never, add-on guns, jobs and the old config.lua.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
  <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/package/7426484" target="_blank" rel="noreferrer">Purchase on Tebex</a>
</div>

# Gun Jamming — Common Errors

The server console names most setup problems. Look there first.

---

## Setup

| Symptom | Cause | Fix |
| :--- | :--- | :--- |
| Console says the resource must be named `fwb_gunjamming` | The folder was renamed, or still has the old name. | Name it `fwb_gunjamming`, use that name in `server.cfg` and restart. |
| The script doesn't start and the console names `oxmysql` | `oxmysql` is missing. | Install it and start it before `fwb_gunjamming`. |
| "the database could not be reached" | `oxmysql` isn't running or can't connect. | Check your database settings. Until then the default settings are used and nothing can be saved. |
| `/fwb_gunjamming` shows "Permission denied" | You don't have the `fwb_gunjamming.admin` ACE. | Copy the line on that screen into `server.cfg` and restart the server. |
| "Not saved: the database did not answer" | The same database problem. | Check `oxmysql`, then press **Save** again. |
| The Bridge page says "None found on this server" | No supported framework is running. | Start `es_extended`, `qb-core` or `qbx_core` before `fwb_gunjamming`. |

## Upgrade from v1

| Symptom | Cause | Fix |
| :--- | :--- | :--- |
| Your old weapons are not in the list | The old file is in another folder, or the script was not restarted. | Put it at `fwb_gunjamming/config/config.lua` and restart the script. |
| "the old config/config.lua could not be read" | There is a mistake in the file. The message names the line. | Fix it and restart. |
| Weapons you added in the menu are gone | The old file was new or changed, so its list replaced yours. | Add them again. The same file is not taken over a second time. |

## Jams

| Symptom | Cause | Fix |
| :--- | :--- | :--- |
| The Pistol jams on every bullet | Its jam chance is 100% at first. | Lower it on the [Weapons page](./configuration#weapons). |
| A gun never jams | It is not in the list, **Can jam** is off, or its chance is very low. | Check it on the [Weapons page](./configuration#weapons). |
| No gun jams for one player | Their job is chosen at **Guns never jam for**. | Change it on the [Jamming page](./configuration#jobs-whose-guns-never-jam). |
| Police guns still jam | The job or the grade is not chosen. | Choose the job and its grades at **Guns never jam for**. |
| Guns jam more often than you set | It rains, or the gun is wet or hot. The chance is then doubled. | Turn the cause off on the [Causes page](./configuration#causes). |
| Guns jam twice, and the console names `ak47_inventory` | That inventory has gun jams of its own, and they are on. | Set `Enable = false` in `ak47_inventory/configs/config-gunjamming.lua`. |
| The gun is still jammed after clearing | The unjam chance is below 100%, or the gun was put away halfway. | Raise the [unjam chance](./configuration#weapons), or clear it again. |

## Adding a Gun

| Symptom | Cause | Fix |
| :--- | :--- | :--- |
| "... does not exist on this server" | The spawn name is wrong, or the add-on gun isn't running. | Check the name in the add-on's files and start it before you verify. |
| "... is not a gun, it can not jam" | It is a melee weapon or something you throw. | Only guns can jam. |
| **Add** can't be pressed | The name was not verified yet. | Press **Verify** first. |

## Accidental Fire

| Symptom | Cause | Fix |
| :--- | :--- | :--- |
| Guns fire while they are cleared | **Accidental fire sound** is on. | Lower the percentage or turn it off on the [Jamming page](./configuration#accidental-fire). |
| You never hear it | It is off, the percentage is low, or the gun is empty. | Set it to 100% to test it, with bullets in the gun. |

---

### 💬 Need More Help?
Open a ticket in our Discord: **[Join FWB Studio Discord](https://discord.com/invite/sPqkfQHPAa)**
