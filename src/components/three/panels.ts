import * as THREE from "three";

type Kind = "analytics" | "social" | "editor";

const W = 640;
const H = 440;

function rr(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function createPanelTexture(kind: Kind, dark: boolean) {
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d")!;
  const bg = dark ? "#151516" : "#ffffff";
  const fg = dark ? "#f3f2ee" : "#141416";
  const soft = dark ? "rgba(255,255,255,0.08)" : "rgba(17,17,24,0.07)";
  const mute = dark ? "rgba(255,255,255,0.45)" : "rgba(17,17,24,0.45)";

  ctx.fillStyle = bg;
  rr(ctx, 0, 0, W, H, 36);
  ctx.fill();

  ["#ff8a5c", "#ffb08f", "#ff5a1f"].forEach((c, i) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(34 + i * 22, 32, 7, 0, Math.PI * 2);
    ctx.fill();
  });

  if (kind === "analytics") {
    ctx.fillStyle = mute;
    ctx.font = "600 18px sans-serif";
    ctx.fillText("Website traffic", 32, 86);
    ctx.fillStyle = fg;
    ctx.font = "800 46px sans-serif";
    ctx.fillText("48.2k", 32, 140);
    ctx.fillStyle = "#ff5a1f";
    ctx.font = "700 18px sans-serif";
    ctx.fillText("+24%", 170, 138);
    const bars = [0.35, 0.5, 0.42, 0.66, 0.58, 0.8, 0.72, 0.95];
    bars.forEach((v, i) => {
      const h = v * 200;
      const g = ctx.createLinearGradient(0, H - 40 - h, 0, H - 40);
      g.addColorStop(0, "#b8b2a7");
      g.addColorStop(1, "#ffb08f");
      ctx.fillStyle = i === bars.length - 1 ? g : soft;
      rr(ctx, 32 + i * 72, H - 40 - h, 52, h, 12);
      ctx.fill();
    });
  }

  if (kind === "social") {
    const g = ctx.createLinearGradient(32, 64, W - 32, 300);
    g.addColorStop(0, "#ff5a1f");
    g.addColorStop(0.5, "#ffb08f");
    g.addColorStop(1, "#b8b2a7");
    ctx.fillStyle = g;
    rr(ctx, 32, 60, W - 64, 230, 24);
    ctx.fill();
    ctx.fillStyle = "#0c0c0d";
    ctx.font = "800 44px sans-serif";
    ctx.fillText("New website", 60, 150);
    ctx.fillText("is live.", 60, 202);
    ctx.fillStyle = soft;
    ctx.beginPath();
    ctx.arc(60, 340, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = fg;
    ctx.font = "700 20px sans-serif";
    ctx.fillText("Brand Studio", 100, 334);
    ctx.fillStyle = mute;
    ctx.font = "500 16px sans-serif";
    ctx.fillText("2.4k likes · 318 shares", 100, 360);
    ctx.fillStyle = "#ff8a5c";
    rr(ctx, W - 160, 318, 128, 44, 22);
    ctx.fill();
    ctx.fillStyle = "#fff";
    ctx.font = "700 16px sans-serif";
    ctx.fillText("Publish", W - 128, 346);
  }

  if (kind === "editor") {
    const lines = [
      ["#b8b2a7", 0.18, "#ffb08f", 0.3],
      ["#f3f2ee", 0.1, "#ff8a5c", 0.4],
      ["#b8b2a7", 0.26, "#ff5a1f", 0.2],
      ["#f3f2ee", 0.42, "", 0],
      ["#ffb08f", 0.16, "#ff8a5c", 0.34],
      ["#b8b2a7", 0.22, "#f3f2ee", 0.24],
      ["#ff5a1f", 0.3, "", 0],
    ] as const;
    ctx.fillStyle = mute;
    ctx.font = "600 16px monospace";
    ctx.fillText("page.tsx", 120, 38);
    lines.forEach(([c1, w1, c2, w2], i) => {
      const y = 82 + i * 44;
      ctx.fillStyle = mute;
      ctx.font = "500 16px monospace";
      ctx.fillText(String(i + 1), 32, y + 14);
      ctx.fillStyle = dark ? c1 : c1 === "#f3f2ee" ? "#3a3a3c" : c1;
      rr(ctx, 70 + (i % 3) * 24, y, W * w1, 18, 9);
      ctx.fill();
      if (c2) {
        ctx.fillStyle = dark ? c2 : c2 === "#f3f2ee" ? "#3a3a3c" : c2;
        rr(ctx, 84 + (i % 3) * 24 + W * w1, y, W * w2, 18, 9);
        ctx.fill();
      }
    });
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}
