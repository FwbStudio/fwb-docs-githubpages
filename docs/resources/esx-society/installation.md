---
title: ESX Society Installation | FWB Studio Docs
description: Install ESX Society (FwB Management) on a FiveM ESX server - oxmysql, es_extended, esx_addonaccount or another bank, fwb_interact for management points, admin ACE and automatic database setup.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
  <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/package/7694521" target="_blank" rel="noreferrer">Purchase on Tebex</a>
  <a class="fwb-product-hero__buy" href="./configuration">Configure</a>
</div>

# ESX Society — Installation

ESX Society replaces the standard `esx_society`. It keeps the same resource name, so your job scripts keep using their normal events, callbacks and exports.

## Dependencies

| Resource | Required | Purpose |
| --- | --- | --- |
| `oxmysql` | Yes | Database access |
| `es_extended` | Yes | ESX jobs, grades, players and callbacks |
| `esx_addonaccount` | Yes, unless you use another bank | Default bank for society money. See [supported banks](./integrations#banking) |
| [`fwb_interact`](/resources/interact/) | For management points | Free FwB resource. Management points in the world use it (Press E or Target is chosen in fwb_interact). `cr_interact` also works |
| `esx_datastore` | Only for garage APIs | Only for scripts that use the standard society garage events |
| [`fs_notify`](/resources/notify/) or `ox_lib` | Optional | Other notifications. The built-in notify is the default |
| `fmsdk` | Only for FiveManage logs | Sends logs to FiveManage |

## Install steps

1. Stop and remove the original `esx_society`. Only one resource may use that name.
2. Put this resource in your resources folder and name the folder exactly `esx_society`.
3. Make sure the database user can create and alter tables, and has `TRIGGER` permission (see [Database](#database)).
4. Start the resources in this order:

```cfg
ensure oxmysql
ensure es_extended
ensure esx_addonaccount
ensure fwb_interact
ensure esx_society
```

5. Restart the server and check the console for a clean start.
6. Join and type `/esx_society`. Without access the tablet shows your own `add_ace` line with a **Copy** button. Paste it into `server.cfg` on its own line and restart (or run it in the live console):

```cfg
add_ace identifier.license:YOUR_LICENSE esx_society.admin allow
```

![Admin access needed card with the player's add_ace line, a Copy button and three steps: copy the line, paste in server.cfg, restart the server](/images/management/16-admin-access.png)

ACE only protects the admin tablet. Boss access comes from the player's live ESX job and boss grade.

::: tip Management points
Without `fwb_interact` (or `cr_interact`) the tablet still works from job scripts and the admin command, but management points in the world do nothing. The console prints a warning when neither is running.
:::

## Database

No SQL import is needed. At start the resource creates and updates its own tables:

| Table | Holds |
| --- | --- |
| `society_moneywash` | Money-wash requests (same table as the original esx_society) |
| `esx_society_settings` | Settings made in the tablet |
| `esx_society_financial_operations` | Deposits and withdrawals (each runs only once) |
| `esx_society_moneywash_queue` / `esx_society_moneywash_operations` | Money-wash queue and payouts |
| `esx_society_points` | Management points |
| `esx_society_job_webhooks` | Business Discord webhooks |
| `esx_society_job_options` | Per-job boss rank editing choice |

It also installs the trigger `esx_society_guard_player_state` on `users`. It stops an older ESX save from overwriting a newer money or job change. The database user needs `TRIGGER` permission for this; without it, money and job changes for online players are blocked.

Jobs, grades, employees, addon accounts and datastore records stay in their normal ESX tables.

Every ESX job is set up as a society at start. A job script that later calls the standard registration event keeps its own label, account, datastore and data.

## Older ESX versions

ESX Society writes new jobs and ranks to the database itself, then calls `ESX.RefreshJob()` or `ESX.RefreshJobs()` to update ESX's job list. On current ESX one of these exists and nothing else is needed.

### Manual refresh compatibility

If your ESX has neither function, add this handler to ESX yourself:

1. Back up `es_extended/server/main.lua`.
2. Paste this code at the **very end** of `es_extended/server/main.lua`:

```lua
-- Load inside es_extended, after ESX is initialized.
-- Server-local event only: do NOT use RegisterNetEvent.
AddEventHandler('esx_society:esx:legacyRuntime', function(action, jobName, job, callback)
    local callbackType = type(callback)
    local meta = callbackType == 'table' and getmetatable(callback) or nil
    local callable = callbackType == 'function'
        or (type(meta) == 'table' and type(meta.__call) == 'function')
    if not callable then return end

    local function reply(success, reason)
        callback(success, reason)
    end

    if type(ESX) ~= 'table' or type(ESX.Jobs) ~= 'table' then
        reply(false, 'esx_jobs_unavailable')
        return
    end
    if action == 'ping' then
        reply(true, 'manual_include')
        return
    end
    if type(jobName) ~= 'string' or jobName == '' then
        reply(false, 'invalid_job_name')
        return
    end
    if action == 'remove' then
        ESX.Jobs[jobName] = nil
        reply(true, 'removed')
        return
    end
    if action ~= 'upsert' or type(job) ~= 'table'
        or job.name ~= jobName or type(job.grades) ~= 'table' then
        reply(false, 'invalid_job_payload')
        return
    end
    ESX.Jobs[jobName] = job
    reply(true, 'updated')
end)
```

3. Restart the full server, with `es_extended` starting before `esx_society`.
4. Create a test job with one rank and edit the rank to check that it updates live.

Keep the event server-local (never `RegisterNetEvent`). Add it again if an ESX update replaces `server/main.lua`. Without a refresh function or this handler, creating jobs is blocked.

## Existing job scripts

Job scripts can keep their normal society registration:

```lua
TriggerEvent('esx_society:registerSociety',
    'mechanic', 'Mechanic',
    'society_mechanic', 'society_mechanic', 'society_mechanic',
    { type = 'public' }
)
```

See [Integrations](./integrations) for every event and callback that keeps working.
