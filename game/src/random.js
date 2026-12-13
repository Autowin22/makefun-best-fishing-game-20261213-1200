let currentSeed = 1337;

export function setSeed(seed) {
  currentSeed = seed >>> 0;
}

export function getSeed() {
  return currentSeed;
}

// Mulberry32 seeded RNG generator
export function random() {
  let t = currentSeed += 0x6D2B79F5;
  t = Math.imul(t ^ t >>> 15, t | 1);
  t ^= t + Math.imul(t ^ t >>> 7, t | 61);
  return ((t ^ t >>> 14) >>> 0) / 4294967296;
}

export function randomRange(min, max) {
  return min + random() * (max - min);
}

export function randomInt(min, max) {
  return Math.floor(randomRange(min, max + 1));
}

export function choice(arr) {
  if (!arr || arr.length === 0) return null;
  return arr[Math.floor(random() * arr.length)];
}

export function weightedChoice(items, weightFn) {
  const weights = items.map(weightFn);
  const totalWeight = weights.reduce((a, b) => a + b, 0);
  if (totalWeight <= 0) return items[0];
  let r = random() * totalWeight;
  for (let i = 0; i < items.length; i++) {
    if (r < weights[i]) return items[i];
    r -= weights[i];
  }
  return items[items.length - 1];
}
