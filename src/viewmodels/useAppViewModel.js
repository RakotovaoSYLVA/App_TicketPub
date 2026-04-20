import { useState, useCallback, useMemo } from "react";
import { useCartViewModel } from "./useCartViewModels";
import { useSimulatorViewModel } from "./useSimulatorViewModel";
import { usePdfViewModel } from "./usePdfViewModel";

export function useAppViewModel() {
  const [activeTab, setActiveTab] = useState("simulateur");

  // ── Cart ──────────────────────────────────────────────────────────────────
  const cartVM = useCartViewModel();

  // ── Simulator ─────────────────────────────────────────────────────────────
  // Créer des wrappers pour passer les fonctions du cartVM
  const isFreqAvailableForPeriodWrapper = useCallback(
    (zone, months, slots) => {
      return cartVM.isFreqAvailableForPeriod(zone, months, slots);
    },
    [cartVM.isFreqAvailableForPeriod]
  );

  const getUsedSlotsWrapper = useCallback(
    (zone, month) => {
      return cartVM.getUsedSlots(zone, month);
    },
    [cartVM.getUsedSlots]
  );

  const simulatorVM = useSimulatorViewModel({
    isFreqAvailableForPeriod: isFreqAvailableForPeriodWrapper,
    getUsedSlots: getUsedSlotsWrapper,
  });

  // ── PDF ───────────────────────────────────────────────────────────────────
  const pdfVM = usePdfViewModel({
    cart: cartVM.cart,
    totals: {
      totalHT: cartVM.totalHT,
      totalHTFinal: cartVM.totalHTFinal,
      totalTTC: cartVM.totalTTC,
      totalImpressions: cartVM.totalImpressions,
      foyers: cartVM.foyers,
      fraisOfferts: cartVM.fraisOfferts,
      fraisTechniques: cartVM.fraisTechniques,
      zonesInCart: cartVM.zonesInCart,
    },
  });

  // ── Action composée : ajout au panier + navigation ────────────────────────
  const handleAddToCart = useCallback(() => {
    const success = cartVM.addToCart({
      selStoresByZone: simulatorVM.selStoresByZone,
      freq: simulatorVM.selFreq,
      months: simulatorVM.selMonths,
    });
    if (success) {
      simulatorVM.resetForm();
      setActiveTab("panier");
    }
    return success;
  }, [cartVM, simulatorVM]);

  // ── Get total rouleaux ────────────────────────────────────────────────────
  const getTotalRouleaux = useCallback((zone, storeIds) => {
    return simulatorVM.getTotalRouleaux(zone, storeIds);
  }, [simulatorVM]);

  // ── Get active zones ──────────────────────────────────────────────────────
  const getActiveZones = useCallback(() => {
    return simulatorVM.activeZones;
  }, [simulatorVM.activeZones]);

  return {
    // Navigation
    activeTab,
    setActiveTab,
    
    // Cart state
    cart: cartVM.cart,
    removeFromCart: cartVM.removeFromCart,
    
    // Cart totals
    totalImpressions: cartVM.totalImpressions || 0,
    totalHT: cartVM.totalHT || 0,
    fraisTechniques: cartVM.fraisTechniques || 0,
    fraisOfferts: cartVM.fraisOfferts || false,
    zonesInCart: cartVM.zonesInCart || [],
    totalHTFinal: cartVM.totalHTFinal || 0,
    totalTTC: cartVM.totalTTC || 0,
    foyers: cartVM.foyers || 0,
    
    // Simulator state
    selZone: simulatorVM.selZone,
    setSelZone: simulatorVM.setSelZone,
    selStoresByZone: simulatorVM.selStoresByZone,
    selFreq: simulatorVM.selFreq,
    setSelFreq: simulatorVM.setSelFreq,
    selMonths: simulatorVM.selMonths,
    adImage: simulatorVM.adImage,
    
    // Simulator actions
    toggleStore: simulatorVM.toggleStore,
    toggleMonth: simulatorVM.toggleMonth,
    getTotalRouleaux,
    getActiveZones,
    getUsedSlots: getUsedSlotsWrapper,
    isFreqAvailableForPeriod: isFreqAvailableForPeriodWrapper,
    setAdImage: simulatorVM.clearAdImage,
    
    // PDF state
    pdfGenerating: pdfVM.pdfGenerating,
    pdfUrl: pdfVM.pdfUrl,
    pdfRef: pdfVM.pdfRef,
    quoteSuccess: pdfVM.quoteSuccess,
    setQuoteSuccess: pdfVM.closeSuccess,
    generatePDF: pdfVM.generatePDF,
    
    // Actions composées
    addToCart: handleAddToCart,
  };
}