import { useState, useCallback, useMemo } from "react";
import { FREQUENCIES, STORES, ZONE_CONFIG, BASE_CPM, TICKETS_PER_ROULEAU } from "../models/constants";
import { calcDegressivite } from "../models/calculations";

const EMPTY_STORES_BY_ZONE = { NORD: [], OUEST: [], SUD: [], EST: [] };

export function useSimulatorViewModel({ isFreqAvailableForPeriod, getUsedSlots }) {
  const [selZone, setSelZone] = useState("NORD");
  const [selStoresByZone, setSelStoresByZone] = useState({ ...EMPTY_STORES_BY_ZONE });
  const [selFreq, setSelFreq] = useState(FREQUENCIES[0]);
  const [selMonths, setSelMonths] = useState([]);
  const [adImage, setAdImage] = useState(null);

  // ── Helper: getTotalRouleaux ─────────────────────────────────────────────
  const getTotalRouleaux = useCallback((zone, storeIds) => {
    if (!STORES[zone]) return 0;
    if (!storeIds || !storeIds.length) return 0;
    return STORES[zone]
      .filter(s => storeIds.includes(s.id))
      .reduce((sum, s) => sum + s.rouleaux, 0);
  }, []);

  // ── Helper: getActiveZones ───────────────────────────────────────────────
  const activeZones = useMemo(() => {
    return Object.keys(selStoresByZone).filter((z) => selStoresByZone[z]?.length > 0);
  }, [selStoresByZone]);

  // ── Toggle magasin ───────────────────────────────────────────────────────
  const toggleStore = useCallback((zone, id) => {
    setSelStoresByZone((prev) => {
      const current = prev[zone] || [];
      return {
        ...prev,
        [zone]: current.includes(id)
          ? current.filter((x) => x !== id)
          : [...current, id],
      };
    });
  }, []);

  // ── Toggle mois ──────────────────────────────────────────────────────────
  const toggleMonth = useCallback((m) => {
    setSelMonths((prev) =>
      prev.includes(m) ? prev.filter((x) => x !== m) : [...prev, m]
    );
  }, []);

  // ── Gestion image ────────────────────────────────────────────────────────
  const clearAdImage = useCallback(() => {
    if (adImage) URL.revokeObjectURL(adImage);
    setAdImage(null);
  }, [adImage]);

  // ── Reset après ajout au panier ──────────────────────────────────────────
  const resetForm = useCallback(() => {
    setSelMonths([]);
    setSelStoresByZone({ ...EMPTY_STORES_BY_ZONE });
  }, []);

  // ── Disponibilité du bouton "Ajouter" ────────────────────────────────────
  const canAddToCart = useMemo(() => {
    if (!activeZones.length || !selMonths.length) return false;
    if (!isFreqAvailableForPeriod) return false;
    return activeZones.every((z) =>
      isFreqAvailableForPeriod(z, selMonths, selFreq.slots)
    );
  }, [activeZones, selMonths, selFreq, isFreqAvailableForPeriod]);

  // ── Estimation temps réel ────────────────────────────────────────────────
  const estimation = useMemo(() => {
    if (!activeZones.length || !selMonths.length) {
      return { impressions: 0, prixHT: 0, byZone: [] };
    }
    
    const nbMonths = selMonths.length;
    const degressivite = calcDegressivite(nbMonths);
    let totalImpr = 0;
    let totalPrix = 0;
    const byZone = [];
    
    for (const zone of activeZones) {
      const rouleaux = getTotalRouleaux(zone, selStoresByZone[zone]);
      const coef = ZONE_CONFIG[zone]?.coef || 1;
      const impressions = rouleaux * TICKETS_PER_ROULEAU * (selFreq.slots / 12) * nbMonths;
      const cpm = BASE_CPM * coef * degressivite;
      const prixHT = (impressions / 1000) * cpm;
      totalImpr += impressions;
      totalPrix += prixHT;
      byZone.push({
        zone,
        rouleaux,
        impressions: Math.round(impressions),
        prixHT: Math.round(prixHT * 100) / 100,
      });
    }
    
    return {
      impressions: Math.round(totalImpr),
      prixHT: Math.round(totalPrix * 100) / 100,
      byZone,
    };
  }, [activeZones, selMonths, selFreq, selStoresByZone, getTotalRouleaux]);

  return {
    // State
    selZone,
    selStoresByZone,
    selFreq,
    selMonths,
    adImage,
    // Derived
    activeZones,
    canAddToCart,
    estimation,
    // Helpers
    getTotalRouleaux,
    // Actions
    setSelZone,
    setSelFreq,
    toggleStore,
    toggleMonth,
    clearAdImage,
    resetForm,
    // Pass-through helpers for views (ces fonctions viennent du cartVM)
    getUsedSlots: getUsedSlots || (() => 0),
    isFreqAvailableForPeriod: isFreqAvailableForPeriod || (() => true),
  };
}