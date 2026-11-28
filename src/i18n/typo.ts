// Petites finitions typographiques appliquées à tous les textes du site.
// Les fichiers de traduction restent écrits « au clavier », plus simples à modifier.

function deepMap<T>(value: T, fix: (s: string) => string): T {
  if (typeof value === "string") return fix(value) as T;
  if (Array.isArray(value)) return value.map((v) => deepMap(v, fix)) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, deepMap(v, fix)])) as T;
  }
  return value;
}

// Apostrophe typographique : ’ plutôt que '
const curly = (s: string) => s.replace(/'/g, "’");

// Français : apostrophe + espace insécable avant ? ! : ; » et après «
export const frTypo = <T>(value: T): T =>
  deepMap(value, (s) => curly(s).replace(/ ([?!:;»])/g, " $1").replace(/« /g, "« "));

export const enTypo = <T>(value: T): T => deepMap(value, curly);
