# Prompt pack — photos d'ambiance du site

Trois photos optionnelles à générer avec l'outil de ton choix (Midjourney, Ideogram,
Firefly, etc.). **Le site est complet et déployable sans elles** — elles ajoutent une
couche photographique à la mise en page éditoriale, rien de plus.

## Règles de cohérence (à inclure dans chaque prompt)

Générer **les trois images dans la même session**, avec le même style de base,
sinon elles ne tiendront pas ensemble sur la page :

> 35mm lens, f/2 shallow depth of field, cool natural light, desaturated color
> grade with a single red accent, fine film grain, photorealistic, editorial
> photography style

**Interdits (prompt négatif)** : `text, letters, logos, watermarks, people, faces,
hands, screens with readable content, oversaturated colors, HDR look, blue LED glow`

Pourquoi ces interdits : tout texte généré par IA est illisible de près et trahit
l'origine de l'image ; les visages générés posent un problème d'authenticité sur
un site commercial. Des lieux et du matériel, pas des personnes.

---

## 1. `hero-rack` — 3:2, 2400×1600

**Emplacement prévu** : section héros (fond ou colonne latérale).

> Close-up of a single server rack in a small clean technical room, one red
> status LED in sharp focus, rows of network cables softly blurred in the
> background, cool natural light from a side window, 35mm f/2, desaturated
> grade with red accent, fine grain, photorealistic editorial style.
> — no text, no logos, no people, no readable labels

## 2. `approach-hardware` — 4:3, 1600×1200

**Emplacement prévu** : section Approche (illustration d'étape).

> A modern GPU card resting on a clean wooden workbench, anti-static mat,
> small screwdriver beside it, raking natural light from the left, workshop
> atmosphere, shallow depth of field, desaturated with a hint of red on the
> card, fine grain, photorealistic editorial style.
> — no text, no logos, no hands, no readable branding

## 3. `context-office` — 3:2, 1800×1200

**Emplacement prévu** : section Souveraineté ou Contact (contexte client).

> A tidy desk in a small professional office (law firm or clinic
> reception), closed laptop, paper files in neutral folders, warm wood and
> cool daylight, out-of-focus bookshelf in background, 35mm f/2, desaturated
> grade, fine grain, photorealistic editorial style.
> — no text, no faces, no screens with content, no identifiable documents

---

## Intégration une fois générées

1. Déposer les fichiers dans `src/assets/` sous ces noms exacts :
   `hero-rack.jpg`, `approach-hardware.jpg`, `context-office.jpg`
2. Me demander de les brancher : import via `astro:assets` + `<Image>` avec
   `formats={['avif', 'webp']}`, héros en `loading="eager"` +
   `fetchpriority="high"`, le reste en `lazy`.

Ne pas les déposer dans `public/` : elles échapperaient à l'optimisation
d'images d'Astro (AVIF/WebP, srcset responsive).
