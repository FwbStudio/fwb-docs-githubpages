---
title: ESX Society Configuration | FWB Studio Docs
description: Configure ESX Society (FwB Management) in game on FiveM ESX - jobs and ranks, boss rank editing, management points, society banking, notify, language, themes, logging, money wash and placement defaults.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
  <a class="fwb-product-hero__buy" href="./installation">Install</a>
</div>

# ESX Society — Configuration

Everything is set in the admin tablet. Open it with `/esx_society` after adding your ACE line (see [Installation](./installation)). There is no config file to edit; `config/config.lua` is only a comment and is not loaded.

The only files you may want to edit are in `bridge/` (unlocked):

| File | What it holds |
| --- | --- |
| `bridge/themes.lua` | The theme list and the default theme |
| `bridge/management_setup/defaults.lua` | Placement defaults and prop presets for management points |
| `bridge/banking/<bank>/server.lua` | Banking bridges (copy `custom` to add a bank) |
| `bridge/notify/*` | Notify bridges |
| `bridge/logging/*` | Discord, FiveManage and custom logging |
| `bridge/events/server.lua` | Hooks for your own code after an action (see [Server exports](./exports/server#event-hooks)) |
| `locales/*.lua` | Translations |

Restart `esx_society` after editing a bridge file.

## Jobs

![Admin Jobs tab with a searchable list of jobs, their internal ID, type and rank count](/images/management/10-admin-jobs.png)

The **Jobs** tab searches, sorts, creates and opens every ESX job. Job IDs use lowercase letters, numbers and underscores.

On a job page you can:

- add, edit and delete ranks (priority, label, internal ID, salary);
- rename the job (**Edit label**);
- add management points (**Access points**);
- remove every employee (**Fire employees**);
- delete the job (employees move to rank 0 of the unemployed fallback job first);
- choose boss rank editing for this job: **server default**, **allowed** or **not allowed**.

![Admin job page for Burger Shot with ranks, Access points, Edit label, Fire employees, Delete job and the Boss ranks selector](/images/management/11-admin-job-ranks.png)

Deleting a rank moves its members down one rank, or to the unemployed fallback job when it was the lowest rank. Creating a rank on a used priority shows the same move-up warning as the boss tablet.

## Management points

A management point is where bosses open the tablet in the world. Three kinds:

| Kind | What it is |
| --- | --- |
| **Sphere** | An invisible area with a radius |
| **Existing prop** | Attached to a prop that is already on the map |
| **Place prop** | Spawns a prop you place, which stays after restarts |

Each point has its allowed ranks (all ranks by default) and its allowed actions:

| Action | Lets the user |
| --- | --- |
| Deposit funds | Add personal money to the business account |
| Withdraw funds | Take money from the business account |
| View transactions | See completed deposits and withdrawals |
| Wash money | Queue dirty money |
| View money washes | See pending washes |
| Hire employees | Find and hire nearby players |
| Fire employees | Remove employees from the job |
| Manage employee ranks | Promote or demote lower-ranked employees |
| Manage salaries | Change salaries for ranks below their own |
| Manage grade labels | Rename lower-ranked grades |

Creating jobs is always admin-only. Every action is checked again on the server against the player's live job, rank, the point's permissions and the distance.

Points are used through `fwb_interact` (or `cr_interact`). Press E or Target is set in fwb_interact, not here.

## Bridge

![Bridge tab with the Language and Notify choices, the notify resources found and the placement prop presets](/images/management/13-bridge.png)

| Choice | Options | Notes |
| --- | --- | --- |
| Language | 10 languages | Applies right away to open tablets, messages and point labels |
| Notify | Auto, Built-in, FS Notify, ESX notifications, ox_lib | Auto = the built-in notify (right middle of the screen) |
| Society Banking | Auto, esx_addonaccount or custom | Auto uses esx_addonaccount; pick custom only if you filled in your own bridge. See [Integrations](./integrations#banking) |

Changes on this tab apply right away. The screenshot was taken on QBCore; on ESX the notify row says "ESX notifications" and a **Society Banking** row is shown.

### Languages

English (default), Arabic, Dutch, French, German, Polish, Brazilian Portuguese, Russian, Spanish and Turkish. To add one, copy `locales/en.lua`, translate the values (keep the keys), give it a new locale code and restart once. It then shows in the language list. Missing lines fall back to English.

## Logs

The admin **Logs** tab picks where admin and management activity goes:

- **Discord** – paste a webhook URL.
- **FiveManage** – needs `fmsdk`; set the dataset name (default `esx_society`). The API key stays in fmsdk.
- **Custom** – fill in `bridge/logging/custom/server.lua`.

Auto uses FiveManage when it is running, otherwise Discord. Player IP identifiers and IP-like values are removed before any log is sent.

Each business can also add up to 10 of its own Discord webhooks on the boss **Logs** page. Each webhook picks its events: deposits, withdrawals, money wash, employee hires, employee removals, employee rank changes, rank and salary settings, management access points, webhook changes and job settings.

![Business logs page with two Discord webhooks of 10 and an Add webhook button](/images/management/09-business-logs.png)

## Settings

![Settings tab with admin command, ACE permission, unemployed fallback and debug logging](/images/management/14-settings.png)

The screenshot was taken on QBCore. On ESX the command and ACE are `esx_society` / `esx_society.admin`, and the Jobs rows (Job source, Old boss menu spots) are not there.

| Setting | Default | Purpose |
| --- | --- | --- |
| Admin command | `esx_society` | Opens the admin tablet |
| ACE permission | `esx_society.admin` | Who may open the admin tablet |
| Unemployed fallback | `unemployed` | Job (rank 0) for employees removed by a rank or job delete |
| Debug logging | Off | Shows routine start and provider messages in the console. Warnings and errors always show |
| Boss rank editing | On | Bosses may add and remove ranks below their own. Each job can override it |
| Default theme | FwB | The tablet theme for everyone on the server |

Restart `esx_society` after changing the command or ACE.

### Money wash

| Setting | Default | Purpose |
| --- | --- | --- |
| Processing rule | Fixed duration | Fixed duration, or time per amount |
| Fixed time | 60 minutes | Wait time in fixed mode |
| Amount block / Time per amount | 1,000 / 5 minutes | In amount mode: each block of this amount adds this time |
| Minimum / Maximum amount | 100 / 100,000 | Allowed request range |
| Dirty money type | Money account (`black_money`) | Or an item with its worth in metadata, or an item where 1 item = $1 |
| Maximum bag worth | 1,000 | For metadata bags; partial bags are given back as change |
| Cut percentage | 0 | Part of the payout that is kept back |
| Cut destination | Destroy | Destroy the cut or pay it to another society |

Washes in the queue survive a restart and are paid when they are ready.

![Money wash page with pending total, queue form and the list of queued washes](/images/management/08-money-wash.png)

### Placement defaults

Settings also holds the sphere radius (default, minimum, maximum, wheel step), the creator camera speeds and the placed-prop movement speeds. **Restore bridge defaults** goes back to the values in `bridge/management_setup/defaults.lua`.

That file holds:

| Value | Default |
| --- | --- |
| Sphere radius | 0.75 (min 0.25, max 5.00, wheel step 0.05) |
| Default prop | `prop_laptop_01a` |
| Prop presets | Laptop terminal, Desktop monitor, Desktop computer, Counter terminal, Custom model |

Add a preset as `{ model = 'prop_name', label = 'Name in the UI', lodDistance = 250 }`. Keep the `custom` row if admins should be able to type any model.

## Themes

The admin picks the theme in **Settings > Appearance > Default theme**. That theme is used for everyone; players have no theme switch.

| Theme | Look |
| --- | --- |
| **FwB** (default) | Dark with teal |
| **Dark Grey** | Dark with grey |
| **White** | Light tablet with dark text |
| **Fluid Glass** | See-through glass; the selected menu item glides to the next one |

![Boss tablet in the Fluid Glass theme](/images/management/18-theme-fluid-glass.png)

To add a theme, open `bridge/themes.lua`, copy a block, give it a new `id` and `label`, pick a `style` (`dark`, `light` or `glass`) and an `accent` colour, then restart. Every block there shows in the theme list. `default` sets the theme used until the admin picks one.

```lua
ManagementThemes = {
    default = 'fwb',
    list = {
        { id = 'fwb',      label = 'FwB',         style = 'dark',  accent = '#2dd4bf' },
        { id = 'darkgrey', label = 'Dark Grey',   style = 'dark',  accent = '#a1a1aa' },
        { id = 'white',    label = 'White',       style = 'light', accent = '#0f766e' },
        { id = 'glass',    label = 'Fluid Glass', style = 'glass', accent = '#5eead4' },
    },
}
```
