// The Purchase Agreement, built one way everywhere: the Deal Room, the Documents
// step and the emailed PDF. Before this there were three versions, and the two on
// screen were rebuilt from the live deal on every view, so a contract changed
// after it was signed.
//
// Once the first party signs, the server freezes the terms on the offer as
// `paTerms`. From then on everything reads that frozen copy.
// If the wording of the "psa" template ever changes, deals already signed must
// keep the old wording: add a new template and pick by paTerms.v.
import { DOCUMENTS, fillDocument } from "../data/documents";

export const PA_VERSION = 1;
const MISSING = "\u2591MISSING\u2591";
const usd = (n) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(Number(n) || 0);
const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const longDate = (v) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(v || "").trim());
  return m && MONTHS[Number(m[2]) - 1] ? `${MONTHS[Number(m[2]) - 1]} ${Number(m[3])}, ${m[1]}` : String(v || "");
};
export const addDaysYmd = (ymd, days) => {
  const d = new Date(String(ymd) + "T12:00:00Z");
  if (isNaN(d.getTime())) return "";
  d.setUTCDate(d.getUTCDate() + Number(days || 0));
  return d.toISOString().slice(0, 10);
};
// Calendar day in US Eastern time, where most customers are.
export const easternToday = () => new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());

const ONES = ["","One","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten","Eleven","Twelve","Thirteen","Fourteen","Fifteen","Sixteen","Seventeen","Eighteen","Nineteen"];
const TENS = ["","","Twenty","Thirty","Forty","Fifty","Sixty","Seventy","Eighty","Ninety"];
const under1000 = (n) => {
  const h = Math.floor(n / 100), r = n % 100;
  const low = r < 20 ? ONES[r] : TENS[Math.floor(r / 10)] + (r % 10 ? "-" + ONES[r % 10] : "");
  return [h ? ONES[h] + " Hundred" : "", low].filter(Boolean).join(" ");
};
export const priceWords = (n) => {
  let v = Math.round(Number(n) || 0);
  if (!v) return "Zero";
  const out = [];
  for (const [size, name] of [[1e9, "Billion"], [1e6, "Million"], [1e3, "Thousand"]]) {
    if (v >= size) { out.push(under1000(Math.floor(v / size)) + " " + name); v %= size; }
  }
  if (v) out.push(under1000(v));
  return out.join(" ");
};

export const partyAddress = (p) => [p?.address, p?.city, p?.stateZip].map((x) => String(x || "").trim()).filter(Boolean).join(", ");
const hasAddress = (p) => !!(String(p?.address || "").trim() && String(p?.city || "").trim() && String(p?.stateZip || "").trim());

// The price both people signed. An agreed price change lives in its own signed
// amendment and never rewrites this number.
export const signedPrice = (offer) => Number(offer?.origAmount ?? offer?.amount ?? 0);

// What this person still has to fill in before they can sign.
export function missingToSign(offer, vessel, parties, role) {
  const out = [];
  if (offer?.paTerms) { if (!hasAddress(parties?.[role])) out.push("address"); return out; }
  if (!hasAddress(parties?.[role])) out.push("address");
  if (!String(vessel?.hin || "").trim()) out.push("hin");
  if (!offer?.closingDate) out.push("closingDate");
  return out;
}

// The inspection window never shrinks because signing took a few days: it runs
// from the later of the date in the offer and the day the first person signs.
export const windowStart = (offer, signDay) => {
  const s = String(offer?.ddStart || "");
  return !s || (signDay && signDay > s) ? (signDay || s) : s;
};

export function buildPaTerms(offer, vessel, parties, signDay) {
  const v = vessel || {}, o = offer || {}, b = parties?.buyer || {}, s = parties?.seller || {};
  const price = signedPrice(o), dep = Number(o.deposit) || 0;
  const start = windowStart(o, signDay);
  const ddEnd = start && Number(o.ddDays) ? addDaysYmd(start, o.ddDays) : "";
  const deadline = ddEnd ? longDate(ddEnd) : "the Closing date";
  const engine = [v.engineMake, v.engineModel].filter(Boolean).join(" ");
  return {
    v: PA_VERSION,
    effectiveDate: longDate(signDay || easternToday()),
    sellerName: s.name || "", sellerAddress: partyAddress(s), sellerCitizen: s.citizen || "",
    buyerName: b.name || "", buyerAddress: partyAddress(b), buyerCitizen: b.citizen || "",
    vesselYear: v.year || "", vesselMake: v.make || "", vesselModel: v.model || "",
    vesselLength: v.loa ? `${v.loa} ft` : "", hin: v.hin || "",
    regNo: v.regNumber || "", uscgOfficialNo: v.uscgNumber || "N/A",
    engineDesc: engine ? `${v.engineCount || "1"} \u00d7 ${engine}` : "",
    trailer: v.trailerIncluded === "yes" ? "Included in the sale" + (v.trailerVin ? `, VIN ${v.trailerVin}` : "") : v.trailerIncluded === "no" ? "Not included" : "",
    salePrice: usd(price), salePriceWords: priceWords(price),
    depositAmount: usd(dep), depositPct: price ? `${Math.round((dep / price) * 1000) / 10}%` : "0%",
    balanceDue: usd(Math.max(0, price - dep)),
    escrowPath: o.escrowPath || "",
    depositHours: Number(o.depositHours) || 24,
    depositRule: o.depositRule || "", depositRuleCustom: o.depositRuleCustom || "",
    additionalTerms: String(o.note || "").trim(),
    closingDate: longDate(o.closingDate), closingLocation: v.location || "the location where the Vessel is moored",
    surveyDeadline: deadline, inspectionDeadline: deadline, seaTrialDeadline: deadline, financingDeadline: deadline,
    selectedContingencies: Array.isArray(o.contingencies) ? o.contingencies : [],
    paymentType: o.paymentType || "",
  };
}

// The agreement as HTML. Blanks come back as the MISSING marker, which each
// screen draws as a blank line.
export function purchaseAgreementHtml(offer, vessel, parties, signDay) {
  const doc = DOCUMENTS.find((d) => d.id === "psa");
  const t = offer?.paTerms || buildPaTerms(offer, vessel, parties, signDay || offer?.paBuyerDate || offer?.paSellerDate || easternToday());
  const fill = { ...t, noDeposit: !(Number(offer?.deposit) > 0) };
  if (!fill.sellerAddress) fill.sellerAddress = "an address the Seller adds when signing";
  if (!fill.buyerAddress) fill.buyerAddress = "an address the Buyer adds when signing";
  for (const k of ["sellerName", "buyerName", "hin", "closingDate"]) if (!fill[k]) fill[k] = MISSING;
  for (const k of ["vesselLength", "regNo", "engineDesc"]) if (!fill[k]) fill[k] = "Not stated";
  let html = fillDocument(doc, fill);
  const stamp = (name, day) => (day ? longDate(day) : "____________");
  const seller = offer?.paSellerSig ? `<div class="ln" style="font-style:italic">${escapeText(offer.paSellerSig)}</div>` : null;
  const buyer = offer?.paBuyerSig ? `<div class="ln" style="font-style:italic">${escapeText(offer.paBuyerSig)}</div>` : null;
  const at = html.lastIndexOf('<div class="sig">');
  if (at >= 0) {
    let n = 0;
    html = html.slice(0, at) + html.slice(at)
      .replace(/<div class="ln"><\/div>/g, (m) => (n++ === 0 ? seller : buyer) || m)
      .replace(/Date: ____________/g, (() => { let k = 0; return () => `Date: ${k++ === 0 ? stamp("s", offer?.paSellerSig && offer.paSellerDate) : stamp("b", offer?.paBuyerSig && offer.paBuyerDate)}`; })());
  }
  return html;
}
export const escapeText = (v) => String(v ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

// ── Price change after the inspection ────────────────────────────────────────
// It counts only when both people have typed their name on it.
export const amendmentSigned = (a) => !!(a && a.status === "accepted" && a.buyerSig && a.sellerSig);

export function amendmentHtml(offer, vessel, parties, addendum) {
  const a = addendum || {}, v = vessel || {};
  const from = Number(a.origPrice) || signedPrice(offer), to = Number(a.newPrice) || 0;
  const t = offer?.paTerms || {};
  const e = escapeText;
  const line = (sig, who, date) => `<div class="sigbox"><div class="ln" style="font-style:italic">${e(sig || "")}</div><small><b>${e(who)}</b><br>Date: ${sig && date ? longDate(date) : "____________"}</small></div>`;
  return `
<p class="lead recital">This Amendment changes the Purchase &amp; Sale Agreement dated ${e(t.effectiveDate || longDate(offer?.paDate) || "")} between ${e(parties?.seller?.name || t.sellerName)} (\u201cSeller\u201d) and ${e(parties?.buyer?.name || t.buyerName)} (\u201cBuyer\u201d) for the ${e([v.year, v.make, v.model].filter(Boolean).join(" "))}, HIN ${e(v.hin || t.hin || "")}. All other terms of the Agreement remain in full force.</p>
<h3>1. Reason for Amendment</h3>
<p>${e(a.reason || "Agreed by the Parties after due diligence.")}</p>
<h3>2. Revised Terms</h3>
<table class="stmt">
  <tr class="head"><td>Term</td><td class="r">Original \u2192 Revised</td></tr>
  <tr><td>Purchase Price</td><td class="r">${usd(from)} \u2192 ${usd(to)}</td></tr>
  <tr><td>Price ${to <= from ? "Reduction" : "Increase"}</td><td class="r">${usd(Math.abs(from - to))}</td></tr>
  <tr><td>Balance Due at Closing</td><td class="r">${usd(Math.max(0, to - (Number(offer?.deposit) || 0)))}</td></tr>
</table>
<p>Once both Parties have signed, the revised price replaces the purchase price in the Agreement. The earnest money deposit carries forward and applies to the revised price.</p>
<div class="sig">${line(a.sellerSig, `${parties?.seller?.name || t.sellerName || ""} \u2014 Seller`, a.sellerDate)}${line(a.buyerSig, `${parties?.buyer?.name || t.buyerName || ""} \u2014 Buyer`, a.buyerDate)}</div>`;
}

// ── Closing ──────────────────────────────────────────────────────────────────
// Each step is confirmed by the person who can actually see it happen.
export const CLOSING_STEPS = [
  { id: "payment", owner: "seller", required: true },
  { id: "keys", owner: "buyer", required: true },
  { id: "escrow_rel", owner: "seller", required: true, onlyWithDeposit: true },
  { id: "reg_transfer", owner: "buyer", required: false },
];
export const closingStepsLeft = (neg) => {
  const offer = (neg?.offers || []).find((o) => o && o.status === "accepted");
  const hasDeposit = Number(offer?.deposit ?? neg?.deposit) > 0;
  return CLOSING_STEPS.filter((s) => s.required && (!s.onlyWithDeposit || hasDeposit) && !neg?.closingSteps?.[s.id]);
};
