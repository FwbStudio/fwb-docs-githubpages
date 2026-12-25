---
title: Multicharacter Commands | FWB Studio Docs
description: FWB Multicharacter commands for FiveM — the /fwb_multicharacter admin menu and its ACE, the player /logout command and the Tebex console command.
---

# Multicharacter — Commands

---

## In-Game Commands

::: details /fwb_multicharacter
Opens the admin menu. The setup wizard opens the first time.

### Permission
Requires the `fwb_multicharacter.admin` ACE. A player without it sees a screen with their own `add_ace` line and a copy button.

```cfg
add_ace identifier.license:YOUR_LICENSE fwb_multicharacter.admin allow
```
:::

::: details /logout
Every player can use it: the character is saved, and the player goes back to the character list.

* It can be used once every 15 seconds.
* A dead player can't log out, unless the admin allows it.

Turn it off, rename it or allow it while dead in **Settings → Logout command**. Rename it when another script already has a `/logout`.
:::

---

## Console Commands

::: details multicharacter_tebex
Gives or takes back slots bought in your Tebex store. Only the server console and Tebex can run it.

### Syntax
```
multicharacter_tebex add <cfx id> <slots> <transaction>
multicharacter_tebex remove <cfx id> <slots> <transaction>
```

See [Sell Slots on Tebex](./installation#sell-slots-on-tebex).
:::
