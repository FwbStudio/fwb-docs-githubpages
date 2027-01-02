export type ResourceCategory = 'scripts' | 'weapons' | 'dependencies'

import { TEBEX_MEDIA, tebexPackageUrl } from './tebex-media.mts'
import { RESOURCE_PAGES } from './resource-pages.mts'

export interface ResourceVideo {
  title: string
  /** YouTube video ID (the part after watch?v=) */
  youtubeId: string
}

export interface ResourcePages {
  configuration?: boolean
  commands?: boolean
  specialFeature?: boolean
  /** A playable demo page (demo.md), e.g. the minigames */
  demo?: boolean
  exports?: { client?: boolean; server?: boolean }
  /** How to give keys etc. from the framework's own vehicle code (framework-integration/<fw>.md) */
  frameworkIntegration?: { esx?: boolean; qbcore?: boolean; qbox?: boolean }
  editableFiles?: { client?: boolean; server?: boolean }
  functions?: { client?: boolean; server?: boolean }
  integrations?: boolean
  /** How-to pages with their own sidebar name, shown after Installation (file: <slug>.md) */
  guides?: { text: string; slug: string }[]
  /** Pages shown inside Installation in the sidebar, open by default (file: <slug>.md) */
  installGuides?: { text: string; slug: string }[]
  commonErrors?: boolean
  questions?: boolean
}

export interface ResourceEntry {
  slug: string
  name: string
  repo: string
  category: ResourceCategory
  /** Sidebar place: sorted under this name instead of its own, so related scripts stay together */
  sortAs?: string
  /** Internal tracking flag: marked true once documentation is fully audited */
  audited?: boolean
  /** Short SEO keyword phrase */
  seoKeywords: string
  /** One-line product pitch for Preview page */
  tagline?: string
  /** Tebex package URL — defaults to main store */
  tebexUrl?: string
  /** Preview / showcase videos */
  videos?: ResourceVideo[]
  /** Group versioned products under one sidebar family (e.g. fraud → Fraud v1 + v2) */
  family?: string
  familyLabel?: string
  /** Override auto-detected pages (see resource-pages.mts) */
  pages?: ResourcePages
}

export const DEFAULT_TEBEX_STORE = 'https://fwbstudio.tebex.io/'

export const RESOURCE_CATEGORIES: Record<ResourceCategory, string> = {
  scripts: 'Scripts Catalog',
  weapons: 'Weapons',
  dependencies: 'Dependencies'
}

export const RESOURCES: ResourceEntry[] = [
  {
    slug: 'interact',
    name: 'Interact (Free)',
    repo: 'fwb_interact',
    category: 'dependencies',
    seoKeywords: 'FiveM interaction script press E draw3d ox_target qb-target qtarget exports ESX QBCore Qbox',
    tagline: 'One interaction engine for every script: press E dots or your target, set up in game with /fwb_interact.'
  },
  {
    slug: 'crafting-tables',
    name: 'Advanced Crafting Tables',
    repo: 'fs_craftingtables',
    category: 'scripts',
    seoKeywords: 'FiveM crafting tables weapons attachments items ESX QBCore Qbox',
    tagline: 'Weapon, attachment and item workstations with personal progression.',
    pages: { configuration: true, commands: true, exports: { client: true, server: true }, functions: { client: true, server: true }, integrations: true, commonErrors: true }
  },
  {
    slug: 'bodybag',
    name: 'Bodybag',
    repo: 'fs_bodybag',
    category: 'scripts',
    seoKeywords: 'FiveM bodybag script ESX QBCore',
    audited: true
  },
  {
    slug: 'brownies',
    name: 'Brownies: Grow, Roll & Smoke',
    repo: 'fwb_brownies',
    category: 'scripts',
    seoKeywords: 'FiveM weed shop business dispensary growing weed lab hookah lounge rolling blunts joints smoking edibles vape bong effects ESX QBCore Qbox',
    tagline: 'A weed shop business with staff, growing, a lab, a hookah lounge, dance poles and TVs, plus rolling, smoking, edibles, vapes and bongs with effects.'
  },
  {
    slug: 'burger-shop',
    name: 'Burger Shop',
    repo: 'fs_burgershop',
    category: 'scripts',
    seoKeywords: 'FiveM burger shop job script',
    audited: true
  },
  {
    slug: 'carwipe',
    name: 'Carwipe',
    repo: 'fwb_carwipe',
    category: 'scripts',
    audited: true,
    seoKeywords: 'FiveM car wipe admin script'
  },
  {
    slug: 'chopshop',
    name: 'ChopShop',
    repo: 'fs_chopshop',
    category: 'scripts',
    audited: true,
    seoKeywords: 'FiveM chop shop script ESX QBCore'
  },
  {
    slug: 'dealerships',
    name: 'Dealership Creator',
    repo: 'fwb_dealerships',
    category: 'scripts',
    seoKeywords: 'FiveM vehicle shop dealership script car dealer job player owned dealership financing test drive truck delivery ESX QBCore Qbox esx_vehicleshop qb-vehicleshop replacement',
    tagline: 'Build every dealership in game: display cars, buying and financing, test drives, society and player-owned shops with staff, stock delivered by truck.'
  },
  {
    slug: 'duty-system',
    name: 'Duty System',
    repo: 'fs_dutysystem',
    category: 'scripts',
    audited: true,
    seoKeywords: 'FiveM duty system ESX QBCore Qbox'
  },
  {
    slug: 'esx-society',
    name: 'ESX Society [ESX Only]',
    repo: 'esx_society',
    category: 'scripts',
    sortAs: 'ESX Society',
    audited: true,
    seoKeywords: 'FiveM ESX society boss management script',
    tagline: 'A modern ESX-only replacement for society accounts, employees, ranks, boss menus, and money washing.',
    videos: [{ title: 'FwB Management showcase (ESX, QBCore, Qbox)', youtubeId: 'mvuVCI2lAQI' }]
  },
  {
    slug: 'qb-management',
    name: 'QB Management [QBCore]',
    repo: 'qb-management',
    category: 'scripts',
    sortAs: 'ESX Society',
    seoKeywords: 'FiveM QBCore qb-management boss menu gang menu replacement jobs ranks society money wash',
    tagline: 'A drop-in qb-management replacement: boss and gang tablet for employees, ranks, society money and money washing on QBCore.',
    videos: [{ title: 'FwB Management showcase (ESX, QBCore, Qbox)', youtubeId: 'mvuVCI2lAQI' }]
  },
  {
    slug: 'qbx-management',
    name: 'Qbox Management [Qbox]',
    repo: 'qbx_management',
    category: 'scripts',
    sortAs: 'ESX Society',
    seoKeywords: 'FiveM Qbox qbx_management boss menu gang menu replacement jobs ranks society money wash',
    tagline: 'A drop-in qbx_management replacement: boss and gang tablet for employees, ranks, society money and money washing on Qbox.',
    videos: [{ title: 'FwB Management showcase (ESX, QBCore, Qbox)', youtubeId: 'mvuVCI2lAQI' }]
  },
  {
    slug: 'fraud-v1',
    name: 'Fraud System v1',
    repo: 'fs_fraud_v1',
    category: 'scripts',
    family: 'fraud',
    familyLabel: 'Fraud',
    audited: true,
    seoKeywords: 'FiveM fraud script v1 ESX QBCore'
  },
  {
    slug: 'fraud-v2',
    name: 'Fraud System v2',
    repo: 'fs_fraud',
    category: 'scripts',
    family: 'fraud',
    familyLabel: 'Fraud',
    audited: true,
    seoKeywords: 'FiveM fraud script v2 ESX QBCore Qbox'
  },
  {
    slug: 'fwb-hud',
    name: 'HUD',
    repo: 'fwb_hud',
    category: 'scripts',
    seoKeywords: 'FiveM HUD speedometer customizable themes minimap stress seatbelt ESX QBCore Qbox Standalone',
    tagline: 'Customizable FiveM HUD & speedometer with 12 themes and an in-game admin panel.'
  },
  {
    slug: 'appearance',
    name: 'Appearance',
    repo: 'fwb_appearance',
    category: 'scripts',
    seoKeywords: 'FiveM appearance clothing shop character creator barber tattoo wardrobe ESX QBCore Qbox illenium replacement'
  },
  {
    slug: 'multicharacter',
    name: 'Multicharacter',
    repo: 'fwb_multicharacter',
    category: 'scripts',
    seoKeywords: 'FiveM multicharacter character select spawn selector map ESX QBCore Qbox esx_multicharacter qb-multicharacter replacement',
    tagline: 'Character select with scene peds, registration and a GTA map spawn picker with homes, set up in game for ESX, QBCore and Qbox.'
  },
  {
    slug: 'gun-jamming',
    name: 'Gun Jamming',
    repo: 'fwb_gunjamming',
    category: 'scripts',
    audited: true,
    seoKeywords: 'FiveM gun jamming script'
  },
  {
    slug: 'icebox',
    name: 'Icebox',
    repo: 'fs_icebox',
    category: 'scripts',
    family: 'icebox',
    familyLabel: 'Icebox',
    audited: true,
    seoKeywords: 'FiveM icebox jewelry script'
  },
  {
    slug: 'clothing-as-item',
    name: 'Clothing As Item',
    repo: 'fs_clothingitem',
    category: 'scripts',
    family: 'icebox',
    familyLabel: 'Icebox',
    audited: true,
    seoKeywords: 'FiveM clothing as item jewelry wardrobe script'
  },
  {
    slug: 'lashes-saloon',
    name: 'Lashes Saloon',
    repo: 'fs_lashessaloon',
    category: 'scripts',
    audited: true,
    seoKeywords: 'FiveM lashes saloon script'
  },
  {
    slug: 'loading-screen',
    name: 'Loading Screen',
    repo: 'fs_loadingscreen',
    category: 'scripts',
    audited: true,
    seoKeywords: 'FiveM loading screen FWB Studio'
  },
  {
    slug: 'nails-saloon',
    name: 'Nails Saloon',
    repo: 'fs_nailssaloon',
    category: 'scripts',
    audited: true,
    seoKeywords: 'FiveM nails saloon script ESX QBCore'
  },
  {
    slug: 'npc-medic',
    name: 'NPC Medic',
    repo: 'fwb_npcmedic',
    category: 'scripts',
    seoKeywords: 'FiveM NPC medic script ESX QBCore Qbox',
    audited: true
  },
  {
    slug: 'notify',
    name: 'Notify',
    repo: 'fs_notify',
    category: 'scripts',
    seoKeywords: 'FiveM notification system custom notify ESX QBCore Qbox',
    audited: true
  },
  {
    slug: 'outfitbag',
    name: 'Outfit Bag',
    repo: 'fs_outfitbag',
    category: 'scripts',
    seoKeywords: 'FiveM outfit bag portable wardrobe clothing script ESX QBCore Qbox',
    audited: true
  },
  {
    slug: 'pizza-shop',
    name: 'Pizza Shop',
    repo: 'fs_pizzashop',
    category: 'scripts',
    seoKeywords: 'FiveM pizza shop job script',
    audited: true
  },
  {
    slug: 'items-placeables',
    name: 'Items Placeables',
    repo: 'fwb_placeables',
    category: 'scripts',
    seoKeywords: 'FiveM placeable items place throw kick props weapons money drop cash car trunk ox_inventory script ESX QBCore Qbox',
    audited: true
  },
  {
    slug: 'portable-parking',
    name: 'Portable Parking',
    repo: 'fs_portableparking',
    category: 'scripts',
    seoKeywords: 'FiveM portable parking garage anywhere impound script ESX QBCore Qbox',
    audited: true
  },
  {
    slug: 'safezone-creator',
    name: 'Safezone Creator',
    repo: 'fs_safezonecreator',
    category: 'scripts',
    seoKeywords: 'FiveM safezone creator in-game zone editor script ESX QBCore Qbox',
    audited: true
  },
  {
    slug: 'shoes-robbery',
    name: 'Shoes Robbery',
    repo: 'fs_shoesrobbery',
    category: 'scripts',
    seoKeywords: 'FiveM shoes robbery sneaker store heist script ESX QBCore Qbox',
    audited: true
  },
  {
    slug: 'skitz-shoes-store',
    name: 'Skitz Shoes Store',
    repo: 'fs_skitz',
    category: 'scripts',
    seoKeywords: 'FiveM Skitz shoes store sneaker crafting business script ESX QBCore Qbox',
    audited: true
  },
  {
    slug: 'starter-pack',
    name: 'Starter Pack & Daily Rewards',
    repo: 'fwb_starterpack',
    category: 'scripts',
    seoKeywords: 'FiveM starter pack new player welcome screen city tour daily rewards login rewards streak VIP rewards ESX QBCore Qbox',
    tagline: 'Welcome new players with a city tour, a welcome screen and a starter pack, then bring them back with daily rewards.'
  },
  {
    slug: 'switch',
    name: 'Switch',
    repo: 'fs_switch',
    category: 'scripts',
    seoKeywords: 'FiveM weapon switch glock full auto script ESX QBCore Qbox',
    audited: true
  },
  {
    slug: 'tranquilizer',
    name: 'Tranquilizer',
    repo: 'fs_tranquilizer',
    category: 'scripts',
    seoKeywords: 'FiveM hospital script EMS ambulance medical script ESX QBCore Qbox',
    audited: true
  },
  {
    slug: 'trap-phone-v1',
    name: 'Trap Phone v1',
    repo: 'fs_trapphone_v1',
    category: 'scripts',
    family: 'trap-phone',
    familyLabel: 'Trap Phone',
    seoKeywords: 'FiveM trap phone v1 drug script'
  },
  {
    slug: 'trap-phone-v2',
    name: 'Trap Phone v2',
    repo: 'fs_trapphone_v2',
    category: 'scripts',
    family: 'trap-phone',
    familyLabel: 'Trap Phone',
    seoKeywords: 'FiveM trap phone v2 burner phone drug dealing corner selling trap house ESX QBCore Qbox',
    audited: true
  },
  {
    slug: 'vehicle-keys',
    name: 'Vehicle Keys',
    repo: 'fwb_vehiclekeys',
    category: 'scripts',
    seoKeywords: 'FiveM vehicle keys car keys key fob lockpick hotwire carjacking GPS tracker locksmith ESX QBCore Qbox',
    tagline: 'Car keys, a key fob, lockpicks, hotwiring, carjacking, GPS trackers and locksmiths, all set up in game.'
  },

  {
    slug: 'vip-shop',
    name: 'VIP Shop & Royal Pass',
    repo: 'fwb_vipshop',
    category: 'scripts',
    seoKeywords: 'FiveM VIP shop donator shop Tebex coins battle pass royal pass season daily drops Discord roles ESX QBCore Qbox',
    tagline: 'An in-game donator shop with Tebex packages, VIP Coins, daily drops, a stash and a Royal Pass with two paid passes.'
  },
  {
    slug: 'weave-wear',
    name: 'Wig Craft & Sell',
    repo: 'fs_weavewear',
    category: 'scripts',
    seoKeywords: 'FiveM wigs craft and sell weave wear salon hair business script ESX QBCore Qbox',
    audited: true
  },
  {
    slug: 'white-widow',
    name: 'White Widow',
    repo: 'fs_whitewidow',
    category: 'scripts',
    family: 'white-widow',
    familyLabel: 'White Widow',
    seoKeywords: 'FiveM White Widow weed shop dispensary farming script ESX QBCore Qbox',
    audited: true
  },
  {
    slug: 'smoking',
    name: 'Smoking',
    repo: 'fs_smoking',
    category: 'scripts',
    family: 'white-widow',
    familyLabel: 'White Widow',
    seoKeywords: 'FiveM smoking weed joints vape script ESX QBCore Qbox',
    audited: true
  },
  {
    slug: 'wigs-bundle',
    name: 'WigsBundle Business',
    repo: 'fs_wigsbundles',
    category: 'scripts',
    seoKeywords: 'FiveM wigs bundle salon business enterprise script ESX QBCore Qbox',
    audited: true
  },
  {
    slug: 'automatic-pistol-pack',
    name: 'Automatic Pistol Pack',
    repo: 'fs_weapons_gangautopistol_v1',
    category: 'weapons',
    seoKeywords: 'FiveM automatic pistol weapon pack install'
  },
  {
    slug: 'weapon-pack-v1',
    name: 'Weapon Pack v1',
    repo: 'fs_weapons_v1',
    category: 'weapons',
    seoKeywords: 'FiveM weapon pack v1 install ESX QBCore'
  }
]

export function applyTebexMedia(entry: ResourceEntry): ResourceEntry {
  const media = TEBEX_MEDIA[entry.slug]
  if (!media) return entry
  return {
    ...entry,
    tebexUrl: tebexPackageUrl(media.packageId),
    videos: media.videos,
    tagline: media.tagline ?? entry.tagline
  }
}

/** Catalog entries merged with Tebex purchase URLs + preview videos */
export const RESOURCES_PUBLISHED = RESOURCES.map(applyTebexMedia)

function getPages(resource: ResourceEntry): ResourcePages {
  return (
    RESOURCE_PAGES[resource.slug] ??
    resource.pages ?? {
      configuration: resource.category === 'scripts',
      commonErrors: resource.category === 'scripts' && resource.slug !== 'notify',
      questions: resource.slug === 'notify'
    }
  )
}

/** A to Z. Versions (Fraud v1 / v2) sort under their family, entries with the same `sortAs` stay together; inside a group the order below counts. */
function sortByName(list: ResourceEntry[]): ResourceEntry[] {
  const compare = (a: string, b: string) => a.localeCompare(b, 'en', { sensitivity: 'base', numeric: true })
  const key = (r: ResourceEntry) => r.sortAs ?? (r.family && r.familyLabel) ?? r.name
  return [...list].sort((a, b) => compare(key(a) || a.name, key(b) || b.name))
}

export function buildScriptsSidebar() {
  const scripts = sortByName(RESOURCES_PUBLISHED.filter((r) => r.category === 'scripts'))
  return buildScriptSidebarItems(scripts)
}

export function buildWeaponsSidebar() {
  const weapons = sortByName(RESOURCES_PUBLISHED.filter((r) => r.category === 'weapons'))
  return weapons.map((r) => buildResourceGroup(r))
}

export function buildDependenciesSidebar() {
  const deps = RESOURCES_PUBLISHED.filter((r) => r.category === 'dependencies')
  return deps.map((r) => buildResourceGroup(r))
}

/** Flat sidebar: Get Started + Dependencies (Bridge, Interact), then Scripts/Weapons section headings + products */
export function buildDocsSidebar(): SidebarItem[] {
  return [
    {
      text: '🚀 Get Started',
      collapsed: false,
      items: [
        { text: 'Docs Home', link: '/' },
        { text: 'Install FWB Scripts', link: '/install-fwb-scripts' },
        { text: 'Basic Server Knowledge', link: '/basic-server-knowledge' }
      ]
    },
    {
      text: '🧱 Dependencies',
      collapsed: false,
      items: [
        {
          text: 'Bridge',
          collapsed: true,
          items: [
            { text: 'Overview', link: '/bridge/' },
            { text: 'Supported', link: '/bridge/supported' },
            {
              text: 'Script Overrides',
              collapsed: true,
              items: [
                { text: 'Overview', link: '/bridge/script-overrides' },
                { text: 'Client', link: '/bridge/overrides/client' },
                { text: 'Server', link: '/bridge/overrides/server' }
              ]
            },
            {
              text: 'Configuration',
              collapsed: true,
              items: [
                { text: 'Overview', link: '/bridge/configuration/' },
                { text: 'Shared Config', link: '/bridge/configuration/shared-config' },
                { text: 'Client Config', link: '/bridge/configuration/client-config' },
                { text: 'Server Config', link: '/bridge/configuration/server-config' }
              ]
            }
          ]
        },
        ...buildDependenciesSidebar()
      ]
    },
    {
      text: '🧩 Scripts',
      collapsed: false,
      items: buildScriptsSidebar()
    },
    {
      text: '⚔️ Weapons',
      collapsed: false,
      items: buildWeaponsSidebar()
    }
  ]
}

type SidebarItem =
  | { text: string; link: string; collapsed?: boolean; items?: SidebarItem[] }
  | { text: string; collapsed: boolean; items: SidebarItem[] }

/** Versioned families (Fraud, Trap Phone) nest under a parent; others show pages directly */
function buildScriptSidebarItems(scripts: ResourceEntry[]): SidebarItem[] {
  const items: SidebarItem[] = []
  let i = 0

  while (i < scripts.length) {
    const current = scripts[i]

    if (current.family && current.familyLabel) {
      const familyKey = current.family
      const familyLabel = current.familyLabel
      const members: SidebarItem[] = []

      while (i < scripts.length && scripts[i].family === familyKey) {
        members.push(buildResourceGroup(scripts[i]))
        i++
      }

      items.push({
        text: familyLabel,
        collapsed: true,
        items: members
      })
    } else {
      items.push(buildResourceGroup(current))
      i++
    }
  }

  return items
}

function buildResourceGroup(resource: ResourceEntry): SidebarItem {
  const base = `/resources/${resource.slug}`
  const pages = getPages(resource)
  const installation: SidebarItem = { text: 'Installation', link: `${base}/installation` }
  if (pages.installGuides?.length) {
    installation.collapsed = false
    installation.items = pages.installGuides.map((g) => ({ text: g.text, link: `${base}/${g.slug}` }))
  }
  const items: SidebarItem[] = [
    { text: 'Preview', link: `${base}/` },
    { text: 'Overview', link: `${base}/overview` },
    installation
  ]

  for (const guide of pages.guides ?? []) {
    items.push({ text: guide.text, link: `${base}/${guide.slug}` })
  }

  if (pages.demo) {
    items.push({ text: 'Minigame Demo', link: `${base}/demo` })
  }

  if (pages.configuration) {
    items.push({ text: 'Configuration', link: `${base}/configuration` })
  }

  if (pages.commands) {
    items.push({ text: 'Commands', link: `${base}/commands` })
  }

  if (pages.specialFeature) {
    items.push({ text: 'Special Feature', link: `${base}/special-feature` })
  }

  if (pages.exports?.client || pages.exports?.server) {
    const exportItems: SidebarItem[] = []
    if (pages.exports.client) exportItems.push({ text: 'Client', link: `${base}/exports/client` })
    if (pages.exports.server) exportItems.push({ text: 'Server', link: `${base}/exports/server` })
    if (exportItems.length === 1) {
      items.push({ text: 'Exports', link: exportItems[0].link })
    } else {
      items.push({ text: 'Exports', collapsed: true, items: exportItems })
    }
  }

  if (pages.frameworkIntegration?.esx || pages.frameworkIntegration?.qbcore || pages.frameworkIntegration?.qbox) {
    const fwItems: SidebarItem[] = []
    if (pages.frameworkIntegration.esx) fwItems.push({ text: 'ESX', link: `${base}/framework-integration/esx` })
    if (pages.frameworkIntegration.qbcore) fwItems.push({ text: 'QBCore', link: `${base}/framework-integration/qbcore` })
    if (pages.frameworkIntegration.qbox) fwItems.push({ text: 'Qbox', link: `${base}/framework-integration/qbox` })
    items.push({ text: 'Framework Integration', collapsed: true, items: fwItems })
  }

  if (pages.editableFiles?.client || pages.editableFiles?.server) {
    const editItems: SidebarItem[] = []
    if (pages.editableFiles.client) editItems.push({ text: 'Client', link: `${base}/editable-files/client` })
    if (pages.editableFiles.server) editItems.push({ text: 'Server', link: `${base}/editable-files/server` })
    if (editItems.length === 1) {
      items.push({ text: 'Editable Files', link: editItems[0].link })
    } else {
      items.push({ text: 'Editable Files', collapsed: true, items: editItems })
    }
  }

  if (pages.functions?.client || pages.functions?.server) {
    const fnItems: SidebarItem[] = []
    if (pages.functions.client) fnItems.push({ text: 'Client', link: `${base}/functions/client` })
    if (pages.functions.server) fnItems.push({ text: 'Server', link: `${base}/functions/server` })
    if (fnItems.length === 1) {
      items.push({ text: 'Functions', link: fnItems[0].link })
    } else {
      items.push({ text: 'Functions', collapsed: true, items: fnItems })
    }
  }

  if (pages.integrations) {
    items.push({ text: 'Integrations', link: `${base}/integrations` })
  }

  if (pages.commonErrors) {
    items.push({ text: 'Common Errors', link: `${base}/common-errors` })
  }

  if (pages.questions) {
    items.push({ text: 'Questions', link: `${base}/questions` })
  }

  return {
    text: resource.name,
    collapsed: true,
    items
  }
}
