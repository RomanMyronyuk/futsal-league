// Player card as a shareable PNG, drawn on a canvas (same reasons as the game day image:
// the canvas measures and paints text with one engine, so nothing gets cut on iPhones).
import { PlayerCardData } from './playerCard';
import { CARD_OUTLINE, CARD_STOP_AT, CARD_TIERS } from './cardTiers';
import { C, fitText, font, loadFonts, roundRect } from './shareCanvas';

const W = 1080;
const H = 1350;
const CW = 560; // card width
const CH = Math.round(CW / 0.72);
const CX = (W - CW) / 2;
const CY = 170;

export interface CardShareData {
  name: string;
  card: PlayerCardData;
  teamColor?: string;
  /** e.g. "181 голів · 283 матчі · 41% перемог" */
  statsLine: string;
  footer: string;
}

type Ctx = CanvasRenderingContext2D;

const initials = (name: string) =>
  name
    .split(' ')
    .filter(Boolean)
    .map(n => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

const shieldPath = (ctx: Ctx, x: number, y: number, w: number, h: number) => {
  ctx.beginPath();
  CARD_OUTLINE.forEach(([fx, fy], i) => (i ? ctx.lineTo(x + fx * w, y + fy * h) : ctx.moveTo(x + fx * w, y + fy * h)));
  ctx.closePath();
};

const drawCard = (ctx: Ctx, d: CardShareData) => {
  const tier = CARD_TIERS[d.card.tier];
  const ink = tier.ink;

  // Shadow under the card
  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
  ctx.shadowBlur = 60;
  ctx.shadowOffsetY = 30;
  shieldPath(ctx, CX, CY, CW, CH);
  ctx.fillStyle = tier.stops[1];
  ctx.fill();
  ctx.restore();

  ctx.save();
  shieldPath(ctx, CX, CY, CW, CH);
  ctx.clip();

  // Metal: diagonal gradient (155deg in CSS ≈ top-left to bottom-right)
  const g = ctx.createLinearGradient(CX, CY, CX + CW * 0.75, CY + CH);
  tier.stops.forEach((c, i) => g.addColorStop(CARD_STOP_AT[i], c));
  ctx.fillStyle = g;
  ctx.fillRect(CX, CY, CW, CH);

  // Pitch stripes
  ctx.strokeStyle = tier.soft;
  ctx.lineWidth = 4;
  for (let k = -CH; k < CW + CH; k += 52) {
    ctx.beginPath();
    ctx.moveTo(CX + k, CY + CH);
    ctx.lineTo(CX + k + CH * 0.7, CY);
    ctx.stroke();
  }

  // A frozen moment of the holo foil: rainbow sheen + glare in the top left
  const foil = ctx.createLinearGradient(CX, CY, CX + CW, CY + CH * 0.6);
  ['#ff6b6b', '#ffd166', '#7bed9f', '#5ad1ff', '#a29bfe', '#ff7eb6'].forEach((c, i, a) => foil.addColorStop(i / (a.length - 1), c));
  const mask = ctx.createRadialGradient(CX + CW * 0.3, CY + CH * 0.25, 0, CX + CW * 0.3, CY + CH * 0.25, CW * 0.9);
  ctx.globalCompositeOperation = 'color-dodge';
  ctx.globalAlpha = 0.22;
  ctx.fillStyle = foil;
  ctx.fillRect(CX, CY, CW, CH);
  ctx.globalCompositeOperation = 'overlay';
  ctx.globalAlpha = 0.55;
  mask.addColorStop(0, 'rgba(255, 255, 255, 0.9)');
  mask.addColorStop(0.4, 'rgba(255, 255, 255, 0.15)');
  mask.addColorStop(1, 'rgba(0, 0, 0, 0.15)');
  ctx.fillStyle = mask;
  ctx.fillRect(CX, CY, CW, CH);
  ctx.globalCompositeOperation = 'source-over';
  ctx.globalAlpha = 1;

  const padX = CX + 0.11 * CW;
  const innerW = CW * 0.78;
  const top = CY + 0.15 * CH;
  const sideX = padX + innerW * 0.15; // centre of the left column
  ctx.fillStyle = ink;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';

  // Overall + position
  ctx.font = font(96, 700, true);
  ctx.fillText(String(d.card.overall), sideX, top - 6);
  ctx.font = font(36, 600);
  ctx.fillText(d.card.position.short, sideX, top + 86);
  const rule = (y: number) => {
    ctx.globalAlpha = 0.35;
    ctx.fillRect(sideX - innerW * 0.09, y, innerW * 0.18, 2);
    ctx.globalAlpha = 1;
  };
  rule(top + 138);
  // Team bib (or league crest)
  if (d.teamColor) {
    ctx.fillStyle = d.teamColor;
    roundRect(ctx, sideX - 32, top + 152, 64, 40, 8);
    ctx.fill();
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.25)';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = ink;
  }
  rule(top + 206);
  ctx.lineWidth = 4;
  ctx.strokeStyle = ink;
  ctx.beginPath();
  ctx.arc(sideX, top + 248, 28, 0, Math.PI * 2);
  ctx.stroke();
  ctx.font = font(23, 800, true);
  ctx.textBaseline = 'middle';
  ctx.fillText('FL', sideX, top + 249);
  ctx.textBaseline = 'top';

  // Portrait: silhouette + initials
  const topH = (CY + CH - top) * 0.47;
  const size = topH;
  const px = padX + innerW * 0.28 + (innerW * 0.78 - size) / 2 + innerW * 0.06;
  ctx.globalAlpha = 0.28;
  ctx.beginPath();
  ctx.arc(px + size * 0.5, top + size * 0.34, size * 0.17, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(px + size * 0.14, top + size);
  ctx.bezierCurveTo(px + size * 0.14, top + size * 0.7, px + size * 0.3, top + size * 0.58, px + size * 0.5, top + size * 0.58);
  ctx.bezierCurveTo(px + size * 0.7, top + size * 0.58, px + size * 0.86, top + size * 0.7, px + size * 0.86, top + size);
  ctx.closePath();
  ctx.fill();
  ctx.globalAlpha = 0.55;
  ctx.font = font(70, 700, true);
  ctx.fillText(initials(d.name), px + size * 0.5, top + size * 0.62);
  ctx.globalAlpha = 1;

  // Name
  const nameTop = top + topH + 14;
  const display = d.name.length > 16 ? d.name.split(' ').slice(-1)[0] : d.name;
  const nm = fitText(ctx, display.toUpperCase(), innerW, 50, 700, false, 32);
  ctx.font = font(nm.size, 700);
  ctx.fillText(nm.text, CX + CW / 2, nameTop + (50 - nm.size) / 2);
  ctx.globalAlpha = 0.2;
  ctx.fillStyle = '#000';
  ctx.fillRect(padX, nameTop + 66, innerW, 2);
  ctx.globalAlpha = 1;
  ctx.fillStyle = ink;

  // Attributes, two columns
  const attrTop = nameTop + 86;
  const colW = innerW / 2;
  d.card.attributes.forEach((a, i) => {
    const col = i < 3 ? 0 : 1;
    const row = i % 3;
    const ax = padX + col * (colW + 14) + 8;
    const ay = attrTop + row * 50;
    ctx.textAlign = 'left';
    ctx.font = font(40, 700);
    ctx.fillText(String(a.value), ax, ay);
    ctx.font = font(40, 500);
    ctx.fillText(a.short, ax + 66, ay);
  });
  ctx.globalAlpha = 0.25;
  ctx.fillRect(CX + CW / 2, attrTop, 2, 140);
  ctx.globalAlpha = 1;
  ctx.restore();
};

export const renderCardImage = async (d: CardShareData): Promise<Blob> => {
  await loadFonts();
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = C.wall;
  ctx.fillRect(0, 0, W, H);
  const glow = ctx.createRadialGradient(W / 2, -80, 0, W / 2, -80, W * 0.75);
  glow.addColorStop(0, C.green);
  glow.addColorStop(1, 'rgba(10, 228, 72, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H * 0.5);

  ctx.textBaseline = 'top';
  ctx.textAlign = 'left';
  ctx.fillStyle = C.cream;
  ctx.font = font(30, 600, true);
  ctx.fillText('FUTSAL LEAGUE', 64, 48);

  drawCard(ctx, d);

  // Under the card: name, position, key numbers
  let y = CY + CH + 48;
  ctx.textAlign = 'center';
  const nm = fitText(ctx, d.name, W - 128, 56, 700, true, 36);
  ctx.font = font(nm.size, 700, true);
  ctx.fillStyle = C.cream;
  ctx.fillText(nm.text, W / 2, y);
  y += nm.size + 18;
  ctx.font = font(28, 400);
  ctx.fillStyle = C.dust;
  ctx.fillText(`${d.card.position.name} · ${d.card.position.role}`, W / 2, y);
  y += 46;
  ctx.font = font(28, 600);
  ctx.fillStyle = C.cream;
  ctx.fillText(d.statsLine, W / 2, y);

  ctx.font = font(20, 400);
  ctx.fillStyle = '#5d5d53';
  ctx.textBaseline = 'bottom';
  ctx.fillText(d.footer, W / 2, H - 28);

  return new Promise((resolve, reject) =>
    canvas.toBlob(b => (b ? resolve(b) : reject(new Error('Не вдалося створити зображення'))), 'image/png')
  );
};
