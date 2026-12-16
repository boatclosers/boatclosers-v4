"use client";
import { SEA_YACHTS, seaYachtsTierCost, seaYachtsBalance } from "../lib/seaYachts";
import { FONT } from "../lib/theme";

// The opt-in. A BoatClosers customer only becomes a Sea Yachts customer by
// picking Sea Yachts AND ticking this box. The buyer ticks it when choosing
// Sea Yachts; each side ticks it again before signing the purchase agreement.
const usd = (n) => "$" + Math.round(Number(n) || 0).toLocaleString("en-US");

export default function SeaYachtsSwitch({ price, agreed, onChange }) {
  const t = SEA_YACHTS.tiers[0];
  const cost = seaYachtsTierCost(t, price);
  return (
    <div style={{ marginTop: 12, border: "1px solid #b8863a", borderRadius: 8, padding: "12px 14px", background: "#fffaf0", fontFamily: FONT.sans, fontSize: 12.5, lineHeight: 1.6, color: "#08152e" }}>
      <div style={{ fontWeight: 700, fontSize: 13.5, marginBottom: 4 }}>Switching to Sea Yachts for this closing</div>
      <ul style={{ margin: "4px 0 10px", paddingLeft: 18 }}>
        {SEA_YACHTS.switchTerms.map((x) => <li key={x} style={{ marginBottom: 4 }}>{x}</li>)}
        {cost && Number(price) > 0 ? <li>On {usd(price)}, the total is {usd(cost)}. With the $249 counted, {usd(seaYachtsBalance(t, price))} is left to pay Sea Yachts.</li> : null}
      </ul>
      <label style={{ display: "flex", gap: 9, alignItems: "flex-start", cursor: "pointer", fontWeight: 600 }}>
        <input type="checkbox" checked={!!agreed} onChange={(e) => onChange(e.target.checked)} style={{ marginTop: 3, width: 16, height: 16, flexShrink: 0, accentColor: "#08152e" }} />
        <span>I choose Sea Yachts for this closing and agree to these terms.</span>
      </label>
    </div>
  );
}
