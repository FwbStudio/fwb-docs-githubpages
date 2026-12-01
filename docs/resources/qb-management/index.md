---
title: QB Management Preview | FWB Studio Docs
description: Preview QB Management by FWB Studio, a drop-in qb-management replacement for FiveM QBCore servers with a boss and gang tablet, ranks, salaries, society money, money washing and management points.
---

<div class="fwb-product-hero">
  <p class="fwb-product-hero__eyebrow">FiveM QBCore Resource</p>
  <h1 class="fwb-product-hero__title">QB Management</h1>
  <p class="fwb-product-hero__tagline">A complete redesign and drop-in replacement for qb-management: one tablet for job bosses, gang bosses and server admins, without breaking existing QBCore scripts.</p>
  <div class="fwb-product-hero__actions">
    <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/package/7848472" target="_blank" rel="noreferrer">Purchase on Tebex</a>
    <a class="fwb-product-hero__docs" href="./overview">Overview</a>
    <a class="fwb-product-hero__docs" href="./installation">Installation</a>
    <a class="fwb-product-hero__docs" href="./configuration">Configuration</a>
  </div>
</div>

::: info Made for QBCore
This package runs on **QBCore** only and must be named `qb-management`. FwB Management is also available for ESX (`esx_society`) and Qbox (`qbx_management`) as separate packages.
:::

## Preview video

<div class="fwb-video-grid"><div class="fwb-video-card"><div class="fwb-video-card__frame"><iframe src="https://www.youtube.com/embed/mvuVCI2lAQI" title="FwB Management showcase (ESX, QBCore, Qbox)" loading="lazy" allowfullscreen></iframe></div><p class="fwb-video-card__title">FwB Management showcase (ESX, QBCore, Qbox)</p></div></div>

## Boss tablet

![Boss tablet overview for Burger Shot with the business balance, number of employees, the boss's rank and a list of the management tools they may use](/images/management/01-boss-overview.png)
Overview: balance, workforce, your rank and the tools you are allowed to use.

![Employees page with a searchable staff list showing each employee's rank, priority and online status, a rank dropdown and Remove button per row, and a Hire nearby button](/images/management/02-employees.png)
Employees: hire nearby players, promote, demote and fire.

![Ranks and salaries page listing every rank with its priority, label, internal ID, access and salary, with edit and delete buttons on the ranks below the boss](/images/management/03-ranks-and-salaries.png)
Ranks & salaries: every rank with its priority, salary and access.

![Add rank form where a boss enters the priority, display label, internal rank ID and salary, with a note that ranks from that priority upward move up by one](/images/management/04-add-rank.png)
Bosses can add ranks below their own.

![Ranks will move up warning listing each rank that moves up by one with its old and new priority, the boss's own rank marked, and a Move ranks and add button](/images/management/05-ranks-move-up-warning.png)
A used priority moves the ranks above it up by one, after a warning.

![Delete rank dialog saying the rank is the lowest one, so its employees become unemployed](/images/management/06-delete-rank.png)
Removing a rank says where its members go.

![Business account page with the available business funds, an amount field with Deposit and Withdraw buttons, and a paged list of transactions](/images/management/07-business-account.png)
Business account: deposit, withdraw and recent transactions.

![Money wash page with the pending wash total, an amount field with the accepted range and a queue of wash requests with their ready time](/images/management/08-money-wash.png)
Money wash: queue dirty money and follow each request.

![Business logs page showing 2 of 10 Discord webhooks with the date each was added, a Remove button per webhook and an Add webhook button](/images/management/09-business-logs.png)
Logs: private Discord webhooks per business.

## Admin tablet

![Admin Jobs tab with a searchable, sortable list of jobs showing label, internal ID, type and number of ranks](/images/management/10-admin-jobs.png)
Jobs: search, sort, create and open every job and gang.

![Admin job page for Burger Shot listing its ranks with priority, internal ID, salary and access, plus Access points, Edit label, Fire employees and Delete job buttons](/images/management/11-admin-job-ranks.png)
One job: ranks, access points, label and the per-job boss rank switch.

![One-time setup window asking which jobs the menu can change: every job and gang, or only the ones made here](/images/management/12-job-source-wizard.png)
Job source: a one-time choice on the first admin open.

![Bridge tab with the language selector, the notify choice, the list of notify resources and the placement prop presets](/images/management/13-bridge.png)
Bridge: language, notify, banking and inventory.

![Settings tab with the admin command, ACE permission, unemployed fallback, debug logging, Job source choice and Import old spots button](/images/management/14-settings.png)
Settings: command, ACE, fallback job, debug and job source.

![Settings tab showing the Job source choice, the Import old spots button, boss rank editing, default theme and money wash rules](/images/management/15-settings-jobs-and-boss-menu.png)
Job source, old boss menu spots, boss rank editing and theme.

![Admin access needed card with the player's own add_ace line for server.cfg, a Copy button and three short steps](/images/management/16-admin-access.png)
No access yet: the tablet shows your own `add_ace` line to copy.

## Themes

![Boss tablet in the White theme with a light background and dark text](/images/management/17-theme-white.png)
White.

![Boss tablet in the Fluid Glass theme with see-through glass panels](/images/management/18-theme-fluid-glass.png)
Fluid Glass.

![Boss tablet in the Dark Grey theme with grey accents](/images/management/19-theme-dark-grey.png)
Dark Grey.
