import React from 'react';

const NavTabs = ({ activeTab, setActiveTab, cartLength = 0 }) => {
  const tabs = [
    { id: "simulateur", label: "Simulateur" },
    { id: "panier", label: `Devis (${cartLength})` },
    { id: "visualiseur", label: "Aperçu Ticket" },
  ];

  return (
    <div style={{ borderBottom: "1px solid #1a1a1a", padding: "0 32px", display: "flex", gap: 0 }}>
      {tabs.map(t => (
        <button 
          key={t.id} 
          className={`tab ${activeTab === t.id ? "active" : ""}`} 
          onClick={() => setActiveTab(t.id)}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
};

export default NavTabs;