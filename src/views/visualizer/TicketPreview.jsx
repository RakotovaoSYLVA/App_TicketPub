import React from 'react';
import TicketCaisse from './TicketCaisse';
import TicketCB from './TicketCB';

const TicketPreview = ({ freq, adImage }) => {
  return (
    <div style={{ display: "flex", gap: 40, alignItems: "flex-start" }}>
      <TicketCaisse freq={freq} adImage={adImage} />
      <TicketCB freq={freq} adImage={adImage} />
    </div>
  );
};

export default TicketPreview;