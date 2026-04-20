// ─── VIEW-MODEL : PDF ─────────────────────────────────────────────────────────
// Gère la génération du PDF devis via jsPDF (client-side).
// Dépend des données du panier pour construire le document.

import { useState, useCallback } from "react";
import { ZONE_CONFIG, STORES, TVA_RATE, FRAIS_TECHNIQUES_UNIT } from "../models/constants";

/**
 * @param {{ cart: Array, totals: object }} deps
 */
export function usePdfViewModel({ cart, totals }) {
  const [pdfUrl,        setPdfUrl]        = useState(null);
  const [pdfRef,        setPdfRef]        = useState(null);
  const [pdfGenerating, setPdfGenerating] = useState(false);
  const [quoteSuccess,  setQuoteSuccess]  = useState(false);

  const closeSuccess = useCallback(() => setQuoteSuccess(false), []);

  // ── Chargement dynamique de jsPDF ─────────────────────────────────────────

  async function loadJsPDF() {
    if (window.jspdf) return window.jspdf;
    await new Promise((resolve, reject) => {
      const s    = document.createElement("script");
      s.src      = "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js";
      s.onload   = resolve;
      s.onerror  = reject;
      document.head.appendChild(s);
    });
    return window.jspdf;
  }

  // ── Génération PDF ────────────────────────────────────────────────────────

  const generatePDF = useCallback(async () => {
    if (!cart.length) return;
    setPdfGenerating(true);
    setPdfUrl(null);

    try {
      const { jsPDF }  = await loadJsPDF();
      const doc        = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
      const W          = 210;
      const H          = 297;
      const ref        = "TP-" + Date.now().toString(36).toUpperCase();
      const dateStr    = new Date().toLocaleDateString("fr-FR", {
        day: "2-digit", month: "long", year: "numeric",
      });

      const { totalHT, fraisOfferts, fraisTechniques, totalHTFinal, totalTTC,
              totalImpressions, foyers, zonesInCart } = totals;

      // ── Helpers couleurs ──
      const hex2rgb  = (h) => [
        parseInt(h.slice(1, 3), 16),
        parseInt(h.slice(3, 5), 16),
        parseInt(h.slice(5, 7), 16),
      ];
      const setFill   = (h) => { const [r,g,b] = hex2rgb(h); doc.setFillColor(r,g,b); };
      const setStroke = (h) => { const [r,g,b] = hex2rgb(h); doc.setDrawColor(r,g,b); };
      const setTxt    = (h) => { const [r,g,b] = hex2rgb(h); doc.setTextColor(r,g,b); };

      // ── HEADER bande rouge ──
      setFill("#FF0000"); doc.rect(0, 0, W, 22, "F");
      doc.setFont("helvetica", "bold"); doc.setFontSize(18);
      setTxt("#FFFFFF");
      doc.text("TROPIK", 14, 14);
      doc.setFont("helvetica", "normal");
      doc.text("PUB", 46, 14);
      doc.setFontSize(8);
      doc.text("Simulateur Publicitaire · Ticket de Caisse · La Réunion", 14, 19);
      doc.setFontSize(8);
      doc.text(`Réf : ${ref}`, W - 14, 10, { align: "right" });
      doc.text(`Émis le ${dateStr}`, W - 14, 15, { align: "right" });

      // ── Titre devis ──
      setTxt("#111111"); doc.setFont("helvetica", "bold"); doc.setFontSize(14);
      doc.text("DEVIS PUBLICITAIRE", 14, 34);
      setFill("#FF0000"); doc.rect(14, 36, 40, 0.8, "F");
      doc.setFont("helvetica", "normal"); doc.setFontSize(8); setTxt("#666666");
      doc.text("Offre valable 30 jours · TVA DOM 8,5% · Tarifs HT", 14, 42);

      // ── Tableau lignes ──
      let y = 52;
      setFill("#111111"); doc.rect(14, y, W - 28, 7, "F");
      doc.setFont("helvetica", "bold"); doc.setFontSize(8); setTxt("#FFFFFF");
      doc.text("#",            16,       y + 4.8);
      doc.text("Zone",         22,       y + 4.8);
      doc.text("Magasins",     42,       y + 4.8);
      doc.text("Fréq.",        108,      y + 4.8);
      doc.text("Mois",         122,      y + 4.8);
      doc.text("Impressions",  142,      y + 4.8);
      doc.text("Prix HT",      W - 28,   y + 4.8, { align: "right" });
      y += 7;

      cart.forEach((line, idx) => {
        const storeNames = STORES[line.zone]
          .filter((s) => line.stores.includes(s.id))
          .map((s) => s.name.split(" ").slice(0, 2).join(" "))
          .join(", ");
        const bg = idx % 2 === 0 ? "#f9f9f9" : "#ffffff";
        setFill(bg); doc.rect(14, y, W - 28, 8, "F");
        setTxt("#111111"); doc.setFont("helvetica", "bold"); doc.setFontSize(8);
        doc.text(String(idx + 1).padStart(2, "0"), 16, y + 5);
        // Badge zone
        const [zr, zg, zb] = hex2rgb(ZONE_CONFIG[line.zone].color);
        doc.setFillColor(zr, zg, zb);
        doc.roundedRect(21, y + 1.5, 16, 5, 1, 1, "F");
        setTxt("#ffffff"); doc.setFont("helvetica", "bold"); doc.setFontSize(7);
        doc.text(line.zone, 29, y + 5.2, { align: "center" });
        setTxt("#111111"); doc.setFont("helvetica", "normal"); doc.setFontSize(7.5);
        const storesTxt = storeNames.length > 36 ? storeNames.slice(0, 34) + "…" : storeNames;
        doc.text(storesTxt, 42, y + 5);
        doc.setFont("helvetica", "bold");
        doc.text(line.freq.label, 108, y + 5);
        doc.setFont("helvetica", "normal");
        const monthsTxt =
          line.months.length > 4
            ? `${line.months[0]}→${line.months[line.months.length - 1]} (${line.months.length}m)`
            : line.months.join(", ");
        doc.text(monthsTxt, 122, y + 5);
        doc.text(line.impressions.toLocaleString("fr-FR"), 142, y + 5);
        doc.setFont("helvetica", "bold");
        doc.text(
          line.prixHT.toLocaleString("fr-FR", { minimumFractionDigits: 2 }) + " €",
          W - 16, y + 5, { align: "right" }
        );
        setStroke("#e0e0e0"); doc.setLineWidth(0.2);
        doc.line(14, y + 8, W - 14, y + 8);
        y += 8;
      });

      // ── Frais techniques ──
      y += 4;
      setFill("#f0f0f0"); doc.rect(14, y, W - 28, 7, "F");
      doc.setFont("helvetica", "normal"); doc.setFontSize(8); setTxt("#444444");
      doc.text("Frais techniques", 16, y + 4.8);
      doc.setFont("helvetica", "italic"); doc.setFontSize(7);
      doc.text(
        fraisOfferts
          ? "Offerts — contrat ≥ 12 mois"
          : `${zonesInCart.length} zone(s) × 150 €`,
        55, y + 4.8
      );
      doc.setFont("helvetica", "bold"); doc.setFontSize(8);
      setTxt(fraisOfferts ? "#00aa55" : "#111111");
      doc.text(
        fraisOfferts ? "OFFERTS" : fraisTechniques.toFixed(2) + " €",
        W - 16, y + 4.8, { align: "right" }
      );
      y += 12;

      // ── Totaux ──
      const col2x = W - 14;
      const drawTotal = (label, val, isBig, color) => {
        setTxt(color || "#333333");
        doc.setFont("helvetica", isBig ? "bold" : "normal");
        doc.setFontSize(isBig ? 11 : 9);
        doc.text(label, W - 80, y);
        doc.text(val, col2x, y, { align: "right" });
        y += isBig ? 8 : 6;
      };

      drawTotal("Sous-total publicités HT :", totalHT.toFixed(2) + " €");
      drawTotal("Frais techniques :", fraisOfferts ? "0,00 €" : fraisTechniques.toFixed(2) + " €");
      drawTotal("TVA 8,5% (DOM) :", (totalHTFinal * 0.085).toFixed(2) + " €");
      setStroke("#cccccc"); doc.setLineWidth(0.4);
      doc.line(W - 80, y - 1, W - 14, y - 1);
      y += 2;
      drawTotal("TOTAL HT :", totalHTFinal.toFixed(2) + " €", true, "#111111");

      // Bloc TTC rouge
      setFill("#FF0000"); doc.rect(W - 82, y - 5, 70, 10, "F");
      setTxt("#FFFFFF"); doc.setFont("helvetica", "bold"); doc.setFontSize(12);
      doc.text("TOTAL TTC :", W - 80, y + 2.5);
      doc.text(totalTTC.toFixed(2) + " €", col2x, y + 2.5, { align: "right" });
      y += 16;

      // ── Dashboard impressions ──
      y += 4;
      const colW = (W - 28 - 6) / 2;
      setFill("#111111"); doc.rect(14, y, colW, 20, "F");
      setTxt("#666666"); doc.setFont("helvetica", "normal"); doc.setFontSize(7);
      doc.text("IMPRESSIONS TOTALES", 16, y + 6);
      setTxt("#FF0000"); doc.setFont("helvetica", "bold"); doc.setFontSize(16);
      doc.text(totalImpressions.toLocaleString("fr-FR"), 16, y + 16);

      const col2 = 14 + colW + 6;
      setFill("#1a1a1a"); doc.rect(col2, y, colW, 20, "F");
      setTxt("#666666"); doc.setFont("helvetica", "normal"); doc.setFontSize(7);
      doc.text("FOYERS TOUCHÉS ESTIMÉS", col2 + 2, y + 6);
      setTxt("#cccccc"); doc.setFont("helvetica", "bold"); doc.setFontSize(16);
      doc.text(foyers.toLocaleString("fr-FR"), col2 + 2, y + 16);

      // ── Footer ──
      setFill("#FF0000"); doc.rect(0, H - 14, W, 14, "F");
      setTxt("#FFFFFF"); doc.setFont("helvetica", "normal"); doc.setFontSize(7.5);
      doc.text(
        "TROPIK PUB · contact@tropikpub.re · www.tropikpub.re · La Réunion 974",
        W / 2, H - 6, { align: "center" }
      );

      const blob = doc.output("blob");
      const url  = URL.createObjectURL(blob);
      setPdfUrl(url);
      setPdfRef(ref);
      setQuoteSuccess(true);
    } catch (err) {
      console.error("Erreur génération PDF :", err);
    } finally {
      setPdfGenerating(false);
    }
  }, [cart, totals]);

  return {
    pdfUrl,
    pdfRef,
    pdfGenerating,
    quoteSuccess,
    generatePDF,
    closeSuccess,
  };
}