// What should this person do next? Worked out from the deal itself (no AI).
// Plain module: used by the Deal Assistant bar in the app and by the AI connector on the server.
import { closingStepsLeft, amendmentSigned } from "./purchaseAgreement";
const usd = (n) => "$" + Math.round(Number(n) || 0).toLocaleString("en-US");
const digits = (v) => Number(String(v ?? "").replace(/[^0-9.]/g, "")) || 0;
const validEmail = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(e || "").trim());

export function nextStepFor(step, d) {
  if (!d) return null;
  const role = d.role === "seller" ? "seller" : "buyer";
  const other = role === "buyer" ? "seller" : "buyer";
  const v = d.vessel || {}, p = d.parties || {}, n = d.negotiate || {}, dd = d.ddData || {};
  const me = p[role] || {};
  const offers = Array.isArray(n.offers) ? n.offers.filter(Boolean) : [];
  const last = offers[offers.length - 1];
  if (n.dealFinalized) return { text: "This deal is closed. Everything is saved as a permanent record you can view, print or email.", tone: "done" };

  if (step === "vessel") {
    if (role === "seller" && !d.amInitiator) return { text: "Check the details the buyer entered for your boat and fix anything that's wrong. The documents depend on it." };
    const miss = [!v.year && "year", !v.make && "make", !v.model && "model", !digits(v.askingPrice) && "asking price"].filter(Boolean);
    if (miss.length) return { text: `Add the ${miss.join(", ").replace(/, ([^,]*)$/, " and $1")} to continue.` };
    if (!v.hin) return { text: role === "buyer" ? "Add the HIN if you have it. If not, move on: the seller can add it when they join." : "Add the HIN. It goes on the bill of sale and title paperwork." };
    return { text: "The boat details look good. Next: who's buying and who's selling.", tone: "ok" };
  }
  if (step === "parties") {
    if (!me.name || !validEmail(me.email)) return { text: "Add your full legal name and email to continue." };
    if (!d.partyBJoined) return { text: `Invite the ${other} so they can join and respond. They join free.` };
    return { text: `The ${other} has joined. Next: ${role === "buyer" ? "build your offer" : "the Deal Room"}.`, tone: "ok" };
  }
  if (step === "negotiate") {
    if (!last) return role === "buyer"
      ? n.currentOffer ? { text: "Check your offer below and send it. It's free to send.", tone: "action" } : { text: "Build your offer below: price, deposit and what it depends on. It's free to send." }
      : { text: "Waiting on the buyer's offer. We'll email you the moment it lands." };
    const from = last.from || last.by;
    const amt = last.amount ? usd(last.amount) : "an offer";
    if (last.status === "accepted" || last.status === "agreed" || d.dealPaid) {
      if (!d.dealPaid) {
        const mine = role === "buyer" ? last.paBuyerSig : last.paSellerSig;
        const theirs = role === "buyer" ? last.paSellerSig : last.paBuyerSig;
        if (!mine) return { text: `${amt} is agreed. Read the Purchase Agreement and sign it.${theirs ? ` The ${other} already has.` : ""}`, tone: "action" };
        if (!theirs) return { text: `You signed. Waiting on the ${other} to sign the Purchase Agreement. We'll email you.` };
        return d.amInitiator ? { text: "You both signed. Pay the $249 to lock the deal and start the inspection.", tone: "action" } : { text: `You both signed. The ${other} pays the $249 to lock the deal. You pay nothing.` };
      }
      return { text: `The deal is signed and locked. Go to Due Diligence for the ${Number(last.deposit) > 0 ? "deposit, " : ""}survey and sea trial.`, tone: "ok" };
    }
    if (last.status === "declined" || last.status === "withdrawn") return { text: "The last offer is off the table. Send a new one or message the other side." };
    if (last.expiresAt && Date.now() > last.expiresAt) return { text: `The ${amt} offer expired. ${from === role ? "Send it again or revise it." : "Ask them to resend, or make your own."}` };
    if (from === role) return { text: `Waiting on the ${other} to respond to your ${amt}. We'll let you know.` };
    return { text: `The ${other} sent ${amt}. Your move: accept, counter, or ask a question.`, tone: "action" };
  }
  if (step === "diligence") {
    if (n.vesselRejection || dd.outcome === "rejected") return { text: "The buyer turned the boat down. The Rejection Notice records why and what happens to the deposit." };
    if (n.vesselAcceptance?.sig) return { text: "The buyer accepted the boat and signed. Next: Documents.", tone: "ok" };
    const add = n.addendum;
    if (add?.buyerSig && !add.status) return role === "seller"
      ? { text: `The buyer asks to change the price to ${usd(add.newPrice)}. Sign to agree, or decline.`, tone: "action" }
      : { text: `You signed a price change to ${usd(add.newPrice)}. Waiting on the seller to sign or decline.` };
    const deal = offers.find((o) => o.status === "accepted") || last || {};
    if (Number(deal.deposit) > 0 && !n.depositTimerWaived && n.depositVerification?.status !== "confirmed") {
      const dep = usd(deal.deposit), viaEscrow = deal.escrowPath === "escrow_com";
      if (n.depositVerification?.status === "disputed") return { text: role === "buyer" ? `The seller says the ${dep} deposit hasn't arrived. Check with your bank or escrow holder, then send new proof.` : `You reported the ${dep} deposit hasn't arrived. Give the buyer more time or end the deal.`, tone: "action" };
      if (!n.depositProof?.ref && !n.escrowTxId) return { text: role === "buyer" ? `Send the ${dep} deposit${viaEscrow ? " through Escrow.com" : ""}. It holds the boat for you while you inspect.` : `Waiting on the buyer's ${dep} deposit. Get your title and records ready meanwhile.`, tone: role === "buyer" ? "action" : undefined };
      if (viaEscrow && n.escrowTxId) return { text: role === "buyer" ? `Finish paying the ${dep} deposit at Escrow.com. We'll confirm it here by ourselves once it arrives.` : `The ${dep} deposit is set up at Escrow.com. We'll confirm it here by ourselves once it arrives.` };
      return role === "seller" ? { text: `The buyer says the ${dep} deposit was sent. Check that it arrived, then confirm it.`, tone: "action" } : { text: `Waiting on the seller to confirm the ${dep} deposit arrived. Keep going with the survey.` };
    }
    if (amendmentSigned(add)) return role === "buyer" ? { text: `You both signed the new price, ${usd(add.newPrice)}. Now accept the boat and sign.`, tone: "action" } : { text: `You both signed the new price, ${usd(add.newPrice)}. Waiting on the buyer to accept the boat.` };
    if (add?.status === "declined") return role === "buyer" ? { text: `The seller declined ${usd(add.newPrice)}. The signed price stands. Accept the boat, propose another price, or reject it.`, tone: "action" } : { text: `You declined ${usd(add.newPrice)}. Waiting on the buyer to decide.` };
    const start = n.ddStartDate || (last && last.ddStart);
    const days = Number(n.dueDiligenceDays || (last && last.ddDays) || 0);
    if (start && days) {
      const end = new Date(start); end.setDate(end.getDate() + days);
      const left = Math.ceil((end.getTime() - Date.now()) / 86400000);
      if (left < 0) return { text: "The inspection window has ended. Record your decision so the deal can move on.", tone: "action" };
      const todo = !(dd.survey || dd.surveyCompany || dd.surveyDate) ? "book the survey" : !dd.seatrial ? "schedule the sea trial" : "record your decision";
      return { text: `${left} day${left === 1 ? "" : "s"} left to inspect. Next: ${role === "buyer" ? todo : "make the boat available for the survey and sea trial"}.`, tone: left <= 2 ? "action" : undefined };
    }
    return { text: role === "buyer" ? "Book the survey and sea trial, then record your decision before the window closes." : "Make the boat available for the buyer's survey and sea trial." };
  }
  if (n.vesselRejection && (step === "documents" || step === "closing")) return { text: d.amInitiator ? (Number((offers.find((o) => o.status === "accepted") || {}).deposit) > 0 ? "Settle the deposit, then close the record." : "Close the record. Nothing else is owed.") : "This deal is over. Save a copy of the notice for your records." };
  if (step === "documents") {
    const docs = d.docsData || {}, req = Array.isArray(docs.requiredList) ? docs.requiredList : [], sd = docs.signedDocs || {};
    const mineLeft = req.filter((q) => {
      const s = sd[q.id];
      if (q.signer && q.signer !== "both") return q.signer === role && !s;
      return !s || (!s.bothSigned && s.role && s.role !== role);
    });
    if (req.length && !mineLeft.length) return { text: `Your documents are signed. ${req.some((q) => !sd[q.id] || (sd[q.id].role && !sd[q.id].bothSigned && q.signer === "both")) ? `Waiting on the ${other}'s signatures.` : "Next: Closing."}`, tone: "ok" };
    return { text: "Open each document marked Sign, read it, and sign at the bottom." };
  }
  if (step === "closing") {
    if (n.vesselRejection) return { text: "Settle the deposit. Then the person who started the deal closes the record." };
    const left = closingStepsLeft(n), mine = left.filter((s) => s.owner === role);
    if (n.closeSign?.[role]?.sig) return { text: `You signed. Waiting on the ${other} to confirm and sign.` };
    if (mine.length) return { text: role === "buyer" ? "Pay the balance, take the boat and keys, then tick your part and sign." : "Wait for the money to clear, then tick your part and sign." };
    return { text: `Your part is confirmed. Type your name to sign that the sale is complete.${n.closeSign?.[other]?.sig ? ` The ${other} already signed.` : ""}`, tone: "action" };
  }
  return null;
}

