// Génère public/og.png (1200×630) et public/apple-touch-icon.png (180×180)
// à partir de compositions SVG, via sharp (déjà présent comme dépendance d'Astro).
// Usage : node scripts/generate-og.mjs
import sharp from "sharp";

const ogSvg = `
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="halo" cx="72%" cy="30%" r="55%">
      <stop offset="0%" stop-color="#EE0000" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#EE0000" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <rect width="1200" height="630" fill="#0D0D0D"/>

  <!-- Grille technique -->
  <g stroke="#ffffff" stroke-opacity="0.045" stroke-width="1">
    ${Array.from({ length: 20 }, (_, i) => `<line x1="${(i + 1) * 60}" y1="0" x2="${(i + 1) * 60}" y2="630"/>`).join("")}
    ${Array.from({ length: 10 }, (_, i) => `<line x1="0" y1="${(i + 1) * 60}" x2="1200" y2="${(i + 1) * 60}"/>`).join("")}
  </g>
  <rect width="1200" height="630" fill="url(#halo)"/>

  <!-- Marque -->
  <rect x="80" y="72" width="64" height="64" rx="8" fill="#EE0000"/>
  <g fill="#ffffff">
    <rect x="89" y="81" width="20" height="20" rx="4"/>
    <rect x="115" y="81" width="20" height="20" rx="4"/>
    <rect x="89" y="107" width="20" height="20" rx="4"/>
    <rect x="115" y="107" width="20" height="20" rx="4" opacity="0.5"/>
  </g>
  <text x="164" y="115" font-family="Helvetica, Arial, sans-serif" font-size="34" font-weight="bold" fill="#F4F4F4">Jamono <tspan font-weight="normal">Inc.</tspan></text>

  <!-- Accroche : constat en gris, réponse en blanc -->
  <text x="80" y="322" font-family="Helvetica, Arial, sans-serif" font-size="60" font-weight="bold" letter-spacing="-1.5" fill="#6E6E6E">Tout le monde parle d'IA.</text>
  <text x="80" y="404" font-family="Helvetica, Arial, sans-serif" font-size="60" font-weight="bold" letter-spacing="-1.5" fill="#F4F4F4">Nous l'intégrons pour vous.</text>

  <!-- Pied -->
  <g font-family="Helvetica, Arial, sans-serif" font-size="22" font-weight="bold" fill="#8a8a8a">
    <rect x="80" y="506" width="14" height="14" fill="#EE0000"/>
    <text x="108" y="519" letter-spacing="3">IA APPLIQUÉE · AUTOHÉBERGÉE · QUÉBEC</text>
  </g>
  <text x="1120" y="519" text-anchor="end" font-family="Helvetica, Arial, sans-serif" font-size="22" fill="#8a8a8a">jamono.io</text>

  <rect x="0" y="618" width="1200" height="12" fill="#EE0000"/>
</svg>`;

const touchSvg = `
<svg width="180" height="180" viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
  <rect width="180" height="180" rx="0" fill="#EE0000"/>
  <g fill="#ffffff">
    <rect x="38" y="38" width="44" height="44" rx="9"/>
    <rect x="98" y="38" width="44" height="44" rx="9"/>
    <rect x="38" y="98" width="44" height="44" rx="9"/>
    <rect x="98" y="98" width="44" height="44" rx="9" opacity="0.5"/>
  </g>
</svg>`;

await sharp(Buffer.from(ogSvg), { density: 150 })
  .resize(1200, 630)
  .png()
  .toFile("public/og.png");
console.log("public/og.png généré (1200×630)");

await sharp(Buffer.from(touchSvg), { density: 150 })
  .resize(180, 180)
  .png()
  .toFile("public/apple-touch-icon.png");
console.log("public/apple-touch-icon.png généré (180×180)");
