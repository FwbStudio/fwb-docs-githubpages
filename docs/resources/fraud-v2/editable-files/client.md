---
title: Fraud System v2 Client Editable Files | FWB Studio Docs
description: Unencrypted client functions for FiveM Fraud System v2 script (fwb_fraud_v2).
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="../">Preview</a>
  <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/package/7426477" target="_blank" rel="noreferrer">Purchase on Tebex</a>
</div>

# Fraud System v2 — Client Editable Files

Unencrypted client-side functions in `fwb_fraud_v2/client/unlocked.lua` allow you to customize placement restrictions (e.g., housing checks), 3D text, device/selling minigames and control disabling.

---

## 1. Item Placement Checks

### `CanPlaceItem(item_name)`
* **Description:** Controls whether a player can place a scam device (`laptop`, `generator`, `skimmer`, `printer`, `cardshark`, `clonejack`, `doppel`) at their current location. Return `true` to allow placement or `false` to block placement (e.g. inside housing instances).

```lua
function CanPlaceItem(item_name)
    -- Example integration with qs-housing to prevent placing items inside housing
    if GetResourceState('qs-housing') == 'started' then
        if exports['qs-housing']:getCurrentHouse() then
            return false
        end
    end

    return true
end
```

---

## 2. Texts Above Devices

At the top of this part of the file:

```lua
local SIZE = 0.33   -- how big the text is
local PLATE = false -- true = a dark plate behind each line
```

To change the look further, edit `Draw3DLines` below it. It runs every frame while a text is visible, so keep it short.

---

## 3. Device Cloning Minigames

Customize or replace minigames used when cloning items at scam machines (`ClonnedCard`, `ForgedCheque`, `ClonnedGiftCard`, `ClonnedLotteryTicket`, `ClonnedSocialCard`). Supports integrations like `magni-cardswipe` or default `StartDataCrack(difficulty)`.

```lua
function ClonnedCard()
    if GetResourceState('magni-cardswipe') == 'started' then
        local promise = promise.new()
        exports["magni-cardswipe"]:cardswipe(
            function() promise:resolve(true) end,
            function() promise:resolve(false) end
        )
        return Citizen.Await(promise)
    end

    local success = StartDataCrack(3) -- Difficulty 1-5
    if not success then
        Say(lang['hackfailed'])
        return false
    end
    return true
end

function ForgedCheque()
    local success = StartDataCrack(3)
    if not success then
        Say(lang['hackfailed'])
        return false
    end
    return true
end

function ClonnedGiftCard()
    local success = StartDataCrack(3)
    if not success then
        Say(lang['hackfailed'])
        return false
    end
    return true
end

function ClonnedLotteryTicket()
    local success = StartDataCrack(3)
    if not success then
        Say(lang['hackfailed'])
        return false
    end
    return true
end

function ClonnedSocialCard()
    if GetResourceState('magni-cardswipe') == 'started' then
        local promise = promise.new()
        exports["magni-cardswipe"]:cardswipe(
            function() promise:resolve(true) end,
            function() promise:resolve(false) end
        )
        return Citizen.Await(promise)
    end

    local success = StartDataCrack(3)
    if not success then
        Say(lang['hackfailed'])
        return false
    end
    return true
end
```

---

## 4. Selling Minigames

Minigames triggered when cashing out items at ATMs or NPC exchanger locations.

```lua
function AtmMiniGame_clonnedcard()
    local success = StartDataCrack(3)
    if not success then
        Say(lang['hackfailed'])
        return false
    end
    return true
end

function AtmMiniGame_clonnedcheque()
    local success = StartDataCrack(3)
    if not success then
        Say(lang['hackfailed'])
        return false
    end
    return true
end

function BankerMiniGame_clonnedcheque()
    return true
end

function GiftMinigame_clonnedGiftcard()
    return true
end

function LotteryMinigame_clonnedGiftcard()
    return true
end

function SocialMinigame_clonnedSocialCard()
    return true
end
```

---

## 5. Control Locking

`DisableTabletControls(bool)` turns off shooting and some movement keys while the fraud tablet is used. Change the key numbers in its list to lock other keys.

The police alert (`Dispatch`) is in [`server/unlocked.lua`](./server) since v2.6.
