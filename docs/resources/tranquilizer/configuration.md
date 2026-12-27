---
title: FS Tranquilizer Configuration, Hospitals and Beds | FWB Studio Docs
description: Set up FS Tranquilizer for FiveM in game. Timers, item, ambulance script, hospitals, operation and recovery beds, doctor NPCs, languages and permissions.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
  <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/package/7444827" target="_blank" rel="noreferrer">Purchase on Tebex</a>
</div>

# Tranquilizer — Configuration

Everything is set in game. Open the admin menu with:

```
/fs_tranquilizer
```

Saved changes work right away, without a restart.

---

## Config

| Setting | Default | What it does |
| :--- | :--- | :--- |
| Injection Time | 7 seconds | How long the injection takes. At least 3 |
| Operation Time | 60 seconds | How long the operation lasts. At least 10 |
| Paralysis Time | 60 seconds | How long the patient stays in recovery. At least 10 |
| Sync Interval | 1 second | How often the timers are refreshed |
| Notify Duration | 12000 ms | How long the medical bulletin stays on screen |
| Headline Title | Medical Bulletin | The title of the medical bulletin |
| Item Name | `tranquilizer_kit` | The item players need |
| Remove On Use | On | Takes one item after a successful injection |
| Ambulance Bridge | Auto Detect | Your ambulance script |
| Debug Logs | Off | Extra messages in the console, for testing |
| Register Test | Off | Lets you try a bed on yourself, see [Test your beds](#test-your-beds) |

### Notifications, progress bar and key hints

Built-in ones are used by default. You can pick another in the menu:

| Type | Options |
| :--- | :--- |
| Notification | Built-in, framework, `ox_lib`, `okokNotify`, `mythic_notify`, `t-notify`, `esx_notify` |
| Progress bar | Built-in, framework, `ox_lib`, `progressbar`, `mythic_progbar` |
| Text UI | Built-in, framework, `ox_lib`, `esx_textui`, `qb-core` |

### Language

English, Arabic, German, Spanish, French or Portuguese. The texts are in the open `locale` folder.

---

## Hospitals

Two hospitals are set up as examples: **Pillbox Hill Hospital** and **Ocean's Hospital**. To add your own:

1. Click **Add Hospital** and give it a name.
2. Stand in the middle of the hospital and use **Pick Area**. A patient goes to the closest hospital that has a free bed.
3. Add the **operation beds**. Stand on the bed and pick its position.
4. Add **medics** to an operation bed if you want doctor NPCs around it.
5. Add the **recovery beds** the same way.
6. Save the hospital.

Use **Teleport On Bed** to check that a bed is placed right.

::: tip Bed is part of the MLO, or the patient lies wrong?
Turn on **Force Manual** for that bed. It then saves where you stand instead of looking for a bed prop.
:::

---

## Beds

The list of bed props the script can detect. GTA, Gabz and G&N beds are already in it.

| Setting | What it does |
| :--- | :--- |
| Prop Model | The model name of the bed |
| Z Offset | Moves the patient up or down |
| Heading | Turns the patient |
| Radius | How far around you the script looks for the bed |

### Test your beds

1. Turn on **Register Test** in **Config**.
2. Target a bed from the list to lie on it yourself.
3. Change the offset or heading until it looks right, then save.
4. Turn **Register Test** off again.

---

## Permissions

Admins with the `fs_tranquilizer.admin` permission can open everything. They can also give an online player access to only the parts they need: Config, Hospitals or Permissions.
