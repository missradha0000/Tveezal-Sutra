/**
 * Client-side visual download utilities for Tveezal Sutra.
 * Supports downloading both generated studio raster assets (.jpg)
 * and crisp high-DPI canvas-rendered tool workflow / guide cards (.png).
 */

function triggerBlobOrUrlDownload(href: string, filename: string) {
  const link = document.createElement('a');
  link.href = href;
  link.download = filename;
  link.rel = 'noopener';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export async function downloadRasterImage(
  src: string,
  filename: string,
): Promise<void> {
  try {
    const response = await fetch(src);
    const blob = await response.blob();
    const objectUrl = URL.createObjectURL(blob);
    triggerBlobOrUrlDownload(objectUrl, filename);
    window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);
  } catch {
    triggerBlobOrUrlDownload(src, filename);
  }
}

export interface GeneratedCardVisualSpec {
  filename: string;
  accentHex: string;
  accentTextHex?: string;
  categoryLabel: string;
  title: string;
  subtitle: string;
  steps?: string[];
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number,
): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
      if (lines.length === maxLines) break;
    } else {
      current = test;
    }
  }
  if (current && lines.length < maxLines) {
    lines.push(current);
  }
  return lines;
}

/**
 * Renders a crisp 1200x750 visual summary card as a PNG and downloads it locally.
 */
export function downloadGeneratedCardPng(spec: GeneratedCardVisualSpec): void {
  const width = 1200;
  const height = 750;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Clean alabaster background
  ctx.fillStyle = '#F4F7FB';
  ctx.fillRect(0, 0, width, height);

  // Soft radial category glow
  const glow = ctx.createRadialGradient(
    width * 0.82,
    height * 0.22,
    40,
    width * 0.82,
    height * 0.22,
    460,
  );
  glow.addColorStop(0, `${spec.accentHex}2E`);
  glow.addColorStop(1, `${spec.accentHex}00`);
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  // Main elevated white card
  const cardX = 72;
  const cardY = 64;
  const cardW = width - 144;
  const cardH = height - 128;

  ctx.save();
  ctx.shadowColor = 'rgba(15, 23, 42, 0.08)';
  ctx.shadowBlur = 36;
  ctx.shadowOffsetY = 14;
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 32);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.restore();

  // Subtle hairline border
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 32);
  ctx.strokeStyle = '#E2E8F0';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Top full-color accent rule clipped cleanly inside top corners
  ctx.save();
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 32);
  ctx.clip();
  ctx.fillStyle = spec.accentHex;
  ctx.fillRect(cardX, cardY, cardW, 14);
  ctx.restore();

  // Category label
  ctx.fillStyle = spec.accentHex;
  ctx.font = '700 22px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(spec.categoryLabel, cardX + 64, cardY + 86);

  // Title
  ctx.fillStyle = '#0F172A';
  ctx.font = '800 46px "Plus Jakarta Sans", system-ui, sans-serif';
  const titleLines = wrapCanvasText(ctx, spec.title, cardW - 128, 2);
  titleLines.forEach((line, idx) => {
    ctx.fillText(line, cardX + 64, cardY + 148 + idx * 58);
  });

  const afterTitleY = cardY + 148 + titleLines.length * 58 + 8;

  // Subtitle
  ctx.fillStyle = '#475569';
  ctx.font = '500 24px "DM Sans", system-ui, sans-serif';
  const subLines = wrapCanvasText(ctx, spec.subtitle, cardW - 128, 2);
  subLines.forEach((line, idx) => {
    ctx.fillText(line, cardX + 64, afterTitleY + idx * 36);
  });

  // Steps / highlights cards
  const steps = spec.steps ?? [
    'Select or paste your input locally',
    'Process right inside your browser tab',
    'Save clean output with zero login',
  ];

  const stepStartY = afterTitleY + subLines.length * 36 + 38;
  const stepGap = 20;
  const stepW = (cardW - 128 - stepGap * (steps.length - 1)) / steps.length;

  steps.forEach((step, idx) => {
    const sx = cardX + 64 + idx * (stepW + stepGap);
    const sy = stepStartY;
    const sh = 148;

    drawRoundedRect(ctx, sx, sy, stepW, sh, 20);
    ctx.fillStyle = '#F8FAFC';
    ctx.fill();
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Step number badge
    drawRoundedRect(ctx, sx + 22, sy + 22, 42, 42, 12);
    ctx.fillStyle = spec.accentHex;
    ctx.fill();
    ctx.fillStyle = spec.accentTextHex ?? '#FFFFFF';
    ctx.font = '800 20px "JetBrains Mono", monospace';
    ctx.fillText(`0${idx + 1}`, sx + 31, sy + 50);

    // Step copy
    ctx.fillStyle = '#1E293B';
    ctx.font = '700 20px "DM Sans", system-ui, sans-serif';
    const lines = wrapCanvasText(ctx, step, stepW - 44, 2);
    lines.forEach((line, lineIdx) => {
      ctx.fillText(line, sx + 22, sy + 98 + lineIdx * 28);
    });
  });

  // Quiet Brand Footer inside visual
  const footerY = cardY + cardH - 42;
  ctx.fillStyle = '#64748B';
  ctx.font = '600 20px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(
    'Tveezal Sutra · 100% Client-Side Browser Tools · Zero Login',
    cardX + 64,
    footerY,
  );

  // 5-color spectrum bar on bottom right
  const colors = ['#E53935', '#FFB300', '#1E88E5', '#43A047', '#8E24AA'];
  const barW = 170;
  const barX = cardX + cardW - 64 - barW;
  const barY = footerY - 12;
  colors.forEach((color, idx) => {
    ctx.fillStyle = color;
    ctx.fillRect(barX + idx * (barW / 5), barY, barW / 5, 10);
  });

  const dataUrl = canvas.toDataURL('image/png');
  triggerBlobOrUrlDownload(dataUrl, spec.filename);
}
