import * as THREE from "three";

export type LayerKind = "code" | "wire" | "ui";

const W = 1024;
const H = 640;
const BRAND = "#ff5a1f";

function fam(name: string, fallback: string) {
  if (typeof document === "undefined") return fallback;
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return v ? `${v}, ${fallback}` : fallback;
}

function rr(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
}

function chrome(c: CanvasRenderingContext2D, bg: string, bar: string, dot: string, label: string, labelColor: string) {
  c.fillStyle = bg;
  rr(c, 0, 0, W, H, 36);
  c.fill();
  c.fillStyle = bar;
  rr(c, 0, 0, W, 64, 36);
  c.fill();
  c.fillRect(0, 36, W, 28);
  [0, 1, 2].forEach((i) => {
    c.fillStyle = dot;
    c.beginPath();
    c.arc(40 + i * 26, 32, 7, 0, Math.PI * 2);
    c.fill();
  });
  c.fillStyle = labelColor;
  c.font = "500 20px ui-monospace, monospace";
  c.textAlign = "right";
  c.fillText(label, W - 36, 39);
  c.textAlign = "left";
}

function drawCode(c: CanvasRenderingContext2D) {
  chrome(c, "#141416", "#1c1c1e", "#3a3a3c", "03 · develop", "#8f8e8a");
  const lines: [number, string, string][] = [
    [0, "#ff8a5c", "export default function Page() {"],
    [1, "#b8b2a7", "const posts = await getPosts();"],
    [1, "#ff8a5c", "return ("],
    [2, "#f3f2ee", "<Hero title=\"Design. Develop.\" />"],
    [2, "#f3f2ee", "<Grid items={posts} />"],
    [2, "#b8b2a7", "<Footer />"],
    [1, "#ff8a5c", ");"],
    [0, "#ff8a5c", "}"],
  ];
  c.font = "500 26px ui-monospace, monospace";
  lines.forEach(([indent, color, text], i) => {
    const y = 128 + i * 52;
    c.fillStyle = "#4a4a4d";
    c.fillText(String(i + 1).padStart(2, "0"), 40, y);
    c.fillStyle = color;
    c.fillText(text, 110 + indent * 34, y);
  });
  c.fillStyle = BRAND;
  c.fillRect(110 + 34 * 2 + 300, 128 + 4 * 52 - 22, 4, 28);
}

function drawWire(c: CanvasRenderingContext2D) {
  chrome(c, "#f3f2ee", "#e7e5df", "#cfcbc2", "02 · design", "#8f8e8a");
  c.strokeStyle = "#a9a49a";
  c.lineWidth = 3;
  c.setLineDash([12, 10]);
  rr(c, 48, 100, 560, 64, 14);
  c.stroke();
  rr(c, 48, 190, 420, 40, 12);
  c.stroke();
  rr(c, 48, 250, 360, 40, 12);
  c.stroke();
  rr(c, 648, 100, 328, 290, 20);
  c.stroke();
  c.beginPath();
  c.moveTo(648, 100);
  c.lineTo(976, 390);
  c.moveTo(976, 100);
  c.lineTo(648, 390);
  c.stroke();
  [0, 1, 2].forEach((i) => {
    rr(c, 48 + i * 320, 430, 288, 160, 18);
    c.stroke();
  });
  c.setLineDash([]);
  c.fillStyle = BRAND;
  rr(c, 48, 320, 180, 54, 27);
  c.fill();
}

function drawUi(c: CanvasRenderingContext2D) {
  chrome(c, "#ffffff", "#f6f5f1", "#e2dfd8", "01 · deliver", "#8f8e8a");
  c.fillStyle = "#141416";
  c.font = `800 66px ${fam("--font-manrope", "sans-serif")}`;
  c.fillText("Design.", 48, 168);
  c.fillText("Develop.", 48, 240);
  c.fillStyle = BRAND;
  c.font = `italic 400 72px ${fam("--font-instrument", "Georgia, serif")}`;
  c.fillText("Deliver.", 48, 314);
  c.fillStyle = "#141416";
  rr(c, 48, 350, 200, 56, 28);
  c.fill();
  c.fillStyle = "#ffffff";
  c.font = `600 22px ${fam("--font-inter", "sans-serif")}`;
  c.fillText("Get started  →", 74, 386);
  const g = c.createLinearGradient(640, 100, 980, 400);
  g.addColorStop(0, BRAND);
  g.addColorStop(1, "#ffb08f");
  c.fillStyle = g;
  rr(c, 640, 100, 336, 306, 24);
  c.fill();
  c.fillStyle = "rgba(255,255,255,0.9)";
  c.beginPath();
  c.arc(808, 253, 62, 0, Math.PI * 2);
  c.fill();
  ["#f3f2ee", "#f3f2ee", "#141416"].forEach((col, i) => {
    c.fillStyle = col;
    rr(c, 48 + i * 320, 440, 288, 150, 20);
    c.fill();
    c.fillStyle = i === 2 ? "#ffffff" : "#141416";
    c.font = `700 26px ${fam("--font-manrope", "sans-serif")}`;
    c.fillText(["Web", "Design", "Content"][i], 76 + i * 320, 498);
    c.fillStyle = i === 2 ? BRAND : "#8f8e8a";
    c.font = `500 18px ${fam("--font-inter", "sans-serif")}`;
    c.fillText(["Next.js · React · PHP", "UI/UX · Figma", "Social · Video · SEO"][i], 76 + i * 320, 540);
  });
}

export function createLayerTexture(kind: LayerKind) {
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const c = canvas.getContext("2d")!;
  const paint = () => {
    c.clearRect(0, 0, W, H);
    if (kind === "code") drawCode(c);
    if (kind === "wire") drawWire(c);
    if (kind === "ui") drawUi(c);
    texture.needsUpdate = true;
  };
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  paint();
  if (typeof document !== "undefined" && document.fonts) document.fonts.ready.then(paint);
  return texture;
}
