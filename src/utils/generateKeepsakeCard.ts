/**
 * Generates and downloads a museum-grade high-resolution PNG keepsake card
 * celebrating Lyddie Takem's New Year 2027 right in the browser.
 */
export function downloadKeepsakeCard() {
  const width = 1600;
  const height = 2000;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Deep archival midnight velvet background
  const bg = ctx.createLinearGradient(0, 0, 0, height);
  bg.addColorStop(0, '#0B0F1A');
  bg.addColorStop(0.5, '#111829');
  bg.addColorStop(1, '#080B13');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Subtle warm golden glow in the center
  const glow = ctx.createRadialGradient(width / 2, height * 0.42, 60, width / 2, height * 0.42, 760);
  glow.addColorStop(0, 'rgba(228, 196, 124, 0.22)');
  glow.addColorStop(0.55, 'rgba(176, 141, 68, 0.06)');
  glow.addColorStop(1, 'rgba(9, 12, 20, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  // Delicate stars & golden dust particles
  for (let i = 0; i < 140; i++) {
    const x = Math.random() * width;
    const y = Math.random() * height;
    const r = Math.random() * 2.4 + 0.6;
    const alpha = Math.random() * 0.55 + 0.15;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = i % 3 === 0 ? `rgba(244, 219, 162, ${alpha})` : `rgba(232, 197, 200, ${alpha * 0.7})`;
    ctx.fill();
  }

  // Scattered delicate petal silhouettes along edges
  const petalColors = ['rgba(232, 197, 200, 0.35)', 'rgba(228, 196, 124, 0.28)', 'rgba(251, 249, 245, 0.22)'];
  for (let i = 0; i < 28; i++) {
    const px = i % 2 === 0 ? Math.random() * 340 + 40 : width - Math.random() * 340 - 40;
    const py = Math.random() * height;
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(Math.random() * Math.PI * 2);
    ctx.fillStyle = petalColors[i % petalColors.length];
    ctx.beginPath();
    ctx.ellipse(0, 0, 14 + Math.random() * 14, 7 + Math.random() * 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Fine double gold frame
  ctx.strokeStyle = 'rgba(228, 196, 124, 0.5)';
  ctx.lineWidth = 2;
  ctx.strokeRect(72, 72, width - 144, height - 144);
  ctx.strokeStyle = 'rgba(228, 196, 124, 0.24)';
  ctx.lineWidth = 1;
  ctx.strokeRect(92, 92, width - 184, height - 184);

  // Subtle corner diamond accents
  const corners = [
    [72, 72],
    [width - 72, 72],
    [72, height - 72],
    [width - 72, height - 72],
  ];
  corners.forEach(([cx, cy]) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(Math.PI / 4);
    ctx.fillStyle = '#E4C47C';
    ctx.fillRect(-6, -6, 12, 12);
    ctx.restore();
  });

  // Header metadata
  ctx.textAlign = 'center';
  ctx.fillStyle = '#D9BE82';
  ctx.font = '500 24px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('ÉDITION UNIQUE  ·  MINUIT 2026 – 2027', width / 2, 235);

  // Large 2027 monogram
  ctx.fillStyle = '#E4C47C';
  ctx.font = 'italic 400 180px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('2027', width / 2, 470);

  // Hairline gold rule
  ctx.strokeStyle = 'rgba(228, 196, 124, 0.45)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(width / 2 - 140, 540);
  ctx.lineTo(width / 2 + 140, 540);
  ctx.stroke();

  // Recipient heading
  ctx.fillStyle = '#FBF9F5';
  ctx.font = '400 84px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('Bienvenue dans l’année 2027,', width / 2, 700);
  ctx.font = 'italic 500 94px "Cormorant Garamond", Georgia, serif';
  ctx.fillStyle = '#F1D9A0';
  ctx.fillText('mes merveilles', width / 2, 805);

  // Recipient Name
  ctx.fillStyle = '#FBF9F5';
  ctx.font = '600 58px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('Pour Lyddie Takem', width / 2, 965);

  // Heartfelt poem / blessing lines
  const lines = [
    'Que cette nouvelle année soit à la hauteur',
    'de la femme rare, forte et lumineuse que tu es.',
    '',
    'Qu’elle t’apporte une paix profonde,',
    'une santé rayonnante, des projets florissants,',
    'des rires vrais qui effacent les fatigues,',
    'et des personnes fidèles qui prennent soin de ton cœur.',
    '',
    'Tu mérites le plus beau de ce que la vie peut offrir.',
    'Ne doute jamais de ta lumière.',
  ];

  ctx.fillStyle = 'rgba(251, 249, 245, 0.88)';
  ctx.font = '400 34px "Lora", Georgia, serif';
  let y = 1120;
  for (const line of lines) {
    if (line === '') {
      y += 28;
    } else {
      ctx.fillText(line, width / 2, y);
      y += 58;
    }
  }

  // Closing divider
  ctx.strokeStyle = 'rgba(228, 196, 124, 0.35)';
  ctx.beginPath();
  ctx.moveTo(width / 2 - 90, 1735);
  ctx.lineTo(width / 2 + 90, 1735);
  ctx.stroke();

  // Signature
  ctx.fillStyle = '#D9BE82';
  ctx.font = 'italic 400 36px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('Avec toute mon affection et une admiration sincère', width / 2, 1805);

  ctx.fillStyle = 'rgba(251, 249, 245, 0.52)';
  ctx.font = '400 20px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('1ER JANVIER 2027', width / 2, 1865);

  // Trigger download
  const link = document.createElement('a');
  link.download = 'Bonne-Annee-2027-Lyddie-Takem.png';
  link.href = canvas.toDataURL('image/png', 1.0);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
