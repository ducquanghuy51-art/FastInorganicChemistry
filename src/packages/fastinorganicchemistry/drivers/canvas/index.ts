import { FastInorganicChemistryError } from '../../errors/index.js';
import { toViewportPoint } from '../../ir/index.js';
import { resolveTheme } from '../../themes/index.js';
import type {
  Canvas2DContextLike,
  RenderCanvasOptions,
  SceneIR,
  ScenePrimitive,
  ThemeSpec,
  Viewport,
} from '../../types/index.js';

function drawRoundedRect(
  ctx: Canvas2DContextLike,
  x: number,
  y: number,
  w: number,
  h: number,
): void {
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + w, y);
  ctx.lineTo(x + w, y + h);
  ctx.lineTo(x, y + h);
  ctx.closePath();
}

function drawPrimitive(
  ctx: Canvas2DContextLike,
  p: ScenePrimitive,
  vp: Viewport,
  theme: ThemeSpec,
): void {
  ctx.save();
  ctx.globalAlpha = p.opacity ?? 1;
  ctx.lineWidth = p.strokeWidth ?? 1.5;
  ctx.strokeStyle = p.stroke ?? theme.slots.ink;
  ctx.setLineDash(p.dash ? [...p.dash] : []);

  switch (p.kind) {
    case 'line': {
      const [x1, y1] = toViewportPoint(p.from, vp);
      const [x2, y2] = toViewportPoint(p.to, vp);
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      break;
    }
    case 'polyline':
    case 'polygon': {
      if (p.points.length === 0) break;
      ctx.beginPath();
      const [x0, y0] = toViewportPoint(p.points[0]!, vp);
      ctx.moveTo(x0, y0);
      for (let i = 1; i < p.points.length; i += 1) {
        const [xi, yi] = toViewportPoint(p.points[i]!, vp);
        ctx.lineTo(xi, yi);
      }
      if (p.kind === 'polygon' || p.closed) {
        ctx.closePath();
      }
      const fill = p.fill ?? (p.kind === 'polygon' ? theme.slots.primary : 'none');
      if (fill !== 'none') {
        ctx.fillStyle = fill;
        ctx.fill();
      }
      if (p.stroke !== 'none') {
        ctx.stroke();
      }
      break;
    }
    case 'circle': {
      const [cx, cy] = toViewportPoint(p.center, vp);
      ctx.beginPath();
      ctx.arc(cx, cy, p.radiusPx, 0, Math.PI * 2);
      const fill = p.fill ?? theme.slots.primary;
      if (fill !== 'none') {
        ctx.fillStyle = fill;
        ctx.fill();
      }
      if (p.stroke !== 'none') {
        ctx.stroke();
      }
      break;
    }
    case 'ellipse': {
      const [cx, cy] = toViewportPoint(p.center, vp);
      ctx.beginPath();
      ctx.ellipse(cx, cy, p.rxPx, p.ryPx, 0, 0, Math.PI * 2);
      const fill = p.fill ?? 'none';
      if (fill !== 'none') {
        ctx.fillStyle = fill;
        ctx.fill();
      }
      if (p.stroke !== 'none') {
        ctx.stroke();
      }
      break;
    }
    case 'rect': {
      const [x, y] = toViewportPoint(p.at, vp);
      drawRoundedRect(ctx, x, y, p.widthPx, p.heightPx);
      const fill = p.fill ?? 'none';
      if (fill !== 'none') {
        ctx.fillStyle = fill;
        ctx.fill();
      }
      if (p.stroke !== 'none') {
        ctx.stroke();
      }
      break;
    }
    case 'arrow': {
      const [x1, y1] = toViewportPoint(p.from, vp);
      const [x2, y2] = toViewportPoint(p.to, vp);
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();

      const angle = Math.atan2(y2 - y1, x2 - x1);
      const head = p.headSizePx ?? 8;
      const hx1 = x2 - head * Math.cos(angle - Math.PI / 6);
      const hy1 = y2 - head * Math.sin(angle - Math.PI / 6);
      const hx2 = x2 - head * Math.cos(angle + Math.PI / 6);
      const hy2 = y2 - head * Math.sin(angle + Math.PI / 6);
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.moveTo(x2, y2);
      ctx.lineTo(hx1, hy1);
      ctx.lineTo(hx2, hy2);
      ctx.closePath();
      ctx.fillStyle = p.stroke ?? theme.slots.ink;
      ctx.fill();
      break;
    }
    case 'text': {
      const [x0, y0] = toViewportPoint(p.at, vp);
      const x = x0 + (p.dxPx ?? 0);
      const y = y0 + (p.dyPx ?? 0);
      const weight = p.fontWeight === 'bold' ? '700' : p.fontWeight === 'semibold' ? '600' : p.fontWeight === 'medium' ? '500' : '400';
      const fontSize = p.fontSize ?? 12;
      ctx.font = `${weight} ${fontSize}px "Plus Jakarta Sans", system-ui, sans-serif`;
      ctx.fillStyle = p.fill ?? theme.slots.ink;
      ctx.textAlign = p.align === 'middle' ? 'center' : p.align === 'end' ? 'right' : 'left';
      ctx.textBaseline = p.baseline === 'hanging' ? 'top' : p.baseline === 'alphabetic' ? 'alphabetic' : 'middle';
      ctx.fillText(p.text, x, y);
      break;
    }
    case 'path': {
      // Minimal deterministic fallback for simple M/L path commands
      const tokens = p.d.match(/[MLZ]|-?\d+(?:\.\d+)?/gi);
      if (tokens) {
        ctx.beginPath();
        let i = 0;
        while (i < tokens.length) {
          const cmd = tokens[i]!;
          if (cmd === 'M' || cmd === 'm') {
            ctx.moveTo(Number(tokens[i + 1] ?? 0), Number(tokens[i + 2] ?? 0));
            i += 3;
          } else if (cmd === 'L' || cmd === 'l') {
            ctx.lineTo(Number(tokens[i + 1] ?? 0), Number(tokens[i + 2] ?? 0));
            i += 3;
          } else if (cmd === 'Z' || cmd === 'z') {
            ctx.closePath();
            i += 1;
          } else {
            i += 1;
          }
        }
        if (p.fill && p.fill !== 'none') {
          ctx.fillStyle = p.fill;
          ctx.fill();
        }
        if (p.stroke !== 'none') {
          ctx.stroke();
        }
      }
      break;
    }
  }

  ctx.restore();
}

export function renderCanvas(
  scene: SceneIR,
  ctx: Canvas2DContextLike,
  options?: RenderCanvasOptions,
): void {
  const op = 'renderCanvas';
  if (!scene || scene.kind !== 'SceneIR') {
    throw new FastInorganicChemistryError('WRONG_KIND', op, 'Expected a valid SceneIR object.');
  }
  if (!ctx || typeof ctx.beginPath !== 'function') {
    throw new FastInorganicChemistryError('INVALID_INPUT', op, 'Expected a valid Canvas2DContextLike instance.');
  }

  const theme = resolveTheme(options?.theme ?? scene.theme);
  const includeBg = options?.includeBackground ?? theme.showBackground;
  const visibleSet = options?.visibleLayers ? new Set(options.visibleLayers) : null;
  const dpr = options?.dpr ?? 1;

  ctx.save();
  if (dpr !== 1) {
    ctx.scale(dpr, dpr);
  }
  ctx.clearRect(0, 0, scene.width, scene.height);

  if (includeBg) {
    ctx.fillStyle = theme.slots.canvas;
    ctx.fillRect(0, 0, scene.width, scene.height);
  }

  for (const layer of scene.layers) {
    if (layer.visible === false) continue;
    if (visibleSet && !visibleSet.has(layer.id)) continue;
    for (const prim of layer.primitives) {
      drawPrimitive(ctx, prim, scene.viewport, theme);
    }
  }

  ctx.restore();
}

export const CanvasDriver = Object.freeze({
  kind: 'CanvasDriver' as const,
  name: 'fastinorganicchemistry/canvas',
  render: renderCanvas,
});
