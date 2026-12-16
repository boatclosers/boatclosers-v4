// ─────────────────────────────────────────────────────────────────────────────
// SEA YACHTS ESCROW & CLOSING — the in-app version. SHELVED Dec 16 2026.
// Garry's decision: keep Sea Yachts separate. Customers who want a person to run
// the closing follow a link to seayachts.net/closing (SEA_YACHTS_CLOSING_URL).
// Nothing in a BoatClosers deal is shared with Sea Yachts. Don't switch this on.
// Plan: "Sea Yachts Escrow & Closing Plan" doc (Nov 2026).
//
// Sea Yachts LLC (a licensed Florida yacht brokerage owned by BoatClosers'
// founder) can hold the deposit and run the closing as a neutral,
// limited-scope broker for both parties. Customers stay on BoatClosers.
//
// OFF until ENABLED is true. While off, customers never see it and nothing
// about existing deals changes. Before switching on (see the plan's checklist):
//   1. Attorney review — limited-scope agreement, financing-contingency
//      release, boats under 32 ft in the trust account, money-transmitter
//      rules, ownership disclosure, these disclaimers, the Terms.
//   2. Tax confirmation (collect vs. waiver when holding the full closing).
//   3. License, phone, email and prices: done Dec 16 2026.
//   4. Crime/fidelity insurance in place; confirm every wire by phone.
// ─────────────────────────────────────────────────────────────────────────────

export const SEA_YACHTS_CLOSING_URL = "https://seayachts.net/closing";

export const SEA_YACHTS = {
  ENABLED: false,

  legalName: "Sea Yachts LLC",
  broker: "Garry Chupurdy Jr.",
  licenseNumber: "EBK 7119",  // shown beside the Verify link; same number as on seayachts.net
  // Kept in parts so bots that scrape sites for phone numbers can't read it (same as seayachts.net).
  phone: ["786", "406", "9904"].join("-"),
  email: "Garry@SeaYachts.net",
  replyPromise: "within one business day",

  // Florida DBPR public license lookup.
  verifyUrl: "https://www.myfloridalicense.com/portalsearches/VerifyLicensee",

  // Garry, Dec 16 2026: match CloseMyBoat's published price (closemyboat.com/pricing:
  // 1.5% of the sale price, $300 minimum, $3,000 maximum). The $249 already paid
  // for BoatClosers counts toward it, so the customer's total is the same.
  creditPlatformFee: 249,
  tiers: [
    {
      id: "closing",
      name: "Escrow and closing",
      pct: 1.5, min: 300, cap: 3000,
      covers:
        "We hold the deposit in our trust account, work with your lender if there is one, pay off any loan on the boat, release the funds at closing and give you both an itemized closing statement.",
    },
  ],

  addOns: [
    ["Florida title and registration (through our documentation partner)", "Partner's price + $150"],
    ["Coast Guard documentation transfer, incl. lender mortgage recording", "Partner's price + $200"],
    ["Out-of-state buyer sales tax exemption paperwork", "$295"],
    ["Rush closing, under 72 hours", "$250"],
    ["Remote closing / mobile notary coordination", "Notary cost + $75"],
    ["Deposit held more than 60 days", "$50 per month"],
  ],

  // What a customer agrees to when they switch from BoatClosers to Sea Yachts for
  // a closing. Change the version whenever the wording changes: it is saved with
  // each person's agreement.
  switchVersion: "2026-12-16",
  switchTerms: [
    "For the money and the closing on this boat, you become a customer of Sea Yachts LLC, a licensed Florida yacht brokerage (License EBK 7119). Your offers, documents and signatures stay on BoatClosers.",
    "Sea Yachts and BoatClosers have the same owner. You don't have to use Sea Yachts. You can pick Escrow.com, an attorney or another licensed broker instead.",
    "Sea Yachts is neutral. It holds the money and runs the closing for both of you. It doesn't represent, negotiate for or advise either side.",
    "The fee is 1.5% of the sale price, $300 minimum and $3,000 maximum. The $249 paid to BoatClosers counts toward it. Taxes, state fees and add-ons are extra.",
    "It only happens if the buyer and the seller both agree. No money is sent until you both sign the Sea Yachts escrow and closing agreement and confirm the payment instructions by phone.",
  ],

  disclaimers: [
    "Sea Yachts LLC is owned by BoatClosers' founder. Its fee is separate, and the $249 you paid BoatClosers counts toward it.",
    "Sea Yachts acts as a neutral, limited-scope broker for both of you: it holds the money and runs the closing, and does not negotiate for or advise either side.",
    "Funds are held only under the signed Sea Yachts escrow & closing agreement and released only as it says, or on joint written instructions. If you disagree about the money, it stays put until you both agree in writing or a court decides.",
    "Sales tax is a state tax, not our fee. We either collect and pay it to Florida for you, or you sign a waiver confirming you'll pay it when you title or register the boat with your county tax collector.",
    "Sea Yachts does not guarantee the boat's condition, title history or value. BoatClosers is a software platform, not a broker, escrow agent or law firm. Neither gives legal or tax advice.",
  ],
};

const money = (n) => "$" + Number(n).toLocaleString("en-US");

export function seaYachtsTierPrice(t) {
  if (!t) return "Quoted";
  if (t.flat != null) return `${money(t.flat)} flat`;
  if (t.pct != null) {
    let s = `${t.pct}% of the price`;
    if (t.min != null) s += `, ${money(t.min)} minimum`;
    if (t.cap != null) s += `, ${money(t.cap)} max`;
    return s;
  }
  return "Quoted before you sign";
}

// What a tier costs on a given sale price (for the "on your deal" line).
export function seaYachtsTierCost(t, price) {
  const p = Number(price) || 0;
  if (!t) return null;
  if (t.flat != null) return t.flat;
  if (t.pct == null || !p) return null;
  let c = Math.round((p * t.pct) / 100);
  if (t.min != null) c = Math.max(c, t.min);
  if (t.cap != null) c = Math.min(c, t.cap);
  return c;
}

// What's still owed to Sea Yachts after the $249 BoatClosers fee is counted.
export function seaYachtsBalance(t, price) {
  const c = seaYachtsTierCost(t, price);
  return c == null ? null : Math.max(0, c - SEA_YACHTS.creditPlatformFee);
}

// Owner preview: boatclosers.com/?preview=on turns on guided mode in that one
// browser. It no longer shows Sea Yachts.
export const PREVIEW_KEY = "bc_preview";

// Strict rule (Garry, Dec 2026): Sea Yachts only handles boats OVER 32 feet,
// which is what Florida's Yacht and Ship Brokers' Act covers (a "yacht" is a
// vessel that exceeds 32 feet). 32 ft and under, or no length entered yet,
// means the Sea Yachts option is not offered and the deal uses the normal
// BoatClosers escrow choices.
export const SEA_YACHTS_MIN_LENGTH_FT = 32;
export function seaYachtsLengthOk(loa) {
  const ft = parseFloat(String(loa ?? "").replace(/[^0-9.]/g, ""));
  return Number.isFinite(ft) && ft > SEA_YACHTS_MIN_LENGTH_FT;
}
// Shown to this boat? Switched on AND over 32 ft.
export function seaYachtsOffered(loa) {
  return seaYachtsVisible() && seaYachtsLengthOk(loa);
}
export function seaYachtsVisible() {
  return SEA_YACHTS.ENABLED;
}
