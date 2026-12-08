import * as THREE from "three";

export const CODE = [
  'import { Hero } from "@/ui";',
  'import { cms } from "@/lib/cms";',
  "",
  "export default async function Page() {",
  '  const posts = await cms.latest("news");',
  "  return (",
  '    <main className="min-h-screen">',
  '      <Hero title="Design. Develop." />',
  "      <Posts items={posts} />",
  "    </main>",
  "  );",
  "}",
];
const TOTAL = CODE.join("\n").length;

const KEYWORDS = /\b(import|from|export|default|async|function|const|await|return)\b/g;

export function createScreen(w = 1024, h = 640) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;

  function draw(progress: number, power = 1) {
    ctx.fillStyle = "#0f0f10";
    ctx.fillRect(0, 0, w, h);
    if (power <= 0.01) {
      texture.needsUpdate = true;
      return;
    }
    ctx.globalAlpha = power;

    ctx.fillStyle = "#161617";
    ctx.fillRect(0, 0, w, 44);
    ["#ff8a5c", "#ff5a1f", "#ffb08f"].forEach((c, i) => {
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.arc(24 + i * 24, 22, 7, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.fillStyle = "rgba(255,255,255,0.5)";
    ctx.font = "18px monospace";
    ctx.fillText("app/page.tsx — portfolio", 110, 28);

    let left = Math.floor(TOTAL * progress);
    ctx.font = "19px monospace";
    CODE.forEach((line, i) => {
      if (left <= 0) return;
      const shown = line.slice(0, left);
      left -= line.length + 1;
      const y = 84 + i * 30;
      ctx.fillStyle = "rgba(255,255,255,0.25)";
      ctx.fillText(String(i + 1).padStart(2, " "), 16, y);
      let x = 56;
      const parts = shown.split(/(\b(?:import|from|export|default|async|function|const|await|return)\b|"[^"]*"?)/);
      parts.forEach((p) => {
        if (!p) return;
        if (KEYWORDS.test(p)) ctx.fillStyle = "#b8b2a7";
        else if (p.startsWith('"')) ctx.fillStyle = "#ffb08f";
        else if (/[<>{}]/.test(p)) ctx.fillStyle = "#ffb08f";
        else ctx.fillStyle = "#f3f2ee";
        KEYWORDS.lastIndex = 0;
        ctx.fillText(p, x, y);
        x += ctx.measureText(p).width;
      });
    });
    if (progress < 1 && Math.floor(performance.now() / 400) % 2 === 0) {
      ctx.fillStyle = "#ff5a1f";
      ctx.fillRect(56 + 4, 84 + Math.min(CODE.length - 1, Math.floor(progress * CODE.length)) * 30 + 6, 10, 4);
    }

    const px = w * 0.58;
    const pw = w - px - 28;
    const g = ctx.createLinearGradient(px, 64, px + pw, h - 28);
    g.addColorStop(0, "#b8b2a7");
    g.addColorStop(0.5, "#ffb08f");
    g.addColorStop(1, "#ff5a1f");
    ctx.globalAlpha = power * Math.min(1, 0.25 + progress);
    ctx.fillStyle = g;
    roundRect(ctx, px, 64, pw, h - 92, 18);
    ctx.fill();
    ctx.fillStyle = "#0c0c0d";
    ctx.font = "bold 14px sans-serif";
    ctx.fillText("PREVIEW", px + 24, 100);
    ctx.font = "800 54px sans-serif";
    ctx.fillText("Design.", px + 24, 180);
    ctx.fillText("Develop.", px + 24, 240);
    ctx.fillStyle = "rgba(0,0,0,0.2)";
    roundRect(ctx, px + 24, 272, pw * 0.7, 12, 6);
    ctx.fill();
    roundRect(ctx, px + 24, 296, pw * 0.5, 12, 6);
    ctx.fill();
    ctx.fillStyle = "#0c0c0d";
    roundRect(ctx, px + 24, 340, 170, 48, 24);
    ctx.fill();
    ctx.fillStyle = "#fff";
    ctx.font = "600 18px sans-serif";
    ctx.fillText("Get started →", px + 44, 370);
    ctx.globalAlpha = 1;
    texture.needsUpdate = true;
  }

  return { texture, draw, dispose: () => texture.dispose() };
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
