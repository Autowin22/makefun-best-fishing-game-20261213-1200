import { SPECIES, GEAR, SPOTS, BAITS } from './config.js';
import { random, randomRange, randomInt, weightedChoice, choice } from './random.js';
import { playCast, playPlop, playTick, playBite, playReelClick, playSplash, playSnap, playCatch, playCoin, playBuy, playError } from './audio.js';

export class World {
  constructor() {
    this.coins = 45;
    this.totalCatches = 0;
    this.dayWorth = 0;
    this.ledger = [];
    this.bestFish = null;
    this.gear = { rod: 0, line: 0, lure: 0 };
    this.spot = 1;
    this.baitIndex = 0;
    this.timeMinutes = 640; // 10:40 AM start or customizable
    this.dayNumber = 1;
    this.state = 'idle'; // idle, charging, waiting, biting, fighting, caught, escaped, summary
    this.power = 0;
    this.powerDir = 1;
    this.castDistance = 0;
    this.bobberPos = { x: 300, y: 500 };
    this.sweetZone = { min: 35, max: 65 };
    this.castQuality = 'GOOD';
    this.nibbleTimer = 0;
    this.nibbleCount = 0;
    this.hookWindowTimer = 0;
    this.fight = {
      distance: 50,
      maxDistance: 50,
      stamina: 100,
      maxStamina: 100,
      tension: 15,
      maxTension: 100,
      behavior: 'REST', // REST, RUN, THRASH
      behaviorTimer: 0,
      fish: null,
      perfectHook: false,
      shakeTimer: 0
    };
    this.catchCard = null;
    this.catchCardTimer = 0;
    this.message = 'Hold SPACE or Click to charge cast';
    this.messageTimer = 0;
    this.paused = false;
    this.helpOpen = false;
    this.shopToast = '';
    this.shopToastTimer = 0;
    this.t = 0;
    this.ambientFish = [];
    this.initAmbientFish();
  }

  initAmbientFish() {
    this.ambientFish = [];
    for (let i = 0; i < 6; i++) {
      this.ambientFish.push({
        x: randomRange(50, 900),
        y: randomRange(480, 680),
        speed: randomRange(0.5, 1.5),
        dir: random() > 0.5 ? 1 : -1,
        size: randomRange(20, 50)
      });
    }
  }

  getTimePhase() {
    if (this.timeMinutes < 540) return 'dawn'; // before 09:00
    if (this.timeMinutes < 960) return 'noon'; // 09:00 - 16:00
    return 'dusk'; // 16:00+
  }

  getTimeString() {
    const h = Math.floor(this.timeMinutes / 60);
    const m = Math.floor(this.timeMinutes % 60);
    const hh = String(h).padStart(2, '0');
    const mm = String(m).padStart(2, '0');
    const phase = this.getTimePhase().toUpperCase();
    return `${phase} ${hh}:${mm}`;
  }

  advanceTime(minutes) {
    this.timeMinutes += minutes;
    if (this.timeMinutes >= 1180) { // 19:40 end of day
      this.timeMinutes = 1180;
      this.openSummary();
    }
  }

  openSummary() {
    this.state = 'summary';
    this.message = 'Day ended. Press N for a new day.';
  }

  startNewDay() {
    this.dayNumber++;
    this.timeMinutes = 400; // 06:40 dawn
    this.dayWorth = 0;
    this.state = 'idle';
    this.message = 'New day begins! Cast your line.';
  }

  restartRun() {
    this.coins = 45;
    this.totalCatches = 0;
    this.dayWorth = 0;
    this.ledger = [];
    this.bestFish = null;
    this.gear = { rod: 0, line: 0, lure: 0 };
    this.spot = 1;
    this.baitIndex = 0;
    this.timeMinutes = 400;
    this.dayNumber = 1;
    this.state = 'idle';
    this.message = 'Run restarted. Hold SPACE to cast.';
  }

  setSpot(spotId) {
    if (this.state !== 'idle') return;
    if (SPOTS[spotId]) {
      this.spot = spotId;
      const sp = SPOTS[spotId];
      this.sweetZone = { min: sp.sweetMin, max: sp.sweetMax };
      this.message = `Moved to ${sp.name} (${sp.depth})`;
    }
  }

  cycleBait() {
    if (this.state !== 'idle') return;
    this.baitIndex = (this.baitIndex + 1) % BAITS.length;
    this.message = `Bait switched to ${BAITS[this.baitIndex].name}`;
  }

  buyUpgrade(category) {
    let currentTier = this.gear[category];
    let tiers = GEAR[category];
    if (currentTier >= tiers.length - 1) {
      this.showShopToast('MAX TIER REACHED');
      playError();
      return;
    }
    const nextTier = tiers[currentTier + 1];
    if (this.coins >= nextTier.price) {
      this.coins -= nextTier.price;
      this.gear[category]++;
      this.showShopToast(`Upgraded to ${nextTier.name}!`);
      playBuy();
      playCoin();
    } else {
      this.showShopToast(`Need ${nextTier.price} coins!`);
      playError();
    }
  }

  showShopToast(text) {
    this.shopToast = text;
    this.shopToastTimer = 2.5;
  }

  startCharging() {
    if (this.state !== 'idle') return;
    this.state = 'charging';
    this.power = 10;
    this.powerDir = 1;
    this.message = 'Charging cast... Release SPACE/Click';
  }

  releaseCast() {
    if (this.state !== 'charging') return;
    this.state = 'waiting';
    playCast();

    const rodConfig = GEAR.rods[this.gear.rod];
    const bonus = rodConfig.castBonus;
    this.castDistance = Math.min(100, Math.max(10, this.power + bonus * 0.5));

    // Determine cast quality based on sweet zone
    const sp = SPOTS[this.spot];
    if (this.castDistance >= sp.sweetMin && this.castDistance <= sp.sweetMax) {
      this.castQuality = 'PERFECT CAST!';
    } else if (Math.abs(this.castDistance - (sp.sweetMin + sp.sweetMax) / 2) < 25) {
      this.castQuality = 'GOOD CAST';
    } else {
      this.castQuality = 'FAIR CAST';
    }

    this.nibbleTimer = randomRange(1.5, 3.0);
    this.nibbleCount = 0;
    this.message = `${this.castQuality} — Waiting for bite...`;

    // Bobber landing x based on distance (distance 0..100 maps to x 350..850)
    this.bobberPos.x = 250 + (this.castDistance / 100) * 600;
    this.bobberPos.y = 480 + (this.spot * 35) + randomRange(-10, 10);
    setTimeout(() => playPlop(), 300);
  }

  hookFish() {
    if (this.state === 'waiting' || this.state === 'biting') {
      if (this.state === 'biting') {
        // Successful hook!
        playBite();
        this.startFight(true);
      } else {
        // Too early! Scared fish
        playError();
        this.message = 'Too early! Fish scared away.';
        this.state = 'idle';
      }
    } else if (this.state === 'fighting') {
      // Reeling handled in update / hold
    }
  }

  startFight(perfect) {
    this.state = 'fighting';
    const sp = SPOTS[this.spot];
    const lureConfig = GEAR.lures[this.gear.lure];

    // Pick species matching spot, time, bait
    const timePhase = this.getTimePhase();
    const currentBait = BAITS[this.baitIndex].id;

    let candidateSpecies = SPECIES.filter(s =>
      s.spots.includes(this.spot) &&
      s.times.includes(timePhase) &&
      s.baits.includes(currentBait)
    );

    if (candidateSpecies.length === 0) {
      candidateSpecies = SPECIES.filter(s => s.spots.includes(this.spot));
    }
    if (candidateSpecies.length === 0) {
      candidateSpecies = SPECIES;
    }

    const chosenSpecies = weightedChoice(candidateSpecies, s => s.rarity * lureConfig.rareBonus);
    const kg = Number(randomRange(chosenSpecies.kgMin, chosenSpecies.kgMax).toFixed(1));

    const lineConfig = GEAR.lines[this.gear.line];
    const maxTension = lineConfig.maxTension;

    this.fight = {
      distance: this.castDistance,
      maxDistance: this.castDistance,
      stamina: 100,
      maxStamina: 100,
      tension: 20,
      maxTension: maxTension,
      behavior: 'REST',
      behaviorTimer: randomRange(2.0, 3.5),
      fish: { species: chosenSpecies, kg },
      perfectHook: perfect,
      shakeTimer: 0
    };

    if (perfect) {
      this.fight.stamina -= 20;
    }

    playSplash();
    this.message = 'FIGHT! RESTING — REEL!';
  }

  update(dt) {
    this.t += dt;

    if (this.shopToastTimer > 0) {
      this.shopToastTimer -= dt;
      if (this.shopToastTimer <= 0) this.shopToastTimer = 0;
    }

    // Ambient fish movement
    this.ambientFish.forEach(f => {
      f.x += f.speed * f.dir * dt * 20;
      if (f.x < 50 || f.x > 920) f.dir *= -1;
    });

    if (this.state === 'charging') {
      this.power += this.powerDir * dt * 120;
      if (this.power >= 100) {
        this.power = 100;
        this.powerDir = -1;
      } else if (this.power <= 10) {
        this.power = 10;
        this.powerDir = 1;
      }
    } else if (this.state === 'waiting') {
      this.nibbleTimer -= dt;
      if (this.nibbleTimer <= 0) {
        this.nibbleCount++;
        playTick();
        if (this.nibbleCount >= randomInt(1, 3)) {
          this.state = 'biting';
          this.nibbleTimer = 1.4; // hook window
          this.message = 'BITE! PRESS SPACE OR CLICK NOW!';
          playBite();
        } else {
          this.nibbleTimer = randomRange(1.0, 2.0);
          this.message = 'Nibble... nibble...';
        }
      }
    } else if (this.state === 'biting') {
      this.nibbleTimer -= dt;
      if (this.nibbleTimer <= 0) {
        // Missed bite
        playError();
        this.message = 'Missed the bite! Fish got away.';
        this.state = 'idle';
      }
    } else if (this.state === 'fighting') {
      const f = this.fight;
      f.behaviorTimer -= dt;
      if (f.behaviorTimer <= 0) {
        // Switch behavior: REST, RUN, THRASH
        const rand = random();
        if (f.behavior === 'RUN') {
          f.behavior = rand < 0.6 ? 'REST' : 'THRASH';
          f.behaviorTimer = f.behavior === 'REST' ? randomRange(2.0, 3.5) : randomRange(0.8, 1.4);
        } else if (f.behavior === 'REST') {
          f.behavior = rand < 0.5 ? 'RUN' : 'THRASH';
          f.behaviorTimer = f.behavior === 'RUN' ? randomRange(1.5, 2.5) : randomRange(0.8, 1.2);
        } else {
          // THRASH
          f.behavior = rand < 0.7 ? 'REST' : 'RUN';
          f.behaviorTimer = f.behavior === 'REST' ? randomRange(2.0, 3.0) : randomRange(1.5, 2.2);
        }
      }

      // Update message badge based on behavior
      if (f.behavior === 'RUN') {
        this.message = 'RUNNING — LET GO!';
      } else if (f.behavior === 'REST') {
        this.message = 'RESTING — REEL!';
      } else {
        this.message = 'THRASHING! WATCH TENSION!';
      }

      // Stamina & Distance & Tension logic
      // If reeling (we assume input state checks if space/click is held)
      if (this.isReeling) {
        if (f.behavior === 'REST') {
          f.distance -= dt * 15 * (f.fish.species.strength * 0.5);
          f.stamina -= dt * 18;
          f.tension += dt * 12;
          if (random() < 0.3) playReelClick();
        } else if (f.behavior === 'RUN') {
          f.tension += dt * 50; // danger! line spikes
          f.distance += dt * 10;
        } else {
          // THRASH
          f.tension += dt * 35 + (random() * 20 - 10);
          f.stamina -= dt * 5;
        }
      } else {
        // Not reeling
        if (f.behavior === 'RUN') {
          f.distance += dt * 25 * f.fish.species.strength;
          f.tension -= dt * 15;
          f.stamina += dt * 5; // slight regens in run when slack
        } else if (f.behavior === 'REST') {
          f.tension -= dt * 25;
          f.distance += dt * 3;
        } else {
          // THRASH
          f.tension -= dt * 15;
          f.shakeTimer = 0.2;
        }
      }

      // Rod tension bonus mitigation
      const rodBonus = GEAR.rods[this.gear.rod].tensionBonus;
      f.tension = Math.max(0, f.tension - rodBonus * dt * 10);

      // Snap check
      if (f.tension >= f.maxTension) {
        playSnap();
        this.message = 'LINE SNAPPED! Fish escaped.';
        this.state = 'escaped';
        setTimeout(() => { this.state = 'idle'; }, 2000);
      }

      // Escaped distance check
      if (f.distance >= 110) {
        playError();
        this.message = 'Fish swam away into the deep!';
        this.state = 'escaped';
        setTimeout(() => { this.state = 'idle'; }, 2000);
      }

      // Caught check
      if (f.stamina <= 0 || f.distance <= 1.2) {
        this.completeCatch();
      }
    } else if (this.state === 'caught') {
      this.catchCardTimer -= dt;
      if (this.catchCardTimer <= 0) {
        this.state = 'idle';
      }
    }
  }

  completeCatch() {
    const f = this.fight;
    const species = f.fish.species;
    const kg = f.fish.kg;
    const rarityBonus = species.rarity * 1.5;
    const price = Math.round(kg * species.pricePerKg * rarityBonus * 0.1);

    this.coins += price;
    this.dayWorth += price;
    this.totalCatches++;

    const catchEntry = {
      species: species.name,
      kg,
      price,
      rarity: species.rarity,
      timestamp: this.getTimeString()
    };

    this.ledger.unshift(catchEntry);
    if (this.ledger.length > 20) this.ledger.pop();

    if (!this.bestFish || kg > this.bestFish.kg) {
      this.bestFish = { name: species.name, kg, price, rarity: species.rarity };
    }

    this.catchCard = catchEntry;
    this.catchCardTimer = 2.5;
    this.state = 'caught';
    playCatch();
    playCoin();
    this.advanceTime(35); // each cast/catch advances ~35 min
    this.message = `CAUGHT ${species.name} (${kg} kg) +${price}c!`;
  }
}
