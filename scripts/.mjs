import { writeFileSync, mkdirSync } from "fs";
import { join } from "path";

const OUT = join(process.cwd(), "public", "placeholders");
mkdirSync(OUT, { recursive: true });

const placeholders = [
  "guluva-1-cover", "ancestral-identity-cover", "transcendence-cover",
  "eyeris-showreel-cover", "bree-street-editorial-cover", "sebokeng-dreams-cover",
  "long-street-portraits-cover", "worldart-solo-2024-cover", "print-editions-cover",
  "brand-campaigns-cover", "commissioned-portraits-cover", "afrofuturist-landscapes-cover",
  "guluva-1-main", "guluva-1-detail", "guluva-1-process",
  "ancestral-identity-main", "ancestral-identity-detail", "ancestral-identity-process",
  "transcendence-main", "transcendence-detail", "transcendence-process",
  "eyeris-reel-1", "eyeris-reel-2", "eyeris-reel-3",
  "bree-street-1", "bree-street-2", "bree-street-3",
  "sebokeng-1", "sebokeng-2", "sebokeng-3",
  "long-street-1", "long-street-2", "long-street-3",
  "worldart-install-1", "worldart-install-2", "worldart-install-3",
  "print-editions-1", "print-editions-2", "print-editions-3",
  "campaign-1", "campaign-2", "campaign-3",
  "commission-1", "commission-2", "commission-3",
];

function slugToTitle(slug) {
  return slug.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
}

function generateSVG(name) {
  const title = slugToTitle(name);
  const hash = name.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  const hue = hash % 360;
  const bg = `hsl(${hue}, 20%, 8%)`;
  const accent = `hsl(${hue}, 60%, 55%)`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
  <rect fill="${bg}" width="1200" height="800"/>
  <rect fill="${accent}" opacity="0.15" x="100" y="100" width="1000" height="600"/>
  <text x="600" y="400" text-anchor="middle" dominant-baseline="middle" fill="${accent}" opacity="0.6" font-family="monospace" font-size="32" font-weight="bold">${title}</text>
  <text x="600" y="450" text-anchor="middle" dominant-baseline="middle" fill="white" opacity="0.25" font-family="monospace" font-size="16">Placeholder — replace with final artwork</text>
</svg>`;
}

for (const name of placeholders) {
  writeFileSync(join(OUT, `${name}.svg`), generateSVG(name));
  console.log(`✓ ${name}.svg`);
}
console.log(`\nDone — ${placeholders.length} placeholders generated in ${OUT}`);
