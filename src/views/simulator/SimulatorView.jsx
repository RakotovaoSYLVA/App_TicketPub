import React from 'react';
import ZoneStoreSelector from './ZoneStoreSelector';
import FrequencySelector from './FrequencySelector';
import PeriodSelector from './PeriodSelector';
import ImageUploader from './ImageUploader';
import EstimationPanel from './EstimationPanel';

const SimulatorView = ({
  // Zone & Store
  selZone,
  setSelZone,
  selStoresByZone,
  toggleStore,
  getTotalRouleaux,
  getActiveZones,
  // Frequency
  selFreq,
  setSelFreq,
  isFreqAvailableForPeriod,
  // Period
  selMonths,
  toggleMonth,
  getUsedSlots,
  // Image
  adImage,
  setAdImage,
  // Cart actions
  onAddToCart,
  isAddDisabled,
  // Cart summary
  cartLength,
  totalImpressions,
  onViewCart,
}) => {
  return (
    <div className="slide-up" style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: 24 }}>
      {/* Colonne gauche */}
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <ZoneStoreSelector
          selZone={selZone}
          onSelectZone={setSelZone}
          selStoresByZone={selStoresByZone}
          onToggleStore={toggleStore}
          getTotalRouleaux={getTotalRouleaux}
        />
        
        <FrequencySelector
          selFreq={selFreq}
          onSelectFreq={setSelFreq}
        />
        
        <PeriodSelector
          selMonths={selMonths}
          selZone={selZone}
          getUsedSlots={getUsedSlots}
          toggleMonth={toggleMonth}
        />
        
        <ImageUploader
          adImage={adImage}
          setAdImage={setAdImage}
        />
      </div>

      {/* Colonne droite */}
      <EstimationPanel
        activeZones={getActiveZones()}
        selMonths={selMonths}
        selFreq={selFreq}
        selStoresByZone={selStoresByZone}
        getTotalRouleaux={getTotalRouleaux}
        onAddToCart={onAddToCart}
        isAddDisabled={isAddDisabled}
        cartLength={cartLength}
        totalImpressions={totalImpressions}
        onViewCart={onViewCart}
      />
    </div>
  );
};

export default SimulatorView;