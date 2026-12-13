import { setSeed } from './random.js';
import { SPECIES } from './config.js';

export function applyShotStaging(world) {
  const params = new URLSearchParams(window.location.search);
  const shot = params.get('shot');
  const seedParam = params.get('seed');

  if (seedParam) {
    setSeed(parseInt(seedParam, 10) || 1337);
  }

  if (!shot) return;

  if (shot === 'cover') {
    world.ledger = [
      { species: 'Sunken Pike', kg: 8.5, price: 52, rarity: 3, timestamp: 'NOON 11:20' },
      { species: 'Bellmouth Carp', kg: 9.1, price: 45, rarity: 3, timestamp: 'NOON 10:15' },
      { species: 'Arch Catfish', kg: 5.4, price: 38, rarity: 3, timestamp: 'DAWN 08:45' },
      { species: 'Reed Perch', kg: 1.8, price: 29, rarity: 2, timestamp: 'DAWN 07:10' }
    ];
    world.totalCatches = 7;
    world.dayWorth = 164;
    world.coins = 195;
    world.spot = 2;
    world.timeMinutes = 450; // Dawn 07:30
    world.state = 'fighting';
    const koi = SPECIES.find(s => s.id === 'ember_koi') || SPECIES[0];
    world.fight = {
      distance: 21.4, // plausible 18-25m
      maxDistance: 60,
      stamina: 55,
      maxStamina: 100,
      tension: 65,
      maxTension: 135,
      behavior: 'REST',
      behaviorTimer: 3.0,
      fish: { species: koi, kg: 18.4 },
      perfectHook: true,
      shakeTimer: 0
    };
    world.gear.line = 1;
    world.message = 'RESTING — REEL!';
  } else if (shot === 'spots') {
    world.ledger = [
      { species: 'Midge Trout', kg: 2.2, price: 42, rarity: 2, timestamp: 'DUSK 17:10' },
      { species: 'Arch Catfish', kg: 4.8, price: 39, rarity: 3, timestamp: 'DUSK 16:40' },
      { species: 'Reed Perch', kg: 1.5, price: 32, rarity: 2, timestamp: 'NOON 14:20' },
      { species: 'Copper Dace', kg: 0.8, price: 28, rarity: 1, timestamp: 'NOON 13:15' }
    ];
    world.totalCatches = 6;
    world.dayWorth = 141;
    world.coins = 140;
    world.spot = 3;
    world.timeMinutes = 1020; // Dusk 17:00
    world.state = 'charging';
    world.power = 68;
    world.message = 'Charging cast... Release SPACE/Click';
  } else if (shot === 'shop') {
    world.ledger = [
      { species: 'Sunken Pike', kg: 8.5, price: 52, rarity: 3, timestamp: 'NOON 11:20' },
      { species: 'Bellmouth Carp', kg: 9.1, price: 45, rarity: 3, timestamp: 'NOON 10:15' },
      { species: 'Arch Catfish', kg: 5.4, price: 38, rarity: 3, timestamp: 'DAWN 08:45' },
      { species: 'Reed Perch', kg: 1.8, price: 29, rarity: 2, timestamp: 'DAWN 07:10' }
    ];
    world.totalCatches = 7;
    world.dayWorth = 164;
    world.coins = 220;
    world.spot = 1;
    world.timeMinutes = 720; // Noon 12:00
    world.state = 'waiting';
    world.bobberPos = { x: 580, y: 520 };
    world.nibbleTimer = 0.5;
    world.shopToast = 'NEW: Silksteel Line';
    world.shopToastTimer = 999;
    world.gear.line = 1;
    world.message = 'Nibble... nibble...';
  } else if (shot === 'catch') {
    const salmon = SPECIES.find(s => s.id === 'crown_salmon') || SPECIES[8];
    const price = 98;
    world.ledger = [
      { species: salmon.name, kg: 14.2, price: price, rarity: salmon.rarity, timestamp: 'DAWN 08:10' },
      { species: 'Sunken Pike', kg: 8.5, price: 75, rarity: 3, timestamp: 'DAWN 07:45' },
      { species: 'Bellmouth Carp', kg: 9.1, price: 52, rarity: 3, timestamp: 'DAWN 07:20' },
      { species: 'Reed Perch', kg: 1.8, price: 37, rarity: 2, timestamp: 'DAWN 07:05' }
    ];
    world.totalCatches = 8;
    world.dayWorth = 262; // 98 + 75 + 52 + 37
    world.coins = 293;
    world.spot = 2;
    world.timeMinutes = 520;
    world.state = 'caught';
    world.catchCard = {
      species: salmon.name,
      kg: 14.2,
      price: price,
      rarity: salmon.rarity,
      timestamp: 'DAWN 08:10'
    };
    world.catchCardTimer = 999;
    world.message = `CAUGHT ${salmon.name} (14.2 kg) +${price}c!`;
  }
}
