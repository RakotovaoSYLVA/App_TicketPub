import { useState, useCallback, useMemo } from "react";
import { calcLine, calcCartTotals } from "../models/calculations";

const SLOTS_PER_CYCLE = 12;

export function useCartViewModel() {
  const [cart, setCart] = useState([]);
  const [availability, setAvailability] = useState({});

  // ── Disponibilité ─────────────────────────────────────────────────────────
  const getUsedSlots = useCallback(
    (zone, month) => {
      if (!zone || !month) return 0;
      return availability[`${zone}_${month}`] || 0;
    },
    [availability]
  );

  const isFreqAvailable = useCallback(
    (zone, month, slots) => {
      return getUsedSlots(zone, month) + slots <= SLOTS_PER_CYCLE;
    },
    [getUsedSlots]
  );

  const isFreqAvailableForPeriod = useCallback(
    (zone, months, slots) => {
      if (!months || months.length === 0) return true;
      if (!zone) return false;
      return months.every((m) => isFreqAvailable(zone, m, slots));
    },
    [isFreqAvailable]
  );

  // ── Ajout au panier ───────────────────────────────────────────────────────
  const addToCart = useCallback(
    ({ selStoresByZone, freq, months }) => {
      if (!selStoresByZone || !freq || !months) return false;
      
      const activeZones = Object.keys(selStoresByZone).filter(
        (z) => selStoresByZone[z]?.length > 0
      );
      if (!activeZones.length || !months.length) return false;

      // Vérification disponibilité toutes zones
      const allAvailable = activeZones.every((z) =>
        isFreqAvailableForPeriod(z, months, freq.slots)
      );
      if (!allAvailable) return false;

      const newAvail = { ...availability };
      const newLines = activeZones.map((z) => {
        const result = calcLine({
          zone: z,
          storeIds: selStoresByZone[z],
          freq,
          months,
        });

        // Mise à jour disponibilité
        months.forEach((m) => {
          const key = `${z}_${m}`;
          newAvail[key] = (newAvail[key] || 0) + freq.slots;
        });

        return {
          id: Date.now() + Math.random() + z,
          zone: z,
          stores: [...selStoresByZone[z]],
          freq: { ...freq },
          months: [...months],
          impressions: result.impressions,
          prixHT: result.prixHT,
        };
      });

      setAvailability(newAvail);
      setCart((prev) => [...prev, ...newLines]);
      return true;
    },
    [availability, isFreqAvailableForPeriod]
  );

  // ── Suppression ───────────────────────────────────────────────────────────
  const removeFromCart = useCallback((id, line) => {
    if (!id || !line) return;
    
    const newAvail = { ...availability };
    if (line.months) {
      line.months.forEach((m) => {
        const key = `${line.zone}_${m}`;
        newAvail[key] = Math.max(0, (newAvail[key] || 0) - line.freq.slots);
      });
    }
    setAvailability(newAvail);
    setCart((prev) => prev.filter((l) => l.id !== id));
  }, [availability]);

  // ── Totaux dérivés ────────────────────────────────────────────────────────
  const totals = useMemo(() => calcCartTotals(cart), [cart]);

  return {
    // State
    cart,
    availability,
    // Actions
    addToCart,
    removeFromCart,
    // Availability helpers
    getUsedSlots,
    isFreqAvailableForPeriod,
    // Computed
    totalImpressions: totals.totalImpressions || 0,
    totalHT: totals.totalHT || 0,
    zonesInCart: totals.zonesInCart || [],
    totalMonths: totals.totalMonths || 0,
    fraisOfferts: totals.totalMonths >= 12,
    fraisTechniques: totals.fraisTechniques || 0,
    totalHTFinal: totals.totalHTFinal || 0,
    totalTTC: totals.totalTTC || 0,
    foyers: totals.foyers || 0,
  };
}