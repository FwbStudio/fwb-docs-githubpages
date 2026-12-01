---
title: QB Management Configuration | FWB Studio Docs
description: Configure QB Management in game on FiveM QBCore - jobs and gangs, job source, old boss menu spots, Old or New QBCore money, banking, inventory, money wash, logging, themes and management points.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
  <a class="fwb-product-hero__buy" href="./installation">Install</a>
</div>

# QB Management — Configuration

Everything is set up in game in the admin tablet. Open it with `/qb-management` after adding your ACE line. The admin tablet has four tabs: **Jobs**, **Bridge**, **Logs** and **Settings**.

::: info About `config/config.lua`
`config/config.lua` is only a short hint. It is not loaded by `fxmanifest.lua` and has no settings in it.
:::

## Unlocked files

| File | What you can change |
| --- | --- |
| `old_config/config.lua` | Your old qb-management `config.lua`, copied in unchanged (boss and gang menu spots) |
| `bridge/themes.lua` | Tablet themes and the default theme |
| `bridge/management_setup/defaults.lua` | Placement defaults and the prop preset list |
| `bridge/banking/*` | Banking bridges; `custom/` is a template for your own bank |
| `bridge/inventory/*` | Inventory bridges for money-wash items; `custom/` is a template |
| `bridge/notify/*` | Notify bridges |
| `bridge/logging/custom/server.lua` | Your own logger |
| `bridge/events/server.lua` | Server hooks that run after actions (see [Server exports](./exports/server#event-hooks)) |
| `locales/*.lua` | Translations |

Restart `qb-management` after editing a bridge or locale file.

## Jobs

![Admin Jobs tab with a searchable, sortable list of jobs showing label, internal ID, type and number of ranks](/images/management/10-admin-jobs.png)

The **Jobs** tab lists every job and gang. You can search, sort, create, rename and delete them. When you create one, pick **Job** or **Gang**. Job and gang IDs use lowercase letters, numbers and underscores.

Open a job to manage its ranks, its **Access points** (management points), its label, and to fire employees or delete the job.

![Admin job page for Burger Shot listing its ranks with priority, internal ID, salary and access, plus Access points, Edit label, Fire employees and Delete job buttons](/images/management/11-admin-job-ranks.png)

- **Ranks:** create, edit and delete ranks. A new rank on a used priority moves that rank and every rank above it up by one, after a warning; employees move with their rank.
- **Deleting a rank** moves its members down one rank. When it was the lowest rank, job members get the unemployed fallback job and gang members leave the gang.
- **Deleting a job** moves every employee to rank 0 of the unemployed fallback job first.
- **Boss ranks** selector: use the server default, allow or block boss rank editing for this job only.

Gangs use the same pages as jobs. Gangs have no salaries.

Jobs and gangs made or changed in the tablet are added to qb-core live and kept after a restart. `shared/jobs.lua` and `shared/gangs.lua` are never written.

## Job source

![One-time setup window asking which jobs the menu can change: every job and gang, or only the ones made here](/images/management/12-job-source-wizard.png)

The first time an admin opens the tablet, a one-time setup asks which jobs the tablet may change. The other tabs stay locked until you pick one.

| Choice | What it does |
| --- | --- |
| **Every job and gang** | Edit any job or gang, including the ones in the Lua files. Your changes are saved in the database and used instead of the file version. The file is not touched |
| **Only the ones made here** | Edit only jobs and gangs created in the tablet. Jobs from the Lua files are read-only in the tablet and are changed in the file itself |

Change it later in **Settings** → **Jobs** → **Job source**.

- Read-only jobs show a `jobs.lua` badge in the list and a **Read-only** note on their page. Their label, ranks, salaries and boss rank editing cannot be changed, and they cannot be deleted. Hiring, firing, money and access points still work.
- Earlier tablet changes to file jobs are kept in the database when you switch to **Only the ones made here**, but they are not used. Restart the server after that switch so the Lua file jobs are used exactly as written. Switching back to **Every job and gang** uses them again at once.

## Old boss menu spots

![Settings tab showing the Job source choice, the Import old spots button, boss rank editing, the default theme and the money wash rules](/images/management/15-settings-jobs-and-boss-menu.png)

**Settings** → **Jobs** → **Old boss menu spots** → **Import old spots** reads `old_config/config.lua` (your old qb-management `config.lua`) and adds its `Config.BossMenus` and `Config.GangMenus` spots as sphere management points for the boss ranks. Spots that are already there are skipped. A toast shows how many were added, already there and skipped.

This also runs once by itself on the first start. The row only shows when the file has spots. See [Installation](./installation#old-boss-menu-spots).

## Bridge

![Bridge tab with the language selector, the notify choice, the list of notify resources and the placement prop presets](/images/management/13-bridge.png)

| Provider | Choices | Notes |
| --- | --- | --- |
| Language | 10 languages | Tablet and in-game messages; changes live |
| Notify | Auto, Built-in, FS Notify, QBCore notifications, ox_lib | Auto uses the built-in notify (right middle of the screen) |
| Society Banking | Auto or one bank | Bank for job and gang money. Auto uses the first running bank. Old or New QBCore is chosen in Settings |
| Inventory | Auto or one inventory | Used for money-wash items. Auto uses the inventory that is running |

The tab also lists every bank, inventory and notify resource with a dot that shows whether it is running, and the placement prop presets. Changes apply right away.

Press E or Target for management points is chosen in fwb_interact, not here.

### Supported banks

qb-banking (New QBCore), Old QBCore boss-menu money (`management_funds`), Renewed-Banking, wasabi_banking, sd_banking, fsg_banking, ak47_banking, qs-banking, tgg-banking, crm-banking, kartik-banking, okokBanking, fd_banking, and a `custom` template.

### Supported inventories

tgiann-inventory, qs-inventory, origen_inventory, codem-inventory, ox_inventory, core_inventory, one_inventory, jpr-inventory, ps-inventory, lj-inventory, qb-inventory, a read-only QBCore player-items fallback, and a `custom` template.

## Logs

The admin **Logs** tab picks where admin activity goes:

- **Discord webhook:** paste the channel webhook URL.
- **FiveManage:** set the dataset name. The API key stays in `fmsdk` in `server.cfg`.
- **Custom bridge:** fill in `bridge/logging/custom/server.lua`.

**Auto** uses the first one that is set up. Player IP identifiers, IP fields and IP-like values are removed before any logger gets an entry.

Each business can also add up to 10 private Discord webhooks on the boss tablet's **Logs** page. Each webhook picks its own events: deposits, withdrawals, money wash, employee hires, employee removals, employee rank changes, rank and salary settings, management access points, webhook changes and job settings.

## Settings

![Settings tab with the admin command, ACE permission, unemployed fallback, debug logging, Job source choice and Import old spots button](/images/management/14-settings.png)

| Setting | Default | Purpose |
| --- | --- | --- |
| Admin command | `qb-management` | Opens the admin tablet |
| ACE permission | `qb-management.admin` | Who may open the admin tablet |
| Unemployed fallback | `unemployed` | Job that removed employees get (rank 0) |
| Debug logging | Off | Shows routine startup and provider messages in the console. Warnings and errors always show |
| QBCore version | Auto detect | Where society money lives (see below) |
| Job source | Chosen in the one-time setup | Which jobs and gangs the tablet may change |
| Boss rank editing | On (allow for every job) | Bosses may add and remove ranks below their own. Each job can override it |
| Default theme | FwB | The tablet theme for everyone on the server |

Restart `qb-management` after changing the admin command or ACE permission.

### QBCore version (Old or New QBCore)

| Choice | Society money |
| --- | --- |
| **Auto detect** | New QBCore when a bank resource with society support is running (for example qb-banking), otherwise Old QBCore. The option shows what was detected |
| **Old QBCore – money in boss menu** | Always the `management_funds` table, like the original qb-management |
| **New QBCore – money in bank** | Always a bank resource, never `management_funds`. The bank is picked in **Bridge** → **Society Banking** |

When New QBCore is used and `management_funds` still has money in it, those balances are moved to the bank automatically: on start, when the setting changes and when the bank resource restarts. Each balance is moved once and can never be paid twice. A move that was cut off is reported in the console for review. The `management_funds` rows are kept as a record.

If a bank resource is installed but stopped, money actions are blocked instead of switching to another store.

### Money wash

| Setting | Default | Purpose |
| --- | --- | --- |
| Processing rule | Fixed Duration | **Fixed Duration** or **Time Per Amount** |
| Fixed time | 60 minutes | Wait time in Fixed Duration mode |
| Amount block / time per amount | 1,000 / 5 minutes | Wait time per block in Time Per Amount mode |
| Request limits | 100 – 100,000 | Minimum and maximum amount per request |
| Dirty money type | markedbills bags (worth in metadata) | See below |
| Item / account name | `markedbills` | The item or money type that is washed |
| Maximum bag worth | 1,000 | Highest worth put in one bag when bags are given back (change) |
| Processing cut | 0 % | Taken from the payout, then destroyed or sent to another society |

Dirty money types:

- **markedbills bags (worth in metadata):** each bag's value is read from its metadata `worth`. Partial bags are given back as change.
- **Item without worth (1 item = $1):** the item count is the amount, for example a stackable `black_money` item.
- **Money type (account):** a QBCore money type. Add it to `QBCore.Config.Money.MoneyTypes` first.

When a wash is ready, the clean money (minus the cut) goes into the business account, also when the player who queued it is offline. Pending washes carry on after a restart.

### Placement defaults

Default sphere size (radius 0.75, range 0.25 – 5.00), mouse-wheel step, creator camera speeds and placed-prop movement and rotation. **Restore bridge defaults** goes back to the values in `bridge/management_setup/defaults.lua`. The prop presets (laptop, monitor, desktop computer, counter terminal, or a custom model) are listed in that same file.

## Management points

An admin adds points from a job's **Access points**:

| Type | What it is |
| --- | --- |
| Sphere | An invisible area with a set radius |
| Existing prop | A prop already on the map |
| Placed prop | A new prop that stays after a restart |

Each point allows all ranks or chosen ranks, and chosen actions: deposit, withdraw, view transactions, wash money, view money washes, hire, fire, manage employee ranks, manage salaries and manage grade labels. The server checks the player's job or gang, rank, point permissions and distance on every action.

Points are used through `fwb_interact` (or `cr_interact`). They are added again when the interact resource restarts or the language changes.

## Themes

Themes live in `bridge/themes.lua`: **FwB** (default), **Dark Grey**, **White** and **Fluid Glass**. The admin picks one in **Settings** → **Appearance** → **Default theme**; it is used for everyone. Players have no theme switch.

To add a theme, copy a block, give it a new `id` and `label`, set `style` (`dark`, `light` or `glass`) and `accent` (`#rrggbb`), then restart the resource. Every block shows in the admin's theme list.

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

![Boss tablet in the Fluid Glass theme with see-through glass panels](/images/management/18-theme-fluid-glass.png)

## Languages

English (default), Arabic, Dutch, French, German, Polish, Brazilian Portuguese, Russian, Spanish and Turkish. Pick one in **Bridge** → **Language**; it applies live.

To add a language, copy `locales/en.lua`, give it a new locale code, translate the values without changing the keys, and restart `qb-management`. It then shows in the language list. Missing texts fall back to English.
