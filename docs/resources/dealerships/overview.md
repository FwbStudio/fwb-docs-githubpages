---
title: Dealership Creator Overview | FWB Studio Docs
description: Dealership Creator features — FiveM dealerships made in game with display cars, a shop catalogue, financing, test drives, society and player-owned shops, staff, discounts, doors and truck deliveries for ESX, QBCore and Qbox.
---

<div class="fwb-inline-cta">
  <a class="fwb-product-hero__buy" href="./">Preview</a>
  <a class="fwb-product-hero__buy" href="https://fwbstudio.tebex.io/" target="_blank" rel="noreferrer">Purchase on Tebex</a>
</div>

# Dealership Creator

### 🚗 Dealership Creator – Dealerships Built in Game

Create as many dealerships as you like, anywhere on the map, without touching a file. Every dealership has its own cars, display cars, prices, doors and owner. Players walk up to the display cars, look at them, buy or finance them and take them for a test drive. Jobs get their own vehicle shops, and players can own a dealership with staff, ranks, salaries and stock that arrives by truck.

There is **no config file**. Everything is set in game with `/fwb_dealerships` and saved in the database, which creates its tables on first start. The first time you open it, a short setup asks what kind of server you run and imports your vehicles.

Works on **ESX**, **QBCore** and **Qbox**, detected automatically.

---

| Package | |
| :--- | :--- |
| Folder | `fwb_dealerships` |
| Version | v1.0 |
| Frameworks | ESX, QBCore, Qbox |
| Admin command | `/fwb_dealerships` (renamable) |
| Database | `oxmysql`, tables made on first start |
| Languages | English, German, French, Spanish, Portuguese (Brazil), Dutch, Italian, Polish, Turkish (Settings → Bridges → Language; add your own in `locale/`) |

---

#### 🏪 Three Kinds of Dealership

| Kind | Who buys | Notes |
| :--- | :--- | :--- |
| **Normal shop** | Anyone | Run by the server. |
| **Society shop** | Members of the jobs and gangs you pick (by rank) | The car belongs to the job. Paid from the job's account (through your banking script), from one account for all, or free. You can set the lowest rank per car. |
| **Player-owned** | Customers, or only through an employee | An owner with a boss menu, staff, ranks, salaries, a shop account and stock that is ordered and delivered by truck. Can be put up for sale, given to a player or sold back to the city (admin's choice). |

#### 🛠️ Setting Up a Dealership

* **New dealership** asks a few questions (name, kind, what it sells), then starts the **in-game setup**.
* **Placement tools** in game: the dealership zone (corners with the mouse, height and depth), display cars, delivery spots for cars, helicopters and planes, the boss menu and the employee desk (a sphere, a prop, a ped or a map object), the truck unload spot, the job board and doors.
* **What it sells** — by vehicle type, category, brand and price range, plus single cars added or taken out. Police, EMS and fire vehicles stay out of civilian shops unless you add them.
* **No game cars in the zone** — parked and passing traffic cars are kept out of the showroom (switchable).

#### 🚘 Display Cars and the Shop

* **Display cars** are the only cars in the world: the ones you park in the dealership. They can change by themselves, turn on a platform, keep their lights on at night and stay clean.
* **Walking up** to one shows a small card above it: brand, name, price, stock and performance.
* **The display card** (through fwb_interact): buy, finance, test drive, browse the shop, or show another car on that spot.
* **The shop catalogue** — categories, brands or types on the left, search, sort, sale prices, and a car card with performance bars.
* **Sit in it** — a showcase room where players sit in the car and look around it.
* **Paint and livery** can be picked at purchase (on by default).

#### 💳 Paying

* **Cash or bank**, with your currency and number format.
* **Financing** — down payment, number of payments, automatic payments, missed payments, and a **My finance** page where players pay ahead or pay off. Admins see every contract and can mark it paid or take the car back.
* **Plates** — presets (San Andreas, US, UK, EU or your own pattern) and GTA's plate styles.
* **After a sale** — the car is saved in your framework's owned vehicles table; the table and columns can be changed.

#### 🏁 Test Drives

* At the test drive place nearest to the dealership (airport runway, downtown, Sandy Shores, Paleto Bay by default; helicopters and planes have their own), in a private world so a place is always free.
* With friends, or with an employee riding along.
* A timer on screen; the drive ends when time is up or someone gets out.

#### 👔 Player-Owned Shops

* **Boss menu** — overview with a sales chart, sales, stock and orders, display cars, prices, discounts, shop account, staff, ranks and permissions, doors, activity log, shop logs and shop settings.
* **Staff** — hire someone nearby, salary and pay interval, work hours, ranks with permissions (sell, finance, test drive, display cars, discounts, orders, prices, staff, money, announcements). Co-bosses get the boss menu but can never fire the owner.
* **Employee menu** at the employee desk — clock in, sell a car to a nearby customer (the customer accepts a slip before paying), offer financing and a discount up to the rank's limit, test drive with the customer.
* **Discounts** — % off for everyone or only first-time customers, with an end time and an optional sale announcement.
* **Announcements** — pre-written messages only (nobody types free text), with a cooldown.

#### 🚚 Stock and Truck Deliveries

* **Stock per dealership**: unlimited, filled by an admin, topped up on a timer, or **ordered by truck** (player-owned).
* **Truck delivery job** — any player (or only the shop's staff) takes an order at the dealership's job board, collects the loaded trailer at the pickup place, drives it back and is paid by the shop.
* **Trucks** — the car places on each truck are set in game; helicopters, planes and big vehicles arrive by themselves.

#### 🚪 Doors

* The dealership's own door locks: single doors, double doors and garage gates, picked in game. Locked or open on start, auto close, and who may open them (staff, ranks or job members).

#### 🖼️ Pictures, Categories and Brands

* **876 base-game vehicles** with their pictures, brand, category, seats and performance.
* **Picture studio** — take pictures of add-on vehicles in game (one by one, missing ones, or all), saved in the resource folder or on Fivemanage.
* **Categories, types and brands** with their own pictures and logos.

#### ⚙️ Admin

* **Control centre** — overview with a sales chart, dealerships, stock, vehicles, images, categories and brands, finance, logs and settings.
* **Logs** to Discord, Fivemanage or your own Lua function; player-owned shops can have their own (admin's choice).
* **Themes** — FwB, Dark Grey, White and Fluid Glass. The admin picks one for the whole server; add your own in `bridge/themes.lua`.
* **Built-in notifications and progress bar**, or your own through Settings → Bridges.

#### ⚡ Built for Big Servers

* Display cars are local and only spawned near players.
* Data is kept in memory and written to the database in batches.
* Small, targeted network messages; every action is checked again on the server.

---

## More

* [Installation](./installation)
* [Commands](./commands)
* [Integrations](./integrations)
* [Common Errors](./common-errors)
