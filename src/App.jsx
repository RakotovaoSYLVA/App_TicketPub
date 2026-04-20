import React from "react";
import { useAppViewModel } from "./viewmodels/useAppViewModel";
import { GlobalStyles } from "./views/common/GlobalStyles";
import { AppHeader } from "./views/layout/AppHeader";
import NavTabs from "./views/layout/NavTabs";
import SimulatorView from "./views/simulator/SimulatorView";
import CartView from "./views/cart/CartView";
import VisualizerView from "./views/visualizer/VisualizerView";
import SuccessOverlay from "./views/common/SuccessOverlay";

function App() {
  const vm = useAppViewModel();

  // Valeurs par défaut pour éviter les undefined
  const cartLength = vm.cart?.length || 0;
  const totalImpressions = vm.totalImpressions || 0;

  return (
    <>
      <GlobalStyles />

      <div
        style={{
          fontFamily: "'DM Sans', 'Helvetica Neue', sans-serif",
          background: "#0a0a0a",
          minHeight: "100vh",
          color: "#f0f0f0",
        }}
      >
        <AppHeader />

        <NavTabs
          activeTab={vm.activeTab}
          setActiveTab={vm.setActiveTab}
          cartLength={cartLength}
        />

        <div style={{ padding: "32px", maxWidth: 1280, margin: "0 auto" }}>
          {/* TAB: SIMULATEUR */}
          {vm.activeTab === "simulateur" && (
            <SimulatorView
              selZone={vm.selZone || "NORD"}
              setSelZone={vm.setSelZone}
              selStoresByZone={
                vm.selStoresByZone || { NORD: [], OUEST: [], SUD: [], EST: [] }
              }
              toggleStore={vm.toggleStore}
              getTotalRouleaux={vm.getTotalRouleaux || (() => 0)}
              getActiveZones={vm.getActiveZones || (() => [])}
              selFreq={vm.selFreq}
              setSelFreq={vm.setSelFreq}
              isFreqAvailableForPeriod={
                vm.isFreqAvailableForPeriod || (() => true)
              }
              selMonths={vm.selMonths || []}
              toggleMonth={vm.toggleMonth || (() => {})}
              getUsedSlots={vm.getUsedSlots || (() => 0)}
              adImage={vm.adImage}
              setAdImage={vm.setAdImage || (() => {})}
              onAddToCart={vm.addToCart || (() => {})}
              isAddDisabled={false}
              cartLength={vm.cart?.length || 0}
              totalImpressions={vm.totalImpressions || 0}
              onViewCart={() => vm.setActiveTab("panier")}
            />
          )}
          {/* TAB: PANIER */}
          {vm.activeTab === "panier" && (
            <CartView
              cart={vm.cart || []}
              onRemoveFromCart={vm.removeFromCart}
              totalImpressions={vm.totalImpressions || 0}
              totalHT={vm.totalHT || 0}
              fraisTechniques={vm.fraisTechniques || 0}
              fraisOfferts={vm.fraisOfferts || false}
              zonesInCart={vm.zonesInCart || []}
              totalHTFinal={vm.totalHTFinal || 0}
              totalTTC={vm.totalTTC || 0}
              foyers={vm.foyers || 0}
              onGeneratePDF={vm.generatePDF}
              pdfGenerating={vm.pdfGenerating || false}
              onGoToSimulator={() => vm.setActiveTab("simulateur")}
            />
          )}
          {/* TAB: VISUALISEUR */}
          {vm.activeTab === "visualiseur" && (
            <VisualizerView
              selFreq={vm.selFreq}
              setSelFreq={vm.setSelFreq}
              adImage={vm.adImage}
              onRemoveImage={vm.setAdImage}
            />
          )}
        </div>

        <SuccessOverlay
          isVisible={vm.quoteSuccess || false}
          onClose={() => vm.setQuoteSuccess?.(false)}
          pdfUrl={vm.pdfUrl}
          pdfRef={vm.pdfRef}
          totalHTFinal={vm.totalHTFinal || 0}
          totalImpressions={vm.totalImpressions || 0}
          foyers={vm.foyers || 0}
        />
      </div>
    </>
  );
}

export default App;
