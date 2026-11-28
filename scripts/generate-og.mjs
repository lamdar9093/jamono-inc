// Génère public/og.png (1200×630) et public/apple-touch-icon.png (180×180)
// à partir de compositions SVG, via sharp (déjà présent comme dépendance d'Astro).
// Usage : node scripts/generate-og.mjs
import sharp from "sharp";

const ogSvg = `
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#F5F1EA"/>

  <!-- Marque -->
  <rect x="80" y="72" width="56" height="56" rx="7" fill="#EE0000"/>
  <g fill="#ffffff">
    <rect x="88" y="80" width="17" height="17" rx="3.5"/>
    <rect x="111" y="80" width="17" height="17" rx="3.5"/>
    <rect x="88" y="103" width="17" height="17" rx="3.5"/>
    <rect x="111" y="103" width="17" height="17" rx="3.5" opacity="0.5"/>
  </g>
  <text x="154" y="111" font-family="Georgia, 'Times New Roman', serif" font-size="34" font-weight="bold" fill="#1A1814">Jamono</text>

  <!-- Accroche : constat en gris, réponse en noir -->
  <g font-family="Georgia, 'Times New Roman', serif" font-size="58" letter-spacing="-1">
    <text x="80" y="268" fill="#6A6357">Tout le monde vous parle d'IA.</text>
    <text x="80" y="344" fill="#1A1814">Personne ne vous dit quoi</text>
    <text x="80" y="420" fill="#1A1814">en faire lundi matin.</text>
  </g>

  <!-- Pied -->
  <g font-family="Helvetica, Arial, sans-serif" font-size="24" fill="#48433B">
    <rect x="80" y="514" width="12" height="12" fill="#EE0000"/>
    <text x="106" y="525">L'IA pour les PME du Québec, une tâche à la fois</text>
  </g>
  <text x="1120" y="525" text-anchor="end" font-family="Helvetica, Arial, sans-serif" font-size="24" font-weight="bold" fill="#1A1814">jamono.io</text>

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
