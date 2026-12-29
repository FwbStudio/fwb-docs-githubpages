---
title: Ready-made Items for Items Placeables | FWB Studio Docs
description: The 36 ready-made roleplay items of Items Placeables (fwb_placeables) for FiveM, with pictures and props — how to add them to ox_inventory, qb-inventory or the ESX inventory.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
  <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/package/7426487" target="_blank" rel="noreferrer">Purchase on Tebex</a>
</div>

# Ready-made Items

::: info Version 2.0 is coming soon
These pages describe v2.0, which is not out yet. The download is still v1.2 (`fs_placeables`). Using it now? See the [v1.2 pages](https://github.com/FwbStudio/fwb-docs-githubpages/tree/9e125f0/docs/resources/items-placeables).
:::

**36 roleplay items** come with the script, each with its own picture and prop: roadblocks, medic gear, tools, a street stall, a camp and more. The props are set already. You only add the items to your inventory, and only the ones you want.

---

## Add Them to Your Inventory

The pictures are in the folder `INSTALL_ME_FIRST/images`. Choose **your inventory**:

| Inventory | Where to look |
| :--- | :--- |
| ox_inventory | [Below](#ox-inventory), with right-click buttons |
| qb-, ps-, lj- and jpr-inventory | [Below](#qb-inventory) |
| ESX without an inventory script | [Below](#esx-inventory) |
| Quasar (qs-inventory) | [Items for qs-inventory](./items-other-inventories#quasar-qs-inventory) |
| ak47_inventory | [Items for ak47_inventory](./items-other-inventories#ak47-inventory) |
| codem-inventory | [Items for codem-inventory](./items-other-inventories#codem-inventory) |
| core_inventory | [Items for core_inventory](./items-other-inventories#core-inventory) |

### ox_inventory

1. Copy the pictures from `INSTALL_ME_FIRST/images` to `ox_inventory/web/images`. Each picture has the name of its item, so ox_inventory finds it by itself.
2. Copy the items from `items_ox_inventory.lua` into the list in `ox_inventory/data/items.lua`. They already have the [right-click buttons](./right-click-buttons).
3. ox_inventory has `money` and `black_money` already. To place money with a right-click, replace yours with the two at the end of the file. See [Place Money](./place-money-ox-inventory#add-place-buttons-to-the-money-item).
4. Restart the whole server.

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

### qb-inventory

For qb-inventory, ps-inventory, lj-inventory and jpr-inventory, which read the items of `qb-core`:

1. Copy the pictures from `INSTALL_ME_FIRST/images` to the picture folder of your inventory, such as `qb-inventory/html/images`.
2. Copy the lines of `items_qb-core.lua` into the list in `qb-core/shared/items.lua`.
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

### ESX inventory

Only for ESX **without** an inventory script:

1. Run `items_esx.sql` once in your database. Items you already have are left as they are.
2. Restart the whole server.

The weights are in whole kilos there.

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

::: warning Don't add an item twice
Does your server already have an item with the same name, such as `cone`? Keep yours. The prop works with it.
:::

---

## The Items

### Roadblock

| | Item | Name | Weight | Prop | Throw and kick |
| :--- | :--- | :--- | :--- | :--- | :--- |
| ![Traffic Cone](/images/items-placeables/items/cone.webp){width=56} | **Traffic Cone** | `cone` | 2 kg | `prop_roadcone02a` | Yes |
| ![Road Barrier](/images/items-placeables/items/barrier.webp){width=56} | **Road Barrier** | `barrier` | 8 kg | `prop_barrier_work06a` | No |
| ![Police Barrier](/images/items-placeables/items/fwb_police_barrier.webp){width=56} | **Police Barrier** | `fwb_police_barrier` | 8 kg | `prop_barrier_work05` | No |
| ![Floodlight](/images/items-placeables/items/fwb_floodlight.webp){width=56} | **Floodlight** | `fwb_floodlight` | 9 kg | `prop_worklight_03b` | No |
| ![Gazebo](/images/items-placeables/items/fwb_gazebo.webp){width=56} | **Gazebo** | `fwb_gazebo` | 12 kg | `prop_gazebo_02` | No |
| ![Megaphone](/images/items-placeables/items/fwb_megaphone.webp){width=56} | **Megaphone** | `fwb_megaphone` | 1.2 kg | `prop_megaphone_01` | Yes |

### Medic at work

| | Item | Name | Weight | Prop | Throw and kick |
| :--- | :--- | :--- | :--- | :--- | :--- |
| ![Medic Bag](/images/items-placeables/items/fwb_medic_bag.webp){width=56} | **Medic Bag** | `fwb_medic_bag` | 4.5 kg | `xm_prop_x17_bag_med_01a` | Yes |
| ![First Aid Kit](/images/items-placeables/items/fwb_first_aid.webp){width=56} | **First Aid Kit** | `fwb_first_aid` | 1 kg | `prop_ld_health_pack` | Yes |
| ![Wheelchair](/images/items-placeables/items/fwb_wheelchair.webp){width=56} | **Wheelchair** | `fwb_wheelchair` | 15 kg | `prop_wheelchair_01` | No |

### Garage

| | Item | Name | Weight | Prop | Throw and kick |
| :--- | :--- | :--- | :--- | :--- | :--- |
| ![Gas Cylinder](/images/items-placeables/items/cylinder.webp){width=56} | **Gas Cylinder** | `cylinder` | 10 kg | `prop_gascyl_01a` | Yes |
| ![Toolbox](/images/items-placeables/items/fwb_toolbox.webp){width=56} | **Toolbox** | `fwb_toolbox` | 6 kg | `prop_tool_box_04` | Yes |
| ![Fuel Can](/images/items-placeables/items/fwb_jerrycan.webp){width=56} | **Fuel Can** | `fwb_jerrycan` | 5 kg | `prop_jerrycan_01a` | Yes |
| ![Tyre](/images/items-placeables/items/fwb_tyre.webp){width=56} | **Tyre** | `fwb_tyre` | 9 kg | `prop_rub_tyre_01` | Yes |
| ![Car Battery](/images/items-placeables/items/fwb_car_battery.webp){width=56} | **Car Battery** | `fwb_car_battery` | 14 kg | `prop_car_battery_01` | Yes |
| ![Fire Extinguisher](/images/items-placeables/items/fwb_extinguisher.webp){width=56} | **Fire Extinguisher** | `fwb_extinguisher` | 6 kg | `prop_fire_exting_1a` | Yes |

### Building site

| | Item | Name | Weight | Prop | Throw and kick |
| :--- | :--- | :--- | :--- | :--- | :--- |
| ![Generator](/images/items-placeables/items/fwb_generator.webp){width=56} | **Generator** | `fwb_generator` | 20 kg | `prop_generator_01a` | No |
| ![Hand Truck](/images/items-placeables/items/fwb_hand_truck.webp){width=56} | **Hand Truck** | `fwb_hand_truck` | 9 kg | `prop_sacktruck_02a` | No |
| ![Shovel](/images/items-placeables/items/fwb_shovel.webp){width=56} | **Shovel** | `fwb_shovel` | 2 kg | `prop_tool_shovel` | Yes |
| ![Wooden Crate](/images/items-placeables/items/fwb_wood_crate.webp){width=56} | **Wooden Crate** | `fwb_wood_crate` | 12 kg | `prop_box_wood01a` | Yes |

### Street stall

| | Item | Name | Weight | Prop | Throw and kick |
| :--- | :--- | :--- | :--- | :--- | :--- |
| ![Folding Table](/images/items-placeables/items/fwb_table.webp){width=56} | **Folding Table** | `fwb_table` | 9 kg | `prop_ven_market_table1` | No |
| ![Plastic Chair](/images/items-placeables/items/fwb_chair.webp){width=56} | **Plastic Chair** | `fwb_chair` | 2.5 kg | `prop_table_03_chr` | Yes |
| ![Cash Register](/images/items-placeables/items/fwb_till.webp){width=56} | **Cash Register** | `fwb_till` | 6 kg | `prop_till_01` | Yes |
| ![Cardboard Box](/images/items-placeables/items/fwb_box.webp){width=56} | **Cardboard Box** | `fwb_box` | 4 kg | `prop_cardbordbox_03a` | Yes |
| ![Plastic Crate](/images/items-placeables/items/fwb_crate.webp){width=56} | **Plastic Crate** | `fwb_crate` | 1.5 kg | `prop_crate_11c` | Yes |
| ![Wet Floor Sign](/images/items-placeables/items/fwb_wet_floor.webp){width=56} | **Wet Floor Sign** | `fwb_wet_floor` | 1 kg | `v_serv_wetfloorsn` | Yes |

### Camp

| | Item | Name | Weight | Prop | Throw and kick |
| :--- | :--- | :--- | :--- | :--- | :--- |
| ![Tent](/images/items-placeables/items/fwb_tent.webp){width=56} | **Tent** | `fwb_tent` | 5 kg | `prop_skid_tent_01` | No |
| ![Campfire](/images/items-placeables/items/fwb_campfire.webp){width=56} | **Campfire** | `fwb_campfire` | 8 kg | `prop_beach_fire` | No |
| ![Camping Chair](/images/items-placeables/items/fwb_camp_chair.webp){width=56} | **Camping Chair** | `fwb_camp_chair` | 3 kg | `prop_skid_chair_01` | Yes |
| ![Cool Box](/images/items-placeables/items/fwb_cooler.webp){width=56} | **Cool Box** | `fwb_cooler` | 4 kg | `prop_coolbox_01` | Yes |

### Party and street

| | Item | Name | Weight | Prop | Throw and kick |
| :--- | :--- | :--- | :--- | :--- | :--- |
| ![Boombox](/images/items-placeables/items/fwb_boombox.webp){width=56} | **Boombox** | `fwb_boombox` | 3.5 kg | `prop_boombox_01` | Yes |
| ![Beer Keg](/images/items-placeables/items/fwb_keg.webp){width=56} | **Beer Keg** | `fwb_keg` | 20 kg | `prop_keg_01` | Yes |
| ![Pizza Box](/images/items-placeables/items/fwb_pizza_box.webp){width=56} | **Pizza Box** | `fwb_pizza_box` | 0.7 kg | `prop_pizza_box_02` | Yes |
| ![Football](/images/items-placeables/items/fwb_football.webp){width=56} | **Football** | `fwb_football` | 0.4 kg | `p_ld_soc_ball_01` | Yes |
| ![Basketball](/images/items-placeables/items/fwb_basketball.webp){width=56} | **Basketball** | `fwb_basketball` | 0.6 kg | `prop_bskball_01` | Yes |
| ![Duffel Bag](/images/items-placeables/items/fwb_duffel.webp){width=56} | **Duffel Bag** | `fwb_duffel` | 1.5 kg | `prop_cs_duffel_01` | Yes |
| ![Briefcase](/images/items-placeables/items/fwb_briefcase.webp){width=56} | **Briefcase** | `fwb_briefcase` | 3 kg | `prop_security_case_01` | Yes |

Players can place all of them. The ones with **No** are too big to throw or kick, so they have only the **Place** button. Change that, or the prop, on the [Items page](./configuration#items) of the menu.

::: tip Medic Bag
Its prop came with a game update. It needs `sv_enforceGameBuild` 1604 or newer in `server.cfg`. On a server without that, choose another prop in the menu.
:::

---

## Items You May Have Already

These get only their prop, because most servers have the item itself:

| Name | Prop |
| :--- | :--- |
| `water_bottle` | `prop_ld_flow_bottle` |
| `burger` | `prop_cs_burger_01` |
| `cola` | `prop_ecola_can` |
| `weed_block` | `prop_weed_block_01` |
| `case_1` | `prop_idol_case` |

Money and weapons have their props too.
