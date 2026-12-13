export const SPECIES = [
  {
    id: 'dawn_minnow',
    name: 'Dawn Minnow',
    rarity: 1,
    kgMin: 0.1,
    kgMax: 0.4,
    pricePerKg: 25,
    spots: [1],
    times: ['dawn'],
    baits: ['worm', 'midge'],
    strength: 1.0,
    shape: 'small',
    colors: ['#a2d2ff', '#bde0fe', '#ffafcc'],
    pattern: 'speckles'
  },
  {
    id: 'copper_dace',
    name: 'Copper Dace',
    rarity: 1,
    kgMin: 0.3,
    kgMax: 1.2,
    pricePerKg: 18,
    spots: [1, 2],
    times: ['dawn', 'noon'],
    baits: ['worm', 'midge'],
    strength: 1.2,
    shape: 'streamlined',
    colors: ['#e09f3e', '#9e2a2b', '#335c67'],
    pattern: 'stripes'
  },
  {
    id: 'reed_perch',
    name: 'Reed Perch',
    rarity: 2,
    kgMin: 0.5,
    kgMax: 2.0,
    pricePerKg: 22,
    spots: [1, 2],
    times: ['dawn', 'noon', 'dusk'],
    baits: ['worm', 'midge'],
    strength: 1.5,
    shape: 'round',
    colors: ['#588157', '#a3b18a', '#3a5a40'],
    pattern: 'stripes'
  },
  {
    id: 'midge_trout',
    name: 'Midge Trout',
    rarity: 2,
    kgMin: 0.8,
    kgMax: 3.5,
    pricePerKg: 28,
    spots: [1, 2],
    times: ['dawn', 'dusk'],
    baits: ['midge', 'spoon'],
    strength: 1.8,
    shape: 'torpedo',
    colors: ['#dda15e', '#bc6c25', '#283618'],
    pattern: 'spots'
  },
  {
    id: 'arch_catfish',
    name: 'Arch Catfish',
    rarity: 3,
    kgMin: 2.0,
    kgMax: 8.0,
    pricePerKg: 32,
    spots: [2],
    times: ['noon', 'dusk'],
    baits: ['worm', 'spoon'],
    strength: 2.3,
    shape: 'catfish',
    colors: ['#6c757d', '#adb5bd', '#343a40'],
    pattern: 'saddle'
  },
  {
    id: 'sunken_pike',
    name: 'Sunken Pike',
    rarity: 3,
    kgMin: 3.0,
    kgMax: 12.0,
    pricePerKg: 38,
    spots: [2, 3],
    times: ['dawn', 'noon'],
    baits: ['midge', 'spoon'],
    strength: 2.7,
    shape: 'pike',
    colors: ['#38b000', '#007200', '#1b4332'],
    pattern: 'stripes'
  },
  {
    id: 'bellmouth_carp',
    name: 'Bellmouth Carp',
    rarity: 3,
    kgMin: 4.0,
    kgMax: 15.0,
    pricePerKg: 42,
    spots: [2, 3],
    times: ['noon', 'dusk'],
    baits: ['worm', 'midge'],
    strength: 3.0,
    shape: 'deep',
    colors: ['#d4a373', '#faedcd', '#ccd5ae'],
    pattern: 'scales'
  },
  {
    id: 'gloam_cod',
    name: 'Gloam Cod',
    rarity: 4,
    kgMin: 5.0,
    kgMax: 18.0,
    pricePerKg: 55,
    spots: [3],
    times: ['dusk', 'dawn'],
    baits: ['midge', 'spoon'],
    strength: 3.5,
    shape: 'cod',
    colors: ['#4d908e', '#277da1', '#f9844a'],
    pattern: 'speckles'
  },
  {
    id: 'crown_salmon',
    name: 'Crown Salmon',
    rarity: 4,
    kgMin: 6.0,
    kgMax: 22.0,
    pricePerKg: 65,
    spots: [2, 3],
    times: ['dawn'],
    baits: ['spoon'],
    strength: 4.0,
    shape: 'torpedo',
    colors: ['#f3722c', '#f8961e', '#f94144'],
    pattern: 'sheen'
  },
  {
    id: 'ember_koi',
    name: 'Ember Koi',
    rarity: 5,
    kgMin: 8.0,
    kgMax: 28.0,
    pricePerKg: 95,
    spots: [3],
    times: ['dawn', 'dusk'],
    baits: ['spoon'],
    strength: 4.8,
    shape: 'koi',
    colors: ['#f94144', '#f3722c', '#f9c74f'],
    pattern: 'saddle'
  },
  {
    id: 'glass_eel',
    name: 'Glass Eel',
    rarity: 4,
    kgMin: 1.5,
    kgMax: 6.0,
    pricePerKg: 60,
    spots: [3],
    times: ['dusk'],
    baits: ['midge', 'worm'],
    strength: 3.2,
    shape: 'eel',
    colors: ['#eaf4f4', '#cce3de', '#a4c3b2'],
    pattern: 'sheen'
  },
  {
    id: 'saltbell_sturgeon',
    name: 'Saltbell Sturgeon',
    rarity: 5,
    kgMin: 15.0,
    kgMax: 55.0,
    pricePerKg: 130,
    spots: [3],
    times: ['noon', 'dusk'],
    baits: ['spoon'],
    strength: 5.5,
    shape: 'sturgeon',
    colors: ['#334155', '#64748b', '#94a3b8'],
    pattern: 'saddle'
  }
];

export const GEAR = {
  rods: [
    { id: 0, name: 'Twig Rod', price: 0, castBonus: 0, tensionBonus: 0, hint: 'Key Q' },
    { id: 1, name: 'Willow Rod', price: 60, castBonus: 15, tensionBonus: 0.15, hint: 'Key Q (60c)' },
    { id: 2, name: 'Saltbell Rod', price: 180, castBonus: 30, tensionBonus: 0.3, hint: 'Key Q (180c)' }
  ],
  lines: [
    { id: 0, name: 'Twine Line', price: 0, maxTension: 100, hint: 'Key W' },
    { id: 1, name: 'Braided Line', price: 50, maxTension: 140, hint: 'Key W (50c)' },
    { id: 2, name: 'Silksteel Line', price: 150, maxTension: 190, hint: 'Key W (150c)' }
  ],
  lures: [
    { id: 0, name: 'Plain Hook', price: 0, rareBonus: 1.0, biteSpeed: 1.0, hint: 'Key E' },
    { id: 1, name: 'Feather Jig', price: 45, rareBonus: 1.3, biteSpeed: 1.3, hint: 'Key E (45c)' },
    { id: 2, name: 'Prism Spoon', price: 140, rareBonus: 1.7, biteSpeed: 1.6, hint: 'Key E (140c)' }
  ]
};

export const SPOTS = {
  1: { id: 1, name: 'Reed Shallows', depth: '1.8m', sweetMin: 35, sweetMax: 65, baseChance: 0.9, description: 'Calm shallows with lily pads' },
  2: { id: 2, name: 'Sunken Arch', depth: '4.5m', sweetMin: 50, sweetMax: 80, baseChance: 0.8, description: 'Ruined stone arch structure' },
  3: { id: 3, name: 'Bell Deep', depth: '9.2m', sweetMin: 70, sweetMax: 95, baseChance: 0.7, description: 'Abyssal water near the submerged bell' }
};

export const BAITS = [
  { id: 'worm', name: 'Worm', desc: 'Attracts bottom feeders & small fish' },
  { id: 'midge', name: 'Glow Midge', desc: 'Attracts mid-water & active fish' },
  { id: 'spoon', name: 'Brass Spoon', desc: 'Attracts aggressive & rare predators' }
];
