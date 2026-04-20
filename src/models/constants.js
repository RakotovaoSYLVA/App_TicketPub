// ─── MODEL : Constants ────────────────────────────────────────────────────────
// Toute la donnée statique de l'application.
// Aucune logique ici, uniquement des déclarations de valeurs.

export const ZONE_CONFIG = {
  NORD:  { label: "NORD",  coef: 1.2, color: "#FF3333" },
  OUEST: { label: "OUEST", coef: 1.1, color: "#FF6600" },
  SUD:   { label: "SUD",   coef: 1.0, color: "#333333" },
  EST:   { label: "EST",   coef: 0.9, color: "#666666" },
};

export const STORES = {
  NORD: [
    { id: "n1", name: "Hypermarché St-Denis Centre",   rouleaux: 420 },
    { id: "n2", name: "Supérette Ste-Marie",            rouleaux: 180 },
    { id: "n3", name: "Marché Ste-Suzanne",             rouleaux: 95  },
    { id: "n4", name: "ProxiMarket La Montagne",        rouleaux: 60  },
  ],
  OUEST: [
    { id: "o1", name: "Géant St-Paul",                  rouleaux: 510 },
    { id: "o2", name: "Champion St-Leu",                rouleaux: 220 },
    { id: "o3", name: "Leader Price Trois-Bassins",     rouleaux: 75  },
  ],
  SUD: [
    { id: "s1", name: "Jumbo St-Pierre",                rouleaux: 480 },
    { id: "s2", name: "Leclerc Le Tampon",              rouleaux: 310 },
    { id: "s3", name: "U-Express St-Joseph",            rouleaux: 120 },
    { id: "s4", name: "Spar Petite-Île",                rouleaux: 55  },
  ],
  EST: [
    { id: "e1", name: "Score St-Benoît",                rouleaux: 270 },
    { id: "e2", name: "Carrefour Market Bras-Panon",    rouleaux: 145 },
    { id: "e3", name: "Bien Vu St-André",               rouleaux: 90  },
  ],
};

export const FREQUENCIES = [
  { label: "1/12", slots: 1, pct: 8,  desc: "1 ticket sur 12" },
  { label: "1/6",  slots: 2, pct: 16, desc: "1 ticket sur 6"  },
  { label: "1/4",  slots: 3, pct: 25, desc: "1 ticket sur 4"  },
  { label: "1/2",  slots: 6, pct: 50, desc: "1 ticket sur 2"  },
];

export const MONTHS = [
  "Jan", "Fév", "Mar", "Avr", "Mai", "Juin",
  "Juil", "Aoû", "Sep", "Oct", "Nov", "Déc",
];

// Tarification
export const BASE_CPM              = 10;           // €HT / 1 000 impressions
export const FRAIS_TECHNIQUES_UNIT = 150;          // €HT par zone
export const TICKETS_PER_ROULEAU   = (65 * 100) / 7; // ~928 tickets
export const SLOTS_PER_CYCLE       = 12;
export const AVG_HOUSEHOLD         = 2.4;          // personnes par foyer
export const TVA_RATE              = 0.085;        // TVA DOM Réunion

// Seuils de dégressivité
export const DEGRESSI_24_MONTHS    = 0.8;
export const DEGRESSI_12_MONTHS    = 0.9;
export const FRAIS_OFFERTS_SEUIL   = 12;           
