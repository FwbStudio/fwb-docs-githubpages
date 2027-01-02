---
title: Carwipe Commands | FWB Studio Docs
description: Commands of Carwipe (fwb_carwipe) for FiveM — the /fwb_carwipe admin menu with its ACE, /carwipe and /carwipezone.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
  <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/package/7426481" target="_blank" rel="noreferrer">Purchase on Tebex</a>
</div>

# Carwipe — Commands

All three names can be changed in the admin menu.

::: details /fwb_carwipe
Opens the admin menu. It needs the `fwb_carwipe.admin` ACE. A player without it sees a screen with their own `add_ace` line and a copy button.

```cfg
add_ace identifier.license:YOUR_LICENSE fwb_carwipe.admin allow
```

For a whole group, such as your admins:

```cfg
add_ace group.admin fwb_carwipe.admin allow
```
:::

::: details /carwipe
Starts a car wipe with the countdown. It works in the server console too.

**Who may use it:** admins of this script, the group `admin` and the job `police` by default. Change it on the [Commands page](./configuration#commands).
:::

::: details /carwipezone
Opens the list of safe zones, to add one where you stand or remove one. Players who are not admins can only remove zones that are not **Only for admins**.

**Who may use it:** the same defaults as `/carwipe`, with their own setting.
:::
