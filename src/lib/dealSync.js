// Two people work on the same deal from two screens, so any screen can be a few
// seconds behind. These helpers compare three copies: the one a screen started
// from (base), what it shows now (mine), and what the server has (server). Only
// what a person really changed counts as theirs; everything else follows the server.
const isObj = (v) => !!v && typeof v === "object" && !Array.isArray(v);
export const same = (a, b) => a === b || JSON.stringify(a ?? null) === JSON.stringify(b ?? null);

// depth 1 compares field by field; depth 2 also looks one level inside objects.
export function threeWay(base, mine, server, depth = 1, skip = []) {
  const b = isObj(base) ? base : {}, m = isObj(mine) ? mine : {}, s = isObj(server) ? server : {};
  const out = { ...m };
  for (const k of new Set([...Object.keys(m), ...Object.keys(s)])) {
    if (skip.includes(k)) continue;
    if (depth > 1 && (isObj(m[k]) || isObj(s[k]))) { out[k] = threeWay(b[k], m[k], s[k], depth - 1); continue; }
    if (same(b[k], m[k])) { if (k in s) out[k] = s[k]; else delete out[k]; }
  }
  return out;
}

// Parts of the deal with their own merge rules (offers and messages are lists that
// only grow; payment is set by the server alone).
export const NEG_OWN_RULES = ["offers", "messages", "paid", "dealLocked", "paidInitiator", "paidOther", "uploads", "dealFinalized", "canceled"];

// The small part of the deal terms sent along with a save as "what I started from".
export const negBase = (neg) => {
  const out = {};
  for (const k of Object.keys(neg || {})) if (!NEG_OWN_RULES.includes(k)) out[k] = neg[k];
  return out;
};
