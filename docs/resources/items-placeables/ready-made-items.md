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

Everything is in the folder `INSTALL_ME_FIRST`. Use the file for **your inventory**.

### ox_inventory

1. Copy the pictures from `INSTALL_ME_FIRST/images` to `ox_inventory/web/images`.
2. Open `items_ox_inventory.lua` and copy the two functions `place` and `hold` to the very top of `ox_inventory/data/items.lua`, above `return {`.
3. Copy the items into the list in the same file. They already have the [right-click buttons](./right-click-buttons).
4. Restart the whole server.

### qb-inventory

For qb-inventory and the inventories that read the items of `qb-core`:

1. Copy the pictures from `INSTALL_ME_FIRST/images` to `qb-inventory/html/images`.
2. Copy the lines of `items_qb-core.lua` into the list in `qb-core/shared/items.lua`.
3. Restart the whole server.

### ESX inventory

Only for ESX **without** ox_inventory:

1. Run `items_esx.sql` once in your database. Items you already have are left as they are.
2. Restart the whole server.

The weights are in whole kilos there.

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

Players can place all of them. The ones with **No** are too big to throw or kick. Change that, or the prop, on the [Items page](./configuration#items) of the menu.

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
