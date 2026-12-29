---
title: Item Templates for ox, Quasar, ak47, jaksam and more | FWB Studio Docs
description: Add the 36 ready-made roleplay items of Items Placeables (fwb_placeables) to ox_inventory, qb-inventory, qs-inventory, ak47_inventory, jaksam_inventory, tgiann-inventory, one_inventory, codem-inventory, core_inventory or ESX.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
  <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/package/7426487" target="_blank" rel="noreferrer">Purchase on Tebex</a>
</div>

# Item Templates

::: info Version 2.0 is coming soon
These pages describe v2.0, which is not out yet. The download is still v1.2 (`fs_placeables`). Using it now? See the [v1.2 pages](https://github.com/FwbStudio/fwb-docs-githubpages/tree/9e125f0/docs/resources/items-placeables).
:::

The [36 ready-made items](./ready-made-items), written for each inventory. Choose yours, then copy the whole list or only the items you want.

| Your inventory | Right-click buttons in the template |
| :--- | :--- |
| [ox_inventory](#ox-inventory) | Yes |
| [jaksam_inventory](#jaksam-inventory) | Yes |
| [tgiann-inventory](#tgiann-inventory) | Yes |
| [one_inventory](#one-inventory) | Yes |
| [qb-, ps-, lj- and jpr-inventory](#qb-inventory) | No, use `F9` or `/placeprop` |
| [Quasar (qs-inventory)](#quasar-qs-inventory) | No, use `F9` or `/placeprop` |
| [ak47_inventory](#ak47-inventory) | No, use `F9` or `/placeprop` |
| [codem-inventory](#codem-inventory) | No, use `F9` or `/placeprop` |
| [core_inventory](#core-inventory) | No, use `F9` or `/placeprop` |
| [ESX inventory](#esx-inventory) | No, use `F9` or `/placeprop` |

The templates follow each inventory's own documentation. Does something not fit your version? Tell us on [Discord](https://discord.com/invite/sPqkfQHPAa).

The same templates are in the folder `INSTALL_ME_FIRST/items`, and the pictures are in `INSTALL_ME_FIRST/images`.

::: warning Don't add an item twice
Does your server already have an item with the same name, such as `cone`? Keep yours. The prop works with it.
:::

---

## ox_inventory

1. Copy the pictures from `INSTALL_ME_FIRST/images` to `ox_inventory/web/images`. Each picture has the name of its item, so ox_inventory finds it by itself.
2. Copy the items below into the list in `ox_inventory/data/items.lua`.
3. Restart the whole server.

::: details All 36 items for ox_inventory
```lua
-- Roadblock
['cone'] = {
    label = 'Traffic Cone',
    weight = 2000,
    description = 'Closes a lane or marks an accident.',
    buttons = {
        { label = 'Place', action = function(slot) exports.fwb_placeables:placeSlot(slot) end },
        { label = 'Throw / carry', action = function(slot) exports.fwb_placeables:holdSlot(slot) end },
    },
},
['barrier'] = {
    label = 'Road Barrier',
    weight = 8000,
    description = 'Closes a road or a building site.',
    buttons = {
        { label = 'Place', action = function(slot) exports.fwb_placeables:placeSlot(slot) end },
    },
},
['fwb_police_barrier'] = {
    label = 'Police Barrier',
    weight = 8000,
    description = 'Keeps people out of a police scene.',
    buttons = {
        { label = 'Place', action = function(slot) exports.fwb_placeables:placeSlot(slot) end },
    },
},
['fwb_floodlight'] = {
    label = 'Floodlight',
    weight = 9000,
    description = 'Light for a scene or a job at night.',
    buttons = {
        { label = 'Place', action = function(slot) exports.fwb_placeables:placeSlot(slot) end },
    },
},
['fwb_gazebo'] = {
    label = 'Gazebo',
    weight = 12000,
    description = 'A roof for a command post, a stall or an event.',
    buttons = {
        { label = 'Place', action = function(slot) exports.fwb_placeables:placeSlot(slot) end },
    },
},
['fwb_megaphone'] = {
    label = 'Megaphone',
    weight = 1200,
    description = 'For orders to a crowd.',
    buttons = {
        { label = 'Place', action = function(slot) exports.fwb_placeables:placeSlot(slot) end },
        { label = 'Throw / carry', action = function(slot) exports.fwb_placeables:holdSlot(slot) end },
    },
},

-- Medic at work
['fwb_medic_bag'] = {
    label = 'Medic Bag',
    weight = 4500,
    description = 'Put it down next to the patient.',
    buttons = {
        { label = 'Place', action = function(slot) exports.fwb_placeables:placeSlot(slot) end },
        { label = 'Throw / carry', action = function(slot) exports.fwb_placeables:holdSlot(slot) end },
    },
},
['fwb_first_aid'] = {
    label = 'First Aid Kit',
    weight = 1000,
    description = 'Plasters and bandages for small wounds.',
    buttons = {
        { label = 'Place', action = function(slot) exports.fwb_placeables:placeSlot(slot) end },
        { label = 'Throw / carry', action = function(slot) exports.fwb_placeables:holdSlot(slot) end },
    },
},
['fwb_wheelchair'] = {
    label = 'Wheelchair',
    weight = 15000,
    description = 'For patients who cannot walk.',
    buttons = {
        { label = 'Place', action = function(slot) exports.fwb_placeables:placeSlot(slot) end },
    },
},

-- Garage
['cylinder'] = {
    label = 'Gas Cylinder',
    weight = 10000,
    description = 'Heavy: place it, or load it on a truck.',
    buttons = {
        { label = 'Place', action = function(slot) exports.fwb_placeables:placeSlot(slot) end },
        { label = 'Throw / carry', action = function(slot) exports.fwb_placeables:holdSlot(slot) end },
    },
},
['fwb_toolbox'] = {
    label = 'Toolbox',
    weight = 6000,
    description = 'Tools for a repair on the road.',
    buttons = {
        { label = 'Place', action = function(slot) exports.fwb_placeables:placeSlot(slot) end },
        { label = 'Throw / carry', action = function(slot) exports.fwb_placeables:holdSlot(slot) end },
    },
},
['fwb_jerrycan'] = {
    label = 'Fuel Can',
    weight = 5000,
    description = 'Twenty litres for a car that ran dry.',
    buttons = {
        { label = 'Place', action = function(slot) exports.fwb_placeables:placeSlot(slot) end },
        { label = 'Throw / carry', action = function(slot) exports.fwb_placeables:holdSlot(slot) end },
    },
},
['fwb_tyre'] = {
    label = 'Tyre',
    weight = 9000,
    description = 'A spare tyre.',
    buttons = {
        { label = 'Place', action = function(slot) exports.fwb_placeables:placeSlot(slot) end },
        { label = 'Throw / carry', action = function(slot) exports.fwb_placeables:holdSlot(slot) end },
    },
},
['fwb_car_battery'] = {
    label = 'Car Battery',
    weight = 14000,
    description = 'For a car that will not start.',
    buttons = {
        { label = 'Place', action = function(slot) exports.fwb_placeables:placeSlot(slot) end },
        { label = 'Throw / carry', action = function(slot) exports.fwb_placeables:holdSlot(slot) end },
    },
},
['fwb_extinguisher'] = {
    label = 'Fire Extinguisher',
    weight = 6000,
    description = 'Every garage needs one.',
    buttons = {
        { label = 'Place', action = function(slot) exports.fwb_placeables:placeSlot(slot) end },
        { label = 'Throw / carry', action = function(slot) exports.fwb_placeables:holdSlot(slot) end },
    },
},

-- Building site
['fwb_generator'] = {
    label = 'Generator',
    weight = 20000,
    description = 'Power where there is none.',
    buttons = {
        { label = 'Place', action = function(slot) exports.fwb_placeables:placeSlot(slot) end },
    },
},
['fwb_hand_truck'] = {
    label = 'Hand Truck',
    weight = 9000,
    description = 'For deliveries and heavy boxes.',
    buttons = {
        { label = 'Place', action = function(slot) exports.fwb_placeables:placeSlot(slot) end },
    },
},
['fwb_shovel'] = {
    label = 'Shovel',
    weight = 2000,
    description = 'For digging.',
    buttons = {
        { label = 'Place', action = function(slot) exports.fwb_placeables:placeSlot(slot) end },
        { label = 'Throw / carry', action = function(slot) exports.fwb_placeables:holdSlot(slot) end },
    },
},
['fwb_wood_crate'] = {
    label = 'Wooden Crate',
    weight = 12000,
    description = 'A crate for cargo.',
    buttons = {
        { label = 'Place', action = function(slot) exports.fwb_placeables:placeSlot(slot) end },
        { label = 'Throw / carry', action = function(slot) exports.fwb_placeables:holdSlot(slot) end },
    },
},

-- Street stall
['fwb_table'] = {
    label = 'Folding Table',
    weight = 9000,
    description = 'The counter of a stall.',
    buttons = {
        { label = 'Place', action = function(slot) exports.fwb_placeables:placeSlot(slot) end },
    },
},
['fwb_chair'] = {
    label = 'Plastic Chair',
    weight = 2500,
    description = 'A seat for guests.',
    buttons = {
        { label = 'Place', action = function(slot) exports.fwb_placeables:placeSlot(slot) end },
        { label = 'Throw / carry', action = function(slot) exports.fwb_placeables:holdSlot(slot) end },
    },
},
['fwb_till'] = {
    label = 'Cash Register',
    weight = 6000,
    description = 'For the money of your stall.',
    buttons = {
        { label = 'Place', action = function(slot) exports.fwb_placeables:placeSlot(slot) end },
        { label = 'Throw / carry', action = function(slot) exports.fwb_placeables:holdSlot(slot) end },
    },
},
['fwb_box'] = {
    label = 'Cardboard Box',
    weight = 4000,
    description = 'Goods, a delivery, or moving house.',
    buttons = {
        { label = 'Place', action = function(slot) exports.fwb_placeables:placeSlot(slot) end },
        { label = 'Throw / carry', action = function(slot) exports.fwb_placeables:holdSlot(slot) end },
    },
},
['fwb_crate'] = {
    label = 'Plastic Crate',
    weight = 1500,
    description = 'For fruit, bottles and other goods.',
    buttons = {
        { label = 'Place', action = function(slot) exports.fwb_placeables:placeSlot(slot) end },
        { label = 'Throw / carry', action = function(slot) exports.fwb_placeables:holdSlot(slot) end },
    },
},
['fwb_wet_floor'] = {
    label = 'Wet Floor Sign',
    weight = 1000,
    description = 'For cleaners, shops and hospitals.',
    buttons = {
        { label = 'Place', action = function(slot) exports.fwb_placeables:placeSlot(slot) end },
        { label = 'Throw / carry', action = function(slot) exports.fwb_placeables:holdSlot(slot) end },
    },
},

-- Camp
['fwb_tent'] = {
    label = 'Tent',
    weight = 5000,
    description = 'A place for the night.',
    buttons = {
        { label = 'Place', action = function(slot) exports.fwb_placeables:placeSlot(slot) end },
    },
},
['fwb_campfire'] = {
    label = 'Campfire',
    weight = 8000,
    description = 'Sit around it.',
    buttons = {
        { label = 'Place', action = function(slot) exports.fwb_placeables:placeSlot(slot) end },
    },
},
['fwb_camp_chair'] = {
    label = 'Camping Chair',
    weight = 3000,
    description = 'A folding chair for camping and fishing.',
    buttons = {
        { label = 'Place', action = function(slot) exports.fwb_placeables:placeSlot(slot) end },
        { label = 'Throw / carry', action = function(slot) exports.fwb_placeables:holdSlot(slot) end },
    },
},
['fwb_cooler'] = {
    label = 'Cool Box',
    weight = 4000,
    description = 'Cold drinks and fresh fish.',
    buttons = {
        { label = 'Place', action = function(slot) exports.fwb_placeables:placeSlot(slot) end },
        { label = 'Throw / carry', action = function(slot) exports.fwb_placeables:holdSlot(slot) end },
    },
},

-- Party and street
['fwb_boombox'] = {
    label = 'Boombox',
    weight = 3500,
    description = 'For a party in the park.',
    buttons = {
        { label = 'Place', action = function(slot) exports.fwb_placeables:placeSlot(slot) end },
        { label = 'Throw / carry', action = function(slot) exports.fwb_placeables:holdSlot(slot) end },
    },
},
['fwb_keg'] = {
    label = 'Beer Keg',
    weight = 20000,
    description = 'For bars and parties.',
    buttons = {
        { label = 'Place', action = function(slot) exports.fwb_placeables:placeSlot(slot) end },
        { label = 'Throw / carry', action = function(slot) exports.fwb_placeables:holdSlot(slot) end },
    },
},
['fwb_pizza_box'] = {
    label = 'Pizza Box',
    weight = 700,
    description = 'For delivery and hungry friends.',
    buttons = {
        { label = 'Place', action = function(slot) exports.fwb_placeables:placeSlot(slot) end },
        { label = 'Throw / carry', action = function(slot) exports.fwb_placeables:holdSlot(slot) end },
    },
},
['fwb_football'] = {
    label = 'Football',
    weight = 400,
    description = 'Place it, then kick it to a friend.',
    buttons = {
        { label = 'Place', action = function(slot) exports.fwb_placeables:placeSlot(slot) end },
        { label = 'Throw / carry', action = function(slot) exports.fwb_placeables:holdSlot(slot) end },
    },
},
['fwb_basketball'] = {
    label = 'Basketball',
    weight = 600,
    description = 'Throw it at the hoop.',
    buttons = {
        { label = 'Place', action = function(slot) exports.fwb_placeables:placeSlot(slot) end },
        { label = 'Throw / carry', action = function(slot) exports.fwb_placeables:holdSlot(slot) end },
    },
},
['fwb_duffel'] = {
    label = 'Duffel Bag',
    weight = 1500,
    description = 'Drop it at the meeting point.',
    buttons = {
        { label = 'Place', action = function(slot) exports.fwb_placeables:placeSlot(slot) end },
        { label = 'Throw / carry', action = function(slot) exports.fwb_placeables:holdSlot(slot) end },
    },
},
['fwb_briefcase'] = {
    label = 'Briefcase',
    weight = 3000,
    description = 'For business, or for a deal.',
    buttons = {
        { label = 'Place', action = function(slot) exports.fwb_placeables:placeSlot(slot) end },
        { label = 'Throw / carry', action = function(slot) exports.fwb_placeables:holdSlot(slot) end },
    },
},
```
:::

**Money:** ox_inventory has `money` and `black_money` already. Replace yours with the ones on [Place Money Using ox_inventory](./place-money-ox-inventory#add-buttons-to-the-money-item) to place and throw it with a right-click.

---

## jaksam_inventory

1. Copy the pictures from `INSTALL_ME_FIRST/images` to `jaksam_inventory/_images`.
2. Copy the items below into the list in `jaksam_inventory/_data/items.lua`. The weights are in kilos there.
3. Restart the whole server.

::: details All 36 items for jaksam_inventory
```lua
-- Roadblock
['cone'] = {
    label = 'Traffic Cone',
    weight = 2.0,
    type = 'item',
    stackable = true,
    close = true,
    description = 'Closes a lane or marks an accident.',
    contextActions = {
        {
            label = 'Place',
            icon = 'bi-box-arrow-down',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:placeSlot(slotIndex, nil, 'cone') end,
        },
        {
            label = 'Throw / carry',
            icon = 'bi-hand-index',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:holdSlot(slotIndex, nil, 'cone') end,
        },
    },
},
['barrier'] = {
    label = 'Road Barrier',
    weight = 8.0,
    type = 'item',
    stackable = true,
    close = true,
    description = 'Closes a road or a building site.',
    contextActions = {
        {
            label = 'Place',
            icon = 'bi-box-arrow-down',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:placeSlot(slotIndex, nil, 'barrier') end,
        },
    },
},
['fwb_police_barrier'] = {
    label = 'Police Barrier',
    weight = 8.0,
    type = 'item',
    stackable = true,
    close = true,
    description = 'Keeps people out of a police scene.',
    contextActions = {
        {
            label = 'Place',
            icon = 'bi-box-arrow-down',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:placeSlot(slotIndex, nil, 'fwb_police_barrier') end,
        },
    },
},
['fwb_floodlight'] = {
    label = 'Floodlight',
    weight = 9.0,
    type = 'item',
    stackable = true,
    close = true,
    description = 'Light for a scene or a job at night.',
    contextActions = {
        {
            label = 'Place',
            icon = 'bi-box-arrow-down',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:placeSlot(slotIndex, nil, 'fwb_floodlight') end,
        },
    },
},
['fwb_gazebo'] = {
    label = 'Gazebo',
    weight = 12.0,
    type = 'item',
    stackable = true,
    close = true,
    description = 'A roof for a command post, a stall or an event.',
    contextActions = {
        {
            label = 'Place',
            icon = 'bi-box-arrow-down',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:placeSlot(slotIndex, nil, 'fwb_gazebo') end,
        },
    },
},
['fwb_megaphone'] = {
    label = 'Megaphone',
    weight = 1.2,
    type = 'item',
    stackable = true,
    close = true,
    description = 'For orders to a crowd.',
    contextActions = {
        {
            label = 'Place',
            icon = 'bi-box-arrow-down',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:placeSlot(slotIndex, nil, 'fwb_megaphone') end,
        },
        {
            label = 'Throw / carry',
            icon = 'bi-hand-index',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:holdSlot(slotIndex, nil, 'fwb_megaphone') end,
        },
    },
},

-- Medic at work
['fwb_medic_bag'] = {
    label = 'Medic Bag',
    weight = 4.5,
    type = 'item',
    stackable = true,
    close = true,
    description = 'Put it down next to the patient.',
    contextActions = {
        {
            label = 'Place',
            icon = 'bi-box-arrow-down',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:placeSlot(slotIndex, nil, 'fwb_medic_bag') end,
        },
        {
            label = 'Throw / carry',
            icon = 'bi-hand-index',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:holdSlot(slotIndex, nil, 'fwb_medic_bag') end,
        },
    },
},
['fwb_first_aid'] = {
    label = 'First Aid Kit',
    weight = 1.0,
    type = 'item',
    stackable = true,
    close = true,
    description = 'Plasters and bandages for small wounds.',
    contextActions = {
        {
            label = 'Place',
            icon = 'bi-box-arrow-down',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:placeSlot(slotIndex, nil, 'fwb_first_aid') end,
        },
        {
            label = 'Throw / carry',
            icon = 'bi-hand-index',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:holdSlot(slotIndex, nil, 'fwb_first_aid') end,
        },
    },
},
['fwb_wheelchair'] = {
    label = 'Wheelchair',
    weight = 15.0,
    type = 'item',
    stackable = true,
    close = true,
    description = 'For patients who cannot walk.',
    contextActions = {
        {
            label = 'Place',
            icon = 'bi-box-arrow-down',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:placeSlot(slotIndex, nil, 'fwb_wheelchair') end,
        },
    },
},

-- Garage
['cylinder'] = {
    label = 'Gas Cylinder',
    weight = 10.0,
    type = 'item',
    stackable = true,
    close = true,
    description = 'Heavy: place it, or load it on a truck.',
    contextActions = {
        {
            label = 'Place',
            icon = 'bi-box-arrow-down',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:placeSlot(slotIndex, nil, 'cylinder') end,
        },
        {
            label = 'Throw / carry',
            icon = 'bi-hand-index',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:holdSlot(slotIndex, nil, 'cylinder') end,
        },
    },
},
['fwb_toolbox'] = {
    label = 'Toolbox',
    weight = 6.0,
    type = 'item',
    stackable = true,
    close = true,
    description = 'Tools for a repair on the road.',
    contextActions = {
        {
            label = 'Place',
            icon = 'bi-box-arrow-down',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:placeSlot(slotIndex, nil, 'fwb_toolbox') end,
        },
        {
            label = 'Throw / carry',
            icon = 'bi-hand-index',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:holdSlot(slotIndex, nil, 'fwb_toolbox') end,
        },
    },
},
['fwb_jerrycan'] = {
    label = 'Fuel Can',
    weight = 5.0,
    type = 'item',
    stackable = true,
    close = true,
    description = 'Twenty litres for a car that ran dry.',
    contextActions = {
        {
            label = 'Place',
            icon = 'bi-box-arrow-down',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:placeSlot(slotIndex, nil, 'fwb_jerrycan') end,
        },
        {
            label = 'Throw / carry',
            icon = 'bi-hand-index',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:holdSlot(slotIndex, nil, 'fwb_jerrycan') end,
        },
    },
},
['fwb_tyre'] = {
    label = 'Tyre',
    weight = 9.0,
    type = 'item',
    stackable = true,
    close = true,
    description = 'A spare tyre.',
    contextActions = {
        {
            label = 'Place',
            icon = 'bi-box-arrow-down',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:placeSlot(slotIndex, nil, 'fwb_tyre') end,
        },
        {
            label = 'Throw / carry',
            icon = 'bi-hand-index',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:holdSlot(slotIndex, nil, 'fwb_tyre') end,
        },
    },
},
['fwb_car_battery'] = {
    label = 'Car Battery',
    weight = 14.0,
    type = 'item',
    stackable = true,
    close = true,
    description = 'For a car that will not start.',
    contextActions = {
        {
            label = 'Place',
            icon = 'bi-box-arrow-down',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:placeSlot(slotIndex, nil, 'fwb_car_battery') end,
        },
        {
            label = 'Throw / carry',
            icon = 'bi-hand-index',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:holdSlot(slotIndex, nil, 'fwb_car_battery') end,
        },
    },
},
['fwb_extinguisher'] = {
    label = 'Fire Extinguisher',
    weight = 6.0,
    type = 'item',
    stackable = true,
    close = true,
    description = 'Every garage needs one.',
    contextActions = {
        {
            label = 'Place',
            icon = 'bi-box-arrow-down',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:placeSlot(slotIndex, nil, 'fwb_extinguisher') end,
        },
        {
            label = 'Throw / carry',
            icon = 'bi-hand-index',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:holdSlot(slotIndex, nil, 'fwb_extinguisher') end,
        },
    },
},

-- Building site
['fwb_generator'] = {
    label = 'Generator',
    weight = 20.0,
    type = 'item',
    stackable = true,
    close = true,
    description = 'Power where there is none.',
    contextActions = {
        {
            label = 'Place',
            icon = 'bi-box-arrow-down',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:placeSlot(slotIndex, nil, 'fwb_generator') end,
        },
    },
},
['fwb_hand_truck'] = {
    label = 'Hand Truck',
    weight = 9.0,
    type = 'item',
    stackable = true,
    close = true,
    description = 'For deliveries and heavy boxes.',
    contextActions = {
        {
            label = 'Place',
            icon = 'bi-box-arrow-down',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:placeSlot(slotIndex, nil, 'fwb_hand_truck') end,
        },
    },
},
['fwb_shovel'] = {
    label = 'Shovel',
    weight = 2.0,
    type = 'item',
    stackable = true,
    close = true,
    description = 'For digging.',
    contextActions = {
        {
            label = 'Place',
            icon = 'bi-box-arrow-down',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:placeSlot(slotIndex, nil, 'fwb_shovel') end,
        },
        {
            label = 'Throw / carry',
            icon = 'bi-hand-index',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:holdSlot(slotIndex, nil, 'fwb_shovel') end,
        },
    },
},
['fwb_wood_crate'] = {
    label = 'Wooden Crate',
    weight = 12.0,
    type = 'item',
    stackable = true,
    close = true,
    description = 'A crate for cargo.',
    contextActions = {
        {
            label = 'Place',
            icon = 'bi-box-arrow-down',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:placeSlot(slotIndex, nil, 'fwb_wood_crate') end,
        },
        {
            label = 'Throw / carry',
            icon = 'bi-hand-index',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:holdSlot(slotIndex, nil, 'fwb_wood_crate') end,
        },
    },
},

-- Street stall
['fwb_table'] = {
    label = 'Folding Table',
    weight = 9.0,
    type = 'item',
    stackable = true,
    close = true,
    description = 'The counter of a stall.',
    contextActions = {
        {
            label = 'Place',
            icon = 'bi-box-arrow-down',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:placeSlot(slotIndex, nil, 'fwb_table') end,
        },
    },
},
['fwb_chair'] = {
    label = 'Plastic Chair',
    weight = 2.5,
    type = 'item',
    stackable = true,
    close = true,
    description = 'A seat for guests.',
    contextActions = {
        {
            label = 'Place',
            icon = 'bi-box-arrow-down',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:placeSlot(slotIndex, nil, 'fwb_chair') end,
        },
        {
            label = 'Throw / carry',
            icon = 'bi-hand-index',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:holdSlot(slotIndex, nil, 'fwb_chair') end,
        },
    },
},
['fwb_till'] = {
    label = 'Cash Register',
    weight = 6.0,
    type = 'item',
    stackable = true,
    close = true,
    description = 'For the money of your stall.',
    contextActions = {
        {
            label = 'Place',
            icon = 'bi-box-arrow-down',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:placeSlot(slotIndex, nil, 'fwb_till') end,
        },
        {
            label = 'Throw / carry',
            icon = 'bi-hand-index',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:holdSlot(slotIndex, nil, 'fwb_till') end,
        },
    },
},
['fwb_box'] = {
    label = 'Cardboard Box',
    weight = 4.0,
    type = 'item',
    stackable = true,
    close = true,
    description = 'Goods, a delivery, or moving house.',
    contextActions = {
        {
            label = 'Place',
            icon = 'bi-box-arrow-down',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:placeSlot(slotIndex, nil, 'fwb_box') end,
        },
        {
            label = 'Throw / carry',
            icon = 'bi-hand-index',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:holdSlot(slotIndex, nil, 'fwb_box') end,
        },
    },
},
['fwb_crate'] = {
    label = 'Plastic Crate',
    weight = 1.5,
    type = 'item',
    stackable = true,
    close = true,
    description = 'For fruit, bottles and other goods.',
    contextActions = {
        {
            label = 'Place',
            icon = 'bi-box-arrow-down',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:placeSlot(slotIndex, nil, 'fwb_crate') end,
        },
        {
            label = 'Throw / carry',
            icon = 'bi-hand-index',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:holdSlot(slotIndex, nil, 'fwb_crate') end,
        },
    },
},
['fwb_wet_floor'] = {
    label = 'Wet Floor Sign',
    weight = 1.0,
    type = 'item',
    stackable = true,
    close = true,
    description = 'For cleaners, shops and hospitals.',
    contextActions = {
        {
            label = 'Place',
            icon = 'bi-box-arrow-down',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:placeSlot(slotIndex, nil, 'fwb_wet_floor') end,
        },
        {
            label = 'Throw / carry',
            icon = 'bi-hand-index',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:holdSlot(slotIndex, nil, 'fwb_wet_floor') end,
        },
    },
},

-- Camp
['fwb_tent'] = {
    label = 'Tent',
    weight = 5.0,
    type = 'item',
    stackable = true,
    close = true,
    description = 'A place for the night.',
    contextActions = {
        {
            label = 'Place',
            icon = 'bi-box-arrow-down',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:placeSlot(slotIndex, nil, 'fwb_tent') end,
        },
    },
},
['fwb_campfire'] = {
    label = 'Campfire',
    weight = 8.0,
    type = 'item',
    stackable = true,
    close = true,
    description = 'Sit around it.',
    contextActions = {
        {
            label = 'Place',
            icon = 'bi-box-arrow-down',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:placeSlot(slotIndex, nil, 'fwb_campfire') end,
        },
    },
},
['fwb_camp_chair'] = {
    label = 'Camping Chair',
    weight = 3.0,
    type = 'item',
    stackable = true,
    close = true,
    description = 'A folding chair for camping and fishing.',
    contextActions = {
        {
            label = 'Place',
            icon = 'bi-box-arrow-down',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:placeSlot(slotIndex, nil, 'fwb_camp_chair') end,
        },
        {
            label = 'Throw / carry',
            icon = 'bi-hand-index',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:holdSlot(slotIndex, nil, 'fwb_camp_chair') end,
        },
    },
},
['fwb_cooler'] = {
    label = 'Cool Box',
    weight = 4.0,
    type = 'item',
    stackable = true,
    close = true,
    description = 'Cold drinks and fresh fish.',
    contextActions = {
        {
            label = 'Place',
            icon = 'bi-box-arrow-down',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:placeSlot(slotIndex, nil, 'fwb_cooler') end,
        },
        {
            label = 'Throw / carry',
            icon = 'bi-hand-index',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:holdSlot(slotIndex, nil, 'fwb_cooler') end,
        },
    },
},

-- Party and street
['fwb_boombox'] = {
    label = 'Boombox',
    weight = 3.5,
    type = 'item',
    stackable = true,
    close = true,
    description = 'For a party in the park.',
    contextActions = {
        {
            label = 'Place',
            icon = 'bi-box-arrow-down',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:placeSlot(slotIndex, nil, 'fwb_boombox') end,
        },
        {
            label = 'Throw / carry',
            icon = 'bi-hand-index',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:holdSlot(slotIndex, nil, 'fwb_boombox') end,
        },
    },
},
['fwb_keg'] = {
    label = 'Beer Keg',
    weight = 20.0,
    type = 'item',
    stackable = true,
    close = true,
    description = 'For bars and parties.',
    contextActions = {
        {
            label = 'Place',
            icon = 'bi-box-arrow-down',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:placeSlot(slotIndex, nil, 'fwb_keg') end,
        },
        {
            label = 'Throw / carry',
            icon = 'bi-hand-index',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:holdSlot(slotIndex, nil, 'fwb_keg') end,
        },
    },
},
['fwb_pizza_box'] = {
    label = 'Pizza Box',
    weight = 0.7,
    type = 'item',
    stackable = true,
    close = true,
    description = 'For delivery and hungry friends.',
    contextActions = {
        {
            label = 'Place',
            icon = 'bi-box-arrow-down',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:placeSlot(slotIndex, nil, 'fwb_pizza_box') end,
        },
        {
            label = 'Throw / carry',
            icon = 'bi-hand-index',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:holdSlot(slotIndex, nil, 'fwb_pizza_box') end,
        },
    },
},
['fwb_football'] = {
    label = 'Football',
    weight = 0.4,
    type = 'item',
    stackable = true,
    close = true,
    description = 'Place it, then kick it to a friend.',
    contextActions = {
        {
            label = 'Place',
            icon = 'bi-box-arrow-down',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:placeSlot(slotIndex, nil, 'fwb_football') end,
        },
        {
            label = 'Throw / carry',
            icon = 'bi-hand-index',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:holdSlot(slotIndex, nil, 'fwb_football') end,
        },
    },
},
['fwb_basketball'] = {
    label = 'Basketball',
    weight = 0.6,
    type = 'item',
    stackable = true,
    close = true,
    description = 'Throw it at the hoop.',
    contextActions = {
        {
            label = 'Place',
            icon = 'bi-box-arrow-down',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:placeSlot(slotIndex, nil, 'fwb_basketball') end,
        },
        {
            label = 'Throw / carry',
            icon = 'bi-hand-index',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:holdSlot(slotIndex, nil, 'fwb_basketball') end,
        },
    },
},
['fwb_duffel'] = {
    label = 'Duffel Bag',
    weight = 1.5,
    type = 'item',
    stackable = true,
    close = true,
    description = 'Drop it at the meeting point.',
    contextActions = {
        {
            label = 'Place',
            icon = 'bi-box-arrow-down',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:placeSlot(slotIndex, nil, 'fwb_duffel') end,
        },
        {
            label = 'Throw / carry',
            icon = 'bi-hand-index',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:holdSlot(slotIndex, nil, 'fwb_duffel') end,
        },
    },
},
['fwb_briefcase'] = {
    label = 'Briefcase',
    weight = 3.0,
    type = 'item',
    stackable = true,
    close = true,
    description = 'For business, or for a deal.',
    contextActions = {
        {
            label = 'Place',
            icon = 'bi-box-arrow-down',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:placeSlot(slotIndex, nil, 'fwb_briefcase') end,
        },
        {
            label = 'Throw / carry',
            icon = 'bi-hand-index',
            callback = function(inventoryId, slotIndex) exports.fwb_placeables:holdSlot(slotIndex, nil, 'fwb_briefcase') end,
        },
    },
},
```
:::

**Money:** copy this block into the entry of your own money item, and of your dirty money, in the same file. For dirty money, write that item's name instead of `'money'`:

::: details Money buttons for jaksam_inventory
```lua
contextActions = {
    {
        label = 'Place $100',
        icon = 'bi-box-arrow-down',
        callback = function(inventoryId, slotIndex) exports.fwb_placeables:placeSlot(slotIndex, 100, 'money') end,
    },
    {
        label = 'Place $1,000',
        icon = 'bi-box-arrow-down',
        callback = function(inventoryId, slotIndex) exports.fwb_placeables:placeSlot(slotIndex, 1000, 'money') end,
    },
    {
        label = 'Place $100,000',
        icon = 'bi-box-arrow-down',
        callback = function(inventoryId, slotIndex) exports.fwb_placeables:placeSlot(slotIndex, 100000, 'money') end,
    },
    {
        label = 'Place $1,000,000',
        icon = 'bi-box-arrow-down',
        callback = function(inventoryId, slotIndex) exports.fwb_placeables:placeSlot(slotIndex, 1000000, 'money') end,
    },
    {
        label = 'Place $10,000,000',
        icon = 'bi-box-arrow-down',
        callback = function(inventoryId, slotIndex) exports.fwb_placeables:placeSlot(slotIndex, 10000000, 'money') end,
    },
    {
        label = 'Throw / carry $100',
        icon = 'bi-hand-index',
        callback = function(inventoryId, slotIndex) exports.fwb_placeables:holdSlot(slotIndex, 100, 'money') end,
    },
    {
        label = 'Throw / carry $1,000',
        icon = 'bi-hand-index',
        callback = function(inventoryId, slotIndex) exports.fwb_placeables:holdSlot(slotIndex, 1000, 'money') end,
    },
    {
        label = 'Throw / carry $100,000',
        icon = 'bi-hand-index',
        callback = function(inventoryId, slotIndex) exports.fwb_placeables:holdSlot(slotIndex, 100000, 'money') end,
    },
    {
        label = 'Throw / carry $1,000,000',
        icon = 'bi-hand-index',
        callback = function(inventoryId, slotIndex) exports.fwb_placeables:holdSlot(slotIndex, 1000000, 'money') end,
    },
    {
        label = 'Throw / carry $10,000,000',
        icon = 'bi-hand-index',
        callback = function(inventoryId, slotIndex) exports.fwb_placeables:holdSlot(slotIndex, 10000000, 'money') end,
    },
},
```
:::

---

## tgiann-inventory

1. Copy the pictures from `INSTALL_ME_FIRST/images` to `inventory_images/images` and also the ones from `INSTALL_ME_FIRST/images/tgiann-inventory`.
2. In game, type `/invadmin`, go to **Items → Import** and paste the [qb-inventory items](#qb-inventory). Set the weights to **Grams**.
3. For the buttons, copy the list below into `ItemCode` in `configItemCode.lua` of tgiann-inventory.
4. Restart the whole server.

Is your money item not called `money_item`? Change the name in the list, and add it on the **Items** page of `/fwb_placeables`.

::: details Buttons for tgiann-inventory
```lua
-- Roadblock
['cone'] = {
    buttons = {
        {
            label = 'Place',
            action = function(slot) exports.fwb_placeables:placeSlot(slot, nil, 'cone') end,
        },
        {
            label = 'Throw / carry',
            action = function(slot) exports.fwb_placeables:holdSlot(slot, nil, 'cone') end,
        },
    },
},
['barrier'] = {
    buttons = {
        {
            label = 'Place',
            action = function(slot) exports.fwb_placeables:placeSlot(slot, nil, 'barrier') end,
        },
    },
},
['fwb_police_barrier'] = {
    buttons = {
        {
            label = 'Place',
            action = function(slot) exports.fwb_placeables:placeSlot(slot, nil, 'fwb_police_barrier') end,
        },
    },
},
['fwb_floodlight'] = {
    buttons = {
        {
            label = 'Place',
            action = function(slot) exports.fwb_placeables:placeSlot(slot, nil, 'fwb_floodlight') end,
        },
    },
},
['fwb_gazebo'] = {
    buttons = {
        {
            label = 'Place',
            action = function(slot) exports.fwb_placeables:placeSlot(slot, nil, 'fwb_gazebo') end,
        },
    },
},
['fwb_megaphone'] = {
    buttons = {
        {
            label = 'Place',
            action = function(slot) exports.fwb_placeables:placeSlot(slot, nil, 'fwb_megaphone') end,
        },
        {
            label = 'Throw / carry',
            action = function(slot) exports.fwb_placeables:holdSlot(slot, nil, 'fwb_megaphone') end,
        },
    },
},

-- Medic at work
['fwb_medic_bag'] = {
    buttons = {
        {
            label = 'Place',
            action = function(slot) exports.fwb_placeables:placeSlot(slot, nil, 'fwb_medic_bag') end,
        },
        {
            label = 'Throw / carry',
            action = function(slot) exports.fwb_placeables:holdSlot(slot, nil, 'fwb_medic_bag') end,
        },
    },
},
['fwb_first_aid'] = {
    buttons = {
        {
            label = 'Place',
            action = function(slot) exports.fwb_placeables:placeSlot(slot, nil, 'fwb_first_aid') end,
        },
        {
            label = 'Throw / carry',
            action = function(slot) exports.fwb_placeables:holdSlot(slot, nil, 'fwb_first_aid') end,
        },
    },
},
['fwb_wheelchair'] = {
    buttons = {
        {
            label = 'Place',
            action = function(slot) exports.fwb_placeables:placeSlot(slot, nil, 'fwb_wheelchair') end,
        },
    },
},

-- Garage
['cylinder'] = {
    buttons = {
        {
            label = 'Place',
            action = function(slot) exports.fwb_placeables:placeSlot(slot, nil, 'cylinder') end,
        },
        {
            label = 'Throw / carry',
            action = function(slot) exports.fwb_placeables:holdSlot(slot, nil, 'cylinder') end,
        },
    },
},
['fwb_toolbox'] = {
    buttons = {
        {
            label = 'Place',
            action = function(slot) exports.fwb_placeables:placeSlot(slot, nil, 'fwb_toolbox') end,
        },
        {
            label = 'Throw / carry',
            action = function(slot) exports.fwb_placeables:holdSlot(slot, nil, 'fwb_toolbox') end,
        },
    },
},
['fwb_jerrycan'] = {
    buttons = {
        {
            label = 'Place',
            action = function(slot) exports.fwb_placeables:placeSlot(slot, nil, 'fwb_jerrycan') end,
        },
        {
            label = 'Throw / carry',
            action = function(slot) exports.fwb_placeables:holdSlot(slot, nil, 'fwb_jerrycan') end,
        },
    },
},
['fwb_tyre'] = {
    buttons = {
        {
            label = 'Place',
            action = function(slot) exports.fwb_placeables:placeSlot(slot, nil, 'fwb_tyre') end,
        },
        {
            label = 'Throw / carry',
            action = function(slot) exports.fwb_placeables:holdSlot(slot, nil, 'fwb_tyre') end,
        },
    },
},
['fwb_car_battery'] = {
    buttons = {
        {
            label = 'Place',
            action = function(slot) exports.fwb_placeables:placeSlot(slot, nil, 'fwb_car_battery') end,
        },
        {
            label = 'Throw / carry',
            action = function(slot) exports.fwb_placeables:holdSlot(slot, nil, 'fwb_car_battery') end,
        },
    },
},
['fwb_extinguisher'] = {
    buttons = {
        {
            label = 'Place',
            action = function(slot) exports.fwb_placeables:placeSlot(slot, nil, 'fwb_extinguisher') end,
        },
        {
            label = 'Throw / carry',
            action = function(slot) exports.fwb_placeables:holdSlot(slot, nil, 'fwb_extinguisher') end,
        },
    },
},

-- Building site
['fwb_generator'] = {
    buttons = {
        {
            label = 'Place',
            action = function(slot) exports.fwb_placeables:placeSlot(slot, nil, 'fwb_generator') end,
        },
    },
},
['fwb_hand_truck'] = {
    buttons = {
        {
            label = 'Place',
            action = function(slot) exports.fwb_placeables:placeSlot(slot, nil, 'fwb_hand_truck') end,
        },
    },
},
['fwb_shovel'] = {
    buttons = {
        {
            label = 'Place',
            action = function(slot) exports.fwb_placeables:placeSlot(slot, nil, 'fwb_shovel') end,
        },
        {
            label = 'Throw / carry',
            action = function(slot) exports.fwb_placeables:holdSlot(slot, nil, 'fwb_shovel') end,
        },
    },
},
['fwb_wood_crate'] = {
    buttons = {
        {
            label = 'Place',
            action = function(slot) exports.fwb_placeables:placeSlot(slot, nil, 'fwb_wood_crate') end,
        },
        {
            label = 'Throw / carry',
            action = function(slot) exports.fwb_placeables:holdSlot(slot, nil, 'fwb_wood_crate') end,
        },
    },
},

-- Street stall
['fwb_table'] = {
    buttons = {
        {
            label = 'Place',
            action = function(slot) exports.fwb_placeables:placeSlot(slot, nil, 'fwb_table') end,
        },
    },
},
['fwb_chair'] = {
    buttons = {
        {
            label = 'Place',
            action = function(slot) exports.fwb_placeables:placeSlot(slot, nil, 'fwb_chair') end,
        },
        {
            label = 'Throw / carry',
            action = function(slot) exports.fwb_placeables:holdSlot(slot, nil, 'fwb_chair') end,
        },
    },
},
['fwb_till'] = {
    buttons = {
        {
            label = 'Place',
            action = function(slot) exports.fwb_placeables:placeSlot(slot, nil, 'fwb_till') end,
        },
        {
            label = 'Throw / carry',
            action = function(slot) exports.fwb_placeables:holdSlot(slot, nil, 'fwb_till') end,
        },
    },
},
['fwb_box'] = {
    buttons = {
        {
            label = 'Place',
            action = function(slot) exports.fwb_placeables:placeSlot(slot, nil, 'fwb_box') end,
        },
        {
            label = 'Throw / carry',
            action = function(slot) exports.fwb_placeables:holdSlot(slot, nil, 'fwb_box') end,
        },
    },
},
['fwb_crate'] = {
    buttons = {
        {
            label = 'Place',
            action = function(slot) exports.fwb_placeables:placeSlot(slot, nil, 'fwb_crate') end,
        },
        {
            label = 'Throw / carry',
            action = function(slot) exports.fwb_placeables:holdSlot(slot, nil, 'fwb_crate') end,
        },
    },
},
['fwb_wet_floor'] = {
    buttons = {
        {
            label = 'Place',
            action = function(slot) exports.fwb_placeables:placeSlot(slot, nil, 'fwb_wet_floor') end,
        },
        {
            label = 'Throw / carry',
            action = function(slot) exports.fwb_placeables:holdSlot(slot, nil, 'fwb_wet_floor') end,
        },
    },
},

-- Camp
['fwb_tent'] = {
    buttons = {
        {
            label = 'Place',
            action = function(slot) exports.fwb_placeables:placeSlot(slot, nil, 'fwb_tent') end,
        },
    },
},
['fwb_campfire'] = {
    buttons = {
        {
            label = 'Place',
            action = function(slot) exports.fwb_placeables:placeSlot(slot, nil, 'fwb_campfire') end,
        },
    },
},
['fwb_camp_chair'] = {
    buttons = {
        {
            label = 'Place',
            action = function(slot) exports.fwb_placeables:placeSlot(slot, nil, 'fwb_camp_chair') end,
        },
        {
            label = 'Throw / carry',
            action = function(slot) exports.fwb_placeables:holdSlot(slot, nil, 'fwb_camp_chair') end,
        },
    },
},
['fwb_cooler'] = {
    buttons = {
        {
            label = 'Place',
            action = function(slot) exports.fwb_placeables:placeSlot(slot, nil, 'fwb_cooler') end,
        },
        {
            label = 'Throw / carry',
            action = function(slot) exports.fwb_placeables:holdSlot(slot, nil, 'fwb_cooler') end,
        },
    },
},

-- Party and street
['fwb_boombox'] = {
    buttons = {
        {
            label = 'Place',
            action = function(slot) exports.fwb_placeables:placeSlot(slot, nil, 'fwb_boombox') end,
        },
        {
            label = 'Throw / carry',
            action = function(slot) exports.fwb_placeables:holdSlot(slot, nil, 'fwb_boombox') end,
        },
    },
},
['fwb_keg'] = {
    buttons = {
        {
            label = 'Place',
            action = function(slot) exports.fwb_placeables:placeSlot(slot, nil, 'fwb_keg') end,
        },
        {
            label = 'Throw / carry',
            action = function(slot) exports.fwb_placeables:holdSlot(slot, nil, 'fwb_keg') end,
        },
    },
},
['fwb_pizza_box'] = {
    buttons = {
        {
            label = 'Place',
            action = function(slot) exports.fwb_placeables:placeSlot(slot, nil, 'fwb_pizza_box') end,
        },
        {
            label = 'Throw / carry',
            action = function(slot) exports.fwb_placeables:holdSlot(slot, nil, 'fwb_pizza_box') end,
        },
    },
},
['fwb_football'] = {
    buttons = {
        {
            label = 'Place',
            action = function(slot) exports.fwb_placeables:placeSlot(slot, nil, 'fwb_football') end,
        },
        {
            label = 'Throw / carry',
            action = function(slot) exports.fwb_placeables:holdSlot(slot, nil, 'fwb_football') end,
        },
    },
},
['fwb_basketball'] = {
    buttons = {
        {
            label = 'Place',
            action = function(slot) exports.fwb_placeables:placeSlot(slot, nil, 'fwb_basketball') end,
        },
        {
            label = 'Throw / carry',
            action = function(slot) exports.fwb_placeables:holdSlot(slot, nil, 'fwb_basketball') end,
        },
    },
},
['fwb_duffel'] = {
    buttons = {
        {
            label = 'Place',
            action = function(slot) exports.fwb_placeables:placeSlot(slot, nil, 'fwb_duffel') end,
        },
        {
            label = 'Throw / carry',
            action = function(slot) exports.fwb_placeables:holdSlot(slot, nil, 'fwb_duffel') end,
        },
    },
},
['fwb_briefcase'] = {
    buttons = {
        {
            label = 'Place',
            action = function(slot) exports.fwb_placeables:placeSlot(slot, nil, 'fwb_briefcase') end,
        },
        {
            label = 'Throw / carry',
            action = function(slot) exports.fwb_placeables:holdSlot(slot, nil, 'fwb_briefcase') end,
        },
    },
},

-- Money. Is your money item named differently? Change the name here, and add it in /fwb_placeables.
['money_item'] = {
    buttons = {
        {
            label = 'Place $100',
            action = function(slot) exports.fwb_placeables:placeSlot(slot, 100, 'money') end,
        },
        {
            label = 'Place $1,000',
            action = function(slot) exports.fwb_placeables:placeSlot(slot, 1000, 'money') end,
        },
        {
            label = 'Place $100,000',
            action = function(slot) exports.fwb_placeables:placeSlot(slot, 100000, 'money') end,
        },
        {
            label = 'Place $1,000,000',
            action = function(slot) exports.fwb_placeables:placeSlot(slot, 1000000, 'money') end,
        },
        {
            label = 'Place $10,000,000',
            action = function(slot) exports.fwb_placeables:placeSlot(slot, 10000000, 'money') end,
        },
        {
            label = 'Throw / carry $100',
            action = function(slot) exports.fwb_placeables:holdSlot(slot, 100, 'money') end,
        },
        {
            label = 'Throw / carry $1,000',
            action = function(slot) exports.fwb_placeables:holdSlot(slot, 1000, 'money') end,
        },
        {
            label = 'Throw / carry $100,000',
            action = function(slot) exports.fwb_placeables:holdSlot(slot, 100000, 'money') end,
        },
        {
            label = 'Throw / carry $1,000,000',
            action = function(slot) exports.fwb_placeables:holdSlot(slot, 1000000, 'money') end,
        },
        {
            label = 'Throw / carry $10,000,000',
            action = function(slot) exports.fwb_placeables:holdSlot(slot, 10000000, 'money') end,
        },
    },
},
```
:::

---

## one_inventory

one_inventory keeps its items in the database, so a small script adds them on every start.

1. Copy the pictures from `INSTALL_ME_FIRST/images` to `one_inventory/web/images`.
2. Copy the folder `INSTALL_ME_FIRST/items/one_inventory/fwb_placeables_one` into your `resources` folder.
3. Start it after one_inventory and fwb_placeables:

```cfg
ensure one_inventory
ensure fwb_placeables
ensure fwb_placeables_one
```

Is your money item not called `money`? Change the name in `buttons.lua`, and add it on the **Items** page of `/fwb_placeables`.

4. Restart the whole server. Did you restart one_inventory on its own? Then restart this script too.

An item that you saved under the same name in the admin panel of one_inventory stays as it is.

::: details The items for one_inventory
```lua
-- Roadblock
exports.one_inventory:CreateItemsDefinition({
    name = 'cone',
    label = 'Traffic Cone',
    weight = 2000,
    description = 'Closes a lane or marks an accident.',
    close = true,
})
exports.one_inventory:CreateItemsDefinition({
    name = 'barrier',
    label = 'Road Barrier',
    weight = 8000,
    description = 'Closes a road or a building site.',
    close = true,
})
exports.one_inventory:CreateItemsDefinition({
    name = 'fwb_police_barrier',
    label = 'Police Barrier',
    weight = 8000,
    description = 'Keeps people out of a police scene.',
    close = true,
})
exports.one_inventory:CreateItemsDefinition({
    name = 'fwb_floodlight',
    label = 'Floodlight',
    weight = 9000,
    description = 'Light for a scene or a job at night.',
    close = true,
})
exports.one_inventory:CreateItemsDefinition({
    name = 'fwb_gazebo',
    label = 'Gazebo',
    weight = 12000,
    description = 'A roof for a command post, a stall or an event.',
    close = true,
})
exports.one_inventory:CreateItemsDefinition({
    name = 'fwb_megaphone',
    label = 'Megaphone',
    weight = 1200,
    description = 'For orders to a crowd.',
    close = true,
})

-- Medic at work
exports.one_inventory:CreateItemsDefinition({
    name = 'fwb_medic_bag',
    label = 'Medic Bag',
    weight = 4500,
    description = 'Put it down next to the patient.',
    close = true,
})
exports.one_inventory:CreateItemsDefinition({
    name = 'fwb_first_aid',
    label = 'First Aid Kit',
    weight = 1000,
    description = 'Plasters and bandages for small wounds.',
    close = true,
})
exports.one_inventory:CreateItemsDefinition({
    name = 'fwb_wheelchair',
    label = 'Wheelchair',
    weight = 15000,
    description = 'For patients who cannot walk.',
    close = true,
})

-- Garage
exports.one_inventory:CreateItemsDefinition({
    name = 'cylinder',
    label = 'Gas Cylinder',
    weight = 10000,
    description = 'Heavy: place it, or load it on a truck.',
    close = true,
})
exports.one_inventory:CreateItemsDefinition({
    name = 'fwb_toolbox',
    label = 'Toolbox',
    weight = 6000,
    description = 'Tools for a repair on the road.',
    close = true,
})
exports.one_inventory:CreateItemsDefinition({
    name = 'fwb_jerrycan',
    label = 'Fuel Can',
    weight = 5000,
    description = 'Twenty litres for a car that ran dry.',
    close = true,
})
exports.one_inventory:CreateItemsDefinition({
    name = 'fwb_tyre',
    label = 'Tyre',
    weight = 9000,
    description = 'A spare tyre.',
    close = true,
})
exports.one_inventory:CreateItemsDefinition({
    name = 'fwb_car_battery',
    label = 'Car Battery',
    weight = 14000,
    description = 'For a car that will not start.',
    close = true,
})
exports.one_inventory:CreateItemsDefinition({
    name = 'fwb_extinguisher',
    label = 'Fire Extinguisher',
    weight = 6000,
    description = 'Every garage needs one.',
    close = true,
})

-- Building site
exports.one_inventory:CreateItemsDefinition({
    name = 'fwb_generator',
    label = 'Generator',
    weight = 20000,
    description = 'Power where there is none.',
    close = true,
})
exports.one_inventory:CreateItemsDefinition({
    name = 'fwb_hand_truck',
    label = 'Hand Truck',
    weight = 9000,
    description = 'For deliveries and heavy boxes.',
    close = true,
})
exports.one_inventory:CreateItemsDefinition({
    name = 'fwb_shovel',
    label = 'Shovel',
    weight = 2000,
    description = 'For digging.',
    close = true,
})
exports.one_inventory:CreateItemsDefinition({
    name = 'fwb_wood_crate',
    label = 'Wooden Crate',
    weight = 12000,
    description = 'A crate for cargo.',
    close = true,
})

-- Street stall
exports.one_inventory:CreateItemsDefinition({
    name = 'fwb_table',
    label = 'Folding Table',
    weight = 9000,
    description = 'The counter of a stall.',
    close = true,
})
exports.one_inventory:CreateItemsDefinition({
    name = 'fwb_chair',
    label = 'Plastic Chair',
    weight = 2500,
    description = 'A seat for guests.',
    close = true,
})
exports.one_inventory:CreateItemsDefinition({
    name = 'fwb_till',
    label = 'Cash Register',
    weight = 6000,
    description = 'For the money of your stall.',
    close = true,
})
exports.one_inventory:CreateItemsDefinition({
    name = 'fwb_box',
    label = 'Cardboard Box',
    weight = 4000,
    description = 'Goods, a delivery, or moving house.',
    close = true,
})
exports.one_inventory:CreateItemsDefinition({
    name = 'fwb_crate',
    label = 'Plastic Crate',
    weight = 1500,
    description = 'For fruit, bottles and other goods.',
    close = true,
})
exports.one_inventory:CreateItemsDefinition({
    name = 'fwb_wet_floor',
    label = 'Wet Floor Sign',
    weight = 1000,
    description = 'For cleaners, shops and hospitals.',
    close = true,
})

-- Camp
exports.one_inventory:CreateItemsDefinition({
    name = 'fwb_tent',
    label = 'Tent',
    weight = 5000,
    description = 'A place for the night.',
    close = true,
})
exports.one_inventory:CreateItemsDefinition({
    name = 'fwb_campfire',
    label = 'Campfire',
    weight = 8000,
    description = 'Sit around it.',
    close = true,
})
exports.one_inventory:CreateItemsDefinition({
    name = 'fwb_camp_chair',
    label = 'Camping Chair',
    weight = 3000,
    description = 'A folding chair for camping and fishing.',
    close = true,
})
exports.one_inventory:CreateItemsDefinition({
    name = 'fwb_cooler',
    label = 'Cool Box',
    weight = 4000,
    description = 'Cold drinks and fresh fish.',
    close = true,
})

-- Party and street
exports.one_inventory:CreateItemsDefinition({
    name = 'fwb_boombox',
    label = 'Boombox',
    weight = 3500,
    description = 'For a party in the park.',
    close = true,
})
exports.one_inventory:CreateItemsDefinition({
    name = 'fwb_keg',
    label = 'Beer Keg',
    weight = 20000,
    description = 'For bars and parties.',
    close = true,
})
exports.one_inventory:CreateItemsDefinition({
    name = 'fwb_pizza_box',
    label = 'Pizza Box',
    weight = 700,
    description = 'For delivery and hungry friends.',
    close = true,
})
exports.one_inventory:CreateItemsDefinition({
    name = 'fwb_football',
    label = 'Football',
    weight = 400,
    description = 'Place it, then kick it to a friend.',
    close = true,
})
exports.one_inventory:CreateItemsDefinition({
    name = 'fwb_basketball',
    label = 'Basketball',
    weight = 600,
    description = 'Throw it at the hoop.',
    close = true,
})
exports.one_inventory:CreateItemsDefinition({
    name = 'fwb_duffel',
    label = 'Duffel Bag',
    weight = 1500,
    description = 'Drop it at the meeting point.',
    close = true,
})
exports.one_inventory:CreateItemsDefinition({
    name = 'fwb_briefcase',
    label = 'Briefcase',
    weight = 3000,
    description = 'For business, or for a deal.',
    close = true,
})
```
:::

::: details The buttons for one_inventory
```lua
-- Roadblock
exports.one_inventory:RegisterItemButton('cone', 'Place', function(payload) exports.fwb_placeables:placeSlot(payload.slot, nil, payload.item) end)
exports.one_inventory:RegisterItemButton('cone', 'Throw / carry', function(payload) exports.fwb_placeables:holdSlot(payload.slot, nil, payload.item) end)
exports.one_inventory:RegisterItemButton('barrier', 'Place', function(payload) exports.fwb_placeables:placeSlot(payload.slot, nil, payload.item) end)
exports.one_inventory:RegisterItemButton('fwb_police_barrier', 'Place', function(payload) exports.fwb_placeables:placeSlot(payload.slot, nil, payload.item) end)
exports.one_inventory:RegisterItemButton('fwb_floodlight', 'Place', function(payload) exports.fwb_placeables:placeSlot(payload.slot, nil, payload.item) end)
exports.one_inventory:RegisterItemButton('fwb_gazebo', 'Place', function(payload) exports.fwb_placeables:placeSlot(payload.slot, nil, payload.item) end)
exports.one_inventory:RegisterItemButton('fwb_megaphone', 'Place', function(payload) exports.fwb_placeables:placeSlot(payload.slot, nil, payload.item) end)
exports.one_inventory:RegisterItemButton('fwb_megaphone', 'Throw / carry', function(payload) exports.fwb_placeables:holdSlot(payload.slot, nil, payload.item) end)

-- Medic at work
exports.one_inventory:RegisterItemButton('fwb_medic_bag', 'Place', function(payload) exports.fwb_placeables:placeSlot(payload.slot, nil, payload.item) end)
exports.one_inventory:RegisterItemButton('fwb_medic_bag', 'Throw / carry', function(payload) exports.fwb_placeables:holdSlot(payload.slot, nil, payload.item) end)
exports.one_inventory:RegisterItemButton('fwb_first_aid', 'Place', function(payload) exports.fwb_placeables:placeSlot(payload.slot, nil, payload.item) end)
exports.one_inventory:RegisterItemButton('fwb_first_aid', 'Throw / carry', function(payload) exports.fwb_placeables:holdSlot(payload.slot, nil, payload.item) end)
exports.one_inventory:RegisterItemButton('fwb_wheelchair', 'Place', function(payload) exports.fwb_placeables:placeSlot(payload.slot, nil, payload.item) end)

-- Garage
exports.one_inventory:RegisterItemButton('cylinder', 'Place', function(payload) exports.fwb_placeables:placeSlot(payload.slot, nil, payload.item) end)
exports.one_inventory:RegisterItemButton('cylinder', 'Throw / carry', function(payload) exports.fwb_placeables:holdSlot(payload.slot, nil, payload.item) end)
exports.one_inventory:RegisterItemButton('fwb_toolbox', 'Place', function(payload) exports.fwb_placeables:placeSlot(payload.slot, nil, payload.item) end)
exports.one_inventory:RegisterItemButton('fwb_toolbox', 'Throw / carry', function(payload) exports.fwb_placeables:holdSlot(payload.slot, nil, payload.item) end)
exports.one_inventory:RegisterItemButton('fwb_jerrycan', 'Place', function(payload) exports.fwb_placeables:placeSlot(payload.slot, nil, payload.item) end)
exports.one_inventory:RegisterItemButton('fwb_jerrycan', 'Throw / carry', function(payload) exports.fwb_placeables:holdSlot(payload.slot, nil, payload.item) end)
exports.one_inventory:RegisterItemButton('fwb_tyre', 'Place', function(payload) exports.fwb_placeables:placeSlot(payload.slot, nil, payload.item) end)
exports.one_inventory:RegisterItemButton('fwb_tyre', 'Throw / carry', function(payload) exports.fwb_placeables:holdSlot(payload.slot, nil, payload.item) end)
exports.one_inventory:RegisterItemButton('fwb_car_battery', 'Place', function(payload) exports.fwb_placeables:placeSlot(payload.slot, nil, payload.item) end)
exports.one_inventory:RegisterItemButton('fwb_car_battery', 'Throw / carry', function(payload) exports.fwb_placeables:holdSlot(payload.slot, nil, payload.item) end)
exports.one_inventory:RegisterItemButton('fwb_extinguisher', 'Place', function(payload) exports.fwb_placeables:placeSlot(payload.slot, nil, payload.item) end)
exports.one_inventory:RegisterItemButton('fwb_extinguisher', 'Throw / carry', function(payload) exports.fwb_placeables:holdSlot(payload.slot, nil, payload.item) end)

-- Building site
exports.one_inventory:RegisterItemButton('fwb_generator', 'Place', function(payload) exports.fwb_placeables:placeSlot(payload.slot, nil, payload.item) end)
exports.one_inventory:RegisterItemButton('fwb_hand_truck', 'Place', function(payload) exports.fwb_placeables:placeSlot(payload.slot, nil, payload.item) end)
exports.one_inventory:RegisterItemButton('fwb_shovel', 'Place', function(payload) exports.fwb_placeables:placeSlot(payload.slot, nil, payload.item) end)
exports.one_inventory:RegisterItemButton('fwb_shovel', 'Throw / carry', function(payload) exports.fwb_placeables:holdSlot(payload.slot, nil, payload.item) end)
exports.one_inventory:RegisterItemButton('fwb_wood_crate', 'Place', function(payload) exports.fwb_placeables:placeSlot(payload.slot, nil, payload.item) end)
exports.one_inventory:RegisterItemButton('fwb_wood_crate', 'Throw / carry', function(payload) exports.fwb_placeables:holdSlot(payload.slot, nil, payload.item) end)

-- Street stall
exports.one_inventory:RegisterItemButton('fwb_table', 'Place', function(payload) exports.fwb_placeables:placeSlot(payload.slot, nil, payload.item) end)
exports.one_inventory:RegisterItemButton('fwb_chair', 'Place', function(payload) exports.fwb_placeables:placeSlot(payload.slot, nil, payload.item) end)
exports.one_inventory:RegisterItemButton('fwb_chair', 'Throw / carry', function(payload) exports.fwb_placeables:holdSlot(payload.slot, nil, payload.item) end)
exports.one_inventory:RegisterItemButton('fwb_till', 'Place', function(payload) exports.fwb_placeables:placeSlot(payload.slot, nil, payload.item) end)
exports.one_inventory:RegisterItemButton('fwb_till', 'Throw / carry', function(payload) exports.fwb_placeables:holdSlot(payload.slot, nil, payload.item) end)
exports.one_inventory:RegisterItemButton('fwb_box', 'Place', function(payload) exports.fwb_placeables:placeSlot(payload.slot, nil, payload.item) end)
exports.one_inventory:RegisterItemButton('fwb_box', 'Throw / carry', function(payload) exports.fwb_placeables:holdSlot(payload.slot, nil, payload.item) end)
exports.one_inventory:RegisterItemButton('fwb_crate', 'Place', function(payload) exports.fwb_placeables:placeSlot(payload.slot, nil, payload.item) end)
exports.one_inventory:RegisterItemButton('fwb_crate', 'Throw / carry', function(payload) exports.fwb_placeables:holdSlot(payload.slot, nil, payload.item) end)
exports.one_inventory:RegisterItemButton('fwb_wet_floor', 'Place', function(payload) exports.fwb_placeables:placeSlot(payload.slot, nil, payload.item) end)
exports.one_inventory:RegisterItemButton('fwb_wet_floor', 'Throw / carry', function(payload) exports.fwb_placeables:holdSlot(payload.slot, nil, payload.item) end)

-- Camp
exports.one_inventory:RegisterItemButton('fwb_tent', 'Place', function(payload) exports.fwb_placeables:placeSlot(payload.slot, nil, payload.item) end)
exports.one_inventory:RegisterItemButton('fwb_campfire', 'Place', function(payload) exports.fwb_placeables:placeSlot(payload.slot, nil, payload.item) end)
exports.one_inventory:RegisterItemButton('fwb_camp_chair', 'Place', function(payload) exports.fwb_placeables:placeSlot(payload.slot, nil, payload.item) end)
exports.one_inventory:RegisterItemButton('fwb_camp_chair', 'Throw / carry', function(payload) exports.fwb_placeables:holdSlot(payload.slot, nil, payload.item) end)
exports.one_inventory:RegisterItemButton('fwb_cooler', 'Place', function(payload) exports.fwb_placeables:placeSlot(payload.slot, nil, payload.item) end)
exports.one_inventory:RegisterItemButton('fwb_cooler', 'Throw / carry', function(payload) exports.fwb_placeables:holdSlot(payload.slot, nil, payload.item) end)

-- Party and street
exports.one_inventory:RegisterItemButton('fwb_boombox', 'Place', function(payload) exports.fwb_placeables:placeSlot(payload.slot, nil, payload.item) end)
exports.one_inventory:RegisterItemButton('fwb_boombox', 'Throw / carry', function(payload) exports.fwb_placeables:holdSlot(payload.slot, nil, payload.item) end)
exports.one_inventory:RegisterItemButton('fwb_keg', 'Place', function(payload) exports.fwb_placeables:placeSlot(payload.slot, nil, payload.item) end)
exports.one_inventory:RegisterItemButton('fwb_keg', 'Throw / carry', function(payload) exports.fwb_placeables:holdSlot(payload.slot, nil, payload.item) end)
exports.one_inventory:RegisterItemButton('fwb_pizza_box', 'Place', function(payload) exports.fwb_placeables:placeSlot(payload.slot, nil, payload.item) end)
exports.one_inventory:RegisterItemButton('fwb_pizza_box', 'Throw / carry', function(payload) exports.fwb_placeables:holdSlot(payload.slot, nil, payload.item) end)
exports.one_inventory:RegisterItemButton('fwb_football', 'Place', function(payload) exports.fwb_placeables:placeSlot(payload.slot, nil, payload.item) end)
exports.one_inventory:RegisterItemButton('fwb_football', 'Throw / carry', function(payload) exports.fwb_placeables:holdSlot(payload.slot, nil, payload.item) end)
exports.one_inventory:RegisterItemButton('fwb_basketball', 'Place', function(payload) exports.fwb_placeables:placeSlot(payload.slot, nil, payload.item) end)
exports.one_inventory:RegisterItemButton('fwb_basketball', 'Throw / carry', function(payload) exports.fwb_placeables:holdSlot(payload.slot, nil, payload.item) end)
exports.one_inventory:RegisterItemButton('fwb_duffel', 'Place', function(payload) exports.fwb_placeables:placeSlot(payload.slot, nil, payload.item) end)
exports.one_inventory:RegisterItemButton('fwb_duffel', 'Throw / carry', function(payload) exports.fwb_placeables:holdSlot(payload.slot, nil, payload.item) end)
exports.one_inventory:RegisterItemButton('fwb_briefcase', 'Place', function(payload) exports.fwb_placeables:placeSlot(payload.slot, nil, payload.item) end)
exports.one_inventory:RegisterItemButton('fwb_briefcase', 'Throw / carry', function(payload) exports.fwb_placeables:holdSlot(payload.slot, nil, payload.item) end)

-- Money. Is your money item named differently? Change the name here, and add it in /fwb_placeables.
exports.one_inventory:RegisterItemButton('money', 'Place $100', function(payload) exports.fwb_placeables:placeSlot(payload.slot, 100, payload.item) end)
exports.one_inventory:RegisterItemButton('money', 'Place $1,000', function(payload) exports.fwb_placeables:placeSlot(payload.slot, 1000, payload.item) end)
exports.one_inventory:RegisterItemButton('money', 'Place $100,000', function(payload) exports.fwb_placeables:placeSlot(payload.slot, 100000, payload.item) end)
exports.one_inventory:RegisterItemButton('money', 'Place $1,000,000', function(payload) exports.fwb_placeables:placeSlot(payload.slot, 1000000, payload.item) end)
exports.one_inventory:RegisterItemButton('money', 'Place $10,000,000', function(payload) exports.fwb_placeables:placeSlot(payload.slot, 10000000, payload.item) end)
exports.one_inventory:RegisterItemButton('money', 'Throw / carry $100', function(payload) exports.fwb_placeables:holdSlot(payload.slot, 100, payload.item) end)
exports.one_inventory:RegisterItemButton('money', 'Throw / carry $1,000', function(payload) exports.fwb_placeables:holdSlot(payload.slot, 1000, payload.item) end)
exports.one_inventory:RegisterItemButton('money', 'Throw / carry $100,000', function(payload) exports.fwb_placeables:holdSlot(payload.slot, 100000, payload.item) end)
exports.one_inventory:RegisterItemButton('money', 'Throw / carry $1,000,000', function(payload) exports.fwb_placeables:holdSlot(payload.slot, 1000000, payload.item) end)
exports.one_inventory:RegisterItemButton('money', 'Throw / carry $10,000,000', function(payload) exports.fwb_placeables:holdSlot(payload.slot, 10000000, payload.item) end)
```
:::

---

## qb-inventory

Also for **ps-inventory**, **lj-inventory** and **jpr-inventory**, which read the items of `qb-core`.

1. Copy the pictures from `INSTALL_ME_FIRST/images` to the picture folder of your inventory, such as `qb-inventory/html/images`.
2. Copy the items below into the list in `qb-core/shared/items.lua`.
3. Restart the whole server.

::: details All 36 items for qb-inventory
```lua
-- Roadblock
cone               = { name = 'cone', label = 'Traffic Cone', weight = 2000, type = 'item', image = 'cone.png', unique = false, useable = false, shouldClose = true, description = 'Closes a lane or marks an accident.' },
barrier            = { name = 'barrier', label = 'Road Barrier', weight = 8000, type = 'item', image = 'barrier.png', unique = false, useable = false, shouldClose = true, description = 'Closes a road or a building site.' },
fwb_police_barrier = { name = 'fwb_police_barrier', label = 'Police Barrier', weight = 8000, type = 'item', image = 'fwb_police_barrier.png', unique = false, useable = false, shouldClose = true, description = 'Keeps people out of a police scene.' },
fwb_floodlight     = { name = 'fwb_floodlight', label = 'Floodlight', weight = 9000, type = 'item', image = 'fwb_floodlight.png', unique = false, useable = false, shouldClose = true, description = 'Light for a scene or a job at night.' },
fwb_gazebo         = { name = 'fwb_gazebo', label = 'Gazebo', weight = 12000, type = 'item', image = 'fwb_gazebo.png', unique = false, useable = false, shouldClose = true, description = 'A roof for a command post, a stall or an event.' },
fwb_megaphone      = { name = 'fwb_megaphone', label = 'Megaphone', weight = 1200, type = 'item', image = 'fwb_megaphone.png', unique = false, useable = false, shouldClose = true, description = 'For orders to a crowd.' },

-- Medic at work
fwb_medic_bag      = { name = 'fwb_medic_bag', label = 'Medic Bag', weight = 4500, type = 'item', image = 'fwb_medic_bag.png', unique = false, useable = false, shouldClose = true, description = 'Put it down next to the patient.' },
fwb_first_aid      = { name = 'fwb_first_aid', label = 'First Aid Kit', weight = 1000, type = 'item', image = 'fwb_first_aid.png', unique = false, useable = false, shouldClose = true, description = 'Plasters and bandages for small wounds.' },
fwb_wheelchair     = { name = 'fwb_wheelchair', label = 'Wheelchair', weight = 15000, type = 'item', image = 'fwb_wheelchair.png', unique = false, useable = false, shouldClose = true, description = 'For patients who cannot walk.' },

-- Garage
cylinder           = { name = 'cylinder', label = 'Gas Cylinder', weight = 10000, type = 'item', image = 'cylinder.png', unique = false, useable = false, shouldClose = true, description = 'Heavy: place it, or load it on a truck.' },
fwb_toolbox        = { name = 'fwb_toolbox', label = 'Toolbox', weight = 6000, type = 'item', image = 'fwb_toolbox.png', unique = false, useable = false, shouldClose = true, description = 'Tools for a repair on the road.' },
fwb_jerrycan       = { name = 'fwb_jerrycan', label = 'Fuel Can', weight = 5000, type = 'item', image = 'fwb_jerrycan.png', unique = false, useable = false, shouldClose = true, description = 'Twenty litres for a car that ran dry.' },
fwb_tyre           = { name = 'fwb_tyre', label = 'Tyre', weight = 9000, type = 'item', image = 'fwb_tyre.png', unique = false, useable = false, shouldClose = true, description = 'A spare tyre.' },
fwb_car_battery    = { name = 'fwb_car_battery', label = 'Car Battery', weight = 14000, type = 'item', image = 'fwb_car_battery.png', unique = false, useable = false, shouldClose = true, description = 'For a car that will not start.' },
fwb_extinguisher   = { name = 'fwb_extinguisher', label = 'Fire Extinguisher', weight = 6000, type = 'item', image = 'fwb_extinguisher.png', unique = false, useable = false, shouldClose = true, description = 'Every garage needs one.' },

-- Building site
fwb_generator      = { name = 'fwb_generator', label = 'Generator', weight = 20000, type = 'item', image = 'fwb_generator.png', unique = false, useable = false, shouldClose = true, description = 'Power where there is none.' },
fwb_hand_truck     = { name = 'fwb_hand_truck', label = 'Hand Truck', weight = 9000, type = 'item', image = 'fwb_hand_truck.png', unique = false, useable = false, shouldClose = true, description = 'For deliveries and heavy boxes.' },
fwb_shovel         = { name = 'fwb_shovel', label = 'Shovel', weight = 2000, type = 'item', image = 'fwb_shovel.png', unique = false, useable = false, shouldClose = true, description = 'For digging.' },
fwb_wood_crate     = { name = 'fwb_wood_crate', label = 'Wooden Crate', weight = 12000, type = 'item', image = 'fwb_wood_crate.png', unique = false, useable = false, shouldClose = true, description = 'A crate for cargo.' },

-- Street stall
fwb_table          = { name = 'fwb_table', label = 'Folding Table', weight = 9000, type = 'item', image = 'fwb_table.png', unique = false, useable = false, shouldClose = true, description = 'The counter of a stall.' },
fwb_chair          = { name = 'fwb_chair', label = 'Plastic Chair', weight = 2500, type = 'item', image = 'fwb_chair.png', unique = false, useable = false, shouldClose = true, description = 'A seat for guests.' },
fwb_till           = { name = 'fwb_till', label = 'Cash Register', weight = 6000, type = 'item', image = 'fwb_till.png', unique = false, useable = false, shouldClose = true, description = 'For the money of your stall.' },
fwb_box            = { name = 'fwb_box', label = 'Cardboard Box', weight = 4000, type = 'item', image = 'fwb_box.png', unique = false, useable = false, shouldClose = true, description = 'Goods, a delivery, or moving house.' },
fwb_crate          = { name = 'fwb_crate', label = 'Plastic Crate', weight = 1500, type = 'item', image = 'fwb_crate.png', unique = false, useable = false, shouldClose = true, description = 'For fruit, bottles and other goods.' },
fwb_wet_floor      = { name = 'fwb_wet_floor', label = 'Wet Floor Sign', weight = 1000, type = 'item', image = 'fwb_wet_floor.png', unique = false, useable = false, shouldClose = true, description = 'For cleaners, shops and hospitals.' },

-- Camp
fwb_tent           = { name = 'fwb_tent', label = 'Tent', weight = 5000, type = 'item', image = 'fwb_tent.png', unique = false, useable = false, shouldClose = true, description = 'A place for the night.' },
fwb_campfire       = { name = 'fwb_campfire', label = 'Campfire', weight = 8000, type = 'item', image = 'fwb_campfire.png', unique = false, useable = false, shouldClose = true, description = 'Sit around it.' },
fwb_camp_chair     = { name = 'fwb_camp_chair', label = 'Camping Chair', weight = 3000, type = 'item', image = 'fwb_camp_chair.png', unique = false, useable = false, shouldClose = true, description = 'A folding chair for camping and fishing.' },
fwb_cooler         = { name = 'fwb_cooler', label = 'Cool Box', weight = 4000, type = 'item', image = 'fwb_cooler.png', unique = false, useable = false, shouldClose = true, description = 'Cold drinks and fresh fish.' },

-- Party and street
fwb_boombox        = { name = 'fwb_boombox', label = 'Boombox', weight = 3500, type = 'item', image = 'fwb_boombox.png', unique = false, useable = false, shouldClose = true, description = 'For a party in the park.' },
fwb_keg            = { name = 'fwb_keg', label = 'Beer Keg', weight = 20000, type = 'item', image = 'fwb_keg.png', unique = false, useable = false, shouldClose = true, description = 'For bars and parties.' },
fwb_pizza_box      = { name = 'fwb_pizza_box', label = 'Pizza Box', weight = 700, type = 'item', image = 'fwb_pizza_box.png', unique = false, useable = false, shouldClose = true, description = 'For delivery and hungry friends.' },
fwb_football       = { name = 'fwb_football', label = 'Football', weight = 400, type = 'item', image = 'fwb_football.png', unique = false, useable = false, shouldClose = true, description = 'Place it, then kick it to a friend.' },
fwb_basketball     = { name = 'fwb_basketball', label = 'Basketball', weight = 600, type = 'item', image = 'fwb_basketball.png', unique = false, useable = false, shouldClose = true, description = 'Throw it at the hoop.' },
fwb_duffel         = { name = 'fwb_duffel', label = 'Duffel Bag', weight = 1500, type = 'item', image = 'fwb_duffel.png', unique = false, useable = false, shouldClose = true, description = 'Drop it at the meeting point.' },
fwb_briefcase      = { name = 'fwb_briefcase', label = 'Briefcase', weight = 3000, type = 'item', image = 'fwb_briefcase.png', unique = false, useable = false, shouldClose = true, description = 'For business, or for a deal.' },
```
:::

---

## Quasar (qs-inventory)

1. Copy the pictures from `INSTALL_ME_FIRST/images` to `qs-inventory/web/dist/images`. In older versions the folder is `qs-inventory/html/images`.
2. **ESX and Qbox:** copy the items below into the list in `qs-inventory/shared/items.lua`.
   **QBCore:** add the [qb-inventory items](#qb-inventory) to `qb-core/shared/items.lua` instead.
3. Restart the whole server.

::: details All 36 items for qs-inventory
```lua
-- Roadblock
['cone'] = {
    name = 'cone',
    label = 'Traffic Cone',
    weight = 2000,
    type = 'item',
    image = 'cone.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'Closes a lane or marks an accident.',
},
['barrier'] = {
    name = 'barrier',
    label = 'Road Barrier',
    weight = 8000,
    type = 'item',
    image = 'barrier.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'Closes a road or a building site.',
},
['fwb_police_barrier'] = {
    name = 'fwb_police_barrier',
    label = 'Police Barrier',
    weight = 8000,
    type = 'item',
    image = 'fwb_police_barrier.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'Keeps people out of a police scene.',
},
['fwb_floodlight'] = {
    name = 'fwb_floodlight',
    label = 'Floodlight',
    weight = 9000,
    type = 'item',
    image = 'fwb_floodlight.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'Light for a scene or a job at night.',
},
['fwb_gazebo'] = {
    name = 'fwb_gazebo',
    label = 'Gazebo',
    weight = 12000,
    type = 'item',
    image = 'fwb_gazebo.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'A roof for a command post, a stall or an event.',
},
['fwb_megaphone'] = {
    name = 'fwb_megaphone',
    label = 'Megaphone',
    weight = 1200,
    type = 'item',
    image = 'fwb_megaphone.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'For orders to a crowd.',
},

-- Medic at work
['fwb_medic_bag'] = {
    name = 'fwb_medic_bag',
    label = 'Medic Bag',
    weight = 4500,
    type = 'item',
    image = 'fwb_medic_bag.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'Put it down next to the patient.',
},
['fwb_first_aid'] = {
    name = 'fwb_first_aid',
    label = 'First Aid Kit',
    weight = 1000,
    type = 'item',
    image = 'fwb_first_aid.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'Plasters and bandages for small wounds.',
},
['fwb_wheelchair'] = {
    name = 'fwb_wheelchair',
    label = 'Wheelchair',
    weight = 15000,
    type = 'item',
    image = 'fwb_wheelchair.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'For patients who cannot walk.',
},

-- Garage
['cylinder'] = {
    name = 'cylinder',
    label = 'Gas Cylinder',
    weight = 10000,
    type = 'item',
    image = 'cylinder.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'Heavy: place it, or load it on a truck.',
},
['fwb_toolbox'] = {
    name = 'fwb_toolbox',
    label = 'Toolbox',
    weight = 6000,
    type = 'item',
    image = 'fwb_toolbox.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'Tools for a repair on the road.',
},
['fwb_jerrycan'] = {
    name = 'fwb_jerrycan',
    label = 'Fuel Can',
    weight = 5000,
    type = 'item',
    image = 'fwb_jerrycan.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'Twenty litres for a car that ran dry.',
},
['fwb_tyre'] = {
    name = 'fwb_tyre',
    label = 'Tyre',
    weight = 9000,
    type = 'item',
    image = 'fwb_tyre.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'A spare tyre.',
},
['fwb_car_battery'] = {
    name = 'fwb_car_battery',
    label = 'Car Battery',
    weight = 14000,
    type = 'item',
    image = 'fwb_car_battery.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'For a car that will not start.',
},
['fwb_extinguisher'] = {
    name = 'fwb_extinguisher',
    label = 'Fire Extinguisher',
    weight = 6000,
    type = 'item',
    image = 'fwb_extinguisher.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'Every garage needs one.',
},

-- Building site
['fwb_generator'] = {
    name = 'fwb_generator',
    label = 'Generator',
    weight = 20000,
    type = 'item',
    image = 'fwb_generator.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'Power where there is none.',
},
['fwb_hand_truck'] = {
    name = 'fwb_hand_truck',
    label = 'Hand Truck',
    weight = 9000,
    type = 'item',
    image = 'fwb_hand_truck.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'For deliveries and heavy boxes.',
},
['fwb_shovel'] = {
    name = 'fwb_shovel',
    label = 'Shovel',
    weight = 2000,
    type = 'item',
    image = 'fwb_shovel.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'For digging.',
},
['fwb_wood_crate'] = {
    name = 'fwb_wood_crate',
    label = 'Wooden Crate',
    weight = 12000,
    type = 'item',
    image = 'fwb_wood_crate.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'A crate for cargo.',
},

-- Street stall
['fwb_table'] = {
    name = 'fwb_table',
    label = 'Folding Table',
    weight = 9000,
    type = 'item',
    image = 'fwb_table.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'The counter of a stall.',
},
['fwb_chair'] = {
    name = 'fwb_chair',
    label = 'Plastic Chair',
    weight = 2500,
    type = 'item',
    image = 'fwb_chair.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'A seat for guests.',
},
['fwb_till'] = {
    name = 'fwb_till',
    label = 'Cash Register',
    weight = 6000,
    type = 'item',
    image = 'fwb_till.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'For the money of your stall.',
},
['fwb_box'] = {
    name = 'fwb_box',
    label = 'Cardboard Box',
    weight = 4000,
    type = 'item',
    image = 'fwb_box.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'Goods, a delivery, or moving house.',
},
['fwb_crate'] = {
    name = 'fwb_crate',
    label = 'Plastic Crate',
    weight = 1500,
    type = 'item',
    image = 'fwb_crate.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'For fruit, bottles and other goods.',
},
['fwb_wet_floor'] = {
    name = 'fwb_wet_floor',
    label = 'Wet Floor Sign',
    weight = 1000,
    type = 'item',
    image = 'fwb_wet_floor.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'For cleaners, shops and hospitals.',
},

-- Camp
['fwb_tent'] = {
    name = 'fwb_tent',
    label = 'Tent',
    weight = 5000,
    type = 'item',
    image = 'fwb_tent.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'A place for the night.',
},
['fwb_campfire'] = {
    name = 'fwb_campfire',
    label = 'Campfire',
    weight = 8000,
    type = 'item',
    image = 'fwb_campfire.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'Sit around it.',
},
['fwb_camp_chair'] = {
    name = 'fwb_camp_chair',
    label = 'Camping Chair',
    weight = 3000,
    type = 'item',
    image = 'fwb_camp_chair.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'A folding chair for camping and fishing.',
},
['fwb_cooler'] = {
    name = 'fwb_cooler',
    label = 'Cool Box',
    weight = 4000,
    type = 'item',
    image = 'fwb_cooler.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'Cold drinks and fresh fish.',
},

-- Party and street
['fwb_boombox'] = {
    name = 'fwb_boombox',
    label = 'Boombox',
    weight = 3500,
    type = 'item',
    image = 'fwb_boombox.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'For a party in the park.',
},
['fwb_keg'] = {
    name = 'fwb_keg',
    label = 'Beer Keg',
    weight = 20000,
    type = 'item',
    image = 'fwb_keg.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'For bars and parties.',
},
['fwb_pizza_box'] = {
    name = 'fwb_pizza_box',
    label = 'Pizza Box',
    weight = 700,
    type = 'item',
    image = 'fwb_pizza_box.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'For delivery and hungry friends.',
},
['fwb_football'] = {
    name = 'fwb_football',
    label = 'Football',
    weight = 400,
    type = 'item',
    image = 'fwb_football.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'Place it, then kick it to a friend.',
},
['fwb_basketball'] = {
    name = 'fwb_basketball',
    label = 'Basketball',
    weight = 600,
    type = 'item',
    image = 'fwb_basketball.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'Throw it at the hoop.',
},
['fwb_duffel'] = {
    name = 'fwb_duffel',
    label = 'Duffel Bag',
    weight = 1500,
    type = 'item',
    image = 'fwb_duffel.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'Drop it at the meeting point.',
},
['fwb_briefcase'] = {
    name = 'fwb_briefcase',
    label = 'Briefcase',
    weight = 3000,
    type = 'item',
    image = 'fwb_briefcase.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'For business, or for a deal.',
},
```
:::

---

## ak47_inventory

1. Copy the pictures from `INSTALL_ME_FIRST/images` to `ak47_inventory/web/build/images`.
2. Copy the items below into `Config.Shared.Items` in `ak47_inventory/shared/items.lua`.
3. Restart the whole server.

::: details All 36 items for ak47_inventory
```lua
-- Roadblock
['cone'] = {
    name = 'cone',
    label = 'Traffic Cone',
    weight = 2000,
    type = 'item',
    close = true,
    description = 'Closes a lane or marks an accident.',
},
['barrier'] = {
    name = 'barrier',
    label = 'Road Barrier',
    weight = 8000,
    type = 'item',
    close = true,
    description = 'Closes a road or a building site.',
},
['fwb_police_barrier'] = {
    name = 'fwb_police_barrier',
    label = 'Police Barrier',
    weight = 8000,
    type = 'item',
    close = true,
    description = 'Keeps people out of a police scene.',
},
['fwb_floodlight'] = {
    name = 'fwb_floodlight',
    label = 'Floodlight',
    weight = 9000,
    type = 'item',
    close = true,
    description = 'Light for a scene or a job at night.',
},
['fwb_gazebo'] = {
    name = 'fwb_gazebo',
    label = 'Gazebo',
    weight = 12000,
    type = 'item',
    close = true,
    description = 'A roof for a command post, a stall or an event.',
},
['fwb_megaphone'] = {
    name = 'fwb_megaphone',
    label = 'Megaphone',
    weight = 1200,
    type = 'item',
    close = true,
    description = 'For orders to a crowd.',
},

-- Medic at work
['fwb_medic_bag'] = {
    name = 'fwb_medic_bag',
    label = 'Medic Bag',
    weight = 4500,
    type = 'item',
    close = true,
    description = 'Put it down next to the patient.',
},
['fwb_first_aid'] = {
    name = 'fwb_first_aid',
    label = 'First Aid Kit',
    weight = 1000,
    type = 'item',
    close = true,
    description = 'Plasters and bandages for small wounds.',
},
['fwb_wheelchair'] = {
    name = 'fwb_wheelchair',
    label = 'Wheelchair',
    weight = 15000,
    type = 'item',
    close = true,
    description = 'For patients who cannot walk.',
},

-- Garage
['cylinder'] = {
    name = 'cylinder',
    label = 'Gas Cylinder',
    weight = 10000,
    type = 'item',
    close = true,
    description = 'Heavy: place it, or load it on a truck.',
},
['fwb_toolbox'] = {
    name = 'fwb_toolbox',
    label = 'Toolbox',
    weight = 6000,
    type = 'item',
    close = true,
    description = 'Tools for a repair on the road.',
},
['fwb_jerrycan'] = {
    name = 'fwb_jerrycan',
    label = 'Fuel Can',
    weight = 5000,
    type = 'item',
    close = true,
    description = 'Twenty litres for a car that ran dry.',
},
['fwb_tyre'] = {
    name = 'fwb_tyre',
    label = 'Tyre',
    weight = 9000,
    type = 'item',
    close = true,
    description = 'A spare tyre.',
},
['fwb_car_battery'] = {
    name = 'fwb_car_battery',
    label = 'Car Battery',
    weight = 14000,
    type = 'item',
    close = true,
    description = 'For a car that will not start.',
},
['fwb_extinguisher'] = {
    name = 'fwb_extinguisher',
    label = 'Fire Extinguisher',
    weight = 6000,
    type = 'item',
    close = true,
    description = 'Every garage needs one.',
},

-- Building site
['fwb_generator'] = {
    name = 'fwb_generator',
    label = 'Generator',
    weight = 20000,
    type = 'item',
    close = true,
    description = 'Power where there is none.',
},
['fwb_hand_truck'] = {
    name = 'fwb_hand_truck',
    label = 'Hand Truck',
    weight = 9000,
    type = 'item',
    close = true,
    description = 'For deliveries and heavy boxes.',
},
['fwb_shovel'] = {
    name = 'fwb_shovel',
    label = 'Shovel',
    weight = 2000,
    type = 'item',
    close = true,
    description = 'For digging.',
},
['fwb_wood_crate'] = {
    name = 'fwb_wood_crate',
    label = 'Wooden Crate',
    weight = 12000,
    type = 'item',
    close = true,
    description = 'A crate for cargo.',
},

-- Street stall
['fwb_table'] = {
    name = 'fwb_table',
    label = 'Folding Table',
    weight = 9000,
    type = 'item',
    close = true,
    description = 'The counter of a stall.',
},
['fwb_chair'] = {
    name = 'fwb_chair',
    label = 'Plastic Chair',
    weight = 2500,
    type = 'item',
    close = true,
    description = 'A seat for guests.',
},
['fwb_till'] = {
    name = 'fwb_till',
    label = 'Cash Register',
    weight = 6000,
    type = 'item',
    close = true,
    description = 'For the money of your stall.',
},
['fwb_box'] = {
    name = 'fwb_box',
    label = 'Cardboard Box',
    weight = 4000,
    type = 'item',
    close = true,
    description = 'Goods, a delivery, or moving house.',
},
['fwb_crate'] = {
    name = 'fwb_crate',
    label = 'Plastic Crate',
    weight = 1500,
    type = 'item',
    close = true,
    description = 'For fruit, bottles and other goods.',
},
['fwb_wet_floor'] = {
    name = 'fwb_wet_floor',
    label = 'Wet Floor Sign',
    weight = 1000,
    type = 'item',
    close = true,
    description = 'For cleaners, shops and hospitals.',
},

-- Camp
['fwb_tent'] = {
    name = 'fwb_tent',
    label = 'Tent',
    weight = 5000,
    type = 'item',
    close = true,
    description = 'A place for the night.',
},
['fwb_campfire'] = {
    name = 'fwb_campfire',
    label = 'Campfire',
    weight = 8000,
    type = 'item',
    close = true,
    description = 'Sit around it.',
},
['fwb_camp_chair'] = {
    name = 'fwb_camp_chair',
    label = 'Camping Chair',
    weight = 3000,
    type = 'item',
    close = true,
    description = 'A folding chair for camping and fishing.',
},
['fwb_cooler'] = {
    name = 'fwb_cooler',
    label = 'Cool Box',
    weight = 4000,
    type = 'item',
    close = true,
    description = 'Cold drinks and fresh fish.',
},

-- Party and street
['fwb_boombox'] = {
    name = 'fwb_boombox',
    label = 'Boombox',
    weight = 3500,
    type = 'item',
    close = true,
    description = 'For a party in the park.',
},
['fwb_keg'] = {
    name = 'fwb_keg',
    label = 'Beer Keg',
    weight = 20000,
    type = 'item',
    close = true,
    description = 'For bars and parties.',
},
['fwb_pizza_box'] = {
    name = 'fwb_pizza_box',
    label = 'Pizza Box',
    weight = 700,
    type = 'item',
    close = true,
    description = 'For delivery and hungry friends.',
},
['fwb_football'] = {
    name = 'fwb_football',
    label = 'Football',
    weight = 400,
    type = 'item',
    close = true,
    description = 'Place it, then kick it to a friend.',
},
['fwb_basketball'] = {
    name = 'fwb_basketball',
    label = 'Basketball',
    weight = 600,
    type = 'item',
    close = true,
    description = 'Throw it at the hoop.',
},
['fwb_duffel'] = {
    name = 'fwb_duffel',
    label = 'Duffel Bag',
    weight = 1500,
    type = 'item',
    close = true,
    description = 'Drop it at the meeting point.',
},
['fwb_briefcase'] = {
    name = 'fwb_briefcase',
    label = 'Briefcase',
    weight = 3000,
    type = 'item',
    close = true,
    description = 'For business, or for a deal.',
},
```
:::

---

## codem-inventory

For mInventory Remake.

1. Copy the pictures from `INSTALL_ME_FIRST/images` to `codem-inventory/html/itemimages`.
2. Copy the items below into the list in `codem-inventory/config/itemlist.lua`.
3. Restart the whole server.

::: details All 36 items for codem-inventory
```lua
-- Roadblock
['cone'] = {
    name = 'cone',
    label = 'Traffic Cone',
    weight = 2000,
    type = 'item',
    image = 'cone.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'Closes a lane or marks an accident.',
},
['barrier'] = {
    name = 'barrier',
    label = 'Road Barrier',
    weight = 8000,
    type = 'item',
    image = 'barrier.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'Closes a road or a building site.',
},
['fwb_police_barrier'] = {
    name = 'fwb_police_barrier',
    label = 'Police Barrier',
    weight = 8000,
    type = 'item',
    image = 'fwb_police_barrier.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'Keeps people out of a police scene.',
},
['fwb_floodlight'] = {
    name = 'fwb_floodlight',
    label = 'Floodlight',
    weight = 9000,
    type = 'item',
    image = 'fwb_floodlight.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'Light for a scene or a job at night.',
},
['fwb_gazebo'] = {
    name = 'fwb_gazebo',
    label = 'Gazebo',
    weight = 12000,
    type = 'item',
    image = 'fwb_gazebo.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'A roof for a command post, a stall or an event.',
},
['fwb_megaphone'] = {
    name = 'fwb_megaphone',
    label = 'Megaphone',
    weight = 1200,
    type = 'item',
    image = 'fwb_megaphone.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'For orders to a crowd.',
},

-- Medic at work
['fwb_medic_bag'] = {
    name = 'fwb_medic_bag',
    label = 'Medic Bag',
    weight = 4500,
    type = 'item',
    image = 'fwb_medic_bag.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'Put it down next to the patient.',
},
['fwb_first_aid'] = {
    name = 'fwb_first_aid',
    label = 'First Aid Kit',
    weight = 1000,
    type = 'item',
    image = 'fwb_first_aid.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'Plasters and bandages for small wounds.',
},
['fwb_wheelchair'] = {
    name = 'fwb_wheelchair',
    label = 'Wheelchair',
    weight = 15000,
    type = 'item',
    image = 'fwb_wheelchair.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'For patients who cannot walk.',
},

-- Garage
['cylinder'] = {
    name = 'cylinder',
    label = 'Gas Cylinder',
    weight = 10000,
    type = 'item',
    image = 'cylinder.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'Heavy: place it, or load it on a truck.',
},
['fwb_toolbox'] = {
    name = 'fwb_toolbox',
    label = 'Toolbox',
    weight = 6000,
    type = 'item',
    image = 'fwb_toolbox.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'Tools for a repair on the road.',
},
['fwb_jerrycan'] = {
    name = 'fwb_jerrycan',
    label = 'Fuel Can',
    weight = 5000,
    type = 'item',
    image = 'fwb_jerrycan.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'Twenty litres for a car that ran dry.',
},
['fwb_tyre'] = {
    name = 'fwb_tyre',
    label = 'Tyre',
    weight = 9000,
    type = 'item',
    image = 'fwb_tyre.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'A spare tyre.',
},
['fwb_car_battery'] = {
    name = 'fwb_car_battery',
    label = 'Car Battery',
    weight = 14000,
    type = 'item',
    image = 'fwb_car_battery.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'For a car that will not start.',
},
['fwb_extinguisher'] = {
    name = 'fwb_extinguisher',
    label = 'Fire Extinguisher',
    weight = 6000,
    type = 'item',
    image = 'fwb_extinguisher.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'Every garage needs one.',
},

-- Building site
['fwb_generator'] = {
    name = 'fwb_generator',
    label = 'Generator',
    weight = 20000,
    type = 'item',
    image = 'fwb_generator.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'Power where there is none.',
},
['fwb_hand_truck'] = {
    name = 'fwb_hand_truck',
    label = 'Hand Truck',
    weight = 9000,
    type = 'item',
    image = 'fwb_hand_truck.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'For deliveries and heavy boxes.',
},
['fwb_shovel'] = {
    name = 'fwb_shovel',
    label = 'Shovel',
    weight = 2000,
    type = 'item',
    image = 'fwb_shovel.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'For digging.',
},
['fwb_wood_crate'] = {
    name = 'fwb_wood_crate',
    label = 'Wooden Crate',
    weight = 12000,
    type = 'item',
    image = 'fwb_wood_crate.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'A crate for cargo.',
},

-- Street stall
['fwb_table'] = {
    name = 'fwb_table',
    label = 'Folding Table',
    weight = 9000,
    type = 'item',
    image = 'fwb_table.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'The counter of a stall.',
},
['fwb_chair'] = {
    name = 'fwb_chair',
    label = 'Plastic Chair',
    weight = 2500,
    type = 'item',
    image = 'fwb_chair.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'A seat for guests.',
},
['fwb_till'] = {
    name = 'fwb_till',
    label = 'Cash Register',
    weight = 6000,
    type = 'item',
    image = 'fwb_till.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'For the money of your stall.',
},
['fwb_box'] = {
    name = 'fwb_box',
    label = 'Cardboard Box',
    weight = 4000,
    type = 'item',
    image = 'fwb_box.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'Goods, a delivery, or moving house.',
},
['fwb_crate'] = {
    name = 'fwb_crate',
    label = 'Plastic Crate',
    weight = 1500,
    type = 'item',
    image = 'fwb_crate.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'For fruit, bottles and other goods.',
},
['fwb_wet_floor'] = {
    name = 'fwb_wet_floor',
    label = 'Wet Floor Sign',
    weight = 1000,
    type = 'item',
    image = 'fwb_wet_floor.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'For cleaners, shops and hospitals.',
},

-- Camp
['fwb_tent'] = {
    name = 'fwb_tent',
    label = 'Tent',
    weight = 5000,
    type = 'item',
    image = 'fwb_tent.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'A place for the night.',
},
['fwb_campfire'] = {
    name = 'fwb_campfire',
    label = 'Campfire',
    weight = 8000,
    type = 'item',
    image = 'fwb_campfire.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'Sit around it.',
},
['fwb_camp_chair'] = {
    name = 'fwb_camp_chair',
    label = 'Camping Chair',
    weight = 3000,
    type = 'item',
    image = 'fwb_camp_chair.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'A folding chair for camping and fishing.',
},
['fwb_cooler'] = {
    name = 'fwb_cooler',
    label = 'Cool Box',
    weight = 4000,
    type = 'item',
    image = 'fwb_cooler.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'Cold drinks and fresh fish.',
},

-- Party and street
['fwb_boombox'] = {
    name = 'fwb_boombox',
    label = 'Boombox',
    weight = 3500,
    type = 'item',
    image = 'fwb_boombox.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'For a party in the park.',
},
['fwb_keg'] = {
    name = 'fwb_keg',
    label = 'Beer Keg',
    weight = 20000,
    type = 'item',
    image = 'fwb_keg.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'For bars and parties.',
},
['fwb_pizza_box'] = {
    name = 'fwb_pizza_box',
    label = 'Pizza Box',
    weight = 700,
    type = 'item',
    image = 'fwb_pizza_box.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'For delivery and hungry friends.',
},
['fwb_football'] = {
    name = 'fwb_football',
    label = 'Football',
    weight = 400,
    type = 'item',
    image = 'fwb_football.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'Place it, then kick it to a friend.',
},
['fwb_basketball'] = {
    name = 'fwb_basketball',
    label = 'Basketball',
    weight = 600,
    type = 'item',
    image = 'fwb_basketball.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'Throw it at the hoop.',
},
['fwb_duffel'] = {
    name = 'fwb_duffel',
    label = 'Duffel Bag',
    weight = 1500,
    type = 'item',
    image = 'fwb_duffel.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'Drop it at the meeting point.',
},
['fwb_briefcase'] = {
    name = 'fwb_briefcase',
    label = 'Briefcase',
    weight = 3000,
    type = 'item',
    image = 'fwb_briefcase.png',
    unique = false,
    useable = false,
    shouldClose = true,
    description = 'For business, or for a deal.',
},
```
:::

---

## core_inventory

Copy the pictures from `INSTALL_ME_FIRST/images` to `core_inventory/html/img`. Then add the items where your server keeps them, and restart the whole server.

`x` and `y` are the squares an item takes. The `category` decides how many fit on one stack; you set that in the `config.lua` of core_inventory.

**QBCore:** copy these into the list in `qb-core/shared/items.lua`.

::: details All 36 items for core_inventory on QBCore
```lua
-- Roadblock
['cone'] = {
    name = 'cone',
    label = 'Traffic Cone',
    weight = 2000,
    type = 'item',
    image = 'cone.png',
    unique = false,
    useable = false,
    shouldClose = true,
    x = 1,
    y = 1,
    category = 'misc',
    description = 'Closes a lane or marks an accident.',
},
['barrier'] = {
    name = 'barrier',
    label = 'Road Barrier',
    weight = 8000,
    type = 'item',
    image = 'barrier.png',
    unique = false,
    useable = false,
    shouldClose = true,
    x = 2,
    y = 2,
    category = 'misc',
    description = 'Closes a road or a building site.',
},
['fwb_police_barrier'] = {
    name = 'fwb_police_barrier',
    label = 'Police Barrier',
    weight = 8000,
    type = 'item',
    image = 'fwb_police_barrier.png',
    unique = false,
    useable = false,
    shouldClose = true,
    x = 2,
    y = 2,
    category = 'misc',
    description = 'Keeps people out of a police scene.',
},
['fwb_floodlight'] = {
    name = 'fwb_floodlight',
    label = 'Floodlight',
    weight = 9000,
    type = 'item',
    image = 'fwb_floodlight.png',
    unique = false,
    useable = false,
    shouldClose = true,
    x = 2,
    y = 2,
    category = 'misc',
    description = 'Light for a scene or a job at night.',
},
['fwb_gazebo'] = {
    name = 'fwb_gazebo',
    label = 'Gazebo',
    weight = 12000,
    type = 'item',
    image = 'fwb_gazebo.png',
    unique = false,
    useable = false,
    shouldClose = true,
    x = 2,
    y = 2,
    category = 'misc',
    description = 'A roof for a command post, a stall or an event.',
},
['fwb_megaphone'] = {
    name = 'fwb_megaphone',
    label = 'Megaphone',
    weight = 1200,
    type = 'item',
    image = 'fwb_megaphone.png',
    unique = false,
    useable = false,
    shouldClose = true,
    x = 1,
    y = 1,
    category = 'misc',
    description = 'For orders to a crowd.',
},

-- Medic at work
['fwb_medic_bag'] = {
    name = 'fwb_medic_bag',
    label = 'Medic Bag',
    weight = 4500,
    type = 'item',
    image = 'fwb_medic_bag.png',
    unique = false,
    useable = false,
    shouldClose = true,
    x = 2,
    y = 1,
    category = 'misc',
    description = 'Put it down next to the patient.',
},
['fwb_first_aid'] = {
    name = 'fwb_first_aid',
    label = 'First Aid Kit',
    weight = 1000,
    type = 'item',
    image = 'fwb_first_aid.png',
    unique = false,
    useable = false,
    shouldClose = true,
    x = 1,
    y = 1,
    category = 'misc',
    description = 'Plasters and bandages for small wounds.',
},
['fwb_wheelchair'] = {
    name = 'fwb_wheelchair',
    label = 'Wheelchair',
    weight = 15000,
    type = 'item',
    image = 'fwb_wheelchair.png',
    unique = false,
    useable = false,
    shouldClose = true,
    x = 2,
    y = 2,
    category = 'misc',
    description = 'For patients who cannot walk.',
},

-- Garage
['cylinder'] = {
    name = 'cylinder',
    label = 'Gas Cylinder',
    weight = 10000,
    type = 'item',
    image = 'cylinder.png',
    unique = false,
    useable = false,
    shouldClose = true,
    x = 2,
    y = 2,
    category = 'misc',
    description = 'Heavy: place it, or load it on a truck.',
},
['fwb_toolbox'] = {
    name = 'fwb_toolbox',
    label = 'Toolbox',
    weight = 6000,
    type = 'item',
    image = 'fwb_toolbox.png',
    unique = false,
    useable = false,
    shouldClose = true,
    x = 2,
    y = 1,
    category = 'misc',
    description = 'Tools for a repair on the road.',
},
['fwb_jerrycan'] = {
    name = 'fwb_jerrycan',
    label = 'Fuel Can',
    weight = 5000,
    type = 'item',
    image = 'fwb_jerrycan.png',
    unique = false,
    useable = false,
    shouldClose = true,
    x = 2,
    y = 1,
    category = 'misc',
    description = 'Twenty litres for a car that ran dry.',
},
['fwb_tyre'] = {
    name = 'fwb_tyre',
    label = 'Tyre',
    weight = 9000,
    type = 'item',
    image = 'fwb_tyre.png',
    unique = false,
    useable = false,
    shouldClose = true,
    x = 2,
    y = 2,
    category = 'misc',
    description = 'A spare tyre.',
},
['fwb_car_battery'] = {
    name = 'fwb_car_battery',
    label = 'Car Battery',
    weight = 14000,
    type = 'item',
    image = 'fwb_car_battery.png',
    unique = false,
    useable = false,
    shouldClose = true,
    x = 2,
    y = 2,
    category = 'misc',
    description = 'For a car that will not start.',
},
['fwb_extinguisher'] = {
    name = 'fwb_extinguisher',
    label = 'Fire Extinguisher',
    weight = 6000,
    type = 'item',
    image = 'fwb_extinguisher.png',
    unique = false,
    useable = false,
    shouldClose = true,
    x = 2,
    y = 1,
    category = 'misc',
    description = 'Every garage needs one.',
},

-- Building site
['fwb_generator'] = {
    name = 'fwb_generator',
    label = 'Generator',
    weight = 20000,
    type = 'item',
    image = 'fwb_generator.png',
    unique = false,
    useable = false,
    shouldClose = true,
    x = 2,
    y = 2,
    category = 'misc',
    description = 'Power where there is none.',
},
['fwb_hand_truck'] = {
    name = 'fwb_hand_truck',
    label = 'Hand Truck',
    weight = 9000,
    type = 'item',
    image = 'fwb_hand_truck.png',
    unique = false,
    useable = false,
    shouldClose = true,
    x = 2,
    y = 2,
    category = 'misc',
    description = 'For deliveries and heavy boxes.',
},
['fwb_shovel'] = {
    name = 'fwb_shovel',
    label = 'Shovel',
    weight = 2000,
    type = 'item',
    image = 'fwb_shovel.png',
    unique = false,
    useable = false,
    shouldClose = true,
    x = 1,
    y = 2,
    category = 'misc',
    description = 'For digging.',
},
['fwb_wood_crate'] = {
    name = 'fwb_wood_crate',
    label = 'Wooden Crate',
    weight = 12000,
    type = 'item',
    image = 'fwb_wood_crate.png',
    unique = false,
    useable = false,
    shouldClose = true,
    x = 2,
    y = 2,
    category = 'misc',
    description = 'A crate for cargo.',
},

-- Street stall
['fwb_table'] = {
    name = 'fwb_table',
    label = 'Folding Table',
    weight = 9000,
    type = 'item',
    image = 'fwb_table.png',
    unique = false,
    useable = false,
    shouldClose = true,
    x = 2,
    y = 2,
    category = 'misc',
    description = 'The counter of a stall.',
},
['fwb_chair'] = {
    name = 'fwb_chair',
    label = 'Plastic Chair',
    weight = 2500,
    type = 'item',
    image = 'fwb_chair.png',
    unique = false,
    useable = false,
    shouldClose = true,
    x = 1,
    y = 1,
    category = 'misc',
    description = 'A seat for guests.',
},
['fwb_till'] = {
    name = 'fwb_till',
    label = 'Cash Register',
    weight = 6000,
    type = 'item',
    image = 'fwb_till.png',
    unique = false,
    useable = false,
    shouldClose = true,
    x = 2,
    y = 1,
    category = 'misc',
    description = 'For the money of your stall.',
},
['fwb_box'] = {
    name = 'fwb_box',
    label = 'Cardboard Box',
    weight = 4000,
    type = 'item',
    image = 'fwb_box.png',
    unique = false,
    useable = false,
    shouldClose = true,
    x = 2,
    y = 1,
    category = 'misc',
    description = 'Goods, a delivery, or moving house.',
},
['fwb_crate'] = {
    name = 'fwb_crate',
    label = 'Plastic Crate',
    weight = 1500,
    type = 'item',
    image = 'fwb_crate.png',
    unique = false,
    useable = false,
    shouldClose = true,
    x = 1,
    y = 1,
    category = 'misc',
    description = 'For fruit, bottles and other goods.',
},
['fwb_wet_floor'] = {
    name = 'fwb_wet_floor',
    label = 'Wet Floor Sign',
    weight = 1000,
    type = 'item',
    image = 'fwb_wet_floor.png',
    unique = false,
    useable = false,
    shouldClose = true,
    x = 1,
    y = 1,
    category = 'misc',
    description = 'For cleaners, shops and hospitals.',
},

-- Camp
['fwb_tent'] = {
    name = 'fwb_tent',
    label = 'Tent',
    weight = 5000,
    type = 'item',
    image = 'fwb_tent.png',
    unique = false,
    useable = false,
    shouldClose = true,
    x = 2,
    y = 1,
    category = 'misc',
    description = 'A place for the night.',
},
['fwb_campfire'] = {
    name = 'fwb_campfire',
    label = 'Campfire',
    weight = 8000,
    type = 'item',
    image = 'fwb_campfire.png',
    unique = false,
    useable = false,
    shouldClose = true,
    x = 2,
    y = 2,
    category = 'misc',
    description = 'Sit around it.',
},
['fwb_camp_chair'] = {
    name = 'fwb_camp_chair',
    label = 'Camping Chair',
    weight = 3000,
    type = 'item',
    image = 'fwb_camp_chair.png',
    unique = false,
    useable = false,
    shouldClose = true,
    x = 1,
    y = 1,
    category = 'misc',
    description = 'A folding chair for camping and fishing.',
},
['fwb_cooler'] = {
    name = 'fwb_cooler',
    label = 'Cool Box',
    weight = 4000,
    type = 'item',
    image = 'fwb_cooler.png',
    unique = false,
    useable = false,
    shouldClose = true,
    x = 2,
    y = 1,
    category = 'misc',
    description = 'Cold drinks and fresh fish.',
},

-- Party and street
['fwb_boombox'] = {
    name = 'fwb_boombox',
    label = 'Boombox',
    weight = 3500,
    type = 'item',
    image = 'fwb_boombox.png',
    unique = false,
    useable = false,
    shouldClose = true,
    x = 1,
    y = 1,
    category = 'misc',
    description = 'For a party in the park.',
},
['fwb_keg'] = {
    name = 'fwb_keg',
    label = 'Beer Keg',
    weight = 20000,
    type = 'item',
    image = 'fwb_keg.png',
    unique = false,
    useable = false,
    shouldClose = true,
    x = 2,
    y = 2,
    category = 'misc',
    description = 'For bars and parties.',
},
['fwb_pizza_box'] = {
    name = 'fwb_pizza_box',
    label = 'Pizza Box',
    weight = 700,
    type = 'item',
    image = 'fwb_pizza_box.png',
    unique = false,
    useable = false,
    shouldClose = true,
    x = 1,
    y = 1,
    category = 'misc',
    description = 'For delivery and hungry friends.',
},
['fwb_football'] = {
    name = 'fwb_football',
    label = 'Football',
    weight = 400,
    type = 'item',
    image = 'fwb_football.png',
    unique = false,
    useable = false,
    shouldClose = true,
    x = 1,
    y = 1,
    category = 'misc',
    description = 'Place it, then kick it to a friend.',
},
['fwb_basketball'] = {
    name = 'fwb_basketball',
    label = 'Basketball',
    weight = 600,
    type = 'item',
    image = 'fwb_basketball.png',
    unique = false,
    useable = false,
    shouldClose = true,
    x = 1,
    y = 1,
    category = 'misc',
    description = 'Throw it at the hoop.',
},
['fwb_duffel'] = {
    name = 'fwb_duffel',
    label = 'Duffel Bag',
    weight = 1500,
    type = 'item',
    image = 'fwb_duffel.png',
    unique = false,
    useable = false,
    shouldClose = true,
    x = 1,
    y = 1,
    category = 'misc',
    description = 'Drop it at the meeting point.',
},
['fwb_briefcase'] = {
    name = 'fwb_briefcase',
    label = 'Briefcase',
    weight = 3000,
    type = 'item',
    image = 'fwb_briefcase.png',
    unique = false,
    useable = false,
    shouldClose = true,
    x = 1,
    y = 1,
    category = 'misc',
    description = 'For business, or for a deal.',
},
```
:::

**Qbox, or ESX with an item file** (`UseItemsFile = true` and `ItemsFileMode = 'ox'` in its config): copy these into the list in `core_inventory/data/items.lua`.

::: details All 36 items for core_inventory with an item file
```lua
-- Roadblock
['cone'] = {
    label = 'Traffic Cone',
    weight = 2000,
    stack = true,
    close = true,
    x = 1,
    y = 1,
    category = 'misc',
    description = 'Closes a lane or marks an accident.',
},
['barrier'] = {
    label = 'Road Barrier',
    weight = 8000,
    stack = true,
    close = true,
    x = 2,
    y = 2,
    category = 'misc',
    description = 'Closes a road or a building site.',
},
['fwb_police_barrier'] = {
    label = 'Police Barrier',
    weight = 8000,
    stack = true,
    close = true,
    x = 2,
    y = 2,
    category = 'misc',
    description = 'Keeps people out of a police scene.',
},
['fwb_floodlight'] = {
    label = 'Floodlight',
    weight = 9000,
    stack = true,
    close = true,
    x = 2,
    y = 2,
    category = 'misc',
    description = 'Light for a scene or a job at night.',
},
['fwb_gazebo'] = {
    label = 'Gazebo',
    weight = 12000,
    stack = true,
    close = true,
    x = 2,
    y = 2,
    category = 'misc',
    description = 'A roof for a command post, a stall or an event.',
},
['fwb_megaphone'] = {
    label = 'Megaphone',
    weight = 1200,
    stack = true,
    close = true,
    x = 1,
    y = 1,
    category = 'misc',
    description = 'For orders to a crowd.',
},

-- Medic at work
['fwb_medic_bag'] = {
    label = 'Medic Bag',
    weight = 4500,
    stack = true,
    close = true,
    x = 2,
    y = 1,
    category = 'misc',
    description = 'Put it down next to the patient.',
},
['fwb_first_aid'] = {
    label = 'First Aid Kit',
    weight = 1000,
    stack = true,
    close = true,
    x = 1,
    y = 1,
    category = 'misc',
    description = 'Plasters and bandages for small wounds.',
},
['fwb_wheelchair'] = {
    label = 'Wheelchair',
    weight = 15000,
    stack = true,
    close = true,
    x = 2,
    y = 2,
    category = 'misc',
    description = 'For patients who cannot walk.',
},

-- Garage
['cylinder'] = {
    label = 'Gas Cylinder',
    weight = 10000,
    stack = true,
    close = true,
    x = 2,
    y = 2,
    category = 'misc',
    description = 'Heavy: place it, or load it on a truck.',
},
['fwb_toolbox'] = {
    label = 'Toolbox',
    weight = 6000,
    stack = true,
    close = true,
    x = 2,
    y = 1,
    category = 'misc',
    description = 'Tools for a repair on the road.',
},
['fwb_jerrycan'] = {
    label = 'Fuel Can',
    weight = 5000,
    stack = true,
    close = true,
    x = 2,
    y = 1,
    category = 'misc',
    description = 'Twenty litres for a car that ran dry.',
},
['fwb_tyre'] = {
    label = 'Tyre',
    weight = 9000,
    stack = true,
    close = true,
    x = 2,
    y = 2,
    category = 'misc',
    description = 'A spare tyre.',
},
['fwb_car_battery'] = {
    label = 'Car Battery',
    weight = 14000,
    stack = true,
    close = true,
    x = 2,
    y = 2,
    category = 'misc',
    description = 'For a car that will not start.',
},
['fwb_extinguisher'] = {
    label = 'Fire Extinguisher',
    weight = 6000,
    stack = true,
    close = true,
    x = 2,
    y = 1,
    category = 'misc',
    description = 'Every garage needs one.',
},

-- Building site
['fwb_generator'] = {
    label = 'Generator',
    weight = 20000,
    stack = true,
    close = true,
    x = 2,
    y = 2,
    category = 'misc',
    description = 'Power where there is none.',
},
['fwb_hand_truck'] = {
    label = 'Hand Truck',
    weight = 9000,
    stack = true,
    close = true,
    x = 2,
    y = 2,
    category = 'misc',
    description = 'For deliveries and heavy boxes.',
},
['fwb_shovel'] = {
    label = 'Shovel',
    weight = 2000,
    stack = true,
    close = true,
    x = 1,
    y = 2,
    category = 'misc',
    description = 'For digging.',
},
['fwb_wood_crate'] = {
    label = 'Wooden Crate',
    weight = 12000,
    stack = true,
    close = true,
    x = 2,
    y = 2,
    category = 'misc',
    description = 'A crate for cargo.',
},

-- Street stall
['fwb_table'] = {
    label = 'Folding Table',
    weight = 9000,
    stack = true,
    close = true,
    x = 2,
    y = 2,
    category = 'misc',
    description = 'The counter of a stall.',
},
['fwb_chair'] = {
    label = 'Plastic Chair',
    weight = 2500,
    stack = true,
    close = true,
    x = 1,
    y = 1,
    category = 'misc',
    description = 'A seat for guests.',
},
['fwb_till'] = {
    label = 'Cash Register',
    weight = 6000,
    stack = true,
    close = true,
    x = 2,
    y = 1,
    category = 'misc',
    description = 'For the money of your stall.',
},
['fwb_box'] = {
    label = 'Cardboard Box',
    weight = 4000,
    stack = true,
    close = true,
    x = 2,
    y = 1,
    category = 'misc',
    description = 'Goods, a delivery, or moving house.',
},
['fwb_crate'] = {
    label = 'Plastic Crate',
    weight = 1500,
    stack = true,
    close = true,
    x = 1,
    y = 1,
    category = 'misc',
    description = 'For fruit, bottles and other goods.',
},
['fwb_wet_floor'] = {
    label = 'Wet Floor Sign',
    weight = 1000,
    stack = true,
    close = true,
    x = 1,
    y = 1,
    category = 'misc',
    description = 'For cleaners, shops and hospitals.',
},

-- Camp
['fwb_tent'] = {
    label = 'Tent',
    weight = 5000,
    stack = true,
    close = true,
    x = 2,
    y = 1,
    category = 'misc',
    description = 'A place for the night.',
},
['fwb_campfire'] = {
    label = 'Campfire',
    weight = 8000,
    stack = true,
    close = true,
    x = 2,
    y = 2,
    category = 'misc',
    description = 'Sit around it.',
},
['fwb_camp_chair'] = {
    label = 'Camping Chair',
    weight = 3000,
    stack = true,
    close = true,
    x = 1,
    y = 1,
    category = 'misc',
    description = 'A folding chair for camping and fishing.',
},
['fwb_cooler'] = {
    label = 'Cool Box',
    weight = 4000,
    stack = true,
    close = true,
    x = 2,
    y = 1,
    category = 'misc',
    description = 'Cold drinks and fresh fish.',
},

-- Party and street
['fwb_boombox'] = {
    label = 'Boombox',
    weight = 3500,
    stack = true,
    close = true,
    x = 1,
    y = 1,
    category = 'misc',
    description = 'For a party in the park.',
},
['fwb_keg'] = {
    label = 'Beer Keg',
    weight = 20000,
    stack = true,
    close = true,
    x = 2,
    y = 2,
    category = 'misc',
    description = 'For bars and parties.',
},
['fwb_pizza_box'] = {
    label = 'Pizza Box',
    weight = 700,
    stack = true,
    close = true,
    x = 1,
    y = 1,
    category = 'misc',
    description = 'For delivery and hungry friends.',
},
['fwb_football'] = {
    label = 'Football',
    weight = 400,
    stack = true,
    close = true,
    x = 1,
    y = 1,
    category = 'misc',
    description = 'Place it, then kick it to a friend.',
},
['fwb_basketball'] = {
    label = 'Basketball',
    weight = 600,
    stack = true,
    close = true,
    x = 1,
    y = 1,
    category = 'misc',
    description = 'Throw it at the hoop.',
},
['fwb_duffel'] = {
    label = 'Duffel Bag',
    weight = 1500,
    stack = true,
    close = true,
    x = 1,
    y = 1,
    category = 'misc',
    description = 'Drop it at the meeting point.',
},
['fwb_briefcase'] = {
    label = 'Briefcase',
    weight = 3000,
    stack = true,
    close = true,
    x = 1,
    y = 1,
    category = 'misc',
    description = 'For business, or for a deal.',
},
```
:::

**ESX with items in the database:** first run the `setup.sql` of core_inventory, because it adds the columns these items need. Then run this once. The weights are in whole kilos.

::: details All 36 items for core_inventory on ESX
```sql
INSERT IGNORE INTO `items` (`name`, `label`, `weight`, `x`, `y`, `category`, `description`) VALUES
    ('cone', 'Traffic Cone', 2, 1, 1, 'misc', 'Closes a lane or marks an accident.'),
    ('barrier', 'Road Barrier', 8, 2, 2, 'misc', 'Closes a road or a building site.'),
    ('fwb_police_barrier', 'Police Barrier', 8, 2, 2, 'misc', 'Keeps people out of a police scene.'),
    ('fwb_floodlight', 'Floodlight', 9, 2, 2, 'misc', 'Light for a scene or a job at night.'),
    ('fwb_gazebo', 'Gazebo', 12, 2, 2, 'misc', 'A roof for a command post, a stall or an event.'),
    ('fwb_megaphone', 'Megaphone', 1, 1, 1, 'misc', 'For orders to a crowd.'),
    ('fwb_medic_bag', 'Medic Bag', 4, 2, 1, 'misc', 'Put it down next to the patient.'),
    ('fwb_first_aid', 'First Aid Kit', 1, 1, 1, 'misc', 'Plasters and bandages for small wounds.'),
    ('fwb_wheelchair', 'Wheelchair', 15, 2, 2, 'misc', 'For patients who cannot walk.'),
    ('cylinder', 'Gas Cylinder', 10, 2, 2, 'misc', 'Heavy: place it, or load it on a truck.'),
    ('fwb_toolbox', 'Toolbox', 6, 2, 1, 'misc', 'Tools for a repair on the road.'),
    ('fwb_jerrycan', 'Fuel Can', 5, 2, 1, 'misc', 'Twenty litres for a car that ran dry.'),
    ('fwb_tyre', 'Tyre', 9, 2, 2, 'misc', 'A spare tyre.'),
    ('fwb_car_battery', 'Car Battery', 14, 2, 2, 'misc', 'For a car that will not start.'),
    ('fwb_extinguisher', 'Fire Extinguisher', 6, 2, 1, 'misc', 'Every garage needs one.'),
    ('fwb_generator', 'Generator', 20, 2, 2, 'misc', 'Power where there is none.'),
    ('fwb_hand_truck', 'Hand Truck', 9, 2, 2, 'misc', 'For deliveries and heavy boxes.'),
    ('fwb_shovel', 'Shovel', 2, 1, 2, 'misc', 'For digging.'),
    ('fwb_wood_crate', 'Wooden Crate', 12, 2, 2, 'misc', 'A crate for cargo.'),
    ('fwb_table', 'Folding Table', 9, 2, 2, 'misc', 'The counter of a stall.'),
    ('fwb_chair', 'Plastic Chair', 2, 1, 1, 'misc', 'A seat for guests.'),
    ('fwb_till', 'Cash Register', 6, 2, 1, 'misc', 'For the money of your stall.'),
    ('fwb_box', 'Cardboard Box', 4, 2, 1, 'misc', 'Goods, a delivery, or moving house.'),
    ('fwb_crate', 'Plastic Crate', 2, 1, 1, 'misc', 'For fruit, bottles and other goods.'),
    ('fwb_wet_floor', 'Wet Floor Sign', 1, 1, 1, 'misc', 'For cleaners, shops and hospitals.'),
    ('fwb_tent', 'Tent', 5, 2, 1, 'misc', 'A place for the night.'),
    ('fwb_campfire', 'Campfire', 8, 2, 2, 'misc', 'Sit around it.'),
    ('fwb_camp_chair', 'Camping Chair', 3, 1, 1, 'misc', 'A folding chair for camping and fishing.'),
    ('fwb_cooler', 'Cool Box', 4, 2, 1, 'misc', 'Cold drinks and fresh fish.'),
    ('fwb_boombox', 'Boombox', 4, 1, 1, 'misc', 'For a party in the park.'),
    ('fwb_keg', 'Beer Keg', 20, 2, 2, 'misc', 'For bars and parties.'),
    ('fwb_pizza_box', 'Pizza Box', 1, 1, 1, 'misc', 'For delivery and hungry friends.'),
    ('fwb_football', 'Football', 1, 1, 1, 'misc', 'Place it, then kick it to a friend.'),
    ('fwb_basketball', 'Basketball', 1, 1, 1, 'misc', 'Throw it at the hoop.'),
    ('fwb_duffel', 'Duffel Bag', 2, 1, 1, 'misc', 'Drop it at the meeting point.'),
    ('fwb_briefcase', 'Briefcase', 3, 1, 1, 'misc', 'For business, or for a deal.');
```
:::

---

## ESX inventory

Only for ESX **without** an inventory script. It has no pictures.

1. Run this once in your database. Items you already have are left as they are. The weights are in whole kilos.
2. Restart the whole server.

::: details All 36 items for ESX
```sql
INSERT IGNORE INTO `items` (`name`, `label`, `weight`) VALUES
    ('cone', 'Traffic Cone', 2),
    ('barrier', 'Road Barrier', 8),
    ('fwb_police_barrier', 'Police Barrier', 8),
    ('fwb_floodlight', 'Floodlight', 9),
    ('fwb_gazebo', 'Gazebo', 12),
    ('fwb_megaphone', 'Megaphone', 1),
    ('fwb_medic_bag', 'Medic Bag', 4),
    ('fwb_first_aid', 'First Aid Kit', 1),
    ('fwb_wheelchair', 'Wheelchair', 15),
    ('cylinder', 'Gas Cylinder', 10),
    ('fwb_toolbox', 'Toolbox', 6),
    ('fwb_jerrycan', 'Fuel Can', 5),
    ('fwb_tyre', 'Tyre', 9),
    ('fwb_car_battery', 'Car Battery', 14),
    ('fwb_extinguisher', 'Fire Extinguisher', 6),
    ('fwb_generator', 'Generator', 20),
    ('fwb_hand_truck', 'Hand Truck', 9),
    ('fwb_shovel', 'Shovel', 2),
    ('fwb_wood_crate', 'Wooden Crate', 12),
    ('fwb_table', 'Folding Table', 9),
    ('fwb_chair', 'Plastic Chair', 2),
    ('fwb_till', 'Cash Register', 6),
    ('fwb_box', 'Cardboard Box', 4),
    ('fwb_crate', 'Plastic Crate', 2),
    ('fwb_wet_floor', 'Wet Floor Sign', 1),
    ('fwb_tent', 'Tent', 5),
    ('fwb_campfire', 'Campfire', 8),
    ('fwb_camp_chair', 'Camping Chair', 3),
    ('fwb_cooler', 'Cool Box', 4),
    ('fwb_boombox', 'Boombox', 4),
    ('fwb_keg', 'Beer Keg', 20),
    ('fwb_pizza_box', 'Pizza Box', 1),
    ('fwb_football', 'Football', 1),
    ('fwb_basketball', 'Basketball', 1),
    ('fwb_duffel', 'Duffel Bag', 2),
    ('fwb_briefcase', 'Briefcase', 3);
```
:::
