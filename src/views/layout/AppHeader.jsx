// ─── VIEW : AppHeader ─────────────────────────────────────────────────────────

export function AppHeader() {
  return (
    <header style={{
      borderBottom: "1px solid #1a1a1a", padding: "0 32px",
      display: "flex", alignItems: "center", justifyContent: "space-between", height: 60,
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{
          width: 32, height: 32, background: "#FF0000",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <span style={{ fontFamily: "'Space Mono', monospace", fontWeight: 700, fontSize: 11, color: "white" }}>
            TP
          </span>
        </div>
        <div>
          <div style={{ fontWeight: 900, fontSize: 15, letterSpacing: "0.05em" }}>
            TROPIK<span style={{ color: "#FF0000" }}>PUB</span>
          </div>
          <div style={{ fontSize: 9, color: "#444", letterSpacing: "0.15em", textTransform: "uppercase" }}>
            Simulateur Publicitaire · Ticket de Caisse · La Réunion
          </div>
        </div>
      </div>

      <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
        <div style={{
          width: 6, height: 6, borderRadius: "50%", background: "#00cc66",
          animation: "pulse 2s infinite",
        }} />
        <span style={{ fontSize: 10, color: "#444", letterSpacing: "0.1em" }}>SYSTÈME ACTIF</span>
      </div>
    </header>
  );
}