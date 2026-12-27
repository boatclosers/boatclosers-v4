// Guides by type of boat: yachts, sailboats, pontoons and jet skis (PWCs).
// People search by the boat they own or want ("sell my pontoon", "buy a used
// jet ski from a private seller"), not only by "private boat sale", so these
// pages widen who finds BoatClosers and My Boat Closing. Same layout and fields
// as the guides in topic-guides.ts (they are merged into TOPIC_GUIDES there).
//
// Keep facts plain and general: titling and registration rules differ by
// state, so point to the state guides rather than quoting one state's rules.

import type { TopicGuide } from './topic-guides'

const DATE = '2026-12-14'

export const BOAT_TYPE_GUIDES: TopicGuide[] = [
  // ─────────────────────────────────────────────────────────────── yacht
  {
    slug: 'buy-or-sell-a-yacht-privately',
    title: 'How to Buy or Sell a Yacht Privately (Without a Broker)',
    h1: 'Buying or Selling a Yacht',
    h1Accent: 'Privately',
    description:
      'How a private yacht sale works without a broker: purchase agreement, deposit in escrow, survey, haul-out and sea trial, Coast Guard documentation, liens, and closing the deal safely.',
    dateModified: DATE,
    intro:
      'A yacht sale has more moving parts than a trailer boat: a bigger deposit, a full survey with a haul-out and sea trial, often a loan to pay off, and usually Coast Guard documentation instead of a state title. None of that requires a broker. What keeps buyer and seller safe, broker or not, is doing the steps in the right order, with the money protected the whole way.',
    sections: [
      {
        h: 'The short answer',
        paras: [
          'Agree on price and terms in a written purchase agreement, put the deposit in escrow, give the buyer a set number of days for survey and sea trial, then close with the lien paid off and the documentation or title transferred. Those are the same steps a broker runs. You can run them yourself.',
        ],
      },
      {
        h: 'The order that protects both sides',
        ordered: true,
        list: [
          'Sign a purchase agreement with the price, deposit amount, survey and sea trial period, acceptance deadline and closing date.',
          'The buyer’s deposit (commonly around 10%) goes into escrow, never straight to the seller.',
          'The buyer hires an independent marine surveyor. Expect an in-water inspection, a haul-out to see the bottom and running gear, a sea trial, and often an engine survey with oil samples.',
          'The buyer accepts the boat, rejects it and gets the deposit back, or proposes a new price based on what the survey found.',
          'Before closing, confirm who is on the title or documentation and get a written payoff letter for any loan.',
          'At closing the lender is paid first, the seller gets the rest, and the buyer gets a bill of sale, the lien release and the transfer paperwork.',
        ],
      },
      {
        h: 'Documented yachts',
        paras: [
          'Most yachts are documented with the U.S. Coast Guard rather than titled by a state. The buyer should order an Abstract of Title from the National Vessel Documentation Center before closing, because recorded mortgages show up there. After closing, the documentation is transferred to the new owner, and the state may still require registration and sales or use tax where the boat is kept.',
        ],
      },
      {
        h: 'Common mistakes',
        list: [
          'Wiring a deposit straight to a seller you met online.',
          'Skipping the haul-out because the boat “just came out of the water last year.”',
          'Letting the survey period run out without a written accept or reject.',
          'Paying the seller in full while a lender is still recorded on the documentation.',
        ],
      },
    ],
    faq: [
      {
        q: 'Can you sell a yacht without a broker?',
        a: 'Yes. A broker is optional in a private sale. What matters is a written purchase agreement, a deposit held in escrow, a survey and sea trial period, and a closing where any loan is paid off and the documentation or title is transferred.',
      },
      {
        q: 'How do I protect my deposit when buying a yacht?',
        a: 'Put it in escrow with a neutral third party, never straight to the seller, and tie it to a written purchase agreement that says when you get it back: if you reject the boat after survey and sea trial, or if the seller can’t deliver a clear title.',
      },
      {
        q: 'How much deposit is normal on a yacht?',
        a: 'Around 10% of the price is common, held in escrow until the buyer accepts the boat after survey and sea trial.',
      },
      {
        q: 'Who pays for the survey and haul-out?',
        a: 'The buyer usually pays for the survey, the haul-out and any engine survey, because the inspection is for the buyer’s protection.',
      },
    ],
    cta: 'bc',
    related: [
      { slug: 'coast-guard-documented-boat-transfer', title: 'Transferring a Coast Guard documented boat' },
      { slug: 'boat-escrow-for-private-sales', title: 'Boat escrow for private sales' },
      { slug: 'marine-survey-what-it-covers', title: 'What a marine survey covers' },
      { slug: 'inspect-a-used-boat-yourself-before-you-buy', title: 'Inspect the boat yourself before you offer' },
    ],
  },

  // ─────────────────────────────────────────────────────────────── sailboat
  {
    slug: 'buy-or-sell-a-sailboat-privately',
    title: 'How to Buy or Sell a Used Sailboat Privately',
    h1: 'Buying or Selling a Sailboat',
    h1Accent: 'Privately',
    description:
      'A private sailboat sale step by step: what to check on a used sailboat (rig, sails, keel, engine), deposit and escrow, survey and sea trial, title or documentation, and the bill of sale.',
    dateModified: DATE,
    intro:
      'Sailboats change hands privately all the time, often between people who met at a club or a marina. The paperwork is the same as any boat. What is different is what you check before you pay: the rig, the sails and the keel matter as much as the engine.',
    sections: [
      {
        h: 'What to look at on a used sailboat',
        list: [
          'Standing rigging: age, broken strands, cracked swage fittings, and corrosion at the chainplates.',
          'Sails: how old they are, the shape they hold, and the stitching and UV cover.',
          'Keel and rudder: signs of a hard grounding, a smile crack at the keel joint, weeping keel bolts, and play in the rudder.',
          'Deck: soft spots around stanchions, hardware and the mast step.',
          'The auxiliary engine: hours, how it starts cold, and the cooling water flow.',
        ],
      },
      {
        h: 'How the sale itself works',
        ordered: true,
        list: [
          'Agree on price and terms in a written purchase agreement.',
          'For anything more than a small day sailer, put the deposit in escrow and allow time for a survey and a sea trial under sail and under power.',
          'Check the title or Coast Guard documentation, and any loan, before money changes hands.',
          'Close with a bill of sale, the title signed over (or the documentation transferred) and any lien released.',
        ],
      },
      {
        h: 'Registration rules vary',
        paras: [
          'States treat sailboats differently. Some exempt small sailboats without an engine from registration or titling, others don’t. Check your state’s bill of sale and title guide before you close, and register the boat in the buyer’s name afterward if your state requires it.',
        ],
      },
    ],
    faq: [
      {
        q: 'Do I need a survey on a used sailboat?',
        a: 'For a cruising sailboat, yes: a surveyor will check the hull, deck, keel, rig and systems. Many buyers also hire a rigger to inspect the mast and standing rigging, which a general survey may only look at from deck level.',
      },
      {
        q: 'Do sailboats have a title?',
        a: 'Many do, depending on the state and the boat. Larger sailboats are often Coast Guard documented instead of titled. Small sailboats without an engine are exempt from titling in some states.',
      },
    ],
    cta: 'both',
    related: [
      { slug: 'how-to-buy-a-used-boat-from-a-private-seller', title: 'How to buy a used boat from a private seller' },
      { slug: 'marine-survey-what-it-covers', title: 'What a marine survey covers' },
      { slug: 'boat-bill-of-sale', title: 'Boat bill of sale: what it must include' },
      { slug: 'coast-guard-documented-boat-transfer', title: 'Transferring a Coast Guard documented boat' },
    ],
  },

  // ─────────────────────────────────────────────────────────────── pontoon
  {
    slug: 'buy-or-sell-a-pontoon-boat-privately',
    title: 'How to Buy or Sell a Used Pontoon Boat Privately',
    h1: 'Buying or Selling a Pontoon Boat',
    h1Accent: 'Privately',
    description:
      'A private pontoon boat sale step by step: what to check on a used pontoon (tubes, deck, outboard, trailer), the HIN check, bill of sale, signing the title and transferring the trailer.',
    dateModified: DATE,
    intro:
      'Pontoons are some of the most common boats sold privately, usually with a trailer and an outboard in the same deal. Most of these sales are simple: agree on a price, check the paperwork matches the boat, and sign it over correctly.',
    sections: [
      {
        h: 'What to look at on a used pontoon',
        list: [
          'Tubes (logs): dents, cracks, corrosion and any sign of a repair or water inside.',
          'Deck: soft spots, especially near the helm, the gate and the seating.',
          'Furniture and canvas: sun damage, mildew and the condition of the Bimini top.',
          'Outboard: hours, a cold start, steady water from the tell-tale, and the lower unit oil.',
          'Trailer: bunks, tires, lights and the trailer’s own title or registration.',
        ],
      },
      {
        h: 'The paperwork',
        ordered: true,
        list: [
          'Check the HIN on the transom against the title and the listing before you go.',
          'Confirm there is no loan on the boat.',
          'Fill in a bill of sale (your state’s own form if it has one) listing the boat, the motor and the trailer.',
          'Sign the title over exactly as your state requires, and title the trailer too if your state titles trailers.',
          'The buyer registers the boat in their name within your state’s deadline.',
        ],
      },
      {
        h: 'When to use more protection',
        paras: [
          'A newer tritoon with a big outboard can cost as much as a center console. If you are putting down a deposit over $1,000, financing the purchase, or want time for an inspection before you commit, use a written purchase agreement and escrow rather than a handshake.',
        ],
      },
    ],
    faq: [
      {
        q: 'Does a pontoon boat need a title?',
        a: 'In most states a motorized pontoon is titled and registered like any other boat. The outboard and trailer may have their own paperwork depending on the state.',
      },
      {
        q: 'What should be on a pontoon bill of sale?',
        a: 'The buyer and seller, the date and price, the boat’s HIN, make, model and year, the outboard’s make and serial number, the trailer’s VIN, and both signatures.',
      },
    ],
    cta: 'both',
    related: [
      { slug: 'buying-a-boat-trailer-and-motor-together', title: 'Buying a boat, trailer and motor together' },
      { slug: 'boat-bill-of-sale', title: 'Boat bill of sale: what it must include' },
      { slug: 'how-to-sign-over-a-boat-title', title: 'How to sign over a boat title' },
      { slug: 'how-to-tell-if-a-boat-is-stolen', title: 'How to tell if a boat is stolen' },
    ],
  },

  // ─────────────────────────────────────────────────────────────── jet ski / PWC
  {
    slug: 'buy-or-sell-a-jet-ski-privately',
    title: 'How to Buy or Sell a Used Jet Ski (PWC) Privately',
    h1: 'Buying or Selling a Jet Ski',
    h1Accent: 'Privately',
    description:
      'A private jet ski or personal watercraft (PWC) sale step by step: what to check on a used jet ski, the HIN check, bill of sale, title, the trailer, and avoiding stolen PWCs.',
    dateModified: DATE,
    intro:
      'Jet skis, WaveRunners and Sea-Doos are personal watercraft (PWCs), and most states treat them as boats: they have a HIN, a title or registration, and the same paperwork when they change hands. They are also stolen more often than most boats, so checking the paperwork matters.',
    sections: [
      {
        h: 'What to look at on a used jet ski',
        list: [
          'Engine hours, and how it starts and idles cold.',
          'The hull underneath: cracks, deep gouges and repairs, especially around the intake grate.',
          'The pump and impeller: nicks or wear on the impeller and a clean intake.',
          'Signs of water in the hull or a past sinking.',
          'The trailer, often a double trailer when two PWCs are sold together.',
        ],
      },
      {
        h: 'The paperwork',
        ordered: true,
        list: [
          'Run the HIN and compare it with the hull, the title and the registration.',
          'Make sure the seller’s name is on the title and there is no loan.',
          'Use a bill of sale listing each PWC by HIN, plus the trailer by VIN.',
          'Sign each title over correctly. Two jet skis means two titles.',
          'The buyer registers each PWC in their name.',
        ],
      },
      {
        h: 'Red flags',
        list: [
          'A HIN plate that looks tampered with, or a HIN that doesn’t match the paperwork.',
          'No title “because it was never titled” in a state that titles PWCs.',
          'A price far below similar jet skis, with pressure to pay cash today.',
        ],
      },
    ],
    faq: [
      {
        q: 'Does a jet ski have a title?',
        a: 'In most states, yes. Personal watercraft are titled and registered like boats, and each one has its own HIN.',
      },
      {
        q: 'Do I need a bill of sale for a jet ski?',
        a: 'Yes. It records the price, the date, the HIN of each PWC and the trailer VIN, and most states ask for it when the buyer registers the watercraft.',
      },
    ],
    cta: 'mbc',
    related: [
      { slug: 'how-to-tell-if-a-boat-is-stolen', title: 'How to tell if a boat is stolen' },
      { slug: 'boat-bill-of-sale', title: 'Boat bill of sale: what it must include' },
      { slug: 'how-to-sign-over-a-boat-title', title: 'How to sign over a boat title' },
      { slug: 'buying-a-boat-trailer-and-motor-together', title: 'Buying a boat, trailer and motor together' },
    ],
  },
  // ─────────────────────────────────────────────────────────────── how BoatClosers runs a complex purchase
  {
    slug: 'how-boatclosers-handles-a-complex-boat-purchase',
    title: 'How a Complex Boat Purchase Works on BoatClosers, Step by Step',
    h1: 'How a Complex Boat Purchase',
    h1Accent: 'Works on BoatClosers',
    description:
      'A walk-through of a bigger boat deal on BoatClosers: offers and counters in one deal room, the deposit in escrow, survey and sea trial, accept, reject or renegotiate, the loan paid off, and the closing documents signed.',
    dateModified: DATE,
    intro:
      'Take a typical complex deal: a $180,000 center console, a buyer two states away, a loan still on the boat, and a survey and sea trial to schedule. Lots of steps, lots of money, and plenty of places for it to go wrong. Here is how that deal runs on BoatClosers, and what keeps each side protected along the way.',
    sections: [
      {
        h: '1. Before the offer',
        paras: [
          'The buyer runs the free HIN check and the boat lien check to confirm the boat is what the listing says and whether a lender is recorded. Buyers who want to look the boat over themselves first can walk it with My Boat Inspector, then carry the boat’s details straight into a BoatClosers deal.',
        ],
      },
      {
        h: '2. Offers and counters in one deal room',
        paras: [
          'Either side opens the deal and invites the other. The buyer writes the offer terms (price, deposit, survey period, closing date and conditions) and the seller can accept or counter the price. Every round is recorded, with the gap between the two numbers and whose turn it is, so nothing gets lost in a text thread.',
        ],
      },
      {
        h: '3. Agreement, then the deal locks',
        paras: [
          'When both sides accept, the purchase agreement is filled in from the terms they agreed and signed electronically. Once it is signed, the terms lock, so neither side can quietly change them afterward. The $249 fee is paid at this point, by whoever opened the deal.',
        ],
      },
      {
        h: '4. The deposit goes to a neutral third party',
        paras: [
          'The deposit is held by Escrow.com, a licensed brokerage trust account, an attorney or a title company, never by the seller and never by BoatClosers. BoatClosers does not hold money. The agreement says when the deposit comes back to the buyer and when it goes to the seller.',
        ],
      },
      {
        h: '5. Survey and sea trial, then a written decision',
        paras: [
          'The buyer schedules the survey and sea trial within the agreed period. Afterward the buyer makes one of three choices in the deal room: accept the boat as-is, reject it (and the deposit is returned under the agreement), or propose a new price. If a new price is agreed, an addendum to the purchase agreement is created and signed, so the change is on paper.',
        ],
      },
      {
        h: '6. Closing: the loan first, then the seller',
        paras: [
          'Before money moves, the seller provides a payoff letter for any loan. At closing the lender is paid first and the seller gets the rest, so the buyer takes the boat free of the lien. The closing documents (bill of sale, lien release, and the title or Coast Guard documentation forms) are filled in for the deal and signed.',
        ],
      },
      {
        h: '7. After closing',
        paras: [
          'The buyer registers or retitles the boat in their state. Many owners then start a My Boat Logs log for the boat’s records, and owners in hurricane country can build a free BoatClosers Hurricane Plan.',
        ],
      },
      {
        h: 'What BoatClosers is and isn’t',
        list: [
          'It is a guided closing platform: the steps, the documents and the record of who agreed to what.',
          'It is not a brokerage and does not represent either side.',
          'It never holds money; the deposit and purchase funds go through a neutral third party.',
          'It does not replace a marine survey or legal advice on a complicated deal.',
        ],
      },
    ],
    faq: [
      {
        q: 'Who pays the $249?',
        a: 'Whoever opens the deal pays it, after both sides sign the agreement. The other party joins free. Escrow fees, if you use Escrow.com, are separate.',
      },
      {
        q: 'What if the survey finds problems?',
        a: 'The buyer chooses in the deal room: accept the boat as-is, reject it, or propose a new price. A new price becomes a signed addendum to the purchase agreement.',
      },
      {
        q: 'Can a broker still be involved?',
        a: 'Yes. A licensed brokerage trust account is one of the ways the deposit can be held, and BoatClosers simply organizes the deal and the paperwork.',
      },
    ],
    cta: 'bc',
    related: [
      { slug: 'boat-escrow-for-private-sales', title: 'Boat escrow for private sales' },
      { slug: 'boat-offer-contingencies', title: 'What conditions to put in a boat offer' },
      { slug: 'buy-a-boat-with-a-loan-on-it', title: 'Buying a boat with a lien on it' },
      { slug: 'boat-closing-service', title: 'Boat closing services: your options' },
    ],
  },

  // ─────────────────────────────────────────────────────────────── protection across the suite
  {
    slug: 'boatclosers-apps-buyer-seller-protection',
    title: 'How the BoatClosers Apps Protect Boat Buyers and Sellers',
    h1: 'How the BoatClosers Apps',
    h1Accent: 'Protect Buyers and Sellers',
    description:
      'The protection each BoatClosers app adds at each stage of buying, selling and owning a boat: HIN and lien checks, inspection, written offers, escrow, due diligence, closing documents, records and storm planning.',
    dateModified: DATE,
    intro:
      'Buying or selling a boat is a complex purchase: big money, a title or documentation to transfer, sometimes a loan, and often a stranger on the other side. The BoatClosers apps are built so each stage has a safeguard. No app can guarantee a boat or a person, but each one puts the right protection in the right order, and on paper.',
    sections: [
      {
        h: 'Before you look: is the boat what it claims to be?',
        list: [
          'Free HIN check: compare the builder, model year, recalls and Coast Guard records with the listing and the title.',
          'Boat lien check: see whether a lender may still be recorded before any money moves.',
        ],
      },
      {
        h: 'Before you offer: what condition is it in?',
        paras: [
          'My Boat Inspector walks a buyer (or a seller) through the boat step by step, including a sea trial, and produces a report: what looks fine, what needs a closer look, and whether a marine survey is worth it. It is a guide, not a marine survey, and it never grades the boat or suggests a price.',
        ],
      },
      {
        h: 'Negotiating and agreeing: everything in writing',
        paras: [
          'In BoatClosers, offers and counters live in one deal room with a full history, and the purchase agreement is filled in from the agreed terms and signed electronically. Once signed, the terms lock.',
        ],
      },
      {
        h: 'The deposit: never straight to a stranger',
        paras: [
          'The deposit is held by a neutral third party (Escrow.com, a licensed brokerage trust account, an attorney or a title company). BoatClosers never holds money.',
        ],
      },
      {
        h: 'Due diligence: a clear decision on the record',
        paras: [
          'After survey and sea trial the buyer accepts, rejects or proposes a new price in the deal room, and a price change becomes a signed addendum.',
        ],
      },
      {
        h: 'Closing: the right papers, in the right order',
        paras: [
          'Any loan is paid off first, then the seller is paid, and the bill of sale, lien release and title or Coast Guard forms are prepared for the deal. For smaller, simpler purchases, My Boat Closing gives the buyer a free HIN check, their state’s own bill of sale and step-by-step title signing help, with papers signed in ink.',
        ],
      },
      {
        h: 'Selling: honest listings attract serious buyers',
        paras: [
          'My Boat Listing builds a listing from the seller’s own answers, starting with the HIN, and includes a seller disclosure section, so buyers see the boat’s real history up front.',
        ],
      },
      {
        h: 'Owning: records and storm plans',
        list: [
          'My Boat Logs keeps maintenance, receipts and engine hours in one place, with a shareable vessel history for the next sale.',
          'The free BoatClosers Hurricane Plan builds a storm plan for the boat, a preparedness report for insurers, lenders and marinas, and a time-stamped damage record.',
        ],
      },
    ],
    faq: [
      {
        q: 'Do the apps replace a surveyor, attorney or broker?',
        a: 'No. They organize the steps and the paperwork and keep a record. A marine survey is still recommended on most purchases, and a maritime attorney on a complicated deal. A broker can still be part of the deal.',
      },
      {
        q: 'Which app do I need?',
        a: 'Use BoatClosers for a bigger or more complex deal (over $50,000, a deposit over $1,000, a loan, a survey period). Use My Boat Closing for a smaller, simple purchase. Add My Boat Inspector before you offer, and My Boat Listing if you are selling.',
      },
    ],
    cta: 'both',
    related: [
      { slug: 'how-boatclosers-handles-a-complex-boat-purchase', title: 'How a complex boat purchase works on BoatClosers' },
      { slug: 'how-to-buy-or-sell-a-boat-safely', title: 'How to buy or sell a boat safely' },
      { slug: 'avoid-boat-buying-scams-facebook-marketplace-craigslist', title: 'Avoiding scams on Marketplace and Craigslist' },
      { slug: 'boat-deposit-and-escrow', title: 'Why every private boat deal needs a deposit and escrow' },
    ],
  },
  // ─────────────────────────────────────────────────────────────── the step people skip
  {
    slug: 'inspect-a-used-boat-yourself-before-you-buy',
    title: 'Inspect a Used Boat Yourself Before You Offer (the Step Most Buyers Skip)',
    h1: 'Inspect the Boat Yourself',
    h1Accent: 'Before You Offer',
    description:
      'The step most boat buyers skip: walking the boat yourself before you make an offer or pay for a survey. What to check, how it shapes your offer, and how My Boat Inspector guides you through it from your phone.',
    dateModified: DATE,
    intro:
      'Most buyers go straight from the listing photos to an offer, then find out what is wrong when the surveyor does, after they have paid for the survey and the haul-out. A careful walk-through of your own, before you offer, catches a lot of problems early, tells you whether a survey is worth paying for, and gives you real points to negotiate on.',
    sections: [
      {
        h: 'Why this step matters',
        list: [
          'You find deal-breakers before you spend money on a survey and haul-out.',
          'Your offer is based on the boat in front of you, not the photos.',
          'You know what to ask the surveyor to look at closely.',
          'If you walk away, you walk away early, before a deposit is tied up.',
        ],
      },
      {
        h: 'What to check yourself',
        list: [
          'The HIN on the transom against the title and the listing.',
          'Hull and deck: cracks, blisters, repairs, and soft spots underfoot.',
          'Engines: hours, a cold start, steady cooling water, and any smoke or leaks.',
          'Electrical and electronics: everything powers up and works.',
          'Bilge: water, oil and the bilge pump.',
          'Safety gear and the inventory that comes with the boat.',
          'The trailer, if there is one.',
          'A sea trial: how it starts, runs, steers and holds temperature under way.',
        ],
      },
      {
        h: 'Do it with My Boat Inspector',
        paras: [
          'My Boat Inspector walks you around the boat step by step on your phone, out loud with a live voice inspector or by reading and tapping, including a sea trial. You end up with a report: what looks fine, what needs a closer look, points to raise in your offer, and whether a marine survey is worth it. It works for any boat, with or without a HIN. Sellers can use it too, to find and fix problems before listing, or to walk the boat for a buyer who can’t be there.',
          'It is a guide, not a marine survey. It never grades the boat or tells you what to offer. When you are ready, you can carry the boat into a BoatClosers or My Boat Closing deal.',
        ],
      },
      {
        h: 'Then, if the boat passes your check',
        ordered: true,
        list: [
          'Make a written offer with a survey and sea trial period.',
          'Put the deposit in escrow.',
          'Hire a marine surveyor and point them at anything your walk-through flagged.',
          'Accept, reject or renegotiate in writing, then close.',
        ],
      },
    ],
    faq: [
      {
        q: 'Can I inspect a used boat myself instead of getting a survey?',
        a: 'Your own inspection is the first filter, not a replacement. It helps you decide whether a boat is worth a survey and what to negotiate. On most purchases, especially with financing or insurance, a marine survey is still recommended.',
      },
      {
        q: 'What if I’m buying a boat out of state?',
        a: 'With My Boat Inspector, the seller can walk the boat with the app and send you the report before you travel or pay for a survey.',
      },
    ],
    cta: 'both',
    related: [
      { slug: 'marine-survey-what-it-covers', title: 'What a marine survey covers' },
      { slug: 'who-pays-for-boat-survey-and-haul-out', title: 'Who pays for the survey and haul-out?' },
      { slug: 'how-to-negotiate-boat-purchase', title: 'How to negotiate a private boat purchase' },
      { slug: 'boatclosers-apps-buyer-seller-protection', title: 'How the BoatClosers apps protect buyers and sellers' },
    ],
    links: [
      { name: 'My Boat Inspector', url: 'https://myboatinspector.com', note: 'Guided used-boat inspection and sea trial from your phone' },
      { name: 'Used boat inspection checklist', url: 'https://myboatinspector.com/guides/used-boat-inspection-checklist' },
      { name: 'Boat sea trial checklist', url: 'https://myboatinspector.com/guides/boat-sea-trial-checklist' },
      { name: 'Marine survey vs My Boat Inspector', url: 'https://myboatinspector.com/guides/marine-survey-vs-my-boat-inspector' },
    ],
  },
  // ─────────────────────────────────────────────────────────────── sellers: how to use the apps
  {
    slug: 'how-to-sell-your-boat-with-the-boatclosers-apps',
    title: 'How to Sell Your Boat Using the BoatClosers Apps, Step by Step',
    h1: 'Selling Your Boat',
    h1Accent: 'With the BoatClosers Apps',
    description:
      'A seller’s step-by-step guide to the BoatClosers apps: prepare the boat with My Boat Inspector, show its records with My Boat Logs, build the listing with My Boat Listing, then close the sale safely with BoatClosers or My Boat Closing.',
    dateModified: DATE,
    intro:
      'Each BoatClosers app handles one part of selling a boat. You can use one or all of them. Here is the order that works, and what each one does for you as the seller.',
    sections: [
      {
        h: '1. Get the boat ready: My Boat Inspector',
        paras: [
          'Walk your own boat with My Boat Inspector before you list it. You get a seller prep list of what to fix or disclose, and a report link you can share with buyers, so the surveyor finds fewer surprises and the price holds. A buyer who can’t travel can also ask you to walk the boat with the app and send the report.',
        ],
      },
      {
        h: '2. Show the history: My Boat Logs',
        paras: [
          'If you keep your maintenance, receipts and engine hours in My Boat Logs, you can share a vessel history report with buyers. When the boat sells, the log can transfer to the new owner with your personal information removed. A documented boat is an easier boat to sell.',
        ],
      },
      {
        h: '3. Build the listing: My Boat Listing',
        paras: [
          'Start with the HIN and answer questions that fit your type of boat. My Boat Listing writes options from your answers and photos, you pick the ones that sound like you, and you get a hosted listing page plus ready-to-paste ads for Facebook Marketplace, Craigslist, Boat Trader and more. You can bring your boat’s details in from My Boat Logs or My Boat Inspector. Put the listing link in your ads, and serious buyers get their questions answered before they message you.',
        ],
      },
      {
        h: '4. Negotiate and close: BoatClosers or My Boat Closing',
        list: [
          'BoatClosers ($249 flat): for bigger or more complex sales, a deposit over $1,000, a loan to pay off, or a buyer who wants a survey. Offers and counters, escrow, due diligence, the documents and e-signing in one deal room. You can open the deal and invite the buyer, and your asking price becomes the starting point.',
          'My Boat Closing: for a smaller, simple sale where you have shaken on a price. The buyer gets the state bill of sale and title signing help, and you don’t need to sign up.',
        ],
      },
      {
        h: '5. After the sale',
        paras: [
          'File your notice of sale where your state requires one, cancel your registration and insurance, and keep a copy of the signed paperwork.',
        ],
      },
    ],
    faq: [
      {
        q: 'Do I have to use every app?',
        a: 'No. Each app stands on its own. Many sellers just use My Boat Listing to sell and BoatClosers to close.',
      },
      {
        q: 'Who pays for BoatClosers when I sell?',
        a: 'Whoever opens the deal pays the $249 after both sides sign the agreement; the other party joins free.',
      },
    ],
    cta: 'bc',
    related: [
      { slug: 'sell-a-boat-without-a-broker', title: 'How to sell a boat privately' },
      { slug: 'seller-due-diligence-boat-sale', title: 'Seller due diligence' },
      { slug: 'after-you-sell-a-boat', title: 'What to do after you sell a boat' },
      { slug: 'boatclosers-apps-buyer-seller-protection', title: 'How the BoatClosers apps protect buyers and sellers' },
    ],
    links: [
      { name: 'My Boat Inspector', url: 'https://myboatinspector.com', note: 'Prepare your boat and share a report with buyers' },
      { name: 'My Boat Logs', url: 'https://myboatlogs.com', note: 'Service history buyers can trust' },
      { name: 'My Boat Listing', url: 'https://www.myboatlisting.com', note: 'Build your listing and ads' },
      { name: 'My Boat Closing', url: 'https://myboatclosing.com', note: 'Simple closings for smaller sales' },
    ],
  },

  // ─────────────────────────────────────────────────────────────── buyers: the benefits
  {
    slug: 'why-boat-buyers-use-the-boatclosers-apps',
    title: 'Buying a Boat? What the BoatClosers Apps Do for You',
    h1: 'Buying a Boat?',
    h1Accent: 'What the Apps Do for You',
    description:
      'The benefits of the BoatClosers apps for boat buyers: a free HIN check, inspecting the boat yourself, a written offer, a protected deposit, an AI guide in your deal, the right paperwork for your state, and records after you buy.',
    dateModified: DATE,
    intro:
      'Buying a used boat from a private seller means checking the boat, checking the seller, protecting your money and getting the paperwork right, usually all at once. Here is what each BoatClosers app does for you as the buyer.',
    sections: [
      {
        h: 'Know the boat is what it claims to be',
        list: [
          'Free HIN check: builder, model year, recalls and Coast Guard records to compare with the listing and the title.',
          'Boat lien check: see whether a lender may still be recorded before you pay.',
        ],
      },
      {
        h: 'Know its condition before you offer',
        paras: [
          'My Boat Inspector walks you around the boat on your phone, out loud or by tapping, including a sea trial, and gives you a report with offer points and whether a survey is worth paying for. It covers up to 3 boats, so you can compare. It is a guide, not a marine survey.',
        ],
      },
      {
        h: 'Make an offer that protects you',
        paras: [
          'In BoatClosers, you write the offer terms (price, deposit, survey period, conditions) and every counter is recorded. The purchase agreement is filled in from what you both agreed and locks once it is signed.',
        ],
      },
      {
        h: 'Keep your deposit safe',
        paras: [
          'Your deposit goes to a neutral third party such as Escrow.com, never straight to the seller, and BoatClosers never holds money. If you reject the boat after survey and sea trial, the agreement says how you get it back.',
        ],
      },
      {
        h: 'An AI guide in your deal',
        paras: [
          'The Deal Assistant answers your questions about your own deal, using your numbers and dates, and tells you where to go next. In My Boat Closing, a helper answers your questions and a title pre-check reads a photo of the seller’s title for common problems before you hand over money.',
        ],
      },
      {
        h: 'The right paperwork for your state',
        paras: [
          'BoatClosers fills in the closing documents for your deal. For a smaller, simple purchase, My Boat Closing gives you your state’s own bill of sale and step-by-step help signing the title.',
        ],
      },
      {
        h: 'After you buy',
        list: [
          'My Boat Logs keeps your maintenance, receipts and engine hours, and builds the history that helps when you sell.',
          'The free BoatClosers Hurricane Plan builds a storm plan for your boat and a report for your insurer, lender or marina.',
        ],
      },
    ],
    faq: [
      {
        q: 'Which app should a buyer start with?',
        a: 'Start with the free HIN check, then walk the boat with My Boat Inspector. For the deal itself, use BoatClosers for a bigger or more complex purchase and My Boat Closing for a smaller, simple one.',
      },
      {
        q: 'Does the seller have to sign up?',
        a: 'In BoatClosers the seller joins the deal free from your invite. In My Boat Closing the seller does not need to sign up at all.',
      },
    ],
    cta: 'both',
    related: [
      { slug: 'inspect-a-used-boat-yourself-before-you-buy', title: 'Inspect the boat yourself before you offer' },
      { slug: 'how-boatclosers-handles-a-complex-boat-purchase', title: 'How a complex purchase works on BoatClosers' },
      { slug: 'how-to-buy-a-used-boat-from-a-private-seller', title: 'How to buy a used boat from a private seller' },
      { slug: 'avoid-boat-buying-scams-facebook-marketplace-craigslist', title: 'Avoiding scams on Marketplace and Craigslist' },
    ],
    links: [
      { name: 'My Boat Inspector', url: 'https://myboatinspector.com', note: 'Inspect the boat yourself before you offer' },
      { name: 'My Boat Closing', url: 'https://myboatclosing.com', note: 'Paperwork for smaller, simple purchases' },
      { name: 'My Boat Logs', url: 'https://myboatlogs.com', note: 'Records after you buy' },
    ],
  },
  {
    slug: 'how-easy-it-is-to-buy-or-sell-a-boat-with-boatclosers',
    title: 'How Easy It Is to Buy or Sell a Boat With BoatClosers (and Its Apps)',
    h1: 'How Easy It Is',
    h1Accent: 'With BoatClosers',
    description:
      'See how simple a private boat deal is on BoatClosers: start in minutes, invite the other side with a link, follow one step at a time, and use the other suite apps and your own AI assistant along the way.',
    dateModified: '2026-12-21',
    intro:
      'A private boat deal has a lot of moving parts: the offer, the deposit, the survey, the title and the paperwork. BoatClosers puts them in order for you, so you always know the one next step. Here is what it actually looks like, with short videos of each app.',
    sections: [
      {
        h: 'The short answer',
        paras: [
          'Start a deal on boatclosers.com in a few minutes, send the other side a link, and follow the steps on screen. The purchase agreement and closing documents are filled in from what you both agree. You pay the flat $249 only when you are ready to sign. For a smaller, simple purchase, My Boat Closing does the paperwork for $29.99.',
        ],
      },
      {
        h: 'BoatClosers in five easy steps',
        ordered: true,
        list: [
          'Start the deal: say whether you are buying or selling and enter the boat’s details.',
          'Invite the other side: BoatClosers emails them, or you copy a link and text it. They land right in your deal.',
          'Agree on terms: offers and counters sit side by side, and the screen always shows whose turn it is and how far apart you are.',
          'Protect the deposit and check the boat: the deposit goes to a neutral escrow holder such as Escrow.com, never to the seller, while the buyer inspects, surveys and sea trials. Then the buyer accepts, rejects or proposes a new price.',
          'Sign and close: the documents for your deal are ready to sign, and the deal locks once they are signed.',
        ],
      },
      {
        h: 'Help is built in',
        paras: [
          'Every deal has a Deal Assistant that answers your questions about your own deal, using your numbers and dates, and tells you what to do next. You never have to guess what a form means or what comes after the survey.',
        ],
      },
      {
        h: 'The other apps are just as easy',
        list: [
          'Free HIN check: type the hull number and see the builder, model year and records to compare with the listing.',
          'My Boat Inspector: walks you around the boat on your phone, out loud or by tapping, and gives you a report before you pay for a survey.',
          'My Boat Listing: answer a few questions, add photos, and get a listing that sounds like a real owner wrote it, plus a page buyers can see.',
          'My Boat Closing: the simple option for smaller deals, with your state’s own bill of sale and step-by-step help signing the title.',
          'My Boat Logs: keeps maintenance, receipts and engine hours, and builds the history that helps when you sell.',
          'Hurricane Plan: free, builds a storm plan for your boat.',
        ],
      },
      {
        h: 'The apps hand off to each other',
        paras: [
          'You do not start over when you move from one app to the next. Finish an inspection in My Boat Inspector and you can carry the boat into a BoatClosers offer with the details filled in. The apps are tied together by the boat’s HIN, so the same boat follows you from inspection to listing, closing and ownership.',
        ],
      },
      {
        h: 'Using an AI assistant to buy a boat',
        paras: [
          'Many buyers already ask ChatGPT, Claude or another AI to find and compare boats. That works well today: let the AI search, compare and explain, then bring the boat into BoatClosers to close it. You sign and you pay yourself.',
        ],
      },
      {
        h: 'Coming soon: Deal Agent',
        paras: [
          'Deal Agent is not live yet. It is the next step: a doorway that will let your own AI agent work your BoatClosers deal for you, making offers within a price limit you set and keeping track of deadlines. Sellers will be able to have their AI list the boat and handle the paperwork. A hard rule will stay in place: an AI can never sign or pay. Only a real person can. Until Deal Agent launches, use your AI alongside BoatClosers as described above.',
        ],
      },
    ],
    faq: [
      {
        q: 'Do I need to be good with computers to use BoatClosers?',
        a: 'No. Each screen asks for one thing at a time, the Deal Assistant answers questions about your deal, and the short videos on this page show exactly what to tap.',
      },
      {
        q: 'Does the other side have to pay or sign up first?',
        a: 'In BoatClosers the other side joins free from your invite link. In My Boat Closing the seller does not need to sign up at all.',
      },
      {
        q: 'Can my AI agent buy a boat for me on BoatClosers today?',
        a: 'Not yet. Deal Agent, which will let your own AI agent work a deal, is coming soon. Today your AI can help you find, compare and understand a boat, and you run the deal in BoatClosers yourself. Even after Deal Agent launches, only a real person can sign or pay.',
      },
      {
        q: 'Which app should I start with?',
        a: 'Buying: start with the free HIN check and My Boat Inspector, then close in BoatClosers (bigger or more complex deals) or My Boat Closing (smaller, simple ones). Selling: start with My Boat Listing, then close in BoatClosers.',
      },
    ],
    cta: 'both',
    related: [
      { slug: 'how-boatclosers-handles-a-complex-boat-purchase', title: 'How a complex boat purchase works on BoatClosers' },
      { slug: 'how-to-sell-your-boat-with-the-boatclosers-apps', title: 'How to sell your boat using the BoatClosers apps' },
      { slug: 'why-boat-buyers-use-the-boatclosers-apps', title: 'What the BoatClosers apps do for buyers' },
      { slug: 'buying-a-boat-with-an-ai-assistant', title: 'Buying a boat with ChatGPT, Claude or another AI assistant' },
    ],
  },
]
