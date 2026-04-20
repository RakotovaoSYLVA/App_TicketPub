// ─── MODEL : Calculations ─────────────────────────────────────────────────────
// Fonctions PURES de calcul métier.
// Entrée → sortie, aucun état, aucun effet de bord.

import {
  BASE_CPM,
  TICKETS_PER_ROULEAU,
  AVG_HOUSEHOLD,
  TVA_RATE,
  FRAIS_TECHNIQUES_UNIT,
  FRAIS_OFFERTS_SEUIL,
  ZONE_CONFIG,
  STORES,
  DEGRESSI_24_MONTHS,
  DEGRESSI_12_MONTHS,
} from "./constants";

/**
 * Coefficient de dégressivité selon la durée totale du contrat.
 * @param {number} totalMonths
 * @returns {number}
 */
export function calcDegressivite(totalMonths) {
  if (totalMonths >= 24) return DEGRESSI_24_MONTHS;
  if (totalMonths >= 12) return DEGRESSI_12_MONTHS;
  return 1.0;
}

/**
 * Somme des rouleaux mensuels pour les magasins sélectionnés d'une zone.
 * @param {string}   zone
 * @param {string[]} selectedStoreIds
 * @returns {number}
 */
export function getTotalRouleaux(zone, selectedStoreIds) {
  return STORES[zone]
    .filter((s) => selectedStoreIds.includes(s.id))
    .reduce((sum, s) => sum + s.rouleaux, 0);
}

/**
 * Calcule les impressions et le prix HT pour une ligne.
 * @param {{ zone: string, storeIds: string[], freq: object, months: string[] }} params
 * @returns {{ impressions: number, prixHT: number }}
 */
export function calcLine({ zone, storeIds, freq, months }) {
  const nbMonths    = months.length;
  const rouleaux    = getTotalRouleaux(zone, storeIds);
  const coef        = ZONE_CONFIG[zone].coef;
  const degressivite = calcDegressivite(nbMonths);
  const impressions = rouleaux * TICKETS_PER_ROULEAU * (freq.slots / 12) * nbMonths;
  const cpm         = BASE_CPM * coef * degressivite;
  const prixHT      = (impressions / 1000) * cpm;
  return {
    impressions: Math.round(impressions),
    prixHT:      Math.round(prixHT * 100) / 100,
  };
}

/**
 * Calcule l'estimation multi-zones (aperçu en temps réel dans le simulateur).
 * @param {{ selStoresByZone: object, freq: object, months: string[] }} params
 * @returns {{ impressions: number, prixHT: number, byZone: Array }}
 */
export function calcMultiZone({ selStoresByZone, freq, months }) {
  const activeZones = Object.keys(selStoresByZone).filter(
    (z) => selStoresByZone[z].length > 0
  );

  if (!activeZones.length || !months.length) {
    return { impressions: 0, prixHT: 0, byZone: [] };
  }

  let totalImpr = 0;
  let totalPrix = 0;

  const byZone = activeZones.map((z) => {
    const { impressions, prixHT } = calcLine({
      zone:     z,
      storeIds: selStoresByZone[z],
      freq,
      months,
    });
    const rouleaux = getTotalRouleaux(z, selStoresByZone[z]);
    totalImpr += impressions;
    totalPrix += prixHT;
    return { zone: z, rouleaux, impressions, prixHT };
  });

  return {
    impressions: Math.round(totalImpr),
    prixHT:      Math.round(totalPrix * 100) / 100,
    byZone,
  };
}

/**
 * Calcule les totaux d'un panier.
 * @param {Array}  cart
 * @returns {{ totalImpressions, totalHT, zonesInCart, totalMonths,
 *             fraisOfferts, fraisTechniques, totalHTFinal, totalTTC, foyers }}
 */
export function calcCartTotals(cart) {
  const totalImpressions = cart.reduce((s, l) => s + l.impressions, 0);
  const totalHT          = cart.reduce((s, l) => s + l.prixHT, 0);
  const zonesInCart      = [...new Set(cart.map((l) => l.zone))];
  const totalMonths      = cart.reduce((s, l) => s + l.months.length, 0);
  const fraisOfferts     = totalMonths >= FRAIS_OFFERTS_SEUIL;
  const fraisTechniques  = fraisOfferts ? 0 : zonesInCart.length * FRAIS_TECHNIQUES_UNIT;
  const totalHTFinal     = totalHT + fraisTechniques;
  const totalTTC         = totalHTFinal * (1 + TVA_RATE);
  const foyers           = Math.round(totalImpressions / AVG_HOUSEHOLD);

  return {
    totalImpressions,
    totalHT,
    zonesInCart,
    totalMonths,
    fraisOfferts,
    fraisTechniques,
    totalHTFinal,
    totalTTC,
    foyers,
  };
}

/**
 * Construit les 12 slots d'un cycle de ticket pour une fréquence donnée.
 * @param {{ slots: number }} freq
 * @returns {Array<{ isAd: boolean, isConcurrent: boolean }>}
 */
export function buildTicketSlots(freq) {
  const cycle  = 12;
  const adSet  = new Set();
  const step   = cycle / freq.slots;
  for (let i = 0; i < freq.slots; i++) adSet.add(Math.floor(i * step));
  return Array.from({ length: cycle }, (_, i) => ({
    isAd:        adSet.has(i),
    isConcurrent: !adSet.has(i) && i % 3 === 1,
  }));
}