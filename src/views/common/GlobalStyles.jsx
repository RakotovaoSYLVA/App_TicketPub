// ─── VIEW : GlobalStyles ──────────────────────────────────────────────────────

export function GlobalStyles() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;700;900&family=Space+Mono:wght@400;700&display=swap');
      * { box-sizing: border-box; margin: 0; padding: 0; }
      ::-webkit-scrollbar { width: 4px; }
      ::-webkit-scrollbar-track { background: #111; }
      ::-webkit-scrollbar-thumb { background: #FF0000; }

      .btn-red {
        background: #FF0000; color: white; border: none;
        padding: 10px 22px; cursor: pointer; font-family: inherit;
        font-weight: 700; font-size: 13px; letter-spacing: 0.08em;
        text-transform: uppercase; transition: all 0.15s;
      }
      .btn-red:hover { background: #cc0000; transform: translateY(-1px); }
      .btn-red:disabled { background: #444; color: #888; cursor: not-allowed; transform: none; }

      .btn-ghost {
        background: transparent; border: 1px solid #333; color: #aaa;
        padding: 8px 18px; cursor: pointer; font-family: inherit;
        font-weight: 500; font-size: 12px; letter-spacing: 0.06em;
        transition: all 0.15s;
      }
      .btn-ghost:hover { border-color: #FF0000; color: #FF0000; }

      .card { background: #111; border: 1px solid #1e1e1e; padding: 24px; }

      .label {
        font-size: 10px; font-weight: 700; letter-spacing: 0.15em;
        text-transform: uppercase; color: #666; margin-bottom: 8px; display: block;
      }

      .chip {
        display: inline-flex; align-items: center; gap: 6px;
        padding: 5px 12px; border: 1px solid #2a2a2a; font-size: 11px;
        cursor: pointer; transition: all 0.12s; font-weight: 500;
        background: #0a0a0a; color: #f0f0f0;
      }
      .chip.active { border-color: #FF0000; color: #FF0000; background: rgba(255,0,0,0.08); }
      .chip:hover:not(:disabled) { border-color: #555; }
      .chip:disabled { opacity: 0.35; cursor: not-allowed; }

      .tab {
        padding: 10px 20px; background: transparent; border: none; color: #555;
        cursor: pointer; font-family: inherit; font-weight: 700; font-size: 11px;
        letter-spacing: 0.12em; text-transform: uppercase;
        border-bottom: 2px solid transparent; transition: all 0.15s;
      }
      .tab.active { color: #FF0000; border-bottom-color: #FF0000; }
      .tab:hover { color: #ccc; }

      .big-num {
        font-family: 'Space Mono', monospace;
        font-size: 36px; font-weight: 700; color: #FF0000; line-height: 1;
      }

      .zone-badge {
        display: inline-block; padding: 2px 8px;
        font-size: 10px; font-weight: 700; letter-spacing: 0.1em;
      }

      .dispo-bar { height: 6px; background: #1a1a1a; border-radius: 1px; overflow: hidden; }
      .dispo-fill { height: 100%; border-radius: 1px; transition: width 0.3s; }

      .success-overlay {
        position: fixed; top: 0; left: 0; right: 0; bottom: 0;
        background: rgba(0,0,0,0.85); display: flex;
        align-items: center; justify-content: center;
        z-index: 999; animation: slideUp 0.2s ease;
      }

      @keyframes slideUp {
        from { opacity: 0; transform: translateY(20px); }
        to   { opacity: 1; transform: translateY(0); }
      }
      .slide-up { animation: slideUp 0.3s ease forwards; }

      @keyframes pulse {
        0%, 100% { opacity: 1; }
        50%       { opacity: 0.5; }
      }
    `}</style>
  );
}