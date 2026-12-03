import { CanvasTexture, SRGBColorSpace } from "three";

const FONT = '"Archivo", "Helvetica Neue", Arial, sans-serif';

export function canvasTexture(width: number, height: number, draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!;
  draw(ctx, width, height);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

/** Book spine with the skill name set vertically. */
export function spineTexture(label: string, bg: string, fg: string) {
  return canvasTexture(96, 512, (ctx, w, h) => {
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = fg;
    ctx.fillRect(0, 28, w, 6);
    ctx.fillRect(0, h - 34, w, 6);
    ctx.save();
    ctx.translate(w / 2 + 12, h / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.textAlign = "center";
    let size = 44;
    ctx.font = `800 ${size}px ${FONT}`;
    while (ctx.measureText(label).width > h - 90 && size > 18) ctx.font = `800 ${--size}px ${FONT}`;
    ctx.fillText(label, 0, 0);
    ctx.restore();
  });
}

/** Neon "uzair." sign: glowing tube text on transparent ground. */
export function neonTexture() {
  return canvasTexture(1024, 320, (ctx, w, h) => {
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `600 200px ${FONT}`;
    for (const [blur, color] of [[48, "#e07a4f"], [20, "#ff9a6b"], [6, "#ffe1cc"]] as const) {
      ctx.shadowColor = color;
      ctx.shadowBlur = blur;
      ctx.fillStyle = blur === 6 ? "#fff1e8" : color;
      ctx.fillText("uzair.", w / 2, h / 2 + 10);
    }
  });
}

/** A pinned index card on the corkboard. */
export function cardTexture(lines: [string, string, string], accent: string) {
  return canvasTexture(512, 360, (ctx, w, h) => {
    ctx.fillStyle = "#f4ead8";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = accent;
    ctx.fillRect(0, 0, w, 18);
    ctx.fillStyle = "#1a1f33";
    ctx.font = `900 54px ${FONT}`;
    ctx.fillText(lines[0], 32, 110, w - 64);
    ctx.font = `600 32px ${FONT}`;
    ctx.fillText(lines[1], 32, 175, w - 64);
    ctx.fillStyle = "#6b6a72";
    ctx.font = `500 28px ${FONT}`;
    ctx.fillText(lines[2], 32, 300, w - 64);
  });
}

/** Wood planks for the floor. */
export function floorTexture() {
  return canvasTexture(1024, 1024, (ctx, w, h) => {
    const tones = ["#3a281e", "#422e22", "#36251b", "#46311f"];
    const plank = h / 10;
    for (let i = 0; i < 10; i++) {
      for (let x = (i % 2) * -180; x < w; x += 360) {
        ctx.fillStyle = tones[(i * 3 + Math.abs(x)) % tones.length];
        ctx.fillRect(x, i * plank, 360, plank);
        ctx.fillStyle = "#24180f";
        ctx.fillRect(x, i * plank, 3, plank);
      }
      ctx.fillRect(0, i * plank, w, 3);
    }
  });
}

/** IDE screen; call draw(progress) each tick to "type" the code. */
const CODE = [
  ["const ", "#ff8a5c"], ["portfolio", "#f4ead8"], [" = () => {", "#9aa0b4"], ["\n", ""],
  ["  const ", "#ff8a5c"], ["[idea, ship]", "#7cc4ff"], [" = useState(", "#9aa0b4"], ["'clear'", "#a5e3a0"], [");", "#9aa0b4"], ["\n", ""],
  ["  return ", "#ff8a5c"], ["(", "#9aa0b4"], ["\n", ""],
  ["    <", "#9aa0b4"], ["Room", "#7cc4ff"], [" built", "#ffd27c"], ["=", "#9aa0b4"], ["\"in code\"", "#a5e3a0"], [">", "#9aa0b4"], ["\n", ""],
  ["      <", "#9aa0b4"], ["Monitor", "#7cc4ff"], [" onClick", "#ffd27c"], ["={", "#9aa0b4"], ["showWork", "#f4ead8"], ["} />", "#9aa0b4"], ["\n", ""],
  ["      <", "#9aa0b4"], ["Shelf", "#7cc4ff"], [" books", "#ffd27c"], ["={", "#9aa0b4"], ["skills", "#f4ead8"], ["} />", "#9aa0b4"], ["\n", ""],
  ["      <", "#9aa0b4"], ["Window", "#7cc4ff"], [" to", "#ffd27c"], ["=", "#9aa0b4"], ["\"contact\"", "#a5e3a0"], [" />", "#9aa0b4"], ["\n", ""],
  ["    </", "#9aa0b4"], ["Room", "#7cc4ff"], [">", "#9aa0b4"], ["\n", ""],
  ["  );", "#9aa0b4"], ["\n", ""], ["};", "#9aa0b4"], ["\n", ""], ["\n", ""],
  ["// click anything in the room →", "#6b7290"],
] as const;
export const CODE_LENGTH = CODE.reduce((n, [t]) => n + t.length, 0);

export function drawScreen(ctx: CanvasRenderingContext2D, w: number, h: number, typed: number, caret: boolean) {
  ctx.fillStyle = "#0e1426";
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = "#151c33";
  ctx.fillRect(0, 0, w, 54);
  ["#ff6a3d", "#ffd27c", "#a5e3a0"].forEach((c, i) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(34 + i * 30, 27, 9, 0, Math.PI * 2); ctx.fill(); });
  ctx.fillStyle = "#9aa0b4";
  ctx.font = `600 22px ${FONT}`;
  ctx.fillText("uzair.dev — Room.tsx", 140, 35);
  ctx.font = `500 30px "SFMono-Regular", Consolas, monospace`;
  let x = 40, y = 112, left = typed;
  for (const [text, color] of CODE) {
    if (left <= 0) break;
    if (text === "\n") { x = 40; y += 46; left -= 1; continue; }
    const part = text.slice(0, left);
    ctx.fillStyle = color ?? "#f4ead8";
    ctx.fillText(part, x, y);
    x += ctx.measureText(part).width;
    left -= text.length;
  }
  if (caret) { ctx.fillStyle = "#ff6a3d"; ctx.fillRect(x + 2, y - 26, 14, 32); }
}
