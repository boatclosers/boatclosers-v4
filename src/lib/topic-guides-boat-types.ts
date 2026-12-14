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
      { slug: 'buy-a-boat-with-a-loan-on-it', title: 'Buying a boat with a lien on it' },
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
]
