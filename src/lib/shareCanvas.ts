// Game day summary image drawn directly on a <canvas>.
//
// Why not an HTML snapshot: snapshot libraries freeze each element's measured size, and
// iPhone Safari paints the text slightly wider inside the snapshot, so names got cut or
// overlapped. On a canvas the same engine measures and draws the text, so the layout
// always matches what is painted.
import { GameDay, Player, Team, TeamDayStats } from '@/types';
import { DayPlayerStats } from './stats';
import { ACHIEVEMENTS, AchievementEvent } from './achievements';

const W = 1080;
const PAD = 64;
const INNER = W - PAD * 2;
const PANEL_PAD = 32;

export const C = {
  wall: '#0e100f',
  panel: '#191919',
  line: '#42433d',
  cream: '#fffce1',
  dust: '#8a8a7c',
  chip: '#0e100f',
  green: 'rgba(10, 228, 72, 0.22)',
};
export const FAMILY = "'Inter Tight', 'Segoe UI', system-ui, -apple-system, sans-serif";
export const font = (size: number, weight = 400, italic = false) => `${italic ? 'italic ' : ''}${weight} ${size}px ${FAMILY}`;

export interface ShareData {
  gameDay: GameDay;
  title: string; // "26 листопада"
  subtitle: string; // "Четвер, 2026"
  standings: TeamDayStats[];
  dayStats: DayPlayerStats[];
  achievements: AchievementEvent[];
  players: Player[];
  teams: Team[];
  footer: string;
}

type Ctx = CanvasRenderingContext2D;

/** Makes sure the web font is ready, otherwise the canvas silently uses a fallback. */
export const loadFonts = async () => {
  if (!('fonts' in document)) return;
  try {
    await Promise.all([
      document.fonts.load(font(64, 600, true), 'Аа0'),
      document.fonts.load(font(28, 600), 'Аа0'),
      document.fonts.load(font(28, 400), 'Аа0'),
    ]);
  } catch {
    // fall back to system fonts; layout still matches because we measure on the canvas
  }
};

export const roundRect = (ctx: Ctx, x: number, y: number, w: number, h: number, r: number) => {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
};

/** Text that fits maxWidth: first try smaller sizes, then cut with "…". */
export const fitText = (ctx: Ctx, text: string, maxWidth: number, size: number, weight = 400, italic = false, minSize = size) => {
  for (let s = size; s >= minSize; s -= 2) {
    ctx.font = font(s, weight, italic);
    if (ctx.measureText(text).width <= maxWidth) return { text, size: s };
  }
  ctx.font = font(minSize, weight, italic);
  let t = text;
  while (t.length > 1 && ctx.measureText(`${t}…`).width > maxWidth) t = t.slice(0, -1);
  return { text: `${t.trimEnd()}…`, size: minSize };
};

interface Block {
  height: number;
  draw: (ctx: Ctx, y: number) => void;
}

const panel = (contentHeight: number, drawContent: (ctx: Ctx, x: number, y: number) => void, width = INNER, x = PAD): Block => ({
  height: contentHeight + PANEL_PAD * 2,
  draw: (ctx, y) => {
    ctx.fillStyle = C.panel;
    roundRect(ctx, x, y, width, contentHeight + PANEL_PAD * 2, 28);
    ctx.fill();
    ctx.strokeStyle = C.line;
    ctx.lineWidth = 1;
    ctx.stroke();
    drawContent(ctx, x + PANEL_PAD, y + PANEL_PAD);
  },
});

const label = (ctx: Ctx, text: string, x: number, y: number) => {
  ctx.font = font(22, 600);
  ctx.fillStyle = C.dust;
  ctx.textBaseline = 'top';
  ctx.textAlign = 'left';
  const spaced = text.toUpperCase().split('').join(' ');
  ctx.fillText(spaced, x, y);
};

export const renderShareImage = async (d: ShareData): Promise<Blob> => {
  await loadFonts();
  const measure = document.createElement('canvas').getContext('2d')!;
  const name = (id: string) => d.players.find(p => p.id === id)?.name ?? '?';
  const blocks: Block[] = [];
  const GAP = 32;

  // --- header ---------------------------------------------------------------------
  const countText = String(d.gameDay.matches.length);
  measure.font = font(56, 600);
  const rightW = Math.max(measure.measureText(countText).width, (measure.font = font(24, 400), measure.measureText('матчів').width)) + 24;
  const title = fitText(measure, d.title, INNER - rightW, 72, 600, true, 44);
  blocks.push({
    height: 40 + 12 + title.size + 16 + 30,
    draw: (ctx, y) => {
      ctx.textBaseline = 'top';
      ctx.textAlign = 'left';
      ctx.fillStyle = C.cream;
      ctx.font = font(30, 600, true);
      ctx.fillText('FUTSAL LEAGUE', PAD, y);
      ctx.font = font(title.size, 600, true);
      ctx.fillText(title.text, PAD, y + 52);
      ctx.font = font(26, 400);
      ctx.fillStyle = C.dust;
      ctx.fillText(d.subtitle, PAD, y + 52 + title.size + 16);
      ctx.textAlign = 'right';
      ctx.fillStyle = C.cream;
      ctx.font = font(56, 600, true);
      ctx.fillText(countText, W - PAD, y + 40);
      ctx.font = font(24, 400);
      ctx.fillStyle = C.dust;
      ctx.fillText('матчів', W - PAD, y + 104);
    },
  });

  // --- standings --------------------------------------------------------------------
  const table = d.standings.filter(t => t.matchesPlayed > 0);
  if (table.length) {
    const ROW = 76;
    const contentW = INNER - PANEL_PAD * 2;
    blocks.push(
      panel(40 + 36 + table.length * ROW, (ctx, x, y) => {
        label(ctx, 'Таблиця дня', x, y);
        const colO = x + contentW;
        const colWdl = colO - 150;
        const colI = colWdl - 120;
        ctx.font = font(20, 600);
        ctx.fillStyle = C.dust;
        ctx.textAlign = 'center';
        ctx.fillText('І', colI, y + 48);
        ctx.fillText('В-Н-П', colWdl, y + 48);
        ctx.textAlign = 'right';
        ctx.fillText('О', colO, y + 48);
        table.forEach((t, i) => {
          const top = y + 76 + i * ROW;
          ctx.strokeStyle = C.line;
          ctx.beginPath();
          ctx.moveTo(x, top);
          ctx.lineTo(x + contentW, top);
          ctx.stroke();
          const mid = top + ROW / 2;
          ctx.textBaseline = 'middle';
          ctx.textAlign = 'left';
          ctx.font = font(30, 600);
          ctx.fillStyle = i === 0 ? C.cream : C.dust;
          ctx.fillText(String(i + 1), x, mid);
          ctx.fillStyle = t.teamColor;
          roundRect(ctx, x + 44, mid - 11, 22, 22, 6);
          ctx.fill();
          const tn = fitText(ctx, t.teamName, colI - 60 - (x + 82), 32, i === 0 ? 700 : 600);
          ctx.fillStyle = C.cream;
          ctx.fillText(tn.text, x + 82, mid);
          ctx.font = font(28, 400);
          ctx.fillStyle = C.dust;
          ctx.textAlign = 'center';
          ctx.fillText(String(t.matchesPlayed), colI, mid);
          ctx.fillText(`${t.wins}-${t.draws}-${t.losses}`, colWdl, mid);
          ctx.textAlign = 'right';
          ctx.fillStyle = C.cream;
          ctx.font = font(38, 700, true);
          ctx.fillText(String(t.points), colO, mid);
        });
        ctx.textBaseline = 'top';
      })
    );
  }

  // --- MVP --------------------------------------------------------------------------
  const mvpId = d.gameDay.mvpPlayerId;
  if (mvpId) {
    const s = d.dayStats.find(x => x.playerId === mvpId);
    const contentW = INNER - PANEL_PAD * 2;
    const nm = fitText(measure, name(mvpId), contentW, 52, 700, true, 34);
    blocks.push(
      panel(30 + 12 + nm.size + (s ? 44 : 0), (ctx, x, y) => {
        label(ctx, 'MVP дня', x, y);
        ctx.font = font(nm.size, 700, true);
        ctx.fillStyle = C.cream;
        ctx.fillText(nm.text, x, y + 42);
        if (s) {
          ctx.font = font(26, 400);
          ctx.fillStyle = C.dust;
          ctx.fillText(`${s.goals} гол. · ${s.assists} пас · ${s.wins}В ${s.draws}Н ${s.losses}П`, x, y + 42 + nm.size + 14);
        }
      })
    );
  }

  // --- scorers / assisters ------------------------------------------------------------
  const scorers = d.dayStats.filter(s => s.goals > 0).sort((a, b) => b.goals - a.goals || b.assists - a.assists).slice(0, 5);
  const assisters = d.dayStats.filter(s => s.assists > 0).sort((a, b) => b.assists - a.assists).slice(0, 5);
  // Teams each player scored for today (a mid-day transfer can mean two)
  const teamColor = (id: string) => d.teams.find(t => t.id === id)?.color ?? C.dust;
  const scoredFor = new Map<string, string[]>();
  d.gameDay.matches.forEach(m =>
    m.goals.forEach(g => {
      const list = scoredFor.get(g.playerId) ?? [];
      if (!list.includes(g.teamId)) list.push(g.teamId);
      scoredFor.set(g.playerId, list);
    })
  );
  const LINE = 50;
  const DOT = 18;
  const listPanel = (title: string, rows: { id: string; n: number; colors?: string[] }[], width: number, x: number): Block =>
    panel(40 + rows.length * LINE, (ctx, px, py) => {
      label(ctx, title, px, py);
      const contentW = width - PANEL_PAD * 2;
      rows.forEach((r, i) => {
        const y = py + 48 + i * LINE;
        ctx.textBaseline = 'top';
        ctx.font = font(28, 700);
        ctx.textAlign = 'right';
        ctx.fillStyle = C.cream;
        ctx.fillText(String(r.n), px + contentW, y);
        const numW = ctx.measureText(String(r.n)).width + 24;
        const colors = r.colors ?? [];
        colors.forEach((c, ci) => {
          ctx.beginPath();
          ctx.arc(px + DOT / 2 + ci * (DOT + 6), y + 16, DOT / 2, 0, Math.PI * 2);
          ctx.fillStyle = c;
          ctx.fill();
        });
        const dotsW = colors.length ? colors.length * (DOT + 6) + 6 : 0;
        const nm = fitText(ctx, name(r.id), contentW - numW - dotsW, 28, 400, false, 22);
        ctx.font = font(nm.size, 400);
        ctx.textAlign = 'left';
        ctx.fillStyle = C.cream;
        ctx.fillText(nm.text, px + dotsW, y + (28 - nm.size) / 2);
      });
    }, width, x);

  if (scorers.length || assisters.length) {
    const both = scorers.length > 0 && assisters.length > 0;
    const colW = both ? (INNER - 24) / 2 : INNER;
    const left = scorers.length ? listPanel('Бомбардири', scorers.map(s => ({ id: s.playerId, n: s.goals, colors: (scoredFor.get(s.playerId) ?? []).map(teamColor) })), colW, PAD) : null;
    const right = assisters.length
      ? listPanel('Асистенти', assisters.map(s => ({ id: s.playerId, n: s.assists })), colW, both ? PAD + colW + 24 : PAD)
      : null;
    const h = Math.max(left?.height ?? 0, right?.height ?? 0);
    blocks.push({
      height: h,
      draw: (ctx, y) => {
        left?.draw(ctx, y);
        right?.draw(ctx, y);
      },
    });
  }

  // --- achievements (chips wrap by measured width) -----------------------------------
  if (d.achievements.length) {
    const contentW = INNER - PANEL_PAD * 2;
    const CHIP_H = 56;
    const items = d.achievements.slice(0, 8).map(e => {
      const def = ACHIEVEMENTS[e.achievementId];
      const fitted = fitText(measure, `${def.icon} ${def.title} — ${name(e.playerId)}`, contentW - 40, 24, 600, false, 20);
      measure.font = font(fitted.size, 600);
      return { ...fitted, w: measure.measureText(fitted.text).width + 40 };
    });
    const rows: (typeof items)[] = [[]];
    let used = 0;
    items.forEach(it => {
      if (used > 0 && used + 12 + it.w > contentW) {
        rows.push([]);
        used = 0;
      }
      rows[rows.length - 1].push(it);
      used += (used ? 12 : 0) + it.w;
    });
    blocks.push(
      panel(40 + rows.length * (CHIP_H + 12) - 12, (ctx, x, y) => {
        label(ctx, 'Досягнення дня', x, y);
        rows.forEach((row, ri) => {
          let cx = x;
          const cy = y + 40 + ri * (CHIP_H + 12);
          row.forEach(it => {
            ctx.fillStyle = C.chip;
            roundRect(ctx, cx, cy, it.w, CHIP_H, CHIP_H / 2);
            ctx.fill();
            ctx.strokeStyle = C.line;
            ctx.stroke();
            ctx.font = font(it.size, 600);
            ctx.fillStyle = C.cream;
            ctx.textBaseline = 'middle';
            ctx.textAlign = 'left';
            ctx.fillText(it.text, cx + 20, cy + CHIP_H / 2);
            cx += it.w + 12;
          });
        });
        ctx.textBaseline = 'top';
      })
    );
  }

  // --- canvas -------------------------------------------------------------------------
  const FOOT = 70;
  const contentH = blocks.reduce((s, b) => s + b.height, 0) + GAP * (blocks.length - 1);
  const H = Math.max(1350, PAD + contentH + GAP + FOOT);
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

  let y = PAD;
  blocks.forEach(b => {
    ctx.textBaseline = 'top';
    b.draw(ctx, y);
    y += b.height + GAP;
  });

  ctx.font = font(20, 400);
  ctx.fillStyle = '#5d5d53';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'bottom';
  ctx.fillText(d.footer, W / 2, H - 28);

  return new Promise((resolve, reject) =>
    canvas.toBlob(b => (b ? resolve(b) : reject(new Error('Не вдалося створити зображення'))), 'image/png')
  );
};
