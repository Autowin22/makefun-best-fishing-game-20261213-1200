import { SPECIES } from './config.js';

export function drawFish(ctx, speciesOrId, x, y, size, angle = 0, t = 0, opts = {}) {
  const species = typeof speciesOrId === 'string'
    ? SPECIES.find(s => s.id === speciesOrId) || SPECIES[0]
    : speciesOrId;

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);

  const length = size;
  const height = size * 0.38; // length ~2.6x height
  const colors = species.colors || ['#38b000', '#007200', '#ffffff'];
  const pattern = species.pattern || 'stripes';
  const shape = species.shape || 'torpedo';
  const isEmberKoi = species.id === 'ember_koi';
  const isCrownSalmon = species.id === 'crown_salmon';

  // Tail sway animation
  const sway = Math.sin(t * 6) * (height * 0.08);

  // 1. TAIL FIN (at right end)
  ctx.fillStyle = isCrownSalmon ? '#38bdf8' : (colors[1] || colors[0]);
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  if (shape === 'eel') {
    ctx.moveTo(length * 0.4, 0);
    ctx.lineTo(length * 0.75, -height * 0.4 + sway);
    ctx.lineTo(length * 0.7, 0);
    ctx.lineTo(length * 0.75, height * 0.4 + sway);
    ctx.closePath();
  } else {
    // Forked tail fin with fin rays
    ctx.moveTo(length * 0.4, -height * 0.15);
    ctx.lineTo(length * 0.72, -height * 0.65 + sway);
    ctx.lineTo(length * 0.58, 0);
    ctx.lineTo(length * 0.72, height * 0.65 + sway);
    ctx.lineTo(length * 0.4, height * 0.15);
    ctx.closePath();
  }
  ctx.fill();
  ctx.stroke();

  // Tail fin rays
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.25)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(length * 0.58, 0);
  ctx.lineTo(length * 0.7, -height * 0.5 + sway);
  ctx.moveTo(length * 0.58, 0);
  ctx.lineTo(length * 0.7, height * 0.5 + sway);
  ctx.stroke();

  // 2. BODY PATH & GRADIENT (facing left)
  const grad = ctx.createLinearGradient(0, -height, 0, height);
  if (isCrownSalmon) {
    grad.addColorStop(0, '#cbd5e1'); // silver-blue back
    grad.addColorStop(0.5, '#f43f5e'); // pink flank stripe
    grad.addColorStop(1, '#f8fafc'); // belly
  } else if (isEmberKoi) {
    grad.addColorStop(0, '#ffffff');
    grad.addColorStop(0.5, '#f94144'); // coral
    grad.addColorStop(1, '#ffffff');
  } else {
    grad.addColorStop(0, colors[0]);
    grad.addColorStop(0.6, colors[1] || colors[0]);
    grad.addColorStop(1, '#f8fafc');
  }

  ctx.fillStyle = grad;
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 2;

  ctx.beginPath();
  if (shape === 'eel' || shape === 'sturgeon') {
    ctx.ellipse(0, 0, length * 0.5, height * 0.3, 0, 0, Math.PI * 2);
  } else if (shape === 'round' || shape === 'deep') {
    ctx.ellipse(0, 0, length * 0.45, height * 0.65, 0, 0, Math.PI * 2);
  } else if (shape === 'catfish') {
    ctx.moveTo(length * 0.5, -height * 0.35);
    ctx.bezierCurveTo(length * 0.2, -height * 0.7, -length * 0.3, -height * 0.5, -length * 0.5, -height * 0.15);
    ctx.lineTo(-length * 0.5, height * 0.15);
    ctx.bezierCurveTo(-0.3, height * 0.6, 0.2, height * 0.6, length * 0.5, height * 0.35);
    ctx.closePath();
  } else {
    ctx.moveTo(-length * 0.5, 0);
    ctx.bezierCurveTo(-length * 0.3, -height * 0.9, length * 0.3, -height * 0.75, length * 0.5, -height * 0.15);
    ctx.lineTo(length * 0.5, height * 0.15);
    ctx.bezierCurveTo(length * 0.3, height * 0.75, -length * 0.3, height * 0.9, -length * 0.5, 0);
    ctx.closePath();
  }
  ctx.fill();
  ctx.stroke();

  // 3. DORSAL FIN (low along the back)
  ctx.fillStyle = isCrownSalmon ? '#64748b' : colors[0];
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-length * 0.1, -height * 0.7);
  ctx.quadraticCurveTo(length * 0.1, -height * 1.05, length * 0.3, -height * 0.65);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Dorsal fin rays
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.3)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, -height * 0.75);
  ctx.lineTo(length * 0.05, -height * 0.95);
  ctx.moveTo(0.1, -height * 0.72);
  ctx.lineTo(0.15, -height * 0.9);
  ctx.stroke();

  // 4. PECTORAL & ANAL FINS (translucent with rays)
  ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
  ctx.strokeStyle = 'rgba(30, 41, 59, 0.6)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.ellipse(-length * 0.15, height * 0.25, length * 0.12, height * 0.2, 0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Pectoral fin rays
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.25)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(-length * 0.15, height * 0.25);
  ctx.lineTo(-length * 0.22, height * 0.38);
  ctx.moveTo(-length * 0.15, height * 0.25);
  ctx.lineTo(-length * 0.12, height * 0.4);
  ctx.stroke();

  // Anal fin
  ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
  ctx.beginPath();
  ctx.moveTo(length * 0.2, height * 0.45);
  ctx.lineTo(length * 0.35, height * 0.75);
  ctx.lineTo(length * 0.4, height * 0.35);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // 5. PATTERNS, SCALES, LATERAL LINE clipped to body
  ctx.save();
  ctx.clip();

  // Ember Koi white and coral patches
  if (isEmberKoi) {
    ctx.fillStyle = '#f94144';
    ctx.fillRect(-length * 0.3, -height, length * 0.25, height * 2);
    ctx.fillRect(length * 0.1, -height, length * 0.2, height * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(-length * 0.1, -height * 0.5, length * 0.2, height);
  }

  // Crown Salmon pink flank stripe & speckles
  if (isCrownSalmon) {
    ctx.fillStyle = '#f43f5e';
    ctx.fillRect(-length * 0.5, -height * 0.15, length, height * 0.3);
  }

  if (pattern === 'stripes' || pattern === 'saddle') {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
    for (let i = -0.3; i < 0.4; i += 0.18) {
      ctx.fillRect(length * i, -height, length * 0.07, height * 2);
    }
  } else if (pattern === 'spots' || pattern === 'speckles' || isCrownSalmon) {
    ctx.fillStyle = isCrownSalmon ? '#0f172a' : 'rgba(0, 0, 0, 0.3)';
    for (let i = -0.35; i < 0.4; i += 0.1) {
      ctx.beginPath();
      ctx.arc(length * i, (i % 2 === 0 ? 0.25 : -0.25) * height, height * 0.08, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (pattern === 'scales') {
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.25)';
    ctx.lineWidth = 1;
    for (let i = -0.35; i < 0.4; i += 0.12) {
      ctx.beginPath();
      ctx.arc(length * i, 0, height * 0.35, -Math.PI/2, Math.PI/2);
      ctx.stroke();
    }
  } else if (pattern === 'sheen') {
    const sheenGrad = ctx.createLinearGradient(-length*0.5, -height, length*0.5, height);
    sheenGrad.addColorStop(0, 'rgba(255,255,255,0.6)');
    sheenGrad.addColorStop(0.5, 'rgba(56,189,248,0.4)');
    sheenGrad.addColorStop(1, 'rgba(244,63,94,0.3)');
    ctx.fillStyle = sheenGrad;
    ctx.fillRect(-length*0.6, -height, length*1.2, height*2);
  }

  // Scale arcs clipped to body
  ctx.strokeStyle = 'rgba(30, 41, 59, 0.35)';
  ctx.lineWidth = 1;
  for (let sx = -length * 0.35; sx < length * 0.35; sx += length * 0.07) {
    for (let sy = -height * 0.4; sy < height * 0.4; sy += height * 0.15) {
      ctx.beginPath();
      ctx.arc(sx, sy, height * 0.1, 0, Math.PI);
      ctx.stroke();
    }
  }

  // Lateral line
  ctx.strokeStyle = 'rgba(15, 23, 42, 0.4)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-length * 0.45, -height * 0.05);
  ctx.quadraticCurveTo(0, height * 0.05, length * 0.45, -height * 0.1);
  ctx.stroke();

  ctx.restore();

  // 6. GILL PLATE CURVE
  ctx.strokeStyle = 'rgba(15, 23, 42, 0.4)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(-length * 0.32, 0, height * 0.55, Math.PI * 1.4, Math.PI * 2.6);
  ctx.stroke();

  // 7. REALISTIC EYE (at most 2% of fish length, ~6px on 340px fish, dark pupil with tiny highlight)
  const eyeRadius = Math.min(length * 0.02, 7);
  const eyeX = -length * 0.41;
  const eyeY = -height * 0.22;

  ctx.fillStyle = '#f8fafc';
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(eyeX, eyeY, eyeRadius, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.arc(eyeX - eyeRadius * 0.1, eyeY, eyeRadius * 0.6, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(eyeX - eyeRadius * 0.3, eyeY - eyeRadius * 0.3, eyeRadius * 0.25, 0, Math.PI * 2);
  ctx.fill();

  // 8. MOUTH AT FRONT TIP
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-length * 0.48, height * 0.05);
  ctx.lineTo(-length * 0.54, height * 0.12);
  ctx.stroke();

  ctx.restore();
}
