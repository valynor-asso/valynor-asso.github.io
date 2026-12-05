// Lecture des onglets de la feuille Google Sheets qui alimente le site.
import { SITE } from '../config';

export function parseCsv(texte: string): string[][] {
  const lignes: string[][] = []; let ligne: string[] = []; let champ = ''; let guillemets = false;
  for (let i = 0; i < texte.length; i++) {
    const c = texte[i];
    if (guillemets) {
      if (c === '"' && texte[i + 1] === '"') { champ += '"'; i++; }
      else if (c === '"') guillemets = false;
      else champ += c;
    } else if (c === '"') guillemets = true;
    else if (c === ',') { ligne.push(champ.trim()); champ = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && texte[i + 1] === '\n') i++;
      ligne.push(champ.trim()); champ = '';
      if (ligne.some((x) => x)) lignes.push(ligne);
      ligne = [];
    } else champ += c;
  }
  ligne.push(champ.trim()); if (ligne.some((x) => x)) lignes.push(ligne);
  return lignes;
}

const cache = new Map<string, Promise<string[][]>>();

/** Renvoie les lignes de l'onglet (sans la ligne d'en-tête), ou null si aucune feuille n'est configurée. */
export function lireOnglet(nom: string): Promise<string[][]> | null {
  if (!SITE.feuilleGoogle) return null;
  if (!cache.has(nom)) {
    const url = `https://docs.google.com/spreadsheets/d/${SITE.feuilleGoogle}/gviz/tq?tqx=out:csv&headers=1&sheet=${encodeURIComponent(nom)}`;
    cache.set(nom, fetch(url, { cache: 'no-store' })
      .then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.text(); })
      .then((t) => parseCsv(t).slice(1)));
  }
  return cache.get(nom)!;
}

/** Lit l'onglet Infos sous forme { réglage: valeur }. */
export async function lireInfos(): Promise<Record<string, string>> {
  const p = lireOnglet('Infos');
  if (!p) return {};
  try {
    const lignes = await p;
    return Object.fromEntries(lignes.map((l) => [(l[0] || '').toLowerCase(), l[1] || '']));
  } catch { return {}; }
}

export function lireDate(s: string): Date | null {
  let m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/);
  if (m) return new Date(+m[3], +m[2] - 1, +m[1]);
  m = s.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (m) return new Date(+m[1], +m[2] - 1, +m[3]);
  return null;
}

export const echap = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));

/** Extrait l'identifiant d'une vidéo YouTube à partir de son adresse (ou renvoie l'identifiant tel quel). */
export function idYoutube(lien: string): string {
  const m = lien.match(/(?:v=|youtu\.be\/|embed\/|shorts\/|live\/)([\w-]{11})/);
  if (m) return m[1];
  return /^[\w-]{11}$/.test(lien) ? lien : '';
}
