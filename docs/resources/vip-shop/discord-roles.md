---
title: VIP Shop Discord Roles | FWB Studio Docs
description: Give Discord roles from FWB VIP Shop on FiveM — make a Discord bot, add its token to server.cfg, test it in game, and pick roles for packages, categories and the Royal Pass.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
</div>

# VIP Shop — Discord Roles

Your own Discord bot gives players a role for what they buy. This is optional.

---

## Make the Bot

1. Open **[New Application on Discord](https://discord.com/developers/applications?new_application=true)** and sign in. Type a name for your bot, tick the box to agree to Discord's terms and press **Create**.

   [![Create a new app on Discord: 1 the name, 2 the box to agree, 3 Create](/images/vip-shop/guide/discord-real-new.webp){width=640}](/images/vip-shop/guide/discord-real-new.webp){target="_blank"}

2. Open the **[Bot page](https://discord.com/developers/applications/select/bot)** of your application. It is also in the menu on the left.
3. Under **Token**, press **Reset Token** and confirm it. Discord then shows your token once. Copy it right away.

   [![The Bot page on Discord: 1 Bot in the menu, 2 Reset Token](/images/vip-shop/guide/discord-real-bot.webp)](/images/vip-shop/guide/discord-real-bot.webp){target="_blank"}

4. Put it in `server.cfg`, between the quotes, and restart the server:

```cfg
set fwb_vipshop_discordToken "YOUR_BOT_TOKEN"
```

::: danger Never share the token
Anyone who has it controls your bot. Use `set`, never `setr`. If it leaks, press **Reset Token** again and use the new one.
:::

---

## Connect It in Game

1. Type `/fwb_vipshop` → **Settings → Discord** and press **Test the bot**.

   [![Settings, Discord: 1 the line for server.cfg with a copy button, 2 Test the bot](/images/vip-shop/guide/discord-settings.webp)](/images/vip-shop/guide/discord-settings.webp){target="_blank"}
2. Is the bot not in your Discord yet? Press **Open the bot's invite** and pick your server. The invite asks only for **Manage Roles**.

   [![The test says the bot is not in the Discord server yet and shows Open the bot's invite](/images/vip-shop/guide/discord-invite.webp)](/images/vip-shop/guide/discord-invite.webp){target="_blank"}
3. In your Discord's **Server Settings → Roles**, drag the bot's role **above** every role it should give.
4. Press **Test the bot** again until every step has a check mark.
5. Pick your Discord server, add an **invite link** for players who aren't in it yet, and press **Save**.

   [![1 pick your Discord server, 2 the invite link, 3 Save](/images/vip-shop/guide/discord-server.webp)](/images/vip-shop/guide/discord-server.webp){target="_blank"}

---

## Choose the Roles

| Where | Who gets it | Is it taken back? |
| :--- | :--- | :--- |
| A **package** | Everyone who buys it | No |
| A **category** | Everyone who buys something in it that has no role of its own | No |
| **Season settings** → premium | Players with the premium pass | When the season ends or they lose the pass |
| **Season settings** → complete pass | Players with the complete pass. Leave it on **The same as premium** to use one role | The same |

The field is called **Discord role** everywhere. Here it is on a package:

[![Edit package: the list of roles under Discord role](/images/vip-shop/guide/discord-role.webp){width=640}](/images/vip-shop/guide/discord-role.webp){target="_blank"}

Some roles can't be picked:

* Roles **above the bot's own role**.
* Roles that belong to a bot or to server boosting.
* Roles with **staff rights**, such as Administrator, Kick, Ban or Manage Server. These are never given, so nobody can buy staff access.

---

## What Players See

The role is given by itself after the purchase. If that isn't possible, the shop shows a **Claim** button. Players need:

* The **Discord app open on their PC before they start FiveM**, so the server knows their Discord account.
* To be **in your Discord server**. If they aren't, the button opens your invite link.

If a player had the role before they bought it, the bot never takes it away.
