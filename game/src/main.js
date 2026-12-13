import { World } from './world.js';
import { render } from './render.js';
import { setupInput } from './input.js';
import { applyShotStaging } from './shots.js';

window.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('gameCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  const world = new World();
  applyShotStaging(world);
  setupInput(world);

  const params = new URLSearchParams(window.location.search);
  const isShotMode = params.has('shot');

  let lastTime = performance.now();

  function gameLoop(now) {
    const dt = Math.min(0.1, (now - lastTime) / 1000);
    lastTime = now;

    if (!world.paused && !isShotMode) {
      world.update(dt);
    }
    render(ctx, world);

    requestAnimationFrame(gameLoop);
  }

  requestAnimationFrame(gameLoop);
});
