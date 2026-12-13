import { SPECIES, GEAR, SPOTS, BAITS } from './config.js';
import { drawFish } from './fish-art.js';

export function render(ctx, world) {
  ctx.clearRect(0, 0, 1280, 720);

  const phase = world.getTimePhase();

  // 1. SKY GRADIENT
  const skyGrad = ctx.createLinearGradient(0, 0, 0, 430);
  if (phase === 'dawn') {
    skyGrad.addColorStop(0, '#fbcfe8');
    skyGrad.addColorStop(0.5, '#fed7aa');
    skyGrad.addColorStop(1, '#bae6fd');
  } else if (phase === 'noon') {
    skyGrad.addColorStop(0, '#38bdf8');
    skyGrad.addColorStop(0.5, '#bae6fd');
    skyGrad.addColorStop(1, '#e0f2fe');
  } else {
    // Dusk
    skyGrad.addColorStop(0, '#f43f5e');
    skyGrad.addColorStop(0.5, '#8b5cf6');
    skyGrad.addColorStop(1, '#1e1b4b');
  }
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, 980, 430);

  // Sun / Moon
  ctx.save();
  ctx.fillStyle = phase === 'dusk' ? '#fed7aa' : '#fef08a';
  ctx.beginPath();
  const sunX = phase === 'dawn' ? 200 : phase === 'noon' ? 500 : 800;
  const sunY = phase === 'dawn' ? 120 : phase === 'noon' ? 65 : 140;
  ctx.arc(sunX, sunY, 48, 0, Math.PI * 2);
  ctx.fill();

  // Sun rays
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
  ctx.lineWidth = 3;
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2 + world.t * 0.08;
    ctx.beginPath();
    ctx.moveTo(sunX + Math.cos(angle) * 52, sunY + Math.sin(angle) * 52);
    ctx.lineTo(sunX + Math.cos(angle) * 90, sunY + Math.sin(angle) * 90);
    ctx.stroke();
  }
  ctx.restore();

  // Clouds
  ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
  drawCloud(ctx, 130 + Math.sin(world.t * 0.15) * 25, 75, 90, 32);
  drawCloud(ctx, 580 + Math.cos(world.t * 0.12) * 35, 105, 120, 42);
  drawCloud(ctx, 830 + Math.sin(world.t * 0.2) * 20, 60, 75, 28);

  // Birds in sky
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 2;
  [[220, 90], [250, 75], [680, 100], [715, 85]].forEach(([bx, by]) => {
    ctx.beginPath();
    ctx.moveTo(bx - 8, by + 4);
    ctx.quadraticCurveTo(bx, by - 6, bx + 8, by + 4);
    ctx.moveTo(bx + 8, by + 4);
    ctx.quadraticCurveTo(bx + 16, by - 6, bx + 24, by + 4);
    ctx.stroke();
  });

  // Layered Hills (textured with ridges)
  ctx.fillStyle = phase === 'dusk' ? '#4c1d95' : '#166534';
  ctx.beginPath();
  ctx.moveTo(0, 340);
  ctx.bezierCurveTo(200, 260, 450, 320, 700, 280);
  ctx.bezierCurveTo(850, 260, 930, 300, 980, 340);
  ctx.lineTo(980, 430);
  ctx.lineTo(0, 430);
  ctx.closePath();
  ctx.fill();

  // Distant hill ridge highlight
  ctx.strokeStyle = phase === 'dusk' ? '#6d28d9' : '#15803d';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 342);
  ctx.bezierCurveTo(200, 262, 450, 322, 700, 282);
  ctx.bezierCurveTo(850, 262, 930, 302, 980, 342);
  ctx.stroke();

  // Mid hills
  ctx.fillStyle = phase === 'dusk' ? '#3b0764' : '#15803d';
  ctx.beginPath();
  ctx.moveTo(0, 370);
  ctx.bezierCurveTo(300, 310, 600, 360, 980, 340);
  ctx.lineTo(980, 430);
  ctx.lineTo(0, 430);
  ctx.closePath();
  ctx.fill();

  // Varied Pine Clusters
  ctx.fillStyle = phase === 'dusk' ? '#2e1065' : '#064e3b';
  const pineXs = [30, 80, 140, 210, 270, 350, 420, 500, 570, 640, 710, 790, 860, 930];
  pineXs.forEach((px, idx) => {
    const pw = 20 + (idx % 3) * 8;
    const ph = 45 + (idx % 5) * 15;
    drawPine(ctx, px, 380 + (idx % 2) * 15, pw, ph);
  });

  // WEATHERED STONE BELL TOWER (right-of-scene)
  ctx.fillStyle = phase === 'dusk' ? '#334155' : '#475569';
  ctx.fillRect(760, 160, 130, 270);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
  ctx.lineWidth = 1;
  for (let ty = 180; ty < 430; ty += 18) {
    ctx.beginPath();
    ctx.moveTo(760, ty);
    ctx.lineTo(890, ty);
    ctx.stroke();
  }
  ctx.fillStyle = '#15803d';
  ctx.fillRect(758, 410, 134, 20);

  // Slate roof triangle with weathervane
  ctx.fillStyle = phase === 'dusk' ? '#1e293b' : '#334155';
  ctx.beginPath();
  ctx.moveTo(740, 160);
  ctx.lineTo(825, 80);
  ctx.lineTo(910, 160);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Flag/weathervane on roof
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(825, 80);
  ctx.lineTo(825, 55);
  ctx.stroke();
  ctx.fillStyle = '#f43f5e';
  ctx.beginPath();
  ctx.moveTo(825, 55);
  ctx.lineTo(845, 62);
  ctx.lineTo(825, 69);
  ctx.closePath();
  ctx.fill();

  // Arch window & Golden Bell
  ctx.fillStyle = '#090d16';
  ctx.beginPath();
  ctx.arc(825, 220, 26, Math.PI, 0, false);
  ctx.lineTo(851, 270);
  ctx.lineTo(799, 270);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#fbbf24';
  ctx.beginPath();
  ctx.arc(825, 225, 13, Math.PI, 0, true);
  ctx.lineTo(838, 248);
  ctx.lineTo(812, 248);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#b45309';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // 2. WATER (from y=430 down)
  const waterGrad = ctx.createLinearGradient(0, 430, 0, 720);
  if (phase === 'dawn') {
    waterGrad.addColorStop(0, '#0284c7');
    waterGrad.addColorStop(0.5, '#0369a1');
    waterGrad.addColorStop(1, '#0c4a6e');
  } else if (phase === 'noon') {
    waterGrad.addColorStop(0, '#38bdf8');
    waterGrad.addColorStop(0.5, '#0284c7');
    waterGrad.addColorStop(1, '#0369a1');
  } else {
    waterGrad.addColorStop(0, '#4338ca');
    waterGrad.addColorStop(0.5, '#312e81');
    waterGrad.addColorStop(1, '#0f172a');
  }
  ctx.fillStyle = waterGrad;
  ctx.fillRect(0, 430, 980, 290);

  // Underwater light rays / caustics
  ctx.save();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
  for (let i = 0; i < 5; i++) {
    const rx = 150 + i * 160 + Math.sin(world.t + i) * 30;
    ctx.beginPath();
    ctx.moveTo(rx, 430);
    ctx.lineTo(rx + 80, 430);
    ctx.lineTo(rx - 40, 720);
    ctx.lineTo(rx - 100, 720);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // Spot 2 Sunken Arch stonework
  if (world.spot === 2) {
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(590, 510, 75, Math.PI, 0, false);
    ctx.stroke();
    ctx.fillStyle = 'rgba(30, 41, 59, 0.35)';
    ctx.fillRect(515, 510, 16, 160);
    ctx.fillRect(649, 510, 16, 160);
  }

  // Animated wave lines & Sun glitter path
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 14; i++) {
    const wy = 440 + i * 20;
    ctx.beginPath();
    for (let wx = 0; wx < 980; wx += 25) {
      const waveY = wy + Math.sin(wx * 0.025 + world.t * 3.5 + i) * 4.5;
      if (wx === 0) ctx.moveTo(wx, waveY);
      else ctx.lineTo(wx, waveY);
    }
    ctx.stroke();
  }

  ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
  for (let i = 0; i < 28; i++) {
    const gx = 480 + Math.sin(i * 11 + world.t * 2.5) * 140;
    const gy = 440 + i * 10;
    const gw = 18 + Math.sin(i + world.t * 6) * 12;
    ctx.fillRect(gx, gy, gw, 3);
  }

  // Submerged fish shadows
  world.ambientFish.forEach(f => {
    ctx.fillStyle = 'rgba(15, 23, 42, 0.45)';
    ctx.beginPath();
    ctx.ellipse(f.x, f.y + 35, f.size * 0.55, f.size * 0.22, 0, 0, Math.PI * 2);
    ctx.fill();
  });

  // Foreground reeds bottom corners
  ctx.fillStyle = '#15803d';
  [50, 95, 885, 930].forEach((rx, idx) => {
    ctx.beginPath();
    ctx.ellipse(rx, 435, 32, 16, idx % 2 === 0 ? 0.2 : -0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fbcfe8';
    ctx.beginPath();
    ctx.arc(rx + (idx % 2 === 0 ? 6 : -6), 433, 6, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.strokeStyle = '#166534';
  ctx.lineWidth = 5;
  for (let rx = 10; rx < 70; rx += 9) {
    ctx.beginPath();
    ctx.moveTo(rx, 445);
    ctx.quadraticCurveTo(rx + Math.sin(world.t + rx) * 12, 380, rx + 14, 340);
    ctx.stroke();
  }

  ctx.fillStyle = phase === 'dusk' ? 'rgba(30, 27, 75, 0.25)' : 'rgba(30, 58, 138, 0.2)';
  ctx.fillRect(765, 430, 120, 120);
  ctx.fillStyle = 'rgba(120, 53, 15, 0.25)';
  ctx.fillRect(0, 430, 340, 60);

  // 3. WOODEN DOCK (bottom-left) & FISHER (~150px tall, human proportions)
  ctx.fillStyle = '#78350f';
  ctx.fillRect(0, 400, 360, 45);
  ctx.strokeStyle = '#451a03';
  ctx.lineWidth = 2.5;
  for (let dx = 20; dx < 360; dx += 35) {
    ctx.beginPath();
    ctx.moveTo(dx, 400);
    ctx.lineTo(dx, 445);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
    ctx.beginPath();
    ctx.moveTo(dx, 402);
    ctx.lineTo(dx + 30, 402);
    ctx.stroke();
    ctx.strokeStyle = '#451a03';
  }

  ctx.fillStyle = '#451a03';
  ctx.fillRect(50, 425, 24, 130);
  ctx.fillRect(200, 425, 24, 130);
  ctx.fillRect(330, 425, 24, 130);

  ctx.fillStyle = '#b91c1c';
  ctx.fillRect(90, 370, 45, 32);
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(105, 366, 15, 6);
  ctx.fillStyle = '#64748b';
  ctx.fillRect(260, 362, 38, 38);
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 2;
  ctx.strokeRect(260, 362, 38, 38);

  // Fisher character (~150px tall standing on dock at x=175, y=330)
  const fisherX = 175;
  const fisherY = 330;

  // Brown boots
  ctx.fillStyle = '#78350f';
  ctx.fillRect(fisherX - 16, fisherY + 60, 12, 22);
  ctx.fillRect(fisherX + 4, fisherY + 60, 12, 22);
  ctx.strokeStyle = '#451a03';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(fisherX - 16, fisherY + 60, 12, 22);
  ctx.strokeRect(fisherX + 4, fisherY + 60, 12, 22);

  // Dark trousers as two legs
  ctx.fillStyle = '#334155';
  ctx.fillRect(fisherX - 14, fisherY + 32, 11, 30);
  ctx.fillRect(fisherX + 3, fisherY + 32, 11, 30);
  ctx.strokeStyle = '#1e293b';
  ctx.strokeRect(fisherX - 14, fisherY + 32, 11, 30);
  ctx.strokeRect(fisherX + 3, fisherY + 32, 11, 30);

  // Mustard coat as a tapered shape
  ctx.fillStyle = '#eab308';
  ctx.beginPath();
  ctx.moveTo(fisherX - 22, fisherY - 2);
  ctx.lineTo(fisherX + 24, fisherY - 2);
  ctx.lineTo(fisherX + 28, fisherY + 35);
  ctx.lineTo(fisherX - 26, fisherY + 35);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#713f12';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Belt
  ctx.fillStyle = '#451a03';
  ctx.fillRect(fisherX - 24, fisherY + 18, 48, 6);
  ctx.fillStyle = '#fbbf24';
  ctx.fillRect(fisherX - 5, fisherY + 17, 10, 8);

  // Second arm to the reel
  ctx.fillStyle = '#ca8a04';
  ctx.fillRect(fisherX - 26, fisherY + 4, 14, 8);

  // Visible sleeve arm reaching forward-down to the rod handle
  ctx.fillStyle = '#ca8a04';
  ctx.beginPath();
  ctx.moveTo(fisherX + 12, fisherY + 4);
  ctx.lineTo(fisherX + 35, fisherY + 20);
  ctx.lineTo(fisherX + 28, fisherY + 26);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Hand on rod handle
  ctx.fillStyle = '#fde68a';
  ctx.beginPath();
  ctx.arc(fisherX + 32, fisherY + 23, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Coral scarf
  ctx.fillStyle = '#f43f5e';
  ctx.fillRect(fisherX - 18, fisherY - 14, 36, 10);
  ctx.beginPath();
  ctx.moveTo(fisherX + 8, fisherY - 4);
  ctx.lineTo(fisherX + 18, fisherY + 12);
  ctx.lineTo(fisherX + 10, fisherY + 14);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Round head with skin tone
  ctx.fillStyle = '#fde68a';
  ctx.beginPath();
  ctx.arc(fisherX, fisherY - 26, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#713f12';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Simple smile and eyes
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(fisherX - 5, fisherY - 30, 2.5, 2.5);
  ctx.fillRect(fisherX + 3, fisherY - 30, 2.5, 2.5);
  ctx.beginPath();
  ctx.arc(fisherX, fisherY - 23, 4.5, 0, Math.PI, false);
  ctx.stroke();

  // Wide-brim teal hat
  ctx.fillStyle = '#0f766e';
  ctx.beginPath();
  ctx.ellipse(fisherX, fisherY - 34, 24, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(fisherX, fisherY - 41, 12, Math.PI, 0, false);
  ctx.fill();
  ctx.stroke();

  // Rod and bend calculation
  const rodBaseX = fisherX + 22;
  const rodBaseY = fisherY + 12;
  let rodTipX = rodBaseX + 180;
  let rodTipY = rodBaseY - 120;

  if (world.state === 'charging') {
    rodTipX -= world.power * 0.5;
    rodTipY += world.power * 0.35;
  } else if (world.state === 'fighting') {
    const bend = (world.fight.tension / world.fight.maxTension) * 55;
    rodTipX -= 60 + bend;
    rodTipY += 45 + bend;
  }

  // Draw Rod
  ctx.strokeStyle = '#b45309';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(rodBaseX, rodBaseY);
  ctx.quadraticCurveTo(rodBaseX + 80, rodBaseY - 80, rodTipX, rodTipY);
  ctx.stroke();
  ctx.strokeStyle = '#fef3c7';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(rodBaseX + 5, rodBaseY - 2);
  ctx.quadraticCurveTo(rodBaseX + 78, rodBaseY - 76, rodTipX, rodTipY);
  ctx.stroke();

  // 4. FISHING LINE, BOBBER, OR HERO LEAPING FISH
  ctx.strokeStyle = '#f8fafc';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(rodTipX, rodTipY);

  if (world.state === 'idle') {
    ctx.lineTo(rodTipX + 50, rodTipY + 50);
  } else if (world.state === 'charging') {
    ctx.lineTo(rodTipX + 30, rodTipY + 40);
    ctx.save();
    ctx.strokeStyle = 'rgba(250, 204, 21, 0.7)';
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.moveTo(rodTipX, rodTipY);
    ctx.quadraticCurveTo(600, 320, 750, 520);
    ctx.stroke();
    ctx.restore();
  } else if (world.state === 'waiting' || world.state === 'biting') {
    ctx.quadraticCurveTo((rodTipX + world.bobberPos.x) / 2, rodTipY + 130, world.bobberPos.x, world.bobberPos.y);
    ctx.stroke();

    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.arc(world.bobberPos.x, world.bobberPos.y, 9, 0, Math.PI, true);
    ctx.fill();
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.arc(world.bobberPos.x, world.bobberPos.y, 9, Math.PI, 0, true);
    ctx.fill();
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(world.bobberPos.x, world.bobberPos.y, 18 + Math.sin(world.t * 8) * 8, 0, Math.PI * 2);
    ctx.stroke();

    if (world.state === 'biting' || world.nibbleTimer > 0) {
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 20px Courier New, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('… 🎣', world.bobberPos.x, world.bobberPos.y - 25);
    }
  } else if (world.state === 'fighting') {
    const fishX = 570;
    const fishY = 400;
    ctx.lineTo(fishX - 60, fishY);
    ctx.stroke();

    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    for (let i = 0; i < 9; i++) {
      const angle = (i / 9) * Math.PI;
      const dist = 35 + Math.sin(world.t * 12 + i) * 15;
      ctx.beginPath();
      ctx.arc(fishX + Math.cos(angle) * dist, fishY + 30 + Math.sin(angle) * dist * 0.5, 4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(fishX, fishY + 45, 70, 22, 0, 0, Math.PI * 2);
    ctx.stroke();

    drawFish(ctx, world.fight.fish.species, fishX, fishY, 140, -0.2, world.t);
  }

  if (world.state !== 'fighting' && (world.state === 'charging' || world.spot)) {
    const sp = SPOTS[world.spot];
    ctx.save();
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.7)';
    ctx.lineWidth = 2.5;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.ellipse(620, 530, 90, 32, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = 'rgba(56, 189, 248, 0.9)';
    ctx.font = 'bold 13px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`★ Sweet Zone (${sp.sweetMin}-${sp.sweetMax}m)`, 620, 488);
    ctx.restore();
  }

  // 5. TOP-LEFT PILLS
  drawPill(ctx, 20, 20, 175, 38, 'SALTBELL LEDGER', '#ffffff', '#0f172a', '#38b000');
  drawPill(ctx, 205, 20, 180, 38, `☀️ ${world.getTimeString()}`, '#ffffff', '#1e293b', '#38bdf8');
  const spConfig = SPOTS[world.spot];
  drawPill(ctx, 395, 20, 200, 38, `📍 ${spConfig.name}`, '#ffffff', '#1e293b', '#38bdf8');
  const baitConfig = BAITS[world.baitIndex];
  drawPill(ctx, 605, 20, 175, 38, `🪱 ${baitConfig.name}`, '#ffffff', '#1e293b', '#38bdf8');

  // 6. BOTTOM-LEFT BUTTONS
  [1, 2, 3].forEach((sId, idx) => {
    const s = SPOTS[sId];
    const active = world.spot === sId;
    drawButton(ctx, 20 + idx * 135, 655, 125, 45, `[${sId}] ${s.name}`, active, '#ffffff', active ? '#0284c7' : '#334155');
  });
  drawButton(ctx, 425, 655, 140, 45, `[B] ${baitConfig.name}`, false, '#ffffff', '#475569');

  // 7. BOTTOM-CENTER PROMPT
  if (world.state === 'charging') {
    drawPromptBar(ctx, 580, 655, 380, 45, `CAST POWER: ${Math.round(world.power)}%`, '#1e293b');
    ctx.fillStyle = '#334155';
    ctx.fillRect(590, 695, 360, 12);
    ctx.fillStyle = '#eab308';
    ctx.fillRect(590, 695, 360 * (world.power / 100), 12);
    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 1;
    ctx.strokeRect(590, 695, 360, 12);
  } else {
    drawPromptBar(ctx, 580, 655, 380, 45, world.message, '#1e293b');
  }

  // 8. FIGHT UI
  if (world.state === 'fighting') {
    const f = world.fight;
    const tmX = 230;
    const tmY = 580;
    const tmW = 520;
    const tmH = 75;

    ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
    ctx.fillRect(tmX, tmY - 35, tmW, tmH);
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(tmX, tmY - 35, tmW, tmH);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 15px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('LINE TENSION', tmX + 18, tmY - 14);

    ctx.textAlign = 'right';
    ctx.fillText(`Distance: ${f.distance.toFixed(1)} m`, tmX + tmW - 18, tmY - 14);
    ctx.fillText(`Stamina: ${Math.round(f.stamina)}%`, tmX + tmW - 18, tmY + 8);

    ctx.fillStyle = '#334155';
    ctx.fillRect(tmX + 18, tmY + 12, tmW - 36, 18);

    ctx.fillStyle = 'rgba(34, 197, 94, 0.5)';
    ctx.fillRect(tmX + 18 + (tmW - 36) * 0.3, tmY + 12, (tmW - 36) * 0.4, 18);

    const tensionRatio = Math.min(1, f.tension / f.maxTension);
    const needleX = tmX + 18 + (tmW - 36) * tensionRatio;
    ctx.fillStyle = tensionRatio > 0.75 ? '#ef4444' : '#ffffff';
    ctx.fillRect(needleX - 4, tmY + 8, 8, 26);
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1;
    ctx.strokeRect(needleX - 4, tmY + 8, 8, 26);

    const badgeBg = f.behavior === 'RUN' ? '#ef4444' : f.behavior === 'REST' ? '#22c55e' : '#f59e0b';
    drawBadge(ctx, 490, 310, world.message, badgeBg);
  }

  // 9. RIGHT-HAND LEDGER PANEL
  renderLedgerPanel(ctx, world);

  // 10. OVERLAYS
  if (world.state === 'caught' && world.catchCard) {
    renderCatchCard(ctx, world.catchCard, world);
  } else if (world.state === 'summary') {
    renderSummaryOverlay(ctx, world);
  }

  if (world.paused) {
    renderPauseOverlay(ctx);
  }

  if (world.helpOpen) {
    renderHelpOverlay(ctx);
  }
}

function drawCloud(ctx, x, y, w, h) {
  ctx.beginPath();
  ctx.arc(x, y, h * 0.5, Math.PI * 0.5, Math.PI * 1.5);
  ctx.arc(x + w * 0.35, y - h * 0.3, h * 0.6, Math.PI, Math.PI * 2);
  ctx.arc(x + w * 0.7, y, h * 0.5, Math.PI * 1.5, Math.PI * 0.5);
  ctx.closePath();
  ctx.fill();
}

function drawPine(ctx, x, y, w, h) {
  ctx.beginPath();
  ctx.moveTo(x, y - h);
  ctx.lineTo(x - w / 2, y);
  ctx.lineTo(x + w / 2, y);
  ctx.closePath();
  ctx.fill();
}

function drawPill(ctx, x, y, w, h, text, textColor, bgCol, borderCol) {
  ctx.fillStyle = bgCol;
  ctx.strokeStyle = borderCol;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, h / 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = textColor;
  ctx.font = 'bold 14px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x + w / 2, y + h / 2);
}

function drawButton(ctx, x, y, w, h, text, active, textColor, bgCol) {
  ctx.fillStyle = active ? '#0284c7' : bgCol;
  ctx.strokeStyle = active ? '#38bdf8' : '#64748b';
  ctx.lineWidth = active ? 3 : 2;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 8);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = textColor;
  ctx.font = 'bold 13px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x + w / 2, y + h / 2);
}

function drawPromptBar(ctx, x, y, w, h, text, bgCol) {
  ctx.fillStyle = bgCol;
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 8);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 15px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x + w / 2, y + h / 2);
}

function drawBadge(ctx, x, y, text, bgCol) {
  ctx.save();
  ctx.font = 'bold 20px system-ui, sans-serif';
  const metrics = ctx.measureText(text);
  const w = metrics.width + 36;
  const h = 44;

  ctx.fillStyle = bgCol;
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(x - w / 2, y - h / 2, w, h, 10);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y);
  ctx.restore();
}

function renderLedgerPanel(ctx, world) {
  ctx.fillStyle = '#fef3c7';
  ctx.fillRect(980, 0, 300, 720);

  ctx.strokeStyle = '#d97706';
  ctx.lineWidth = 2;
  ctx.setLineDash([6, 6]);
  ctx.strokeRect(990, 10, 280, 700);
  ctx.setLineDash([]);

  ctx.fillStyle = '#1e293b';
  ctx.font = 'bold 22px Courier New, monospace';
  ctx.textAlign = 'center';
  ctx.fillText('DAY LEDGER', 1130, 45);

  ctx.font = 'bold 18px Courier New, monospace';
  ctx.fillText(`CATCHES: ${world.totalCatches}`, 1130, 80);
  ctx.fillStyle = '#b45309';
  ctx.font = 'bold 20px Courier New, monospace';
  ctx.fillText(`DAY WORTH: ${world.dayWorth} c`, 1130, 110);

  ctx.fillStyle = '#16a34a';
  ctx.font = 'bold 22px Courier New, monospace';
  ctx.fillText(`COINS: ${world.coins} 🪙`, 1130, 145);

  ctx.strokeStyle = '#b45309';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(1005, 165);
  ctx.lineTo(1255, 165);
  ctx.stroke();

  ctx.fillStyle = '#1e293b';
  ctx.font = 'bold 15px Courier New, monospace';
  ctx.textAlign = 'left';
  ctx.fillText('LAST CATCHES:', 1005, 195);

  const recent = world.ledger.slice(0, 4);
  recent.forEach((item, idx) => {
    const yPos = 225 + idx * 32;
    ctx.fillStyle = '#fffbeb';
    ctx.fillRect(1000, yPos - 18, 260, 28);
    ctx.strokeStyle = '#e2e8f0';
    ctx.strokeRect(1000, yPos - 18, 260, 28);

    // Column 1: species left in 14px font truncated to fit 128px (no overlap)
    ctx.fillStyle = '#1e293b';
    ctx.font = '14px Courier New, monospace';
    ctx.textAlign = 'left';
    let speciesName = item.species;
    while (ctx.measureText(speciesName).width > 120 && speciesName.length > 3) {
      speciesName = speciesName.slice(0, -1);
    }
    if (speciesName !== item.species && !speciesName.endsWith('…')) {
      speciesName += '…';
    }
    ctx.fillText(speciesName, 1008, yPos - 2);

    // Column 2: kg right-aligned at fixed x=1160
    ctx.font = '13px Courier New, monospace';
    ctx.textAlign = 'right';
    ctx.fillText(`${item.kg}kg`, 1160, yPos - 2);

    // Column 3: price and stars right-aligned at fixed x=1250
    ctx.fillStyle = '#b45309';
    const stars = '★'.repeat(item.rarity);
    ctx.fillText(`+${item.price}c ${stars}`, 1250, yPos - 2);
  });

  ctx.strokeStyle = '#b45309';
  ctx.textAlign = 'left';
  ctx.beginPath();
  ctx.moveTo(1005, 360);
  ctx.lineTo(1255, 360);
  ctx.stroke();

  ctx.fillStyle = '#1e293b';
  ctx.font = 'bold 20px Courier New, monospace';
  ctx.textAlign = 'center';
  ctx.fillText('TACKLE SHOP', 1130, 395);

  const categories = [
    { key: 'rod', label: 'Rod', gearKey: 'rods' },
    { key: 'line', label: 'Line', gearKey: 'lines' },
    { key: 'lure', label: 'Lure', gearKey: 'lures' }
  ];

  categories.forEach((cat, idx) => {
    const yPos = 430 + idx * 75;
    const currentTierIdx = world.gear[cat.key];
    const tiers = GEAR[cat.gearKey];
    const currentTier = tiers[currentTierIdx];
    const nextTier = currentTierIdx < tiers.length - 1 ? tiers[currentTierIdx + 1] : null;

    ctx.fillStyle = '#fffbeb';
    ctx.fillRect(1000, yPos, 260, 62);
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(1000, yPos, 260, 62);

    ctx.fillStyle = '#1e293b';
    ctx.font = 'bold 14px Courier New, monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`${cat.label}: ${currentTier.name}`, 1010, yPos + 22);

    ctx.fillStyle = '#b45309';
    ctx.font = '12px Courier New, monospace';
    if (nextTier) {
      ctx.fillText(`Next: ${nextTier.name} (${nextTier.price}c) - [${cat.key === 'rod' ? 'Q' : cat.key === 'line' ? 'W' : 'E'}]`, 1010, yPos + 46);
    } else {
      ctx.fillText('MAX TIER REACHED', 1010, yPos + 46);
    }
  });

  if (world.shopToastTimer > 0) {
    ctx.fillStyle = 'rgba(15, 23, 42, 0.95)';
    ctx.fillRect(1005, 660, 250, 40);
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.strokeRect(1005, 660, 250, 40);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 13px Courier New, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(world.shopToast, 1130, 683);
  }
}

function renderCatchCard(ctx, catchEntry, world) {
  ctx.fillStyle = 'rgba(15, 23, 42, 0.45)';
  ctx.fillRect(0, 0, 980, 720);

  ctx.fillStyle = '#fef3c7';
  ctx.strokeStyle = '#d97706';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(300, 120, 380, 520, 16);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#1e293b';
  ctx.font = 'bold 26px Courier New, monospace';
  ctx.textAlign = 'center';
  ctx.fillText('CATCH LOGGED!', 490, 160);

  const fishSpecies = SPECIES.find(s => s.name === catchEntry.species) || SPECIES[8];
  drawFish(ctx, fishSpecies, 490, 260, 180, 0, world.t);

  ctx.fillStyle = '#1e293b';
  ctx.font = 'bold 22px Courier New, monospace';
  ctx.fillText(catchEntry.species, 490, 380);

  ctx.font = '18px Courier New, monospace';
  ctx.fillText(`Weight: ${catchEntry.kg} kg`, 490, 420);
  ctx.fillText(`Rarity: ${'★'.repeat(catchEntry.rarity)}`, 490, 455);

  ctx.fillStyle = '#b45309';
  ctx.font = 'bold 24px Courier New, monospace';
  ctx.fillText(`+${catchEntry.price} coins`, 490, 500);

  ctx.fillStyle = '#475569';
  ctx.font = '14px system-ui, sans-serif';
  ctx.fillText('Press any key or click to continue', 490, 570);
}

function renderSummaryOverlay(ctx, world) {
  ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
  ctx.fillRect(0, 0, 980, 720);

  ctx.fillStyle = '#fef3c7';
  ctx.strokeStyle = '#d97706';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(290, 150, 400, 420, 16);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#1e293b';
  ctx.font = 'bold 26px Courier New, monospace';
  ctx.textAlign = 'center';
  ctx.fillText(`DAY ${world.dayNumber} SUMMARY`, 490, 200);

  ctx.font = '18px Courier New, monospace';
  ctx.fillText(`Total Catches Today: ${world.totalCatches}`, 490, 260);
  ctx.fillText(`Day Earnings: ${world.dayWorth} coins`, 490, 300);
  if (world.bestFish) {
    ctx.fillText(`Best Catch: ${world.bestFish.name} (${world.bestFish.kg}kg)`, 490, 340);
  }
  ctx.fillStyle = '#16a34a';
  ctx.font = 'bold 20px Courier New, monospace';
  ctx.fillText(`Total Coins: ${world.coins} 🪙`, 490, 400);

  ctx.fillStyle = '#2563eb';
  ctx.font = 'bold 18px system-ui, sans-serif';
  ctx.fillText('Press N for a New Day', 490, 480);
}

function renderPauseOverlay(ctx) {
  ctx.fillStyle = 'rgba(0, 0, 0, 0.75)';
  ctx.fillRect(0, 0, 1280, 720);

  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 40px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('GAME PAUSED', 640, 320);

  ctx.font = '20px system-ui, sans-serif';
  ctx.fillText('Press P to Resume', 640, 380);
}

function renderHelpOverlay(ctx) {
  ctx.fillStyle = 'rgba(15, 23, 42, 0.95)';
  ctx.fillRect(0, 0, 1280, 720);

  ctx.fillStyle = '#fef3c7';
  ctx.strokeStyle = '#d97706';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(240, 100, 800, 520, 16);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#1e293b';
  ctx.font = 'bold 28px Courier New, monospace';
  ctx.textAlign = 'center';
  ctx.fillText('SALTBELL LEDGER - HOW TO PLAY', 640, 150);

  ctx.font = '16px Courier New, monospace';
  ctx.textAlign = 'left';
  const lines = [
    '• SPACE / Mouse Hold: Hold to charge cast power, release to cast.',
    '• HOOK: Press SPACE or click when BITE! appears ("!" burst).',
    '• FIGHT (Read, Don\'t Mash!):',
    '   - RESTING (Green): Hold SPACE/Click to reel safely.',
    '   - RUNNING (Red): Let go! Reeling spikes tension & snaps line.',
    '   - THRASHING (Amber): Watch tension jitter carefully.',
    '• SPOTS: 1 (Reed Shallows), 2 (Sunken Arch), 3 (Bell Deep)',
    '• BAIT: Press B to cycle Worm / Glow Midge / Brass Spoon.',
    '• SHOP: Press Q (Rod), W (Line), E (Lure) to buy upgrades.',
    '• CONTROLS: P (Pause), M (Mute), H (Help), R (Restart Run).'
  ];

  lines.forEach((l, idx) => {
    ctx.fillText(l, 280, 200 + idx * 32);
  });

  ctx.textAlign = 'center';
  ctx.font = 'bold 16px system-ui, sans-serif';
  ctx.fillStyle = '#b45309';
  ctx.fillText('Press H or ESC to Close Help', 640, 570);
}
