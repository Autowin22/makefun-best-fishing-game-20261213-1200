import { toggleMute } from './audio.js';

export function setupInput(world) {
  let spaceDown = false;

  window.addEventListener('keydown', (e) => {
    // Prevent spacebar scrolling
    if (e.code === 'Space') {
      e.preventDefault();
    }

    if (e.code === 'KeyP') {
      world.paused = !world.paused;
      return;
    }

    if (e.code === 'KeyM') {
      toggleMute();
      return;
    }

    if (e.code === 'KeyH' || e.code === 'Escape') {
      world.helpOpen = !world.helpOpen;
      return;
    }

    if (world.paused || world.helpOpen) return;

    if (e.code === 'KeyR') {
      world.restartRun();
      return;
    }

    if (e.code === 'KeyN' && world.state === 'summary') {
      world.startNewDay();
      return;
    }

    if (e.code === 'Digit1') world.setSpot(1);
    if (e.code === 'Digit2') world.setSpot(2);
    if (e.code === 'Digit3') world.setSpot(3);
    if (e.code === 'KeyB') world.cycleBait();

    if (e.code === 'KeyQ') world.buyUpgrade('rod');
    if (e.code === 'KeyW') world.buyUpgrade('line');
    if (e.code === 'KeyE') world.buyUpgrade('lure');

    if (e.code === 'Space') {
      if (world.state === 'idle') {
        world.startCharging();
        spaceDown = true;
      } else if (world.state === 'waiting' || world.state === 'biting') {
        world.hookFish();
      } else if (world.state === 'fighting') {
        world.isReeling = true;
      } else if (world.state === 'caught') {
        world.state = 'idle';
      }
    }
  });

  window.addEventListener('keyup', (e) => {
    if (e.code === 'Space') {
      spaceDown = false;
      if (world.state === 'charging') {
        world.releaseCast();
      } else if (world.state === 'fighting') {
        world.isReeling = false;
      }
    }
  });

  const canvas = document.getElementById('gameCanvas');
  if (canvas) {
    canvas.addEventListener('mousedown', (e) => {
      if (world.paused || world.helpOpen) return;
      if (world.state === 'idle') {
        world.startCharging();
      } else if (world.state === 'waiting' || world.state === 'biting') {
        world.hookFish();
      } else if (world.state === 'fighting') {
        world.isReeling = true;
      } else if (world.state === 'caught') {
        world.state = 'idle';
      } else if (world.state === 'summary') {
        world.startNewDay();
      }
    });

    canvas.addEventListener('mouseup', (e) => {
      if (world.state === 'charging') {
        world.releaseCast();
      } else if (world.state === 'fighting') {
        world.isReeling = false;
      }
    });
  }
}
