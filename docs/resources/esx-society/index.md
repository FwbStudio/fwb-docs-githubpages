---
title: ESX Society Preview | FWB Studio Docs
description: Preview the ESX Society replacement (FwB Management) for FiveM ESX servers - boss tablet, employees, ranks and salaries, society banking, money washing, management points, themes and logging.
---

<div class="fwb-product-hero">
  <p class="fwb-product-hero__eyebrow">FiveM ESX Resource</p>
  <h1 class="fwb-product-hero__title">ESX Society</h1>
  <p class="fwb-product-hero__tagline">A complete modern redesign and drop-in replacement for the standard esx_society: one tablet for bosses and admins, with employees, ranks, society money, money washing, management points and logs.</p>
  <div class="fwb-product-hero__actions">
    <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/package/7694521" target="_blank" rel="noreferrer">Purchase on Tebex</a>
    <a class="fwb-product-hero__docs" href="./overview">Overview</a>
    <a class="fwb-product-hero__docs" href="./installation">Installation</a>
    <a class="fwb-product-hero__docs" href="./configuration">Configuration</a>
  </div>
</div>

## Preview video

<div class="fwb-video-grid"><div class="fwb-video-card"><div class="fwb-video-card__frame"><iframe src="https://www.youtube.com/embed/mvuVCI2lAQI" title="FwB Management showcase (ESX, QBCore, Qbox)" loading="lazy" allowfullscreen></iframe></div><p class="fwb-video-card__title">FwB Management showcase (ESX, QBCore, Qbox)</p></div></div>

## Built as a replacement

ESX Society keeps the name, events, callbacks and exports of the original `esx_society`, so your existing job scripts keep working. Behind that it is a new tablet for bosses and admins, with society money going through your own banking resource.

::: info ESX package of FwB Management
This is the ESX package. The same tablet is also available for QBCore (`qb-management`) and Qbox (`qbx_management`).
:::

## Screenshots

The screenshots use example data ("Burger Shot"). Some admin screenshots were taken on the QBCore package, so they show `/qb-management` and "QBCore" where your server shows `/esx_society` and "ESX".

![Boss tablet overview: business balance, workforce, the boss's own rank and the list of management tools](/images/management/01-boss-overview.png)

Boss overview: balance, staff count, your rank and the tools you are allowed to use.

![Employees page: employees with rank, online status, a rank picker and a Remove button, plus search and Hire nearby](/images/management/02-employees.png)

Employees: hire nearby players, change ranks and remove staff.

![Ranks and salaries page: every rank of the job with priority, internal ID, boss access and salary](/images/management/03-ranks-and-salaries.png)

Ranks & salaries: rename ranks and set salaries below your own rank.

![Add rank dialog: priority, display label, internal rank ID and salary, with a note that ranks from that priority upward move up by one](/images/management/04-add-rank.png)

Bosses can add ranks below their own.

![Ranks will move up warning: priority 1 is used, so Supervisor moves from 1 to 2 and Operations Director from 2 to 3](/images/management/05-ranks-move-up-warning.png)

Adding a rank on a used priority shows which ranks move up first.

![Delete rank dialog: Employee is the lowest rank, so its employees become unemployed](/images/management/06-delete-rank.png)

Removing a rank tells you where its members go.

![Business account page: society balance, deposit and withdraw, and the list of recent transactions](/images/management/07-business-account.png)

Business account: deposit, withdraw and see recent transactions.

![Money wash page: pending wash total, the queue dirty money form with accepted amounts, and the list of queued washes with ready times](/images/management/08-money-wash.png)

Money wash: queue dirty money and follow every wash until it is paid.

![Business logs page: two Discord webhooks of the business with the date they were added and a Remove button](/images/management/09-business-logs.png)

Logs: each business sends its own activity to up to 10 Discord webhooks.

![Admin Jobs tab: searchable list of every job with internal ID, type and rank count, and a Create job button](/images/management/10-admin-jobs.png)

Admin Jobs tab: search, sort, create and open every job.

![Admin job page: ranks of Burger Shot with priority, internal ID, salary and access, plus Access points, Edit label, Fire employees, Delete job and the Boss ranks setting](/images/management/11-admin-job-ranks.png)

Admin job page: ranks, management points and the per-job boss rank setting.

![Admin Bridge tab: language and notify choices, the notify resources found and the placement prop presets](/images/management/13-bridge.png)

Bridge tab: language, notify and (on ESX) society banking.

![Admin Settings tab: admin command, ACE permission, unemployed fallback job and debug logging](/images/management/14-settings.png)

Settings tab: command, ACE, fallback job, boss menu, theme, money wash and placement.

![Admin access needed card: the player's own add_ace line in a server.cfg box with a Copy button and three steps](/images/management/16-admin-access.png)

Without admin access the tablet shows your own `add_ace` line to copy.

![The boss tablet in the White theme](/images/management/17-theme-white.png)

White theme.

![The boss tablet in the Fluid Glass theme with see-through panels](/images/management/18-theme-fluid-glass.png)

Fluid Glass theme.

![The boss tablet in the Dark Grey theme](/images/management/19-theme-dark-grey.png)

Dark Grey theme.
