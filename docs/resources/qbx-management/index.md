---
title: Qbox Management Preview | FWB Studio Docs
description: Preview FwB Management for FiveM Qbox servers, a drop-in qbx_management replacement with a boss tablet for jobs and gangs, ranks, salaries, society money, money wash, business logs and an admin tablet.
---

<div class="fwb-product-hero">
  <p class="fwb-product-hero__eyebrow">FiveM Qbox Resource</p>
  <h1 class="fwb-product-hero__title">Qbox Management</h1>
  <p class="fwb-product-hero__tagline">A complete redesign and drop-in replacement for qbx_management: one tablet for job and gang bosses and for server administration, built on qbx_core's own job and gang functions.</p>
  <div class="fwb-product-hero__actions">
    <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/package/7848474" target="_blank" rel="noreferrer">Purchase on Tebex</a>
    <a class="fwb-product-hero__docs" href="./overview">Overview</a>
    <a class="fwb-product-hero__docs" href="./installation">Installation</a>
    <a class="fwb-product-hero__docs" href="./configuration">Configuration</a>
  </div>
</div>

::: info Qbox only
This package is made for **Qbox** (`qbx_core`) and must keep the folder name `qbx_management`. FwB Management is also available for ESX (`esx_society`) and QBCore (`qb-management`).
:::

## Preview video

<div class="fwb-video-grid"><div class="fwb-video-card"><div class="fwb-video-card__frame"><iframe src="https://www.youtube.com/embed/mvuVCI2lAQI" title="FwB Management showcase (ESX, QBCore, Qbox)" loading="lazy" allowfullscreen></iframe></div><p class="fwb-video-card__title">FwB Management showcase (ESX, QBCore, Qbox)</p></div></div>

## Preview

The screenshots show the example business "Burger Shot". Gangs get the same pages as jobs.

### Boss tablet

![Boss tablet Overview page with the business balance, workforce, the boss's own rank and the list of management tools](/images/management/01-boss-overview.png)
Overview: balance, staff count, your rank and the tools you are allowed to use.

![Employees page with the staff list, their ranks and the hire, promote, demote and remove buttons](/images/management/02-employees.png)
Employees: hire, promote, demote and remove staff.

![Ranks and salaries page listing each rank with its priority, internal ID, access and salary](/images/management/03-ranks-and-salaries.png)
Ranks & salaries: every rank of the job with its salary.

![Add rank dialog where a boss picks a priority, an internal ID and a label for a new rank](/images/management/04-add-rank.png)
Bosses can add ranks below their own.

![Ranks will move up warning listing each rank that moves one priority up, with the boss's own rank marked](/images/management/05-ranks-move-up-warning.png)
A new rank on a used priority moves the ranks above it up, after this warning.

![Delete rank dialog saying that Employee is the lowest rank, so its employees become unemployed](/images/management/06-delete-rank.png)
Removing a rank says what happens to the people on it.

![Business account page with the available funds, an amount field with Deposit and Withdraw, and the transaction list](/images/management/07-business-account.png)
Business account: deposit, withdraw and recent transactions.

![Money wash page with the pending total, the queue dirty money field and the list of queued washes with ready times](/images/management/08-money-wash.png)
Money wash: queue dirty money and follow each wash until it is ready.

![Business logs page with two Discord webhook destinations, their added dates, Remove buttons and Add webhook](/images/management/09-business-logs.png)
Logs: up to 10 private Discord webhooks per business, each with its own activity choice.

### Admin tablet

![Admin Jobs tab with a search field, sort, Create job and the job list with internal ID, type and rank count](/images/management/10-admin-jobs.png)
Jobs: search, sort, create, rename and remove jobs and gangs.

![Admin job page with the rank list, the boss ranks switch, Create rank, Access points, Edit label, Fire employees and Delete job](/images/management/11-admin-job-ranks.png)
A job's page: ranks, boss rank editing for this job, access points.

![One-time setup wizard asking which jobs the menu can change: every job and gang, or only the ones made here](/images/management/12-job-source-wizard.png)
Job source wizard, shown once on the first open.

![Bridge tab with the Language and Notify choices, the notify providers found on the server and the placement prop presets](/images/management/13-bridge.png)
Bridge: language, notify and the other providers this server uses.

![Settings tab with the admin command, ACE permission, unemployed fallback and debug logging](/images/management/14-settings.png)
Settings: command, ACE, fallback job and debug logging.

![Settings tab with the Job source choice, the Import old spots button, boss rank editing and the default theme](/images/management/15-settings-jobs-and-boss-menu.png)
Settings > Jobs: Job source and Import old spots.

![Admin access needed card with the player's own add_ace line, a Copy button and three setup steps](/images/management/16-admin-access.png)
Without access, the tablet shows your own `add_ace` line to copy.

### Themes

![Boss tablet in the White theme](/images/management/17-theme-white.png)
White.

![Boss tablet in the Fluid Glass theme with see-through panels](/images/management/18-theme-fluid-glass.png)
Fluid Glass.

![Boss tablet in the Dark Grey theme](/images/management/19-theme-dark-grey.png)
Dark Grey. FwB (teal) is the default.

::: tip Screenshots
The screenshots were taken on QBCore, so some texts say `qb-management` and `qb-core/shared/jobs.lua`. On Qbox the tablet shows `qbx_management` and `qbx_core/shared/jobs.lua`.
:::
