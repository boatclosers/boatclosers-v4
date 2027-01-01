// Guides written for the moment someone is ready to buy or sell: the exact
// questions people type into Google or ask ChatGPT, Gemini and Claude when a
// deal is in front of them. Same layout and fields as the guides in
// topic-guides.ts (they are merged into TOPIC_GUIDES there).
//
// Keep facts plain and checkable. Florida-specific facts link to FLHSMV or the
// Florida Department of Revenue in `sources`.

import type { TopicGuide } from './topic-guides'

const DATE = '2026-11-30'

const NOT_LEGAL =
  'This guide is general information from people who close boat deals for a living, not legal advice. For a large or complicated deal, have a maritime attorney review the agreement.'

export const TRANSACTION_GUIDES: TopicGuide[] = [
  // ─────────────────────────────────────────────────────────────── purchase agreement
  {
    slug: 'boat-purchase-agreement',
    title: 'Boat Purchase Agreement: Create One Free + What It Must Include',
    h1: 'Boat Purchase Agreement:',
    h1Accent: 'What It Must Include',
    description:
      'Create a boat purchase agreement free for a private sale, and see what it must cover: price, deposit, escrow, survey and sea trial deadlines, closing date and what happens if either side backs out.',
    dateModified: '2026-12-03',
    intro:
      'A bill of sale records that the boat changed hands. A purchase agreement is what you sign before that, when you agree on a price but still need a survey, a sea trial, a loan payoff or a few days to move money. It is the document that decides who gets the deposit if something goes wrong, so it is worth getting right.',
    sections: [
      {
        h: 'The short answer',
        paras: [
          'If you are paying and taking the boat the same day, a good bill of sale may be all you need. If there is a deposit, a survey, a sea trial, a lender on the title, or any gap between the handshake and the closing, use a written purchase agreement.',
        ],
      },
      {
        h: 'What a boat purchase agreement should include',
        list: [
          'Buyer and seller: full legal names and addresses, and every owner on the title.',
          'The boat: year, make, model, length, HIN, state registration or Coast Guard documentation number, engines with serial numbers, and the trailer if it is included.',
          'What goes with the boat: electronics, canvas, dinghy, spares and gear. Write it down; arguments about the chartplotter happen at closing.',
          'Purchase price, and how and when it is paid.',
          'Deposit: the amount, who holds it (escrow, not the seller’s personal account), and when it becomes non-refundable.',
          'Conditions: survey, sea trial, financing and clear title, each with a deadline.',
          'Acceptance: how the buyer accepts or rejects the boat after the survey and sea trial, in writing, by a set date.',
          'Who pays for the haul-out, survey and sea trial.',
          'Liens: the seller delivers the boat free of liens, and any loan payoff comes out of the price at closing.',
          'Closing date, place and delivery, and who carries the risk if the boat is damaged before then.',
          'As-is language, if the boat is sold as-is after the buyer’s inspection.',
          'What happens to the deposit if either side backs out.',
          'Signatures and dates from every owner and every buyer.',
        ],
      },
      {
        h: 'How a private deal flows with an agreement',
        ordered: true,
        list: [
          'Agree on a price and sign the purchase agreement.',
          'The buyer’s deposit goes into escrow.',
          'Survey and sea trial happen within the dates in the agreement.',
          'The buyer accepts the boat, rejects it, or proposes a new price in writing.',
          'If accepted: payoff to any lender, balance to the seller, bill of sale and title signed.',
          'The buyer files for title and registration; the seller files any notice of sale.',
        ],
      },
      {
        h: 'Template vs a guided agreement',
        paras: [
          'A free template is better than a handshake, but most one-page forms say nothing about who holds the deposit or what happens if someone backs out, and a template does not chase deadlines, hold the deposit or tell you what happens when the survey finds a soft deck. BoatClosers builds the purchase agreement from your actual offer, keeps the survey and acceptance dates in front of both sides, routes the deposit to escrow, and generates the addendum if the price changes after the survey. Both parties sign online. It is a flat $249 per deal, not a commission.',
        ],
      },
      { h: 'A note on legal advice', paras: [NOT_LEGAL] },
    ],
    faq: [
      {
        q: 'Is there a free boat purchase agreement?',
        a: 'Yes. BoatClosers builds a full purchase and sale agreement from your offer for free, and both parties can negotiate and sign it free. The flat $249 is due only after both have signed, to make the deal binding, and only the person who started the deal pays it.',
      },
      {
        q: 'Do I need a purchase agreement to buy a used boat from a private seller?',
        a: 'Not always. If you pay and take the boat the same day, a complete bill of sale and a properly signed title are often enough. Once there is a deposit, a survey, a sea trial or a lender involved, a written purchase agreement is what protects the deposit and sets the deadlines.',
      },
      {
        q: 'Is a boat purchase agreement legally binding?',
        a: 'Generally yes, once both sides sign. That is why the conditions matter: a well-written agreement lets the buyer walk away with the deposit if the survey or sea trial fails within the agreed dates.',
      },
      {
        q: 'Is a purchase agreement the same as a bill of sale?',
        a: 'No. The purchase agreement is signed first and covers the terms of the deal. The bill of sale is signed at closing and records the transfer of ownership.',
      },
      {
        q: 'Who writes the purchase agreement in a private boat sale?',
        a: 'Either side can, but both must agree to it. BoatClosers builds it from the buyer’s offer so neither party has to draft it from scratch.',
      },
    ],
    cta: 'bc',
    related: [
      { slug: 'boat-bill-of-sale-vs-purchase-agreement', title: 'Bill of sale vs purchase agreement' },
      { slug: 'boat-offer-contingencies', title: 'What conditions to put in a boat offer' },
      { slug: 'boat-deposit-and-escrow', title: 'Why every private boat deal needs a deposit and escrow' },
    ],
  },

  // ─────────────────────────────────────────────────────── bill of sale vs agreement
  {
    slug: 'boat-bill-of-sale-vs-purchase-agreement',
    title: 'Boat Bill of Sale vs Purchase Agreement: Which Do You Need?',
    h1: 'Bill of Sale vs Purchase Agreement:',
    h1Accent: 'Which Do You Need?',
    description:
      'The difference between a boat bill of sale and a boat purchase agreement, when a private sale needs one, the other, or both, and the order they get signed.',
    dateModified: DATE,
    intro:
      'People search for both and often use the words as if they were the same document. They are not. One sets the terms of the deal; the other records the transfer. Which you need depends on how much time and money sit between the handshake and the hand-off.',
    sections: [
      {
        h: 'The short answer',
        list: [
          'Purchase agreement: signed first. Sets the price, deposit, survey and sea trial conditions, deadlines and what happens if someone backs out.',
          'Bill of sale: signed at closing. Records that the seller sold the boat to the buyer for a stated price on a stated date. Most states want it to title the boat.',
        ],
      },
      {
        h: 'You only need a bill of sale when',
        list: [
          'You are paying in full and taking the boat the same day.',
          'There is no deposit to protect and no survey or sea trial to wait for.',
          'There is no loan on the boat and the title is in the seller’s name.',
          'The price is small enough that a dispute would not be worth a lawyer.',
        ],
      },
      {
        h: 'You need both when',
        list: [
          'A deposit changes hands before closing.',
          'The deal depends on a survey, a sea trial or financing.',
          'There is a lender on the title that has to be paid off.',
          'The buyer is out of state or closing remotely.',
          'It is a Coast Guard documented vessel.',
          'The boat is worth enough that losing the deposit or the boat would hurt.',
        ],
      },
      {
        h: 'Which tool does which',
        paras: [
          'My Boat Closing ($29.99) is for the simple case: price agreed, small deal, same-day hand-off. It gives you your state’s own bill of sale, title signing help and a payment receipt. BoatClosers ($249) is for deals that need both: the purchase agreement, deposit and escrow, due diligence deadlines, then the bill of sale and closing documents, all signed online.',
        ],
      },
      { h: 'A note on legal advice', paras: [NOT_LEGAL] },
    ],
    faq: [
      {
        q: 'Can a bill of sale replace a purchase agreement?',
        a: 'Only when nothing has to happen between agreeing and closing. A bill of sale says the sale is done; it says nothing about deposits, surveys or deadlines.',
      },
      {
        q: 'Which one does the state need to title the boat?',
        a: 'Usually the bill of sale and the signed title. Title offices rarely ask for the purchase agreement.',
      },
      {
        q: 'Is a "boat purchase agreement" sometimes just a bill of sale?',
        a: 'Some form sites use the names loosely. Read what the document actually covers: if it has no deposit, conditions or deadlines, it is a bill of sale whatever it is called.',
      },
    ],
    cta: 'both',
    related: [
      { slug: 'boat-purchase-agreement', title: 'Boat purchase agreement: what it must include' },
      { slug: 'boat-bill-of-sale', title: 'Boat bill of sale: what it must include' },
      { slug: 'agreed-on-a-price-for-a-boat-now-what', title: 'We agreed on a price. Now what?' },
    ],
  },

  // ─────────────────────────────────────────────────────────────── closing service
  {
    slug: 'boat-closing-service',
    title: 'Boat Closing Service for Private Sales: Your Options and Costs',
    h1: 'Who Closes a Private Boat Sale?',
    h1Accent: 'Your Options, Compared',
    description:
      'Who handles the paperwork in a private boat sale: doing it yourself, a documentation agent, a maritime attorney, a broker, escrow-only services, or a flat-fee online closing platform like BoatClosers.',
    dateModified: '2026-12-16',
    intro:
      'A broker does two jobs: finding the buyer and closing the deal. In a private sale you already found each other, so the question is who runs the closing: the agreement, the deposit, the deadlines and the paperwork. Here are the real options.',
    sections: [
      {
        h: 'Doing it yourselves',
        paras: [
          'Fine for a small, same-day cash deal with a clean title. Use your state’s official bill of sale, sign the title correctly, and file on time. The risk grows quickly once a deposit, a survey or a loan is involved, because nobody is holding the money or tracking the dates.',
        ],
      },
      {
        h: 'A documentation agent',
        paras: [
          'Documentation agents prepare and file title and Coast Guard paperwork, often for a few hundred dollars plus government fees. They are excellent at filings. Most do not negotiate, hold deposits or manage survey deadlines.',
        ],
      },
      {
        h: 'A maritime attorney',
        paras: [
          'The right call for complex deals: disputes, estates, foreign buyers, large yachts. Typically billed hourly, so the cost scales with the work.',
        ],
      },
      {
        h: 'A broker or closing company, just for the closing',
        paras: [
          'Some brokers will close a deal they did not list, for a fee. Others offer escrow-only services. Ask exactly what the fee covers and who the broker represents.',
          'Two examples with published prices, checked December 16, 2026: CloseMyBoat, a closing company whose escrow is held by a law firm, and Sea Yachts, a licensed Florida yacht brokerage that closes private sales of boats over 32 feet. Both charge 1.5% of the price, with a $300 minimum and a $3,000 maximum. Sea Yachts has the same owner as BoatClosers, but it is a separate service.',
        ],
      },
      {
        h: 'Escrow-only services',
        paras: [
          'Escrow.com and marine escrow companies hold the money and release it when both sides confirm. They protect the funds; they do not write your agreement or run due diligence.',
        ],
      },
      {
        h: 'A flat-fee online closing platform',
        paras: [
          'BoatClosers runs the closing a broker would, for both parties, for a flat $249 per deal. One shared deal room holds offers and counteroffers, the purchase agreement, the deposit through Escrow.com or another escrow holder, survey and sea trial steps with deadlines, and the closing documents for your state, signed online. It is not a brokerage, does not list boats and never holds money.',
          'For small, simple deals, My Boat Closing ($29.99) covers the bill of sale, title signing and receipt.',
        ],
      },
    ],
    faq: [
      {
        q: 'How much does it cost to close a private boat sale?',
        a: 'It ranges from government filing fees alone (do it yourself) to a few hundred dollars (documentation agent or BoatClosers’ flat $249) to hourly attorney fees. Escrow fees, if you use escrow, are separate.',
      },
      {
        q: 'Do I need a broker to close a boat sale?',
        a: 'No. A broker is not required for a private sale. What you need is a clear agreement, safe handling of the money and correct paperwork.',
      },
      {
        q: 'Is BoatClosers a broker?',
        a: 'No. BoatClosers is an online closing tool. It does not represent either side, list boats or hold money.',
      },
    ],
    cta: 'bc',
    related: [
      { slug: 'broker-vs-boatclosers-vs-diy', title: 'Broker vs BoatClosers vs doing it yourself' },
      { slug: 'boat-escrow-for-private-sales', title: 'Boat escrow for private sales' },
      { slug: 'documents-needed-private-boat-sale', title: 'What documents you need to close a private boat sale' },
    ],
    links: [
      { name: 'Sea Yachts closing service', url: 'https://seayachts.net/closing', note: 'a person runs the closing, boats over 32 feet, same owner as BoatClosers' },
      { name: 'CloseMyBoat pricing', url: 'https://closemyboat.com/pricing' },
    ],
  },

  // ───────────────────────────────────────────────────────────── buy/sell safely
  {
    slug: 'how-to-buy-or-sell-a-boat-safely',
    title: 'How to Buy or Sell a Boat Safely in a Private Sale',
    h1: 'How to Buy or Sell a Boat',
    h1Accent: 'Safely, Without a Broker',
    description:
      'A step-by-step plan for a safe private boat sale: verify the boat and the seller, put terms in writing, use escrow for the deposit, pay the safe way, and sign the paperwork correctly.',
    dateModified: DATE,
    intro:
      'Most private boat deals that go wrong fail in the same few places: money sent before anyone checked the title, a deposit handed over on a handshake, or paperwork signed wrong. Each one has a simple fix.',
    sections: [
      {
        h: 'If you are buying',
        ordered: true,
        list: [
          'Check the HIN before you drive anywhere. Make sure the hull number on the boat matches the title and registration.',
          'Check for liens. A loan on the boat stays with the boat, not the seller.',
          'See the boat in person, or send someone you trust. Never pay for a boat nobody has seen.',
          'Make sure the person selling is the person on the title. Ask to see ID next to the title.',
          'Put the deal in writing before any deposit: price, conditions, deadlines.',
          'Put the deposit in escrow, not in the seller’s account.',
          'Do a survey and sea trial on anything you would hate to lose money on.',
          'Pay the balance in a traceable way at closing, never by gift card, crypto or a wire to a changed account.',
          'Sign the title and bill of sale correctly and file for title on time.',
        ],
      },
      {
        h: 'If you are selling',
        ordered: true,
        list: [
          'Get your own paperwork in order first: title in hand, any loan payoff letter, registration.',
          'Never accept a check for more than the price, and never refund an “overpayment.”',
          'Don’t hand over the title or the boat until the money has actually cleared.',
          'Put the deal in writing, including what happens to the deposit if the buyer walks.',
          'Keep a copy of the signed title and bill of sale, and file a notice of sale if your state has one.',
        ],
      },
      {
        h: 'The tools for each step',
        list: [
          'Free HIN check and lien check: boatclosers.com/hin-check and boatclosers.com/lien-check.',
          'A guided inspection before you pay for a survey: My Boat Inspector.',
          'Small, simple deal with the price agreed: My Boat Closing ($29.99) for your state’s bill of sale, title signing and a payment receipt.',
          'Anything with a deposit, survey, loan or distance: BoatClosers ($249 flat) for the agreement, escrow, deadlines and online signing.',
        ],
      },
    ],
    faq: [
      {
        q: 'What is the safest way to buy a boat from a private seller?',
        a: 'Verify the HIN and title, check for liens, see the boat, sign a written agreement, put the deposit in escrow, and pay the balance in a traceable way only when the signed title is handed over.',
      },
      {
        q: 'What is the safest way to sell a boat privately?',
        a: 'Accept only payments that have actually cleared, never refund an overpayment, keep the title until you are paid, and use a written agreement so the deposit terms are clear.',
      },
      {
        q: 'Should I use escrow for a private boat sale?',
        a: 'For any meaningful deposit or a buyer you have never met, yes. Escrow holds the money until both sides have done what they agreed to.',
      },
    ],
    cta: 'bc',
    related: [
      { slug: 'avoid-boat-buying-scams-facebook-marketplace-craigslist', title: 'Avoiding scams on Marketplace and Craigslist' },
      { slug: 'how-to-pay-for-a-boat-private-sale', title: 'The safest ways to pay for a boat' },
      { slug: 'boat-escrow-for-private-sales', title: 'Boat escrow for private sales' },
    ],
  },

  // ───────────────────────────────────────────────────────────────────── escrow
  {
    slug: 'boat-escrow-for-private-sales',
    title: 'Boat Escrow for Private Sales: How It Works and When to Use It',
    h1: 'Boat Escrow for Private Sales:',
    h1Accent: 'How It Works',
    description:
      'How escrow works in a private boat sale, who can hold the money (Escrow.com, an attorney, a title company, a broker trust account), what it costs, and how it fits with the survey and closing.',
    dateModified: DATE,
    intro:
      'Escrow means a neutral third party holds the buyer’s money until both sides have done what they agreed to. In a private boat sale it solves the oldest problem in the deal: neither side wants to go first.',
    sections: [
      {
        h: 'How it works, step by step',
        ordered: true,
        list: [
          'Buyer and seller agree on the terms in writing: price, deposit, inspection period, closing date.',
          'The buyer sends the deposit (or the full price) to the escrow holder, not to the seller.',
          'The escrow holder confirms to both sides that the money is in.',
          'Survey and sea trial happen during the inspection period.',
          'The buyer accepts the boat. Title and paperwork are signed.',
          'The escrow holder releases the money to the seller (and to any lender being paid off).',
        ],
      },
      {
        h: 'Who can hold the money',
        list: [
          'Escrow.com: an online escrow service with a process built for boats; fees are based on the price and paid by whoever the agreement says.',
          'A maritime attorney’s trust account.',
          'A title or documentation company that offers escrow.',
          'A licensed yacht broker’s escrow or trust account, for a fee.',
          'Never the seller’s personal account, and never a “friend’s” account.',
        ],
      },
      {
        h: 'When escrow is worth it',
        list: [
          'Any deposit you would hate to lose.',
          'A buyer and seller who have never met, or are in different states.',
          'A survey or sea trial between the deposit and closing.',
          'A loan payoff that has to happen at closing.',
        ],
      },
      {
        h: 'How BoatClosers uses escrow',
        paras: [
          'BoatClosers never holds money. The deal room records the deposit terms in the purchase agreement, then routes the money to the escrow holder you choose, including Escrow.com. The deadlines for the survey, acceptance and closing stay in front of both parties until the escrow releases.',
        ],
      },
    ],
    faq: [
      {
        q: 'How much does boat escrow cost?',
        a: 'It depends on the escrow holder and the price. Escrow.com publishes its fees by transaction amount; attorneys and brokers set their own. Agree in writing on who pays.',
      },
      {
        q: 'Is escrow required in a private boat sale?',
        a: 'No, but it is the standard way to protect a deposit when the buyer and seller don’t know each other.',
      },
      {
        q: 'Does BoatClosers hold the money?',
        a: 'No. BoatClosers sets up the terms and the steps; a separate escrow holder holds the funds.',
      },
    ],
    cta: 'bc',
    related: [
      { slug: 'boat-deposit-and-escrow', title: 'Why every private boat deal needs a deposit and escrow' },
      { slug: 'how-to-pay-for-a-boat-private-sale', title: 'The safest ways to pay for a boat' },
      { slug: 'boat-purchase-agreement', title: 'Boat purchase agreement: what it must include' },
      { slug: 'buyer-or-seller-backed-out-of-boat-deal', title: 'Buyer or seller backed out: who keeps the deposit?' },
      { slug: 'boat-buyer-overpayment-scam', title: 'The overpayment and fake check scam' },
    ],
    links: [{ name: 'Escrow.com: how boat escrow works', url: 'https://www.escrow.com/learn-more/how-escrow-works/boat-escrow' }],
  },

  // ─────────────────────────────────────────────────────────────── how to pay
  {
    slug: 'how-to-pay-for-a-boat-private-sale',
    title: 'Best Way to Pay for a Boat in a Private Sale (Ranked by Safety)',
    h1: 'The Safest Ways to Pay',
    h1Accent: 'for a Boat in a Private Sale',
    description:
      'Escrow, wire, cashier’s check, cash, Zelle and PayPal compared for private boat sales: what protects the buyer, what protects the seller, and the payment requests that mean scam.',
    dateModified: DATE,
    intro:
      'How the money moves matters as much as the price. The right method depends on the amount and on whether the two of you have met, but some methods are simply unsafe for a boat at any price.',
    sections: [
      {
        h: 'Ranked from safest to riskiest',
        ordered: true,
        list: [
          'Escrow: a neutral holder releases the money when both sides confirm. Best for any meaningful amount or a buyer and seller who haven’t met.',
          'Bank wire at closing, with the seller’s bank details confirmed by phone using a number you already have. Fast and final, so verify before you send.',
          'Cashier’s check, verified by calling the issuing bank yourself (not a number printed on the check), ideally exchanged at the bank.',
          'Cash for small deals, counted at a bank where it can be deposited on the spot.',
          'Zelle, Venmo and similar apps: fine for small amounts between people who know each other; limits are low and payments are hard to reverse if something goes wrong.',
        ],
      },
      {
        h: 'Never pay or accept payment this way',
        list: [
          'Gift cards, crypto, or money transfer apps to a stranger.',
          'A wire to account details that “changed” by email or text at the last minute.',
          'A check for more than the price, with a request to refund the difference.',
          'Any payment before the boat and the title have been verified.',
        ],
      },
      {
        h: 'Timing: when money should move',
        list: [
          'Deposit: when the purchase agreement is signed, into escrow.',
          'Balance: at closing, at the same time as the signed title and bill of sale change hands.',
          'Loan payoff: directly to the seller’s lender at closing, using the lender’s payoff letter.',
        ],
      },
    ],
    faq: [
      {
        q: 'Should I pay for a boat with a cashier’s check or a wire?',
        a: 'Either can work. A wire is final, so confirm the seller’s account details by phone first. A cashier’s check should be verified directly with the issuing bank. For larger deals, escrow is safer than both.',
      },
      {
        q: 'Is Zelle safe for buying a boat?',
        a: 'Only for small amounts with someone you trust. Zelle payments are fast and hard to reverse, and daily limits are often too low for a boat.',
      },
      {
        q: 'Can I pay for a boat with PayPal?',
        a: 'Check PayPal’s current terms before relying on any buyer or seller protection for a vehicle or vessel. For a boat, escrow is the more reliable protection.',
      },
    ],
    cta: 'bc',
    related: [
      { slug: 'boat-escrow-for-private-sales', title: 'Boat escrow for private sales' },
      { slug: 'boat-buyer-overpayment-scam', title: 'The overpayment scam aimed at boat sellers' },
      { slug: 'how-to-buy-or-sell-a-boat-safely', title: 'How to buy or sell a boat safely' },
      { slug: 'buy-a-boat-out-of-state', title: 'Buying a boat out of state or long-distance' },
    ],
  },

  // ───────────────────────────────────────────────────────────────── backed out
  {
    slug: 'buyer-or-seller-backed-out-of-boat-deal',
    title: 'Buyer or Seller Backed Out of a Boat Deal: Who Keeps the Deposit?',
    h1: 'Someone Backed Out of the Boat Deal.',
    h1Accent: 'Who Keeps the Deposit?',
    description:
      'What happens to a boat deposit when the buyer or seller backs out, why the written agreement decides it, and how survey and acceptance deadlines protect both sides.',
    dateModified: DATE,
    intro:
      'This is the question people search after it is too late to fix. The answer almost always comes down to one thing: what the two of you put in writing before the deposit moved.',
    sections: [
      {
        h: 'The short answer',
        paras: [
          'If there is a written agreement, it decides. A buyer who rejects the boat within the inspection period, as the agreement allows, usually gets the deposit back. A buyer who simply changes their mind after accepting usually does not. With no written agreement, it becomes your word against theirs.',
        ],
      },
      {
        h: 'When the buyer backs out',
        list: [
          'Survey or sea trial failed, rejected in writing before the deadline: deposit normally returned, minus any costs the agreement says the buyer pays.',
          'Financing fell through and the agreement has a financing condition: usually returned if the buyer met its own deadlines.',
          'Buyer accepted the boat, then walked: the agreement usually lets the seller keep the deposit.',
          'No written terms: expect a dispute.',
        ],
      },
      {
        h: 'When the seller backs out',
        list: [
          'A seller who backs out after signing usually has to return the full deposit.',
          'If the seller took a higher offer after accepting yours, your agreement is your leverage. Talk to an attorney if the money is significant.',
          'A seller who cannot deliver clear title (an unpaid lien, a missing co-owner) has not met their side of the deal.',
        ],
      },
      {
        h: 'How to avoid the fight entirely',
        list: [
          'Put the deposit in escrow, never in the other person’s account.',
          'Write the inspection period, acceptance deadline and closing date as actual dates.',
          'Require acceptance or rejection in writing.',
          'Spell out what happens to the deposit in each case.',
        ],
        paras: [
          'BoatClosers writes these terms into the purchase agreement and shows both sides whose turn it is and how long is left, so nobody misses a deadline by accident.',
        ],
      },
      { h: 'A note on legal advice', paras: [NOT_LEGAL] },
    ],
    faq: [
      {
        q: 'Is a boat deposit refundable?',
        a: 'It depends on the written agreement. Deposits are usually refundable if the buyer rejects the boat within the inspection period, and usually non-refundable after the buyer accepts.',
      },
      {
        q: 'Can I get my deposit back if the survey is bad?',
        a: 'If your agreement makes the deal subject to a satisfactory survey and you reject in writing before the deadline, typically yes.',
      },
      {
        q: 'What if we only had a verbal agreement?',
        a: 'Then it is hard to prove what was agreed. Try to settle it directly; for a large amount, talk to an attorney.',
      },
    ],
    cta: 'bc',
    related: [
      { slug: 'boat-offer-contingencies', title: 'What conditions to put in a boat offer' },
      { slug: 'boat-deposit-and-escrow', title: 'Why every private boat deal needs a deposit and escrow' },
      { slug: 'boat-survey-came-back-bad', title: 'The survey came back bad. Now what?' },
    ],
  },

  // ──────────────────────────────────────────────────────────────── contingencies
  {
    slug: 'boat-offer-contingencies',
    title: 'Boat Offer Contingencies: Survey, Sea Trial, Financing and Title',
    h1: 'What Conditions to Put',
    h1Accent: 'in a Boat Offer',
    description:
      'The conditions (contingencies) that belong in a used boat offer: satisfactory survey, sea trial, financing, clear title and lien payoff, with deadlines and written acceptance.',
    dateModified: DATE,
    intro:
      'A contingency is an exit door written into your offer: if this specific thing doesn’t check out by this date, you can walk away with your deposit. Without them, a bad survey can cost you the deposit as well as the boat.',
    sections: [
      {
        h: 'The conditions most buyers use',
        list: [
          'Satisfactory marine survey, by a surveyor the buyer chooses, by a set date.',
          'Satisfactory sea trial, with the engines run under load.',
          'Financing approval, if you are borrowing.',
          'Insurance: some buyers make the deal subject to getting coverage at a reasonable cost.',
          'Clear title: the seller delivers the boat free of liens, with any loan paid off at closing.',
          'Engine survey or oil analysis on bigger or older engines.',
        ],
      },
      {
        h: 'Make every condition specific',
        list: [
          'A date, not “soon.”',
          'Who pays for it (haul-out, survey, sea trial fuel).',
          'How the buyer accepts or rejects: in writing.',
          'What happens next: deposit returned, or the parties can agree a new price.',
        ],
      },
      {
        h: 'After the survey: three options',
        ordered: true,
        list: [
          'Accept the boat as-is and move to closing.',
          'Reject the boat and get the deposit back.',
          'Propose a new price based on the findings. If the seller agrees, sign an addendum.',
        ],
        paras: [
          'BoatClosers gives the buyer exactly these three choices after due diligence, and generates the addendum automatically if the price changes.',
        ],
      },
    ],
    faq: [
      {
        q: 'What does “subject to survey” mean on a boat?',
        a: 'It means the buyer can cancel, or renegotiate, if the marine survey finds problems, as long as they act within the agreed deadline.',
      },
      {
        q: 'Do sellers accept contingent offers?',
        a: 'Survey and sea trial conditions are standard in used boat sales. Sellers mainly want firm dates so the boat isn’t tied up indefinitely.',
      },
      {
        q: 'How long should the inspection period be?',
        a: 'Long enough to book a surveyor and a haul-out, often one to two weeks. Write the actual date into the agreement.',
      },
    ],
    cta: 'bc',
    related: [
      { slug: 'boat-purchase-agreement', title: 'Boat purchase agreement: what it must include' },
      { slug: 'who-pays-for-boat-survey-and-haul-out', title: 'Who pays for the survey and haul-out?' },
      { slug: 'how-to-negotiate-boat-purchase', title: 'How to negotiate a private boat purchase' },
      { slug: 'buyer-or-seller-backed-out-of-boat-deal', title: 'Buyer or seller backed out: who keeps the deposit?' },
    ],
  },

  // ─────────────────────────────────────────────────────────── survey/haul-out costs
  {
    slug: 'who-pays-for-boat-survey-and-haul-out',
    title: 'Who Pays for the Boat Survey, Haul-Out and Sea Trial?',
    h1: 'Who Pays for the Survey,',
    h1Accent: 'Haul-Out and Sea Trial?',
    description:
      'The usual custom for who pays the marine survey, haul-out, bottom cleaning and sea trial costs in a used boat sale, and how to put it in writing so there is no argument.',
    dateModified: DATE,
    intro:
      'It’s a small line in the deal that causes big arguments at the boatyard. Here is how it usually works, and why you should write it down anyway.',
    sections: [
      {
        h: 'The usual custom',
        list: [
          'Marine survey: the buyer pays and chooses the surveyor. The surveyor works for the buyer.',
          'Haul-out and short-haul: usually the buyer, since it is for the buyer’s inspection.',
          'Pressure wash or bottom cleaning for the survey: often the buyer; agree it beforehand.',
          'Sea trial fuel and captain: commonly the seller provides the boat ready to run; agree who pays fuel.',
          'Engine survey and oil analysis: the buyer.',
          'Repairs found by the survey: negotiated, either a price reduction or the seller fixes before closing.',
        ],
      },
      {
        h: 'Put it in the agreement',
        paras: [
          'Custom isn’t a contract. Write who pays each cost into the purchase agreement, along with the survey date and the acceptance deadline. BoatClosers includes these lines in the offer so they are settled before anyone books the travel lift.',
        ],
      },
      {
        h: 'If the buyer rejects the boat',
        paras: [
          'The buyer normally keeps paying for their own survey and haul-out. A seller who wants the next buyer to move faster can offer to buy the rejected buyer’s survey; some do.',
        ],
      },
    ],
    faq: [
      {
        q: 'Does the buyer or seller pay for a boat survey?',
        a: 'By custom, the buyer pays and chooses the surveyor, because the survey is for the buyer’s protection.',
      },
      {
        q: 'Who pays for the haul-out during a boat survey?',
        a: 'Usually the buyer, but it is negotiable. Write it into the agreement.',
      },
    ],
    cta: 'bc',
    related: [
      { slug: 'marine-survey-what-it-covers', title: 'What a marine survey covers' },
      { slug: 'boat-offer-contingencies', title: 'What conditions to put in a boat offer' },
      { slug: 'boat-survey-came-back-bad', title: 'The survey came back bad. Now what?' },
    ],
  },

  // ─────────────────────────────────────────────────────────── overpayment scam
  {
    slug: 'boat-buyer-overpayment-scam',
    title: 'Boat Seller Scams: The Overpayment and Fake Check Scam',
    h1: 'The Overpayment Scam',
    h1Accent: 'Aimed at Boat Sellers',
    description:
      'How the overpayment and fake cashier’s check scam targets people selling boats, the shipping-agent version, and the simple rules that stop it.',
    dateModified: DATE,
    intro:
      'Sellers get scammed too. The most common version arrives as a too-easy buyer who never wants to see the boat.',
    sections: [
      {
        h: 'How it works',
        ordered: true,
        list: [
          'A “buyer” agrees to your price without seeing the boat, often claiming to be overseas, at sea or deployed.',
          'They send a cashier’s check or money order for more than the price, “to cover the shipper.”',
          'They ask you to deposit it and send the extra to their shipping agent.',
          'The check bounces days or weeks later. You lose the money you sent, and sometimes the boat.',
        ],
      },
      {
        h: 'Warning signs',
        list: [
          'No interest in seeing the boat or asking real questions about it.',
          'A check for more than the price.',
          'A shipping agent you are asked to pay.',
          'Pressure to act before the check “clears.”',
          'Communication only by text or email, with odd grammar or a story that keeps changing.',
        ],
      },
      {
        h: 'Rules that stop it',
        list: [
          'Never accept more than the price, and never refund an overpayment.',
          'Verify any cashier’s check with the issuing bank, using a number you look up yourself.',
          '“Funds available” is not the same as “check cleared.” Wait for the bank to confirm.',
          'Don’t sign over the title or release the boat until the money is final.',
          'Use escrow for any buyer you haven’t met.',
        ],
      },
    ],
    faq: [
      {
        q: 'A buyer wants to send a check for more than my asking price. Is it a scam?',
        a: 'Almost certainly. Decline, and offer escrow for the exact price instead.',
      },
      {
        q: 'How do I verify a cashier’s check?',
        a: 'Call the issuing bank using a phone number from the bank’s official website, not the one printed on the check, and confirm the check number and amount.',
      },
    ],
    cta: 'bc',
    related: [
      { slug: 'avoid-boat-buying-scams-facebook-marketplace-craigslist', title: 'Avoiding scams on Marketplace and Craigslist' },
      { slug: 'how-to-pay-for-a-boat-private-sale', title: 'The safest ways to pay for a boat' },
      { slug: 'sell-a-boat-without-a-broker', title: 'How to sell a boat privately without a broker' },
    ],
  },

  // ─────────────────────────────────────────────────────────────── out of state
  {
    slug: 'buy-a-boat-out-of-state',
    title: 'Buying a Boat Out of State or Long-Distance: How to Close Safely',
    h1: 'Buying a Boat Out of State:',
    h1Accent: 'How to Close Long-Distance',
    description:
      'How to buy a boat from another state: inspecting remotely, escrow, which state’s paperwork to use, sales tax and registration at home, and getting the boat home.',
    dateModified: DATE,
    intro:
      'The boat you want is often three states away. Distance raises the stakes on every step, because you can’t just drive over and sort out a problem.',
    sections: [
      {
        h: 'Before you commit',
        list: [
          'Run the HIN and a lien check.',
          'Get a video walkthrough, or have the seller walk the boat on a live call.',
          'Hire a local surveyor near the boat; you don’t have to attend.',
          'Ask for the title, registration and maintenance records up front.',
        ],
      },
      {
        h: 'Closing from a distance',
        ordered: true,
        list: [
          'Sign a purchase agreement with survey, sea trial and acceptance dates.',
          'Put the deposit in escrow.',
          'Survey and sea trial happen locally; you accept or reject in writing.',
          'Sign the closing documents online where allowed; send wet-ink originals where the state requires them.',
          'Escrow releases the money when the signed title is delivered.',
        ],
      },
      {
        h: 'Which state’s paperwork?',
        paras: [
          'The seller signs off the title the way the boat’s current state requires. You then title and register the boat in the state where you will keep and use it, following your state’s rules, and pay any sales or use tax there. Your state may give credit for tax already paid elsewhere. Check your state’s boating agency before you buy.',
        ],
      },
      {
        h: 'Getting it home',
        list: [
          'Book a licensed and insured boat transporter, or a delivery captain.',
          'Get insurance in place before the boat moves.',
          'Keep the bill of sale with the boat until your new registration arrives.',
        ],
      },
    ],
    faq: [
      {
        q: 'Can I buy a boat without seeing it in person?',
        a: 'Yes, if someone qualified sees it for you: a local surveyor, plus a sea trial. Never send the full price for a boat nobody independent has inspected.',
      },
      {
        q: 'Do I pay sales tax in the state I buy the boat or the state I keep it?',
        a: 'Usually where you title and keep it. Many states give credit for tax paid elsewhere. Check with your state.',
      },
    ],
    cta: 'bc',
    related: [
      { slug: 'boat-escrow-for-private-sales', title: 'Boat escrow for private sales' },
      { slug: 'coast-guard-documented-boat-transfer', title: 'Transferring a Coast Guard documented boat' },
      { slug: 'marine-survey-what-it-covers', title: 'What a marine survey covers' },
    ],
  },

  // ───────────────────────────────────────────────────────────────── stolen boat
  {
    slug: 'how-to-tell-if-a-boat-is-stolen',
    title: 'How to Tell If a Boat Is Stolen Before You Buy It',
    h1: 'Is This Boat Stolen?',
    h1Accent: 'How to Check Before You Buy',
    description:
      'How to check whether a used boat is stolen: match the HIN to the title, spot altered hull numbers, check the seller’s ID, run a HIN check, and when to call local law enforcement.',
    dateModified: DATE,
    intro:
      'A stolen boat doesn’t become yours just because you paid for it. If it is recovered, it goes back to the owner or the insurer, and your money goes with the thief.',
    sections: [
      {
        h: 'Checks anyone can do',
        ordered: true,
        list: [
          'Find the HIN on the transom (starboard side, near the top) and compare it to the title and registration character for character.',
          'Look for a scratched, re-riveted, glued-over or re-painted HIN plate. On many boats there is a second, hidden HIN too.',
          'Check that the registration numbers on the hull match the registration card.',
          'Ask to see the seller’s ID next to the title. Names should match.',
          'Run a free HIN check to confirm the HIN is valid for the year and builder.',
          'Compare the engine serial numbers to any paperwork.',
        ],
      },
      {
        h: 'Red flags',
        list: [
          'No title, or a “lost” title with a promise to mail it later.',
          'A price far below the market with pressure to pay cash today.',
          'A seller who won’t meet at a home, marina or storage yard.',
          'A trailer with no plate or paperwork.',
        ],
      },
      {
        h: 'If something doesn’t add up',
        paras: [
          'Walk away and, if you suspect theft, contact local law enforcement or your state’s marine patrol with the HIN. Do not confront the seller.',
        ],
      },
    ],
    faq: [
      {
        q: 'Can I check if a boat is stolen by the HIN?',
        a: 'You can confirm the HIN is valid and matches the paperwork. Theft records are held by law enforcement and some paid history services; if you suspect theft, give the HIN to local law enforcement.',
      },
      {
        q: 'What happens if I buy a stolen boat?',
        a: 'If it is recovered, it is usually returned to the owner or their insurer. You would have to recover your money from the seller.',
      },
    ],
    cta: 'mbc',
    related: [
      { slug: 'avoid-boat-buying-scams-facebook-marketplace-craigslist', title: 'Avoiding scams on Marketplace and Craigslist' },
      { slug: 'sell-a-boat-without-a-title', title: 'Selling or buying a boat without a title' },
      { slug: 'how-to-sign-over-a-boat-title', title: 'How to sign over a boat title' },
    ],
  },

  // ─────────────────────────────────────────────────────────────── HIN mismatch
  {
    slug: 'boat-hin-does-not-match-title',
    title: 'Boat HIN Doesn’t Match the Title: What to Do Before You Buy',
    h1: 'The HIN Doesn’t Match the Title:',
    h1Accent: 'What to Do Before You Pay',
    description:
      'Found a boat whose hull number doesn’t match the title or registration? How to tell a clerical typo from a real problem, how the title gets corrected, what to do about a missing HIN, and when to walk away.',
    dateModified: '2026-12-13',
    intro:
      'You are standing at the stern with the title in one hand, reading the hull number off the transom, and one character is off. Or three. Or the plate is missing altogether. It happens more often than people think, and most of the time it is paperwork, not theft. But it has to be sorted out before money changes hands, because the state will not title the boat to you until the numbers agree.',
    sections: [
      {
        h: 'The short answer',
        paras: [
          'Stop and don’t pay yet. A one-character typo is usually a clerical error the seller can get corrected by the state that issued the title. A number that is completely different, a plate that looks tampered with, or no number at all is a different conversation. Either way, the fix is the seller’s job, and it should be done, or written into the purchase agreement as a condition, before the boat is paid for.',
        ],
      },
      {
        h: 'Where to look and what you are reading',
        paras: [
          'Boats built since November 1, 1972 carry a 12-character Hull Identification Number. Federal rules put it on the starboard (right) side of the transom, near the top. Pontoons and boats without a usable transom have it near the stern on the starboard side of the hull or on the aft crossbeam. There is also supposed to be a duplicate HIN in a hidden spot inside the boat or under a piece of hardware, so a surveyor or law enforcement can check it against the transom plate.',
          'The 12 characters break down like this: the first three are the builder’s code, the next five are the builder’s serial number, the ninth and tenth show the month and year it was built or certified, and the last two are the model year. Running the number through a free HIN check tells you whether the builder code and year make sense for the boat in front of you.',
        ],
      },
      {
        h: 'Mismatches that are usually innocent',
        list: [
          'One character off, often a zero typed as the letter O, a 1 as an I, or a B as an 8. The letters I, O and Q are never used in the serial part of a modern HIN, which makes these easy to spot.',
          'Missing characters. Titles sometimes show 10 or 11 characters because a clerk dropped the dashes, the date code or the model year.',
          'An older boat built before November 1972, which may have a short, non-standard number that was never meant to match today’s format.',
          'The title shows the trailer’s VIN or an engine serial number in the hull field. It happens when boat, motor and trailer are sold as a package.',
          'A state-assigned number. Some states issue their own HIN (Florida’s begin with FLZ, Wisconsin’s with WSZ) when a boat had none or had an invalid one. If the state assigned it, the plate should be on the hull and the title should show the same number.',
        ],
      },
      {
        h: 'Signs it is not a typo',
        list: [
          'The number on the hull and the number on the title share nothing, not even the builder code.',
          'The transom plate is ground down, riveted over, glued on, re-gelcoated, or replaced with a sticker.',
          'The hidden duplicate HIN doesn’t match the transom, or someone has cut it out.',
          'The builder code or model year in the HIN doesn’t fit the make and year the seller advertised.',
          'The seller gets vague, changes the story, or pushes you to pay now and “sort out the paperwork later.”',
        ],
      },
      {
        h: 'How a wrong HIN on the title gets fixed',
        ordered: true,
        list: [
          'Photograph the transom plate and the title side by side, with the characters readable.',
          'Run the HIN on the hull through a free HIN check and note what it says about the builder and year.',
          'The seller contacts the agency that issued the title (the DMV, tax collector, Secretary of State or wildlife agency, depending on the state) and asks for a corrected title. Some states want a written HIN verification or an inspection by a law enforcement officer or the wildlife agency first.',
          'If the boat is Coast Guard documented, the seller contacts the National Vessel Documentation Center to correct the record. Look the vessel up first so you know what the federal record shows.',
          'Close only after the corrected title is in the seller’s hands. Expect it to take a few weeks; corrections are rarely done over the counter.',
        ],
      },
      {
        h: 'If there is no HIN at all',
        paras: [
          'A pre-1972 boat may legitimately have no 12-character number. A homemade boat never had one. In both cases the state can usually assign a HIN when the boat is titled, sometimes after an inspection. In Florida, for example, a homemade vessel is inspected by the Florida Fish and Wildlife Conservation Commission before a number is assigned, and an owner of a pre-1972 boat with no number signs an affidavit saying so.',
          'A modern fiberglass boat with no plate is the one to worry about. Builders don’t ship boats without HINs, so a missing plate on a 2005 center console means it was removed. Find out why before you go any further.',
        ],
      },
      {
        h: 'It depends on the state',
        paras: [
          'Who corrects a title, whether an inspection is required, and how long it takes all vary. Some states title every boat, some only boats above a certain length or with a motor, and some don’t title boats at all. If the boat is moving to your state, check the rules on both ends. The state where you register it will compare the hull to the paperwork, and that is where an unresolved mismatch will stop you.',
        ],
      },
      {
        h: 'Put it in the agreement',
        paras: [
          'If you still want the boat while the title is being corrected, write it down. The purchase agreement should say the seller will deliver a title showing the HIN on the hull, by a set date, and that your deposit comes back if they can’t. Keep the deposit in escrow, not in the seller’s pocket, until the corrected title exists. Don’t pay the balance on a promise to fix it later; once you have paid, you have no leverage and the problem is yours.',
        ],
      },
    ],
    faq: [
      {
        q: 'Can I register a boat if the HIN doesn’t match the title?',
        a: 'Usually not. Most states compare the number on the hull to the title before issuing a new title or registration, and a mismatch stops the transfer until the issuing state corrects the record.',
      },
      {
        q: 'Who fixes a wrong HIN on a boat title?',
        a: 'The current owner, through the agency that issued the title. That is why it should be fixed before the sale, while the seller is still the owner and still motivated to help.',
      },
      {
        q: 'Is a boat with a mismatched HIN stolen?',
        a: 'Not necessarily. Most mismatches are typos or missing characters. A plate that has been altered or removed, or a number that is completely different, is a reason to walk away and, if you suspect theft, give the HIN to local law enforcement.',
      },
      {
        q: 'Where is the HIN on a pontoon boat?',
        a: 'Pontoons with replaceable logs usually carry it on the aft crossbeam, near where the starboard pontoon attaches. Pontoons with a transom carry it on the starboard side of the transom like other boats.',
      },
      {
        q: 'Does the engine serial number have to match the HIN?',
        a: 'No. Outboards and inboards have their own serial numbers. They should match any engine paperwork or bill of sale, but they are never the same as the hull number.',
      },
    ],
    cta: 'mbc',
    related: [
      { slug: 'how-to-tell-if-a-boat-is-stolen', title: 'How to tell if a boat is stolen before you buy' },
      { slug: 'how-to-sign-over-a-boat-title', title: 'How to sign over a boat title' },
      { slug: 'sell-a-boat-without-a-title', title: 'Selling or buying a boat without a title' },
    ],
    sources: [
      { name: '33 CFR 181.25: Hull identification number format', url: 'https://www.law.cornell.edu/cfr/text/33/181.25' },
      { name: '33 CFR 181.29: Where the hull identification number is displayed', url: 'https://www.law.cornell.edu/cfr/text/33/181.29' },
      { name: 'FLHSMV procedure: state-assigned vessel hull identification numbers', url: 'https://www.flhsmv.gov/pdf/proc/ves/vstl/vstl-39.pdf' },
      { name: 'Wisconsin DNR: hull identification numbers', url: 'https://dnr.wisconsin.gov/permits/registrations/boat/hull.html' },
    ],
  },

  // ─────────────────────────────────────────────────────────────── lost title (FL)
  {
    slug: 'sell-a-boat-without-a-title',
    title: 'Selling a Boat Without a Title (Lost Title in Florida and Other States)',
    h1: 'Selling a Boat',
    h1Accent: 'Without the Title',
    description:
      'What to do when the boat title is lost: get a duplicate before the sale (Florida form HSMV 82101), what changes if there is a lien, and why buyers should never accept “I’ll mail it later.”',
    dateModified: DATE,
    intro:
      'A missing title is common and usually easy to fix. The fix is simple: the owner gets a duplicate before the sale, not after.',
    sections: [
      {
        h: 'Sellers: get a duplicate first',
        paras: [
          'Apply to the state that issued the title. In Florida, the titled owner applies for a duplicate with form HSMV 82101 at a county tax collector or license plate agency. If there is still a lien on record, only the lienholder can apply for the duplicate. If the boat is titled in another state, the duplicate has to come from that state.',
          'Florida also has a process that combines a duplicate with the transfer to a buyer, done at the tax collector’s office; ask your tax collector if you want to do both at once.',
        ],
      },
      {
        h: 'Buyers: don’t pay for a missing title',
        list: [
          'Don’t accept “the title is in the mail” or “I’ll send it later.”',
          'Make the duplicate title a condition of the deal, or close at the tax collector together.',
          'If the seller can’t get a duplicate, ask why. That is often the real story.',
        ],
      },
      {
        h: 'Boats that don’t have titles',
        paras: [
          'Some states don’t title boats at all, or only boats above a certain length or with a motor. In those states the bill of sale and registration are the ownership papers. Check the rules in both the boat’s state and yours.',
        ],
      },
    ],
    faq: [
      {
        q: 'Can I sell a boat without a title in Florida?',
        a: 'For a titled boat, get a duplicate first with form HSMV 82101 from a county tax collector or license plate agency. If there is a lien on record, the lienholder applies.',
      },
      {
        q: 'How long does a duplicate Florida boat title take?',
        a: 'FLHSMV says a duplicate is mailed within a few working days of the application, and some counties offer faster, expedited duplicates for an added fee.',
      },
      {
        q: 'Is it safe to buy a boat without a title?',
        a: 'Not for a boat that should have one. Make the title a condition of paying.',
      },
    ],
    cta: 'mbc',
    related: [
      { slug: 'florida-boat-bill-of-sale', title: 'Florida boat bill of sale' },
      { slug: 'how-to-sign-over-a-boat-title', title: 'How to sign over a boat title' },
      { slug: 'register-a-boat-after-buying-florida', title: 'Registering a boat after you buy it in Florida' },
    ],
    sources: [
      { name: 'FLHSMV: duplicate vessel titles (HSMV 82101)', url: 'https://flhsmv.gov/motor-vehicles-tags-titles/vessels/vessel-titling-registrations/renewals-title-transfers-duplicate-certificates' },
      { name: 'FLHSMV form HSMV 82101', url: 'https://www.flhsmv.gov/pdf/forms/82101.pdf' },
    ],
  },

  // ─────────────────────────────────────────────────────────── FL sales tax
  {
    slug: 'florida-boat-sales-tax-private-sale',
    title: 'Florida Sales Tax on a Used Boat From a Private Seller',
    h1: 'Florida Sales Tax',
    h1Accent: 'on a Private Boat Sale',
    description:
      'Do you pay sales tax buying a used boat from a private seller in Florida? Yes: 6% plus county surtax, paid at the tax collector when you title, with a maximum of $18,000 per boat.',
    dateModified: DATE,
    intro:
      'Buying from a private seller instead of a dealer doesn’t make the sale tax-free in Florida. You just pay it in a different place.',
    sections: [
      {
        h: 'The short answer',
        list: [
          'Yes, Florida tax is due on a used boat bought from a private seller.',
          'The rate is the 6% state tax plus any county discretionary sales surtax.',
          'The total tax on one boat is capped at $18,000 (state tax and surtax combined).',
          'A private seller doesn’t collect it. The buyer pays it to the county tax collector or license plate agency when titling and registering the boat.',
        ],
      },
      {
        h: 'What it’s based on',
        paras: [
          'Tax is figured on the purchase price, which is why the price on the bill of sale matters. Write the real price. Florida’s bill of sale (HSMV 82050) and the title application both record it.',
        ],
      },
      {
        h: 'Boats bought out of state',
        paras: [
          'Florida use tax can apply to a boat bought elsewhere and brought into Florida. Florida allows a credit for a like tax lawfully paid in another state; you pay the difference if the other state’s tax was lower.',
        ],
      },
      {
        h: 'Trailers and motors',
        paras: [
          'A trailer is titled and registered on its own, and a separately priced motor or trailer may be taxed separately. List each item and its price on the bill of sale.',
        ],
      },
      {
        h: 'A note',
        paras: [
          'Tax rules have exemptions and special cases. For anything unusual, check with the Florida Department of Revenue or your county tax collector before you buy.',
        ],
      },
    ],
    faq: [
      {
        q: 'Do I pay sales tax on a used boat from a private seller in Florida?',
        a: 'Yes. The buyer pays Florida’s 6% tax plus any county surtax to the tax collector when titling the boat, up to a maximum of $18,000 per boat.',
      },
      {
        q: 'What is the maximum sales tax on a boat in Florida?',
        a: '$18,000, including both the state tax and any county surtax.',
      },
      {
        q: 'Can I write a lower price on the bill of sale to save tax?',
        a: 'No. Understating the price is tax fraud, and the price on the bill of sale should match what was actually paid.',
      },
    ],
    cta: 'mbc',
    related: [
      { slug: 'register-a-boat-after-buying-florida', title: 'Registering a boat after you buy it in Florida' },
      { slug: 'florida-boat-bill-of-sale', title: 'Florida boat bill of sale' },
      { slug: 'buy-used-boat-private-seller-florida', title: 'Buying a used boat from a private seller in Florida' },
    ],
    sources: [
      { name: 'Florida Department of Revenue: Sales and Use Tax on Boats', url: 'https://www.floridarevenue.com/Forms_library/current/gt800006.pdf' },
      { name: 'Florida Department of Revenue: Sales and Use Tax on Boats, information for owners and purchasers', url: 'https://www.floridarevenue.com/Forms_library/current/brochure/gt800005.pdf' },
    ],
  },

  // ─────────────────────────────────────────────────────────── FL registration
  {
    slug: 'register-a-boat-after-buying-florida',
    title: 'How to Title and Register a Boat After Buying It in Florida',
    h1: 'Titling and Registering a Boat',
    h1Accent: 'After You Buy It in Florida',
    description:
      'You have 30 days to title and register a used boat in Florida. What to bring to the tax collector (HSMV 82040 VS, the signed title, bill of sale, ID), what to keep aboard meanwhile, and what changes for documented boats.',
    dateModified: DATE,
    intro:
      'The deal is done, the boat is yours. Florida gives you a short window to put it in your name, and the paperwork is simple if you bring the right things the first time.',
    sections: [
      {
        h: 'The deadline',
        paras: [
          'A buyer of a new or used vessel has 30 days to title and register it in Florida. During those 30 days, keep proof of the purchase date aboard; a properly completed bill of sale works. Operating an unregistered vessel after 30 days is a second-degree misdemeanor, and a late transfer adds a penalty fee.',
        ],
      },
      {
        h: 'What to bring to the tax collector',
        list: [
          'Form HSMV 82040 VS, Application for Certificate of Vessel Title, completed and signed. Use the current version; older versions can be rejected.',
          'The Florida title, signed over to you by every seller listed on it (or the out-of-state title or Coast Guard paperwork).',
          'The bill of sale showing the price and date (HSMV 82050 or your own complete bill of sale).',
          'Your valid driver license, ID card or passport.',
          'Payment for title and registration fees and the sales or use tax.',
          'A lien release, if the title still shows a lien that was paid off.',
        ],
      },
      {
        h: 'Special cases',
        list: [
          'Out-of-state boat: bring that state’s title or registration; a HIN verification may be required.',
          'Coast Guard documented boat: it is documented federally, but you still register it in Florida if you use it here.',
          'Trailer: titled and registered separately, as a vehicle.',
          'Two buyers: the way your names are joined (“and” vs “or”) matters later when you sell.',
        ],
      },
    ],
    faq: [
      {
        q: 'How long do I have to register a boat after buying it in Florida?',
        a: '30 days from the purchase. Keep the bill of sale aboard as proof of the purchase date until then.',
      },
      {
        q: 'Where do I register a boat in Florida?',
        a: 'At a county tax collector’s office or licensed plate agency.',
      },
      {
        q: 'What form do I need to title a boat in Florida?',
        a: 'HSMV 82040 VS, the Application for Certificate of Vessel Title, along with the signed title, bill of sale and ID.',
      },
    ],
    cta: 'mbc',
    related: [
      { slug: 'florida-boat-sales-tax-private-sale', title: 'Florida sales tax on a private boat sale' },
      { slug: 'florida-boat-bill-of-sale', title: 'Florida boat bill of sale' },
      { slug: 'how-to-sign-over-a-boat-title', title: 'How to sign over a boat title' },
      { slug: 'buy-a-boat-out-of-state', title: 'Buying a boat out of state or long-distance' },
    ],
    sources: [
      { name: 'FLHSMV: vessel titling and registration', url: 'https://flhsmv.gov/motor-vehicles-tag-titles/vessels/vessel-titling-registrations' },
      { name: 'FLHSMV form HSMV 82040 VS', url: 'https://www.flhsmv.gov/pdf/forms/82040-vs.pdf' },
    ],
  },

  // ────────────────────────────────────────────────────────────────────── as-is
  {
    slug: 'sell-a-boat-as-is',
    title: 'Selling a Boat As-Is: What It Means and What to Write',
    h1: 'Selling a Boat As-Is:',
    h1Accent: 'What It Means',
    description:
      'What “as-is” means in a private boat sale, what it does and does not protect, sample as-is wording for a bill of sale, and why honest disclosure still matters.',
    dateModified: DATE,
    intro:
      'Most private boats are sold as-is. That’s normal and fair, as long as both sides understand what it covers and what it doesn’t.',
    sections: [
      {
        h: 'What as-is means',
        paras: [
          'The buyer takes the boat in its current condition, with no promise from the seller that anything works or will keep working. The buyer’s protection is their own inspection, survey and sea trial before they accept the boat.',
        ],
      },
      {
        h: 'What it doesn’t cover',
        list: [
          'Lying. Hiding a known problem or saying something false can still create liability.',
          'Title. As-is doesn’t excuse a seller from delivering clear title free of liens.',
          'Anything the seller promised in writing elsewhere in the agreement.',
        ],
      },
      {
        h: 'Sample wording',
        paras: [
          '“The vessel, engines, trailer and equipment are sold AS-IS, WHERE-IS, with no warranties of any kind, express or implied, including merchantability or fitness for a particular purpose. Buyer has had the opportunity to inspect, survey and sea trial the vessel and accepts it in its present condition.”',
          'Use your state’s official bill of sale where one exists, and add the as-is wording where the form allows or in the purchase agreement.',
        ],
      },
      { h: 'A note on legal advice', paras: [NOT_LEGAL] },
    ],
    faq: [
      {
        q: 'Can a buyer come back after an as-is boat sale?',
        a: 'Generally not for condition the buyer could have found by inspecting. Fraud, a false statement or a title problem are different.',
      },
      {
        q: 'Should I still disclose problems if I sell as-is?',
        a: 'Yes. Disclosing what you know protects you and builds trust with buyers.',
      },
    ],
    cta: 'mbc',
    related: [
      { slug: 'boat-bill-of-sale', title: 'Boat bill of sale: what it must include' },
      { slug: 'seller-due-diligence-boat-sale', title: 'Seller due diligence' },
      { slug: 'after-you-sell-a-boat', title: 'What to do after you sell a boat' },
    ],
  },

  // ────────────────────────────────────────────────────────────── two owners
  {
    slug: 'sell-a-boat-with-two-owners',
    title: 'Selling a Boat With Two Owners (Divorce, Partners, “And” vs “Or”)',
    h1: 'Selling a Boat',
    h1Accent: 'With Two Owners on the Title',
    description:
      'How co-ownership affects a boat sale: “and” vs “or” on the title, when every owner has to sign, divorce and partnership sales, and what a buyer should check.',
    dateModified: DATE,
    intro:
      'Two names on a title can turn a simple sale into a stalled one. It usually comes down to one small word between the names.',
    sections: [
      {
        h: '“And” vs “or”',
        list: [
          'Names joined by “and”: usually every owner must sign to sell.',
          'Names joined by “or”: usually either owner can sign alone.',
          'Check the title itself, and your state’s rules, before you list the boat.',
        ],
      },
      {
        h: 'When one owner can’t be there',
        list: [
          'A power of attorney lets someone sign for an absent owner. Florida has its own form for this.',
          'A deceased co-owner: see the inherited boat process.',
          'An owner who refuses to sign: the sale can’t close until that is resolved, sometimes through a court in a divorce.',
        ],
      },
      {
        h: 'Buyers: check every name',
        paras: [
          'Every owner on the title should sign the title and bill of sale (or sign through a valid power of attorney). Don’t pay one owner on the promise that the other “is fine with it.”',
        ],
      },
    ],
    faq: [
      {
        q: 'Do both owners have to sign to sell a boat?',
        a: 'If the names are joined by “and,” usually yes. If by “or,” usually either can sign. Check the title and your state’s rules.',
      },
      {
        q: 'Can I sell a boat during a divorce?',
        a: 'Often only with both owners’ signatures or a court order. Talk to your divorce attorney before listing it.',
      },
    ],
    cta: 'bc',
    related: [
      { slug: 'sell-an-inherited-boat', title: 'Selling an inherited boat' },
      { slug: 'how-to-sign-over-a-boat-title', title: 'How to sign over a boat title' },
      { slug: 'seller-due-diligence-boat-sale', title: 'Seller due diligence' },
    ],
  },

  // ──────────────────────────────────────────────── buy from a private seller
  {
    slug: 'how-to-buy-a-used-boat-from-a-private-seller',
    title: 'How to Buy a Used Boat From a Private Seller (Step by Step)',
    h1: 'How to Buy a Used Boat',
    h1Accent: 'From a Private Seller',
    description:
      'Found a boat for sale by owner? The steps to buy it safely: check the HIN and title, look for liens, inspect, make a written offer, protect the deposit, pay the right way and sign the paperwork correctly.',
    dateModified: '2026-12-07',
    intro:
      'Buying from a private seller usually saves money, but nobody is checking the paperwork for you. Dealers and brokers do a handful of checks on every deal. Here they are, in the order you need them, so you can do the same yourself.',
    sections: [
      {
        h: 'The short answer',
        paras: [
          'Confirm the boat is what the paperwork says it is, confirm the seller can actually sell it, put the deal in writing, keep the deposit out of the seller’s pocket until the conditions are met, and pay the balance only when you get a correctly signed title. Everything below is detail on those five things.',
        ],
      },
      {
        h: 'Step by step',
        ordered: true,
        list: [
          'Get the HIN (hull identification number) before you go see the boat, and check it. The HIN should match the title and registration exactly.',
          'Ask for a photo of the title, front and back. Check the name on it matches the seller, and note every owner listed. Everyone on the title has to sign.',
          'Check for liens. If there is a loan on the boat, it has to be paid off at closing and the lender has to release the title.',
          'See the boat in person, or send someone you trust. Look at the HIN on the transom yourself and compare it to the title.',
          'Do your own walk-through. Look at the hull, the engines, the electrics and the trailer, and write down anything that needs a closer look.',
          'Decide if you need a marine survey and sea trial. For anything you would hate to lose money on, the answer is usually yes.',
          'Make your offer in writing: price, deposit, survey and sea trial conditions, deadlines, what is included (trailer, electronics, gear) and the closing date.',
          'Put the deposit in escrow, not in the seller’s bank account, so it comes back to you if the boat fails the conditions you agreed.',
          'Do the survey and sea trial, then accept the boat, ask for repairs or a lower price, or walk away inside the deadline you agreed.',
          'At closing, pay the balance in a traceable way and get the signed title, a bill of sale and any lien release at the same time.',
          'Title and register the boat in your name within your state’s deadline, and pay any sales tax due.',
        ],
      },
      {
        h: 'Red flags that mean slow down',
        list: [
          'The seller can’t show you the title, or the name on it isn’t theirs.',
          'The HIN on the boat is missing, scratched or doesn’t match the paperwork.',
          'Pressure to pay a deposit before you have seen the boat.',
          'Requests to pay by gift card, crypto, a payment app with no protection, or a wire to an account that changed at the last minute.',
          'A price far below every similar boat, with a story about why it has to sell today.',
        ],
      },
      {
        h: 'Paperwork you should leave with',
        list: [
          'The original title, signed by every owner on it (or Coast Guard documentation paperwork for a documented boat).',
          'A bill of sale with the price, date, HIN and both signatures. Some states have their own official form.',
          'A lien release or payoff letter if the boat had a loan.',
          'Separate paperwork for the trailer and any outboard motor if your state titles them on their own.',
        ],
      },
      {
        h: 'The tools for each step',
        list: [
          'Free HIN check and lien check: boatclosers.com/hin-check and boatclosers.com/lien-check.',
          'A guided walk-through before you pay for a survey: My Boat Inspector.',
          'Small, simple deal with the price already agreed: My Boat Closing ($29.99) for your state’s bill of sale, title signing help and a payment receipt.',
          'Anything with a deposit, a survey, a loan or a long distance: BoatClosers ($249 flat) for the written offer, escrow, deadlines and online signing.',
        ],
      },
    ],
    faq: [
      {
        q: 'Is it safe to buy a boat from a private seller?',
        a: 'Yes, if you verify the HIN and title, check for liens, see the boat, put the deal in writing and protect your deposit. Most problems come from skipping one of those steps.',
      },
      {
        q: 'How do I pay a private seller for a boat?',
        a: 'Use a traceable method such as a cashier’s check verified with the issuing bank, a bank wire you confirm by phone, or escrow. Pay the balance when you receive the signed title, not before.',
      },
      {
        q: 'Do I need a marine survey when buying from a private seller?',
        a: 'For most boats worth more than you could comfortably lose, yes. A private seller has no obligation to disclose problems, and a survey is also what most lenders and insurers ask for.',
      },
      {
        q: 'What if the seller still owes money on the boat?',
        a: 'The loan has to be paid off at closing and the lender has to release the title. Pay the lender directly from escrow or at the bank, never by handing the payoff money to the seller.',
      },
    ],
    cta: 'both',
    related: [
      { slug: 'how-to-buy-or-sell-a-boat-safely', title: 'How to buy or sell a boat safely' },
      { slug: 'boat-purchase-agreement', title: 'Boat purchase agreement: what it must include' },
      { slug: 'buy-a-boat-with-a-loan-on-it', title: 'Buying a boat with a lien on it' },
      { slug: 'how-to-pay-for-a-boat-private-sale', title: 'The safest ways to pay for a boat' },
    ],
  },

  // ──────────────────────────────────────────────────────────────── sea trial
  {
    slug: 'boat-sea-trial-checklist',
    title: 'Boat Sea Trial Checklist: What to Check Before You Buy',
    h1: 'The Boat Sea Trial:',
    h1Accent: 'What to Check Before You Buy',
    description:
      'How to run a sea trial on a used boat in a private sale: when it fits in the deal, cold start, what to check at the dock, underway and after, who drives and pays, and what happens to your deposit if the boat fails.',
    dateModified: '2026-12-09',
    intro:
      'A sea trial is the test drive, but on a used boat it is also one of the conditions your deposit depends on. Most checklists cover the gauges and the steering. This one also covers the part dealers handle for you in a private sale: where the sea trial fits in the deal, who drives, who pays, and what you do in writing afterwards.',
    sections: [
      {
        h: 'The short answer',
        paras: [
          'Do the sea trial after you have a written offer and the deposit is somewhere safe, ideally on the same day as the marine survey so the surveyor can watch the boat run. Insist on a cold start, run the engines up to full throttle for a few minutes, watch the temperatures and the bilge, and note everything that doesn’t work. Then accept the boat, ask for a lower price or repairs, or reject it, in writing and before the deadline in your agreement.',
        ],
      },
      {
        h: 'Where the sea trial fits in a private deal',
        ordered: true,
        list: [
          'Agree a price and sign a written offer that is subject to a satisfactory survey and sea trial, with a deadline.',
          'Put the deposit in escrow, not in the seller’s bank account, so it comes back to you if the boat fails the conditions.',
          'Book the surveyor, the haul-out and the sea trial. On most boats the surveyor does a short haul to look at the bottom and running gear and rides along on the sea trial.',
          'Run the sea trial and get the survey report.',
          'Decide: accept, renegotiate or reject, in writing, before the deadline.',
        ],
        paras: [
          'A quick ride before you make an offer is fine on a small boat, and many sellers will offer one. Treat it as a first look, not the sea trial your deposit depends on.',
        ],
      },
      {
        h: 'Before you leave the dock',
        list: [
          'Ask the seller not to run the engines before you arrive. Put a hand on the engine or the exhaust: a warm engine hides hard starting and smoke on start-up.',
          'Look in the bilge before the engines start: water, oil or fuel smell, and how often the bilge pump runs.',
          'Check engine oil and coolant, and look at belts, hoses and the hose clamps.',
          'Start the engines and watch the exhaust. A little white vapor that clears is normal; heavy blue or black smoke that doesn’t clear is a question for a mechanic.',
          'On an inboard or sterndrive, check there is cooling water coming out with the exhaust. On an outboard, look for a steady tell-tale stream.',
          'Turn on everything: navigation lights, pumps, electronics, horn, windlass, generator, air conditioning, and anything listed in the ad.',
          'Write down the engine hours shown on each engine before you go.',
        ],
      },
      {
        h: 'Underway: what to check',
        list: [
          'Shifting: smooth into forward and reverse, no hard clunks.',
          'Steering: no play or stiffness, and the boat goes where you point it.',
          'Acceleration and getting on plane: compare with what the seller says the boat should do.',
          'Wide-open throttle for a few minutes: the engines should reach the maker’s rated RPM range. A boat that can’t may be overloaded, have the wrong propeller, a fouled bottom or a tired engine. Your surveyor or an engine surveyor can tell you which.',
          'Temperatures and oil pressure, watched the whole time, especially after the hard run.',
          'Vibration at different speeds, which can point to a bent prop or shaft.',
          'Trim tabs, power trim and any bow or stern thruster.',
          'Handling in a turn and in some chop, if there is any.',
          'Whether the bilge pump starts working harder underway.',
        ],
      },
      {
        h: 'Back at the dock',
        list: [
          'Open the engine compartment straight away and look for leaks, smoke or steam, and anything that smells hot.',
          'Look in the bilge again.',
          'Note the engine hours after the trial.',
          'Write a short list of everything that didn’t work or that you want a professional to look at. A photo or short video of each item helps when you negotiate.',
        ],
      },
      {
        h: 'Who drives, who pays, and the insurance question',
        paras: [
          'In a private sale the seller usually drives, or a captain the seller trusts, and the boat should go out on the seller’s insurance. If the seller lets you take the helm, it is still their boat and their policy until closing, so ask first and go gently.',
          'By custom the seller supplies the boat ready to run, and who pays for fuel is agreed between you. A big boat on a long trial can burn a lot of fuel, so write it into the agreement along with who pays the haul-out and survey. Practice varies, and none of this is set by law, so the written agreement is what counts.',
          'Keep the trial to the buyer, the seller, the surveyor and maybe a mechanic. A crowd on board makes it harder to concentrate on the boat.',
        ],
      },
      {
        h: 'If the boat fails the sea trial',
        paras: [
          'A failed sea trial doesn’t always mean the deal is dead. Some problems are cheap to fix and some change the value of the boat. You normally have three choices: accept the boat as it is, propose a lower price or repairs before closing, or reject the boat and get the deposit back. Whichever you choose, do it in writing and before the deadline in your agreement. Miss the deadline and some agreements treat silence as acceptance.',
          'If the price changes, sign an addendum so the new price and any repairs are in writing before anyone pays the balance.',
          NOT_LEGAL,
        ],
      },
      {
        h: 'Tools for this step',
        list: [
          'My Boat Inspector walks you through the boat and the sea trial system by system and gives you a written report. It is a guide, not a marine survey.',
          'BoatClosers ($249 flat per deal) puts the survey and sea trial into the written offer with deadlines, keeps the deposit in escrow through Escrow.com or another escrow holder, and records your accept, reject or renegotiate decision, with an addendum if the price changes.',
          'Free HIN check and lien check before you book anything: boatclosers.com/hin-check and boatclosers.com/lien-check.',
        ],
      },
    ],
    faq: [
      {
        q: 'How long should a sea trial take?',
        a: 'Long enough to get the engines fully warm and run them hard for a few minutes, and to check everything on board. On a small outboard boat that can be 30 minutes. On a larger boat with a surveyor aboard, plan for an hour or more on the water.',
      },
      {
        q: 'Does the buyer pay for the sea trial?',
        a: 'By custom the seller supplies the boat ready to run and the buyer pays for the survey and haul-out. Fuel and a captain, if needed, are often negotiated. Write it into the purchase agreement so nobody argues at the dock.',
      },
      {
        q: 'Should I do a sea trial if I am getting a marine survey?',
        a: 'Yes. Most surveyors want to see the boat run, and some problems only show up under load. Doing both on the same day saves time and a second trip.',
      },
      {
        q: 'Can I get my deposit back if the boat fails the sea trial?',
        a: 'Usually, if your agreement makes the deal subject to a satisfactory sea trial and you reject the boat in writing before the deadline. That is why the sea trial belongs in the written offer, and why the deposit should sit in escrow rather than with the seller.',
      },
      {
        q: 'What if the seller won’t allow a sea trial?',
        a: 'For a boat that is in the water and runs, that is a reason to slow down. If the boat can’t be launched, for example in winter, you can make the deal subject to a sea trial by a later date, or price in the risk of buying it untested.',
      },
    ],
    cta: 'bc',
    related: [
      { slug: 'marine-survey-what-it-covers', title: 'What a marine survey covers' },
      { slug: 'boat-offer-contingencies', title: 'What conditions to put in a boat offer' },
      { slug: 'boat-survey-came-back-bad', title: 'The survey came back bad. Now what?' },
    ],
    links: [
      { name: 'My Boat Inspector', url: 'https://myboatinspector.com', note: 'guided inspection and sea trial walkthrough with a written report' },
    ],
  },

  // ──────────────────────────────────────────────────────────── engine survey
  {
    slug: 'boat-engine-survey',
    title: 'Boat Engine Survey: Do You Need One Before You Buy?',
    h1: 'Boat Engine Survey:',
    h1Accent: 'Do You Need One Before You Buy?',
    description:
      'Most marine surveys only take a quick look at the engines. When a used boat needs a separate engine survey, what the mechanic checks (compression, oil analysis, computer data), what it costs, and how to write it into your offer.',
    dateModified: '2026-12-11',
    intro:
      'Most buyers assume the marine survey covers the engines. It mostly doesn’t. A general surveyor looks at the hull, the structure, the systems and the safety gear, and will watch the engines run, but almost every survey report says in writing that it is not a mechanical inspection. On a lot of boats the engines are the most expensive thing aboard, so it pays to know when to bring in an engine specialist and how to fit that into the deal.',
    sections: [
      {
        h: 'The short answer',
        paras: [
          'If the engines are a big share of what you are paying, get an engine survey from a mechanic trained on that make, on the same day as the marine survey and sea trial. Write it into your offer as a condition, with a deadline, before any deposit leaves your hands. On a small boat with a newer outboard, a dealer computer check and a compression test may be all you need. On diesel inboards, twin engines, older engines or anything with a generator, a full engine survey is cheap insurance.',
        ],
      },
      {
        h: 'Why the marine survey isn’t enough',
        paras: [
          'A good marine surveyor will note engine make, model, serial numbers and hours, watch for smoke, leaks and overheating, and check that the boat reaches its rated RPM on the sea trial. What most won’t do is pull injectors, test compression, read the engine computer or send fluids to a lab. They aren’t being lazy. It is outside their training, and their report will say so. BoatUS puts it plainly: most general surveyors are not qualified to run in-depth diagnostic testing on engines.',
          'That gap matters because engine problems are the ones you can’t see on a walk-through. A boat can start, idle and look clean in the engine room and still have worn rings, a history of overheating or water in the oil.',
        ],
      },
      {
        h: 'When you should get a separate engine survey',
        list: [
          'Diesel inboards of any size, and especially twin diesels. Replacing or rebuilding one is a major bill.',
          'Gas inboards and sterndrives with unknown or high hours, or no service records.',
          'Older outboards, or big outboards on a twin or triple setup, where a repower would cost a large share of the boat’s value.',
          'Boats with a generator, pod drives, joystick systems or other complex machinery.',
          'Any boat where the seller can’t tell you when the engines were last serviced, or the hours don’t match the age.',
          'Anything you are borrowing money for. Your lender and insurer may ask for the marine survey; the engine survey protects you.',
        ],
        paras: [
          'Where you can often skip it: a small boat with one newer outboard that comes with dealer service records. Even then, a dealer computer printout and a compression test are worth the small cost.',
        ],
      },
      {
        h: 'What an engine survey usually includes',
        list: [
          'A cold start. Ask the seller not to run the engines for a day before the survey. A warm engine hides hard starting and smoke.',
          'A compression test on each cylinder. The readings should be close to each other and within the maker’s range. One low cylinder is a question to answer before you sign off.',
          'A computer download on modern electronic engines. On many newer outboards and diesels, the dealer software can show total hours, how many of those hours were spent at each RPM range, stored fault codes and alarms such as overheating. An engine that spent a lot of time at wide-open throttle tells a different story from one that cruised.',
          'Fluid samples: engine oil, and often transmission fluid and coolant, sent to a lab. Results show metals from wear, fuel or coolant in the oil, and other warning signs. One sample is a snapshot; past results from the seller make it far more useful.',
          'A run under load on the sea trial, watching temperatures, oil pressure, exhaust smoke and whether each engine reaches its rated RPM.',
          'A look at mounts, hoses, belts, exhaust, cooling, raw-water pump and signs of past repairs or leaks.',
        ],
      },
      {
        h: 'What it costs and who pays',
        paras: [
          'Prices vary by region, engine type and size. As one recent reference point, BoatUS magazine said in early 2026 to expect about $500 per engine for an engine survey, with an outboard taking about half the time. Lab fees for oil analysis are small by comparison. Get a quote from the mechanic before you book.',
          'In a private sale, the buyer normally pays for the engine survey, the same as the marine survey, because it is the buyer’s inspection. The seller’s job is to make the boat available, have it ready to run and let the mechanic do the testing. Agree in writing who pays for fuel, the haul-out and any captain for the sea trial.',
          'One practical tip: book the engine mechanic for the same day as the marine survey and sea trial. You pay for one haul-out and one trip instead of two, and the surveyor and mechanic can compare notes.',
        ],
      },
      {
        h: 'How to write it into your offer',
        ordered: true,
        list: [
          'Make the offer subject to a marine survey, a sea trial and an engine survey, all to your satisfaction.',
          'Set an inspection deadline that leaves time for lab results. Oil analysis can take a few days, and survey reports often take several days to arrive.',
          'Hold the deposit in escrow, not with the seller, so it comes back to you if you reject the boat within the deadline.',
          'Say what happens next: by the deadline, you accept the boat, ask for repairs or a lower price, or reject it in writing and get your deposit back.',
          'Ask the seller for engine service records and any past oil analysis results before the survey. They help the mechanic and cost nothing.',
        ],
      },
      {
        h: 'What to do with the results',
        paras: [
          'A clean engine survey is your green light. If it finds problems, get a written repair estimate from a shop, not a guess. Then you have three honest choices: ask the seller to fix it before closing, ask for the repair cost off the price, or walk away inside your deadline. Small findings on an older boat are normal; a low cylinder, metal in the oil or a history of overheating are worth taking seriously.',
          'The report belongs to you because you paid for it. You don’t have to give it to the seller, though sharing the relevant page often makes a price conversation easier.',
        ],
      },
      {
        h: 'It depends',
        paras: [
          'There is no law requiring an engine survey in a private boat sale, and no state sets what one must include. Lenders and insurers each have their own rules about surveys, and some only ask for the marine survey. The right level of checking depends on the boat, the engines and how much you are paying. When in doubt, ask the mechanic what they would check if they were buying it.',
        ],
      },
      {
        h: 'The tools for this step',
        list: [
          'Walk the boat and the sea trial yourself first, before you pay for surveys, with My Boat Inspector. You can also upload a survey or an oil analysis report and get it explained in plain words.',
          'Put the survey and engine conditions, deadlines and escrowed deposit into a written offer with BoatClosers ($249 flat).',
        ],
      },
    ],
    faq: [
      {
        q: 'Does a marine survey include the engines?',
        a: 'Only at a basic level. A general marine surveyor will watch the engines run, note hours and look for obvious problems, but most survey reports say they are not a mechanical inspection. For a detailed check you need an engine mechanic.',
      },
      {
        q: 'How much does a boat engine survey cost?',
        a: 'It depends on the engine type, size and your area. BoatUS magazine suggested about $500 per engine in early 2026, with outboards usually quicker and cheaper. Ask the mechanic for a quote first.',
      },
      {
        q: 'Who pays for the engine survey, the buyer or the seller?',
        a: 'In a private sale the buyer usually pays, because it is the buyer’s inspection. The seller makes the boat available and ready to run. Agree who pays for fuel and haul-out in writing.',
      },
      {
        q: 'Is oil analysis worth it when buying a boat?',
        a: 'Yes, on inboards and larger engines it is inexpensive and can show wear metals, fuel or coolant in the oil. One sample is a snapshot, so ask the seller for any past results to compare.',
      },
      {
        q: 'Can I do an engine survey on an outboard?',
        a: 'Yes. A dealer trained on that brand can run a compression test and, on most modern electronic outboards, read the engine computer for hours, RPM history and fault codes.',
      },
    ],
    cta: 'bc',
    related: [
      { slug: 'marine-survey-what-it-covers', title: 'What a marine survey covers' },
      { slug: 'boat-offer-contingencies', title: 'What conditions to put in a boat offer' },
      { slug: 'boat-survey-came-back-bad', title: 'The survey came back bad. Now what?' },
    ],
    sources: [
      {
        name: 'BoatUS Magazine: The Boat Survey (2026)',
        url: 'https://boatus.geico.com/expert-advice/expert-advice-archive/2026/january/the-boat-survey/',
      },
    ],
  },
  // ──────────────────────────────────────────── boat loan, private seller
  {
    slug: 'finance-a-boat-from-a-private-seller',
    title: 'How to Finance a Boat From a Private Seller',
    h1: 'How to Finance a Boat',
    h1Accent: 'From a Private Seller',
    description:
      'Yes, you can get a boat loan for a private sale. What the lender will ask for, how to protect your deposit if the loan falls through, who gets the check, and what to do if the seller still owes money.',
    dateModified: '2026-12-17',
    intro:
      'You found the boat, the seller is a regular person and not a dealer, and you don’t have the whole price sitting in cash. That is a normal deal. The difference is that a dealer’s finance office usually chases the paperwork, and in a private sale nobody does that unless you do. Here is how to line up the loan, the paperwork and the closing so they all land on the same day.',
    sections: [
      {
        h: 'The short answer',
        paras: [
          'Yes, many banks, credit unions and marine lenders will finance a boat bought from a private seller, though some won’t, and some limit the boat’s age, length or loan size. Get pre-approved before you make an offer. Put a financing condition with a date in your written offer so your deposit comes back if the loan is declined. Then expect the lender to want a signed purchase agreement, proof the seller owns the boat, insurance, and often a marine survey before it releases any money.',
        ],
      },
      {
        h: 'Ask the lender these questions first',
        paras: [
          'Lender rules vary more than most buyers expect. Five minutes on the phone can save you paying for a survey on a boat they were never going to finance.',
        ],
        list: [
          'Do you finance private-party sales, and is the rate or down payment different from a dealer purchase?',
          'Do you have limits on the boat’s age, length, engine hours or minimum loan amount?',
          'Will you need a marine survey, and how recent must it be?',
          'What insurance do you need, and what is the highest deductible you allow?',
          'Does the boat have to be Coast Guard documented, or is a state title fine?',
          'How do you pay: a check to the seller, a wire, or money sent to escrow? What if the seller still has a loan?',
          'How long is my approval good for?',
        ],
      },
      {
        h: 'What the lender will usually want',
        list: [
          'A purchase agreement signed by both of you, with the price, the hull identification number (HIN) and a closing date.',
          'A copy of the title, front and back, or the Coast Guard documentation details. The name should match the seller’s ID.',
          'The boat, motor and trailer details. If there is a trailer, ask whether the loan covers it, because it often has its own title.',
          'A marine survey, often on older or larger boats. Tower Federal Credit Union’s checklist, for example, asks for a survey no more than six months old on boats 28 feet and longer, and on smaller boats that are 20 years or older.',
          'Proof of insurance naming the lender as loss payee, which means the lender is paid first if the boat is destroyed.',
        ],
      },
      {
        h: 'The order that keeps you out of trouble',
        ordered: true,
        list: [
          'Get pre-approved, and know your real number: price, plus down payment, sales tax, registration, survey, haul-out and insurance.',
          'Run the HIN and check for liens before you spend money on the boat.',
          'Make a written offer that depends on financing, survey, sea trial, insurance and clear title. Give each one a date.',
          'Put the deposit in escrow, not in the seller’s pocket.',
          'Send the signed agreement and title copies to the lender the same day.',
          'Book the survey and get an insurance quote in the same week. An older boat or a first-time owner can be hard to cover, and lenders usually won’t pay out without insurance.',
          'Send the lender the survey and the insurance binder, and get the final approval in writing before your financing deadline passes.',
          'Close: sign the loan papers, the money goes out, the seller signs the title over, and the lender’s lien gets recorded.',
        ],
        paras: [
          'For timing, the boat finance site Boatzon suggests planning on two to four weeks from accepted offer to funding.',
        ],
      },
      {
        h: 'Pre-approved is not approved',
        paras: [
          'A pre-approval says the lender likes you. It hasn’t looked at the boat yet. The loan can still fall apart if the survey value comes in under the price, the title has a problem or you can’t get insurance.',
          'That is why the financing condition matters. Spell out the loan amount you need and the date you will know by, and say that the deposit comes back if you are declined and tell the seller in writing by that date. If the lender is running late, ask for an extension in writing before the deadline, not after.',
          'If the survey value comes in low, you have the same choices as with any survey surprise: ask for a lower price, put more money down, or walk away inside your deadline.',
        ],
      },
      {
        h: 'Who gets the money',
        paras: [
          'It depends on the lender. Some make a check out to the seller, some wire the money, and some will pay through escrow. Ask early and tell the seller.',
          'If the seller still has a loan on the boat, tell your lender right away. The seller gets a written payoff letter, the seller’s lender is paid first, and the seller gets what is left. Don’t hand the seller the full amount and trust them to pay it off. Ask how long the old lender takes to release its lien, because your lender can’t be listed on a clean title until that happens.',
          'If the payoff is more than your price, the seller has to bring the difference before the deal can close.',
        ],
      },
      {
        h: 'State title or Coast Guard documented',
        paras: [
          'On smaller boats the lender’s lien normally goes on the state title, and some states also record it other ways. On bigger boats many marine lenders want the boat documented with the Coast Guard so they can record what is called a preferred mortgage. A boat has to measure at least five net tons to be documented, and most boats over about 25 feet do. If yours needs it, ask who files the paperwork and what it costs.',
          'After closing, find out who is responsible for recording the lien and getting the new title. In a private sale that job may be yours, and the lender will set a deadline.',
        ],
      },
      {
        h: 'If you’re the seller',
        paras: [
          'A buyer with a loan is a perfectly good buyer. Ask to see the pre-approval, agree on a firm financing date, and have your title, ID and any payoff letter ready, because those are what hold things up. Don’t sign over the title or hand over the keys until the money is confirmed by your own bank. If you are handed a cashier’s check, call the issuing bank on a number you looked up yourself.',
        ],
      },
      {
        h: 'What about a personal loan?',
        paras: [
          'On a less expensive boat, some buyers use an unsecured personal loan. The boat isn’t collateral, so there is usually no lender survey and no lien on the title. The trade is often a higher rate, a shorter term and a smaller limit. And if the bank doesn’t ask for a survey, that doesn’t mean you should skip one.',
        ],
      },
      {
        h: 'The tools for this step',
        list: [
          'Start with the free HIN check and the free lien check at boatclosers.com, before you apply with that boat.',
          'BoatClosers ($249 flat) lets you write the offer with a financing deadline, sign the purchase agreement and keep the deposit, deadlines and closing papers in one deal room. BoatClosers doesn’t make loans and never holds your money.',
        ],
      },
    ],
    faq: [
      {
        q: 'Can you get a boat loan for a private sale?',
        a: 'Yes. Many banks, credit unions and marine lenders finance boats bought from private sellers. Some don’t, and others limit the boat’s age, length or loan size, so ask before you make an offer.',
      },
      {
        q: 'Do I need a survey to finance a used boat?',
        a: 'Often, especially on older or larger boats. Each lender sets its own rule, and some want a recent one. Your insurance company may ask for a survey as well, so check with both before you book it.',
      },
      {
        q: 'Do I get my deposit back if my boat loan is denied?',
        a: 'It depends on what you signed. If your offer has a financing condition and you give written notice before the deadline, the deposit should come back. Without that condition, the seller may have a claim to it.',
      },
      {
        q: 'Does the bank pay me or the seller?',
        a: 'With a loan secured by the boat, the money usually goes to the seller, to the seller’s lender if there is a payoff, or through escrow. With a personal loan, it usually goes to you and you pay the seller.',
      },
      {
        q: 'How much down payment do I need for a used boat?',
        a: 'LendingTree puts it at roughly 10% to 20%, but it varies with the lender, your credit and the boat.',
      },
    ],
    cta: 'bc',
    related: [
      { slug: 'boat-offer-contingencies', title: 'What conditions to put in a boat offer' },
      { slug: 'buy-a-boat-with-a-loan-on-it', title: 'Buying a boat with a lien on it' },
      { slug: 'boat-purchase-agreement', title: 'Boat purchase agreement: what it must include' },
    ],
    sources: [
      {
        name: 'Tower Federal Credit Union: Boat Loan Document Checklist',
        url: 'https://www.towerfcu.org/getmedia/a31ffac9-68c3-4bd4-8987-f3c4af424eff/Boat_Loan_Document_Checklist.pdf',
      },
    ],
  },
  {
    slug: 'does-a-boat-bill-of-sale-need-to-be-notarized',
    title: 'Does a Boat Bill of Sale Need to Be Notarized?',
    h1: 'Does a Boat Bill of Sale',
    h1Accent: 'Need to Be Notarized?',
    description:
      'Whether a boat bill of sale or title has to be notarized depends on your state and on whether the boat is Coast Guard documented. Which states ask for it, when to notarize anyway, and how to do it at closing.',
    dateModified: '2026-12-19',
    intro:
      'You have agreed on a price, the cash or the wire is lined up, and somebody asks: does this bill of sale need a notary? It is a fair question, because the wrong answer can mean a second trip to the notary, or a buyer standing at the registration counter with paperwork the agency won’t take. Here is how it really works.',
    sections: [
      {
        h: 'The short answer',
        paras: [
          'Most states don’t require a notary on a boat bill of sale, but some do, and the agency that registers the boat is the one that decides. North Carolina wants the seller’s signature notarized. Louisiana and Hawaii want a notarized bill of sale. Georgia says it isn’t needed. And if the boat is Coast Guard documented, the seller’s signature on the federal bill of sale has to be acknowledged, which in practice means in front of a notary.',
          'When in doubt, notarize. It costs a few dollars, takes ten minutes, and no agency will turn away a bill of sale because it was notarized.',
        ],
      },
      {
        h: 'What a notary actually does (and doesn’t do)',
        paras: [
          'A notary checks the signer’s photo ID and watches them sign. That’s it. The notary is confirming who signed, not that the seller owns the boat, that there is no loan on it, or that the price is fair.',
          'That is still worth something in a private sale. A notarized signature is very hard for a seller to deny later, and it makes it much harder for someone to sell a boat that isn’t theirs using a borrowed name. But it doesn’t replace a HIN check, a lien check, or comparing the seller’s ID to the name on the title.',
        ],
      },
      {
        h: 'It depends on the state: a few examples',
        paras: [
          'Each state sets its own rule, and the rule can be on the title, the bill of sale, the application, or more than one of them. A few examples from the agencies themselves:',
        ],
        list: [
          'North Carolina: the seller’s signature must be notarized, on the title for a titled boat or on the bill of sale for an untitled one.',
          'Louisiana: the Department of Wildlife and Fisheries requires an original notarized bill of sale for a transfer.',
          'Hawaii: the state boating division requires a notarized bill of sale to transfer a vessel registration.',
          'Kentucky: the county clerk wants the boat title application signed and notarized.',
          'Georgia: the bill of sale doesn’t have to be witnessed or notarized, though a notarized one is accepted.',
          'South Carolina: original titles don’t have to be notarized. A notarized bill of sale comes into play only when the title has been lost or altered.',
        ],
      },
      {
        h: 'Documented boats are their own case',
        paras: [
          'If the boat is documented with the Coast Guard instead of (or as well as) titled by a state, the federal rules apply. The seller signs a bill of sale, usually Coast Guard Form CG-1340, and the National Vessel Documentation Center requires every instrument it records to contain an acknowledgment. In plain terms: the seller signs in front of a notary. Every owner listed on the documentation has to sign.',
          'This is the one that catches people out of state, because a buyer from a state with no notary rule assumes the same is true for the documented boat. It isn’t. Get it acknowledged at the closing table, not after the seller has left town.',
        ],
      },
      {
        h: 'When to notarize even if your state doesn’t ask',
        list: [
          'The boat is coming from a state that doesn’t title boats. A bill of sale is then most of your proof of ownership, and some agencies, Florida tax collectors among them, want it notarized in that situation.',
          'You are buying or selling across state lines. You don’t always know what the buyer’s home state will ask for, so notarize and save a second round of signatures.',
          'The title is lost, damaged, or being replaced. Lost-title paperwork in many states runs on a notarized bill of sale or affidavit.',
          'There are two owners, or the seller is signing for an estate or a company. A notary confirms each person who signs.',
          'You aren’t meeting in person. If the buyer and seller sign in different places, a notarized signature is the best protection either side gets.',
        ],
      },
      {
        h: 'How to do it at closing',
        ordered: true,
        list: [
          'Check your state agency’s page (or the buyer’s state, if they are taking the boat home) for the title, the bill of sale and the application.',
          'Fill in everything before the notary: names exactly as they appear on the title, the HIN, the registration or documentation number, the price and the date.',
          'Don’t sign ahead of time. If a notary is needed, the seller signs in front of the notary, with photo ID.',
          'Bring every owner whose name is on the title or documentation, or a power of attorney the agency accepts.',
          'Confirm the money first. The seller signs and hands over the title once the funds are in their account, not before.',
          'Make copies of everything signed, then the buyer files with the agency inside the state’s deadline.',
        ],
        paras: [
          'Most banks have a notary for their customers, and many UPS Stores and shipping stores offer one too. Plenty of states now also allow online notarization by video. If you want to use one, ask the agency that will receive the paper whether it accepts it before you book it.',
        ],
      },
      {
        h: 'Common mistakes',
        list: [
          'Signing the title or bill of sale at home and bringing it to the notary already signed. Most notaries will make you sign again in front of them, and some forms are ruined by a second signature.',
          'Cross-outs or white-out on the title. Many states treat an altered title as void, and a notary stamp doesn’t fix that.',
          'Names that don’t match. “Bob Smith” on the bill of sale and “Robert J. Smith” on the title is the kind of thing that sends a buyer back to find the seller.',
          'Forgetting the trailer. In many states the trailer has its own title and its own rules, so check those separately.',
        ],
      },
      {
        h: 'The tools for this step',
        list: [
          'Start with the free HIN check and lien check at boatclosers.com before anyone signs anything.',
          'For a smaller, straightforward purchase, My Boat Closing ($29.99) gives the buyer their state’s bill of sale where the state publishes one, adds a notary section where it is needed, and walks both of you through signing the title.',
          'For a bigger deal, a deposit or a documented boat, BoatClosers ($249 flat) keeps the offer, deposit, deadlines and closing papers in one deal room and flags the documents that must be signed in front of a notary. BoatClosers doesn’t verify notarization and never holds your money.',
        ],
      },
      { h: 'A note on legal advice', paras: [NOT_LEGAL] },
    ],
    faq: [
      {
        q: 'Does a boat bill of sale have to be notarized?',
        a: 'Only in some states. North Carolina, Louisiana and Hawaii require a notary on the transfer paperwork, while Georgia and many others don’t. A Coast Guard documented boat always needs the seller’s signature acknowledged, which in practice means notarized.',
      },
      {
        q: 'Does a boat title need to be notarized when I sign it over?',
        a: 'It depends on the state. Some require the seller’s signature on the title to be notarized and many don’t. Check the titling agency’s page before closing, and don’t sign until you know.',
      },
      {
        q: 'Is a bill of sale legal if it isn’t notarized?',
        a: 'Usually yes. A signed, dated bill of sale with the names, the HIN and the price is valid between buyer and seller in most states. Notarization matters when the agency registering the boat requires it, and as extra proof if anything is ever disputed.',
      },
      {
        q: 'Can a boat bill of sale be notarized online?',
        a: 'Many states allow online notarization by video. Whether the agency that registers the boat will accept it is a separate question, so ask that office before you use one.',
      },
      {
        q: 'Who has to sign in front of the notary, the buyer or the seller?',
        a: 'Usually the seller, since the seller is the one giving up ownership. Some states and forms also ask for the buyer’s signature, and every owner named on the title or documentation has to sign.',
      },
    ],
    cta: 'both',
    related: [
      { slug: 'boat-bill-of-sale', title: 'Boat bill of sale: what it must include' },
      { slug: 'how-to-sign-over-a-boat-title', title: 'How to sign over a boat title' },
      { slug: 'coast-guard-documented-boat-transfer', title: 'Transferring a Coast Guard documented boat' },
    ],
    sources: [
      { name: 'NC Wildlife Resources Commission, Registration and Titling', url: 'https://www.ncwildlife.gov/boating/registration-and-titling' },
      { name: 'LDWF, Bill of Sale of Boat/Motor', url: 'https://www.wlf.louisiana.gov/assets/Boating/Files/Title-and-Register-Your-Boat/bill_of_sale_of_boat-motor.pdf' },
      { name: 'Georgia DNR Wildlife Resources, Register/Renew a Boat', url: 'https://georgiawildlife.com/boating/registration' },
      { name: 'McCracken County Clerk (Kentucky), Kentucky Boat Transfer', url: 'https://mccrackencountyclerk.ky.gov/motor/boats-kentucky-boat-transfer/' },
      { name: 'SCDNR, Titling and Registration FAQ', url: 'https://dnr.sc.gov/boating/Titling_and_Registration/Frequently_Asked_Questions.html' },
      { name: '46 CFR 67.207, Requirement for date and acknowledgment (documented vessels)', url: 'https://www.law.cornell.edu/cfr/text/46/67.207' },
      { name: '46 CFR 67.220, Bills of sale for documented vessels', url: 'https://www.law.cornell.edu/cfr/text/46/67.220' },
    ],
  },
  {
    slug: 'sell-a-boat-on-payments',
    title: 'Selling a Boat on Payments: How Owner Financing Works',
    h1: 'Selling a Boat on Payments:',
    h1Accent: 'How Owner Financing Works',
    description:
      'Thinking about letting a buyer pay for your boat over time? The papers you need, how to get your lien on the title, what to charge, insurance, and what happens if the buyer stops paying. Buyers, there is a section for you too.',
    dateModified: '2026-12-21',
    intro:
      'The buyer loves the boat, but the bank said no, or the boat is too old for a lender to touch. So they ask: “Would you take half now and the rest over a year?” It can be a good way to sell a boat. It also makes you the bank, so do the things a bank does before you hand over the keys.',
    sections: [
      {
        h: 'The short answer',
        paras: [
          'Yes, you can sell a boat on payments. Do it with four things in place: a real down payment, a signed promissory note, a signed security agreement that makes the boat the collateral, and your lien recorded with the state or, for a documented boat, with the Coast Guard. Have the buyer insure the boat with you named on the policy.',
          'If any of that sounds like more than you want to take on, ask the buyer to get their own loan. You get paid in full at closing and never have to chase a payment.',
        ],
      },
      {
        h: 'When it makes sense, and when it doesn’t',
        paras: [
          'Owner financing fits a boat that is hard to get a loan on, a buyer with steady income and a solid down payment, and a seller who doesn’t need all the money today.',
          'Say no if you still owe money on the boat. Your lender has first claim to it, and most loan agreements don’t let you sell without paying them off. Say no if the buyer has no down payment, wants to skip the paperwork, or plans to take the boat somewhere you couldn’t easily get it back from.',
        ],
      },
      {
        h: 'The papers you need',
        list: [
          'Purchase agreement: the price, the down payment and that the seller is financing the rest.',
          'Promissory note: the buyer’s written promise to pay. It covers the amount, interest rate, due dates, late terms and what counts as a default.',
          'Security agreement: this ties the debt to the boat. Without it you have a promise to pay, but no claim on the boat itself.',
          'Bill of sale and title: signed over like any other sale, with you listed as the lienholder on the new title.',
          'If a company is buying, a personal guarantee, so a real person is on the hook too.',
        ],
        paras: [
          'Have a lawyer look over the note and the security agreement. States cap interest and set rules on taking property back.',
        ],
      },
      {
        h: 'Get your lien recorded (the step people skip)',
        paras: [
          'A signed security agreement counts between you and the buyer. Recording it is what warns everybody else. If you skip it, the buyer could sell the boat or borrow against it, and the next person may never know about you.',
        ],
      },
      {
        h: 'How to record it, by type of boat',
        list: [
          'State-titled boat: your lien goes on the title through the state’s titling agency. In Florida, you apply to have your name put on the title as the secured party. Texas Parks and Wildlife has a form for adding a lien to a boat title, and New York’s DMV takes a Notice of Lien that both the owner and the lienholder sign.',
          'Coast Guard documented boat: the lien is a preferred ship mortgage, filed with the National Vessel Documentation Center. It has to cover the whole boat, state the amount owed, give both parties’ names and addresses, and be signed and acknowledged, which in practice means in front of a notary.',
          'Boat in a state that doesn’t title it: ask a lawyer about a UCC-1, a public notice of your claim filed with the state.',
          'Trailer and outboard: these may have their own titles, so they may need their own liens.',
        ],
      },
      {
        h: 'How to set the terms',
        list: [
          'Down payment: ask for enough that walking away would hurt. It should also cover the value the boat could lose, plus the cost of getting it back.',
          'Length: keep it short. An older boat can lose value faster than a small payment pays it down.',
          'Interest: check your state’s limit first. Charging nothing isn’t as simple as it sounds, because the IRS can treat part of the payments as interest when the contract charges little or none. Interest you collect is taxable income, so ask your tax person.',
          'Payment method: automatic bank transfer, same day each month, with a shared record of the balance.',
        ],
      },
      {
        h: 'Closing day, step by step',
        ordered: true,
        list: [
          'Check the buyer the way a lender would: photo ID, proof of income, and a credit report they pull and share with you.',
          'Let the buyer do the survey and sea trial first.',
          'Ask the state titling agency what it needs to list a private person as lienholder.',
          'Get the buyer’s insurance in place before the boat moves, with proof that names you as loss payee, so you get paid if the boat is lost.',
          'Sign the purchase agreement, note, security agreement and bill of sale. Confirm the down payment with your own bank.',
          'File the title and lien paperwork together, in person if you can.',
          'Hand over the keys once the lien paperwork is filed, and keep copies of everything.',
        ],
      },
      {
        h: 'Should you just keep the title until it’s paid off?',
        paras: [
          'Plenty of people do this, and it causes trouble for both sides. If the boat stays in your name, you may still be the owner on record when somebody gets hurt on it. And the buyer is paying for a boat they can’t prove is theirs. Moving the title to the buyer with your lien on it is the cleaner way. Who holds the paper title during the loan depends on the state.',
        ],
      },
      {
        h: 'If the buyer stops paying',
        paras: [
          'Call first. A missed payment is often a bad month, and a short written extension beats a fight. If that doesn’t work, send a written notice that follows the terms of your note.',
          'After that, talk to a lawyer before you go get the boat. In general you can’t threaten anyone, break a lock or cause a scene, and there are rules about the notice you give and how you sell the boat afterward. On a documented boat, a court foreclosure is possible too, but one maritime attorney has put the typical legal cost well above $30,000.',
        ],
      },
      {
        h: 'If you’re the buyer',
        list: [
          'Run the HIN and check for liens before you pay anything. If the seller still has a loan, your payments might never reach their bank.',
          'Get the boat titled in your name with the seller as lienholder.',
          'Get a survey. No bank is going to insist on one, so you have to.',
          'Pay in a way that leaves a record.',
          'When you make the last payment, get a signed lien release and file it. You can’t cleanly sell the boat without it.',
        ],
      },
      {
        h: 'The tools for this step',
        list: [
          'Both sides can start with the free HIN check and the free lien check at boatclosers.com.',
          'BoatClosers ($249 flat) has a promissory note and a security agreement for seller financing, along with the purchase agreement, bill of sale and e-signing, all in one deal room. You fill in the loan terms. BoatClosers doesn’t check credit, collect the monthly payments, record your lien or hold your money.',
        ],
      },
      { h: 'A note on legal advice', paras: [NOT_LEGAL] },
    ],
    faq: [
      {
        q: 'Can I sell my boat and let the buyer make payments?',
        a: 'Yes. Use a down payment, a signed promissory note and a security agreement, and record your lien on the title or with the Coast Guard before you hand over the boat.',
      },
      {
        q: 'Can a private person be the lienholder on a boat title?',
        a: 'In many states, yes. You don’t have to be a bank. The form, the fee and any limits depend on the state, so call the titling agency before closing day.',
      },
      {
        q: 'Is a promissory note enough when I finance a boat?',
        a: 'No. The note is only the promise to pay. The security agreement makes the boat the collateral, and recording the lien is what protects you if the buyer sells the boat, borrows against it or goes bankrupt.',
      },
      {
        q: 'Do I have to charge interest on a boat I finance?',
        a: 'Nothing forces you to write interest into the deal, but the IRS may treat part of the payments as interest if you charge little or none. States also cap how much you can charge. Ask a tax professional before you pick a number.',
      },
      {
        q: 'Can I take the boat back if the buyer stops paying?',
        a: 'Usually, if you have a signed security agreement and follow your state’s rules on default, notice and repossession. Without that agreement you may have to sue for the money instead. Talk to a lawyer before you go get the boat.',
      },
    ],
    cta: 'bc',
    related: [
      { slug: 'finance-a-boat-from-a-private-seller', title: 'How to finance a boat from a private seller' },
      { slug: 'sell-a-boat-with-a-lien', title: 'Selling a boat you still owe money on' },
      { slug: 'boat-purchase-agreement', title: 'Boat purchase agreement: what it must include' },
    ],
    sources: [
      { name: 'Florida Statutes 328.12, Security interests in vessels', url: 'https://www.flsenate.gov/Laws/Statutes/2024/328.12' },
      { name: 'Texas Parks and Wildlife, Request to Release, Add or Correct a Lien (PWD 403)', url: 'https://tpwd.texas.gov/publications/pwdforms/media/pwd_0403_a0900_request_to_release_a_lien_add_new_lien_or_correct_lien.pdf' },
      { name: 'New York DMV, Add or Remove a Lienholder', url: 'https://dmv.ny.gov/titles/add-or-remove-a-lienholder' },
      { name: '46 U.S.C. 31321, Filing and recording vessel mortgages', url: 'https://www.govinfo.gov/link/uscode/46/31321' },
      { name: '46 U.S.C. 31322, Preferred mortgages', url: 'https://www.govinfo.gov/link/uscode/46/31322' },
      { name: 'IRS Publication 537, Installment Sales', url: 'https://irs.gov/publications/p537' },
      { name: 'The Log, Ask the Attorney: buyer is not making payments', url: 'https://www.thelog.com/ask-the-attorney/my-boat-s-buyer-is-not-making-payments-what-do-i-do-now' },
    ],
  },
  // ───────────────────────────────────────────────────────── getting the boat home
  {
    slug: 'transport-a-boat-after-buying-it',
    title: 'How to Get a Boat Home After You Buy It From a Private Seller',
    h1: 'You Bought the Boat.',
    h1Accent: 'Now How Do You Get It Home?',
    description:
      'Getting a boat home after a private sale: when the boat becomes yours, towing it yourself, hiring a transporter or delivery captain, insurance in transit, pickup paperwork and the shipping scams to avoid.',
    dateModified: '2026-12-23',
    intro:
      'The deal is done, the paperwork is signed, and now the boat is sitting in somebody else’s driveway or slip, sometimes a few states away. Moving it is where a lot of private sales get sloppy: nobody wrote down who is responsible for the boat until it leaves, the insurance isn’t switched over, or a “transport company” turns out to be a scam. Here is how to get it home cleanly.',
    sections: [
      {
        h: 'The short answer',
        paras: [
          'Put the pickup plan in the purchase agreement, have your insurance in force before the boat moves, and pay the transporter yourself, never through the seller or a “shipping agent” someone else picked. You (or a captain or carrier you hired and checked) take the boat. The seller only hands it to the person you named in writing.',
        ],
      },
      {
        h: 'First, settle when the boat becomes yours',
        paras: [
          'The most common fight after a private sale is about a boat that got damaged between closing and pickup. Who pays depends on what you agreed, and on your state’s rules if you agreed nothing. Don’t leave it to chance. Write it into the purchase agreement:',
        ],
        list: [
          'The closing date, and the date the boat must be picked up by.',
          'Who is responsible for the boat until pickup, and whether the seller’s insurance stays on it until then.',
          'Whether the seller can charge storage, slip or yard fees if pickup runs late.',
          'That the boat will be delivered in the same condition it was in at survey and sea trial, with the gear, trailer and electronics listed in the agreement.',
          'Who the seller may release the boat to: you, or a named transporter or captain.',
        ],
      },
      {
        h: 'Your four ways home',
        list: [
          'Tow it yourself. Fine for most trailer boats, pontoons and jet skis, if your truck and the trailer are up to it.',
          'Hire a boat transporter. A trucking company hauls it on their own hydraulic trailer. This is the normal choice for bigger boats and long distances.',
          'Hire a delivery captain. The boat goes home on its own bottom, by water. Common for cruisers, trawlers, sailboats and yachts along the coast or the waterways.',
          'Ship it on a yacht transport ship. For large yachts going overseas or coast to coast. Rare in private sales, and handled by specialist companies.',
        ],
      },
      {
        h: 'Towing it yourself',
        list: [
          'Check that the trailer was in the deal and that you have the paperwork for it. Many states title or register trailers separately from the boat.',
          'Check the trailer’s weight rating against the boat, motor, fuel and gear, and your vehicle’s towing capacity against all of it.',
          'Look at the tires (including their age), wheel bearings, lights, brakes if it has them, safety chains and the winch strap before you leave the seller’s place.',
          'Strap the boat down at the bow and the stern, tilt up and secure the motor, and take off anything that can blow away: covers, cushions, loose canvas.',
          'Carry the signed title, the bill of sale and your ID. Whether you can tow or use the boat on that paperwork before your own registration arrives depends on your state, so ask your state’s titling agency before pickup day.',
        ],
      },
      {
        h: 'Hiring a boat transporter',
        ordered: true,
        list: [
          'Get several written quotes. Price depends on distance, the boat’s size and weight, and whether it is oversize.',
          'Check the company. A for-hire carrier crossing state lines should have a USDOT number, and usually MC operating authority, that you can look up for free on the FMCSA SAFER website. Make sure the name matches the company you are paying.',
          'Ask for a certificate of insurance that covers cargo, with a limit at least as high as what you paid for the boat. Ask your own boat insurer whether your policy covers the boat on a truck, too.',
          'Expect extra time and cost if the boat is wider than 8 feet 6 inches. That is the normal legal width on highways, and wider loads need state permits and sometimes escort cars.',
          'Follow the transporter’s prep list: usually secure or remove loose gear, canvas and antennas, disconnect batteries and drain water.',
          'At pickup, walk around the boat with the driver, take dated photos, and make sure the condition is written on the bill of lading before anyone signs it.',
        ],
      },
      {
        h: 'Hiring a delivery captain',
        list: [
          'Use a captain with a current Coast Guard credential and real experience on boats like yours. Ask for references.',
          'Call your insurer before the trip. Many policies have rules about who may run the boat, where and when, and some need the captain named or approved.',
          'Agree in writing on the day rate, fuel, dockage, food, travel home and what happens on weather days.',
          'Have a mechanic check the engines and systems before a long run. A survey is not a mechanical inspection, and a delivery puts more hours on the motors than most sea trials.',
        ],
      },
      {
        h: 'Paying for it, and the scam to watch for',
        paras: [
          'The buyer books and pays the transporter directly. Be wary of any deal where the other side insists on their own shipping company, or a “buyer’s agent” offers to handle transport out of the sale money. That is the shape of the classic overpayment scam, where a seller is asked to send the extra from a fake check to a shipper.',
          'Sellers: release the boat only after your money has fully cleared, and only to the person or company named in the buyer’s written pickup authorization. Check the driver’s ID and the company name on the truck against it.',
        ],
      },
      {
        h: 'Escrow and delivery',
        paras: [
          'If you close through Escrow.com, the money can stay in escrow until the boat is delivered and you accept it, which is the safest setup when you are buying from far away. The seller is paid once you confirm the boat arrived as described. If you are using an attorney, title company or another holder, agree on the release terms before money moves.',
        ],
      },
      {
        h: 'When it arrives',
        list: [
          'Inspect it before the truck or captain leaves. Compare it with your survey and the photos from pickup.',
          'Note any new damage on the bill of lading or delivery paperwork, take photos, and report it to the carrier and your insurer right away.',
          'Sign a delivery receipt so both sides have a dated record of the handover.',
          'Title and register the boat in your state within its deadline, and pay any sales or use tax due there.',
        ],
      },
      {
        h: 'The tools for this step',
        list: [
          'Before you buy, run the free HIN check and the free lien check at boatclosers.com.',
          'BoatClosers ($249 flat per deal) keeps the purchase agreement, deposit and escrow steps, closing documents (including a delivery receipt) and e-signing in one deal room shared by buyer and seller. It doesn’t book transport, hire captains or hold money.',
        ],
      },
      { h: 'A note on legal advice', paras: [NOT_LEGAL] },
    ],
    faq: [
      {
        q: 'Who pays to transport a boat after a private sale?',
        a: 'Usually the buyer, unless the purchase agreement says otherwise. Whoever pays, the buyer should pick and book the carrier, so the seller isn’t handing the boat to a stranger and the buyer isn’t trusting the seller’s choice.',
      },
      {
        q: 'Can the boat stay at the seller’s place after closing?',
        a: 'Yes, if you both agree. Write down the pickup deadline, any storage or slip fees, and who is responsible and insured for the boat until it leaves.',
      },
      {
        q: 'Is my boat insured while it’s on a transport truck?',
        a: 'Maybe. The carrier’s cargo insurance should cover it, but limits and exclusions vary. Ask the carrier for a certificate of insurance and ask your own insurer whether your policy covers the boat in transit.',
      },
      {
        q: 'Do I need to register the boat before I tow it home?',
        a: 'It depends on your state. Some let you move or use a newly bought boat for a short time with the bill of sale and signed title; others want it registered first. Check with your state’s titling agency before pickup day.',
      },
    ],
    cta: 'bc',
    related: [
      { slug: 'buy-a-boat-out-of-state', title: 'How to buy a boat out of state' },
      { slug: 'boat-insurance-before-closing', title: 'Getting boat insurance before closing' },
      { slug: 'boat-buyer-overpayment-scam', title: 'The boat buyer overpayment scam' },
    ],
    sources: [
      { name: 'FMCSA SAFER, Company Snapshot (look up a carrier’s USDOT number)', url: 'https://safer.fmcsa.dot.gov/CompanySnapshot.aspx' },
      { name: '23 CFR 658.15, Vehicle width limits on national highways', url: 'https://www.ecfr.gov/current/title-23/chapter-I/subchapter-G/part-658/section-658.15' },
    ],
  },
  // ─────────────────────────────────────────────────────────────── boat history report
  {
    slug: 'boat-history-report',
    title: 'Boat History Report: How to Check a Used Boat’s History by HIN',
    h1: 'Checking a Used Boat’s',
    h1Accent: 'History by HIN',
    description:
      'How to check a used boat’s history before you buy: decode the HIN, check recalls and Coast Guard records, run a paid history report, find liens, and what to do when something turns up.',
    dateModified: '2026-12-27',
    intro:
      'You found the boat, the price is close, and before any money moves you want to know where this hull has been. Has it been stolen, sunk, totaled by an insurer, or recalled? Is there still a loan on it? No single database answers all of that for boats, the way a car history report does for cars. But a few checks, most of them free, get you most of the way in an evening.',
    sections: [
      {
        h: 'The short answer',
        paras: [
          'Start with the HIN, the 12-character hull identification number on the transom. Match it to the title and registration, decode it for free to confirm the builder and year, check for safety recalls and Coast Guard records, then run a paid boat history report for theft, salvage and insurance total-loss records. Liens are a separate check with the state, or with the Coast Guard for a documented boat. Do all of it before your deposit leaves your hands.',
        ],
      },
      {
        h: 'Step 1: Match the HIN in three places',
        paras: [
          'Every check below is only as good as the number you type in. On boats built since August 1984 the HIN is molded or fastened on the starboard side of the transom, near the top, and there is usually a second, hidden HIN somewhere inside the hull. Look at it yourself. Don’t take the number from the listing or the seller’s text message.',
        ],
        list: [
          'The HIN on the transom, the title and the registration should match character for character.',
          'Look for signs the number was ground off, filled, re-gelcoated or covered with a plate or sticker.',
          'Outboards have their own serial numbers on the motor. Write them down and check them against the paperwork too, since motors are stolen more often than hulls.',
        ],
      },
      {
        h: 'Step 2: Decode it and check recalls (free)',
        paras: [
          'Decoding the HIN tells you who built the boat and when. That alone catches a lot: a “2019” boat whose HIN says 2009, or a builder code that doesn’t match the brand in the ad. Our free HIN check decodes the number, shows whether the builder is still in business, lists safety recalls on file for that builder, and shows Coast Guard documentation and boarding records when there are any.',
          'A recall listed for the builder doesn’t mean this exact boat is affected. Check the model and year against the recall notice, and ask the seller whether the work was done.',
        ],
      },
      {
        h: 'Step 3: Check Coast Guard records if the boat is documented',
        paras: [
          'Larger boats are often documented with the Coast Guard instead of, or as well as, titled by a state. If the seller says the boat is documented, look it up by name or official number in the Coast Guard’s free PSIX vessel search, and confirm the owner and hailing port match what you were told.',
          'For a documented boat, the Abstract of Title from the National Vessel Documentation Center is the real history: it lists past owners and any recorded preferred ship mortgages. Order it early, because it isn’t instant.',
        ],
      },
      {
        h: 'Step 4: Run a paid boat history report',
        paras: [
          'Several companies sell boat history reports by HIN, usually for a modest fee. Depending on the company, they pull from records like reported thefts, insurance total losses and salvage, hurricane and flood damage, state registration and title data, and auction sales. Read each company’s own description of its sources before you buy, because they are not the same. Some reports only decode the HIN and list recalls, which you can get free.',
          'A clean report is good news, not a guarantee. These reports only show what someone reported. Plenty of damage gets fixed for cash and never reaches an insurer or a database.',
        ],
      },
      {
        h: 'What a history report can’t tell you',
        list: [
          'Liens. Loans are recorded with the state titling agency or, for documented boats, with the Coast Guard. Most history reports don’t cover them.',
          'Mechanic’s and marina liens. A yard owed for repairs or storage can have a claim that shows up in no database at all.',
          'Condition. Engine hours, soft decks, wet stringers and blistering only show up in a survey and a sea trial.',
          'Unreported damage. A grounding or sinking that was fixed privately leaves no record.',
          'Whether the seller has the right to sell. Only matching the seller’s ID to the name on the title answers that.',
        ],
      },
      {
        h: 'Step 5: Check for liens separately',
        paras: [
          'Ask the seller in writing whether there is any loan on the boat, motor or trailer. Then check for yourself: look for a lienholder on the title, ask the state titling agency (some states hold the title electronically until a loan is paid), and order the Abstract of Title for a documented boat. Our free lien check walks you through every place a lien can hide, including the ones no database shows. If there is a loan, it can still be a fine deal, as long as the lender is paid off at closing before the title changes hands.',
        ],
      },
      {
        h: 'If something turns up',
        paras: [
          'Don’t panic, and don’t just walk away either. It depends what it is.',
        ],
        list: [
          'A HIN that doesn’t match, or looks tampered with: stop. Don’t pay anything, and if you think the boat may be stolen, call local police or the sheriff’s marine unit with the HIN.',
          'A salvage or total-loss record: ask the seller for the repair records and who did the work, tell your surveyor so they look hard at that area, and check whether your insurer and lender will cover a boat with that history. Price it to match.',
          'A recall: ask for proof the recall work was done, or get it done before closing.',
          'A loan: get the lender’s written payoff letter and pay the lender directly at closing.',
          'A different owner on the title than the person selling: don’t continue until the paperwork is in the seller’s name, or the right owner, estate or business signs.',
        ],
      },
      {
        h: 'Who should run these checks',
        paras: [
          'The buyer, every time. A seller can share a report they ran, and an honest seller often will, but run your own on the HIN you read off the hull yourself. If you are the seller, running the checks before you list means no surprises when a buyer does it, and having your maintenance records together answers most of the questions a report raises.',
        ],
      },
      {
        h: 'Put the answers in writing',
        paras: [
          'Whatever you learn, the purchase agreement should back it up: the HIN and motor serials written in, the seller’s statement that the boat is free of liens and has no known salvage or total-loss history, and a survey contingency so you can renegotiate or walk away if the survey finds what the records didn’t. Keep your deposit in escrow until those checks are done.',
        ],
      },
      {
        h: 'The tools for this step',
        list: [
          'Free on boatclosers.com: the HIN check and the lien check. No signup.',
          'BoatClosers ($249 flat per deal) puts the offer, the deposit and escrow, due diligence (survey, sea trial, history and lien checks), the closing documents and e-signing in one deal room shared by buyer and seller. It isn’t a brokerage and never holds money.',
          'For a smaller, simpler purchase, My Boat Closing ($29.99) handles the buyer’s paperwork, with a free HIN check.',
        ],
      },
      { h: 'A note on legal advice', paras: [NOT_LEGAL] },
    ],
    faq: [
      {
        q: 'Is there a Carfax for boats?',
        a: 'Not one with the same reach. Several companies sell boat history reports by HIN that check theft, salvage, total-loss and damage records, but no single source covers every boat, and most don’t include liens. Use a report alongside a free HIN decode, a lien check and a survey.',
      },
      {
        q: 'Can I check a boat’s history for free?',
        a: 'Partly. You can decode the HIN, check safety recalls and look up Coast Guard documentation records for free. Theft, salvage and insurance total-loss records usually come from a paid history report.',
      },
      {
        q: 'Does a boat history report show liens?',
        a: 'Usually not. Liens are recorded with the state titling agency or, for documented boats, in the Coast Guard’s Abstract of Title. Marina and repair liens may not be recorded anywhere, so ask the seller in writing too.',
      },
      {
        q: 'Should I still buy a boat with a salvage history?',
        a: 'It depends on the repair. Get the repair records, have your surveyor focus on the damaged area, confirm you can insure and finance it, and price it lower than a boat with a clean history.',
      },
      {
        q: 'Where is the HIN on a boat?',
        a: 'On boats built since August 1984, on the starboard side of the transom near the top, with a second hidden HIN inside the hull. Read it off the hull yourself before you run any check.',
      },
    ],
    links: [
      {
        name: 'Boat History Report',
        url: 'https://www.boathistoryreport.com',
        note: 'Runs a HIN against theft, salvage, total-loss and accident records. Independent service; we aren’t affiliated with it.',
      },
    ],
    cta: 'both',
    related: [
      { slug: 'how-to-tell-if-a-boat-is-stolen', title: 'How to tell if a boat is stolen' },
      { slug: 'buy-a-boat-with-a-loan-on-it', title: 'Buying a boat with a lien on it' },
      { slug: 'buying-a-used-boat-after-a-hurricane', title: 'Buying a used boat after a hurricane' },
    ],
    sources: [
      { name: '33 CFR 181.29: Where the hull identification number is displayed', url: 'https://www.law.cornell.edu/cfr/text/33/181.29' },
      { name: 'U.S. Coast Guard PSIX vessel search', url: 'https://cgmix.uscg.mil/PSIX/PSIXSearch.aspx' },
      { name: 'NVDC Form CG-7043: Abstract of Title request', url: 'https://www.dco.uscg.mil/Portals/9/DCO%20Documents/NVDC/CG-7043_Abstract_of_Title_or_Certified_Copy_of_COD_Request_Form.pdf' },
      { name: 'U.S. Coast Guard boating safety recalls', url: 'https://uscgboating.org/content/recalls.php' },
    ],
  },
  // ─────────────────────────────────────────────────────── sales tax, any state
  {
    slug: 'do-you-pay-sales-tax-on-a-used-boat',
    title: 'Do You Pay Sales Tax on a Used Boat From a Private Seller?',
    h1: 'Do You Pay Sales Tax',
    h1Accent: 'on a Used Boat?',
    description:
      'In most states, yes: a private seller doesn’t collect it, so the buyer pays sales or use tax when titling or registering the boat. How it’s figured, motors and trailers, out-of-state credits, and what to put on the bill of sale.',
    dateModified: '2026-12-25',
    intro:
      'Short answer: in most states, yes. Buying from a private seller instead of a dealer usually doesn’t make a boat tax-free. It just changes who collects the tax and when. The seller doesn’t charge it; you pay it yourself, usually at the office where you title or register the boat. Plan for it before you agree on a price, not at the counter.',
    sections: [
      {
        h: 'How it works in a private sale',
        paras: [
          'A dealer collects sales tax at the time of sale and sends it to the state. A private seller isn’t set up to do that, so most states put the job on the buyer. The tax is often called “use tax” in this case, but to you it works the same way: a percentage of what you paid, due when you put the boat in your name.',
          'Texas says it plainly: if the seller doesn’t collect the tax, the buyer pays it when getting the boat’s title and registration. Idaho’s county assessors collect it when the buyer titles or registers the boat. California treats a purchase from a private party as a use-tax purchase and collects it at DMV registration for undocumented boats. Florida collects it at the county tax collector when you title.',
          'A handful of states have no general sales tax, and some have special rules or exemptions for occasional sales. That’s why the honest answer is “usually yes, check your state.” The state to check is generally the one where you will title, register or keep the boat, not the one where you bought it.',
        ],
      },
      {
        h: 'What the tax is based on',
        list: [
          'The price you actually paid. The bill of sale is normally the proof, which is why it has to show the real number.',
          'Some states watch for prices that look too low. Idaho, for example, says that if the bill of sale is far below expected market value, the buyer must have evidence of why. A survey showing real problems is the kind of thing that backs up a low price.',
          'Accessories sold with the boat are usually part of the price. Texas includes accessories in the total amount paid.',
          'Trade-ins may or may not lower the taxable price. Texas allows a trade-in credit; Idaho says trade-in rules don’t apply to private party sales.',
          'Caps exist in some states. Florida caps the tax at $18,000 per boat, and Texas caps its boat tax at $18,750 per sale. Most states have no cap, so on a bigger boat the tax can be a real number.',
        ],
      },
      {
        h: 'Motors and trailers are often separate',
        paras: [
          'This is where private deals get messy. Many states treat the boat, the outboard and the trailer as three different things. In Texas, gas and diesel boat motors are taxed separately at the same 6.25% rate, and a trailer falls under motor vehicle tax, not boat tax. Trailers are titled or registered on their own in many states, Florida included.',
          'The fix is simple: on the bill of sale, list the boat (with its HIN), each motor (with serial numbers) and the trailer (with its VIN), each with its own price, and make sure the prices add up to what you actually paid. Don’t shuffle the price around to dodge tax; just write what each piece is really worth. Clean, separate lines make the tag office visit faster and stop questions later.',
        ],
      },
      {
        h: 'Buying in one state, keeping it in another',
        paras: [
          'If you buy a boat out of state and bring it home, your home state will usually want its tax when you register it there. Most states give a credit for sales or use tax you legally paid to another state, so you pay only the difference if the other state’s rate was lower. Texas and California both describe that credit. Keep the receipt for any tax you paid; without it, you may not get the credit.',
          'Watch the clock, too. Some states set a deadline after the boat arrives. Texas use tax is due within 45 working days of delivery, and Massachusetts use tax on a boat bought privately out of state is due by the 20th of the month after it comes into the state. Coast Guard documented boats can follow a different path in some states (California has documented-boat owners report directly to its tax agency rather than paying at DMV), so ask your state if your boat is documented.',
        ],
      },
      {
        h: 'Step by step: handling the tax on your deal',
        ordered: true,
        list: [
          'Before you make an offer, look up your state’s boat tax rate and whether local tax is added. Use your state revenue department’s website, not a blog chart.',
          'Work the tax into your budget. On a $40,000 boat at a 6% rate, that’s $2,400 you need on registration day, on top of the price, title and registration fees.',
          'Agree on how the price splits between boat, motors and trailer, and write it into the purchase agreement.',
          'At closing, get a bill of sale signed by both of you showing the real price, the date, both names and every HIN, serial number and VIN.',
          'Bring the signed title (or Coast Guard paperwork), bill of sale, lien release if there was a loan, your ID and payment for tax and fees to the titling office. Go soon; some states charge penalties for late transfers.',
          'If you paid tax somewhere else, bring that receipt so you can claim the credit.',
        ],
      },
      {
        h: 'Don’t write a lower price',
        paras: [
          'Every boat broker has heard the request: “Can we put $5,000 on the bill of sale?” Don’t. Understating the price to save tax is tax fraud, and it can come back to bite both sides. States can audit, a low price can be questioned at the counter, and a fake price can wreck an insurance claim or a later dispute because your own paperwork says the boat was worth less. It also leaves the buyer with no proof of what they really paid if the deal goes wrong. Write the real number and budget for the tax.',
        ],
      },
      {
        h: 'Where BoatClosers and My Boat Closing fit',
        paras: [
          'Neither app collects or files tax for you; you still pay it at your titling office. What they do is get the paperwork right so the tax is figured once, on the right number. My Boat Closing starts with a free HIN check, then gives the buyer their state’s bill of sale and title signing help, and for Florida deals it shows a rough sales tax estimate and a tag-office checklist. BoatClosers handles bigger deals: the price and what’s included are set in the purchase agreement, the deposit goes to escrow, and the closing documents are filled in from the deal, so every paper shows the same agreed price.',
        ],
      },
      {
        h: 'A note',
        paras: [
          'This is general information, not tax advice. Tax rules change and have exemptions. For anything unusual (a boat kept offshore, a business purchase, a documented yacht), check with your state revenue department or a tax professional before you buy.',
        ],
      },
    ],
    faq: [
      {
        q: 'Do you pay sales tax on a used boat bought from a private seller?',
        a: 'In most states, yes. The private seller doesn’t collect it, so the buyer pays sales or use tax when titling or registering the boat. A few states have no sales tax or exempt some occasional sales, so check your own state.',
      },
      {
        q: 'Who pays the sales tax in a private boat sale, the buyer or the seller?',
        a: 'Usually the buyer. It is paid to the state or county office when the buyer puts the boat in their name, not to the seller.',
      },
      {
        q: 'Is the outboard motor taxed separately from the boat?',
        a: 'In some states, yes. Texas, for example, taxes boat motors separately from the boat, and trailers fall under motor vehicle tax. List each item and its price separately on the bill of sale.',
      },
      {
        q: 'If I bought the boat in another state, do I pay tax twice?',
        a: 'Usually not. Most states give a credit for sales or use tax you legally paid to another state, and you pay only the difference if your home state’s rate is higher. Keep the receipt.',
      },
      {
        q: 'Can we put a lower price on the bill of sale to save tax?',
        a: 'No. Understating the price is tax fraud, and some states question prices that look far below market value. Write the price you actually paid.',
      },
    ],
    cta: 'both',
    related: [
      { slug: 'florida-boat-sales-tax-private-sale', title: 'Florida sales tax on a private boat sale' },
      { slug: 'buying-a-boat-trailer-and-motor-together', title: 'Buying the boat, trailer and motor together' },
      { slug: 'buy-a-boat-out-of-state', title: 'Buying a boat out of state or long-distance' },
    ],
    sources: [
      { name: 'Texas Comptroller: Boat and Boat Motor Sales and Use Tax', url: 'https://comptroller.texas.gov/taxes/boat' },
      { name: 'Texas Comptroller: Boat tax FAQ', url: 'https://comptroller.texas.gov/taxes/boat/faq.php' },
      { name: 'California CDTFA: Tax Guide for Purchasers of Vessels', url: 'https://www.cdtfa.ca.gov/industry/vehicles-vessels-aircraft/vessels.htm' },
      { name: 'Idaho State Tax Commission: Watercraft private party sales', url: 'https://tax.idaho.gov/taxes/sales-use/transportation/watercraft/private-party-sales/' },
      { name: 'Massachusetts DOR: Sales and use tax on boats', url: 'https://www.mass.gov/how-to/pay-sales-or-use-tax-on-boats-recreational-off-highway-vehicles-and-snowmobiles-with-the' },
      { name: 'Florida Department of Revenue: Sales and Use Tax on Boats', url: 'https://www.floridarevenue.com/Forms_library/current/gt800006.pdf' },
    ],
  },
  // ───────────────────────────────────────────────── seller, buyer far away
  {
    slug: 'sell-a-boat-to-an-out-of-state-buyer',
    title: 'Selling a Boat to an Out-of-State Buyer: Getting Paid and Signing the Title Safely',
    h1: 'Selling Your Boat',
    h1Accent: 'to an Out-of-State Buyer',
    description:
      'A buyer three states away wants your boat. How to check they are real, take the deposit, let them inspect from a distance, get paid in funds that can’t bounce, sign the title in the right order, and hand the boat to a transporter.',
    dateModified: '2026-12-29',
    intro:
      'Long-distance buyers are a good thing. They widen your market and they are often the most serious people who call, because they have already looked at every boat closer to home. They also bring the most questions: how do I get paid, when do I sign the title, and who is this person, really?',
    sections: [
      {
        h: 'The short answer',
        paras: [
          'Treat the distance as a paperwork problem, not a trust problem. Put the deal in writing, have the buyer’s deposit held by escrow, let them survey the boat with a local surveyor, and don’t sign the title or release the boat until the full price is in your account as cleared funds or held by escrow for release to you. Do it in that order and it doesn’t matter whether the buyer lives next door or in another time zone.',
        ],
      },
      {
        h: 'First, make sure the buyer is real',
        list: [
          'Talk on the phone or a video call, not only by text or email. A real buyer will ask real questions about the boat.',
          'Ask where they plan to keep it and how they are getting it home. Serious buyers have already priced a transporter or have a truck and trailer lined up.',
          'Be careful with a buyer who agrees to your price without asking anything, won’t talk by phone, or wants to send a “shipper” or “agent” you have never heard of to collect the boat.',
          'The classic long-distance scam is an overpayment: a check for more than the price, then a request to wire back the difference. The check bounces days later. Never refund an overpayment until the full amount has truly cleared, and better still, don’t accept one at all.',
        ],
      },
      {
        h: 'Step by step',
        ordered: true,
        list: [
          'Get your paperwork together before you list: the title (or Coast Guard documentation), the registration, any lien payoff letter, and separate papers for the trailer and outboard if your state titles them.',
          'Agree on price and terms in writing: the deposit, the survey and sea trial window, the acceptance deadline, what is included, the closing date and who arranges pickup.',
          'Have the deposit held by escrow, not wired to your personal account. The buyer is more comfortable sending it, and the written terms decide where it goes if the deal falls apart.',
          'Let the buyer inspect remotely. Many hire a surveyor near your boat and never fly in. Your job is to make the boat available, haul it out if the agreement says so, and run the sea trial.',
          'Wait for the buyer’s written acceptance (or a renegotiated price) before you talk about final payment.',
          'Collect the balance through escrow or a bank wire you have confirmed with your own bank. Funds that can be reversed later, like a personal check or some payment apps, are not finished payments.',
          'Sign the title and bill of sale only once the money is cleared or held by escrow for you. Fill in the buyer’s name, the price and the date. Don’t hand over a title signed in blank.',
          'Send the signed originals by tracked overnight mail, or hand them to the buyer or their transporter at pickup, as your agreement says.',
          'Release the boat to the person named in writing. Check the driver’s ID against the name the buyer gave you.',
          'File your state’s seller notice, if it has one, and cancel your insurance only after the boat has left your hands.',
        ],
      },
      {
        h: 'How to get paid from a buyer far away',
        paras: [
          'Cash is the old answer to “how do I get paid,” and it doesn’t work well across state lines. Few people want to carry tens of thousands of dollars on a flight. That leaves two good options.',
          'Escrow: the buyer pays a licensed escrow company, and it releases the money to you when the agreed conditions are met. It is the cleanest way when you won’t meet face to face, because neither of you has to go first.',
          'A bank wire: fine if you confirm the money has actually landed by calling your own bank on the number on your card, not a number in an email. Wires are hard to reverse, which is good for you as the seller.',
          'If the boat has a loan, the buyer’s money pays the lender first. The lender then releases the lien and the title. Work that out in writing before closing, so everyone knows whose account the money goes to and when.',
        ],
      },
      {
        h: 'Whose state’s rules apply?',
        paras: [
          'Yours, for your part. You sign the title off the way your state requires and file any notice of sale your state asks for. Texas, for example, asks the seller to notify Texas Parks and Wildlife of the transfer within 20 days. Wisconsin asks for notice to the DNR within 15 days. Other states have no seller notice at all.',
          'The buyer’s state decides everything after that: how they title and register the boat, what sales or use tax they pay and whether they need extra items like a notarized bill of sale or a hull inspection. It depends on the state, so it’s worth asking the buyer to check with their agency before closing. A missing signature is much easier to fix while you are still in touch.',
          'A boat documented with the Coast Guard is different. The transfer goes through the Coast Guard’s paperwork instead of a state title, wherever the buyer lives.',
        ],
      },
      {
        h: 'Handing the boat to a transporter',
        list: [
          'Get the transporter’s company name, the driver’s name and the pickup date from the buyer in writing.',
          'Don’t release the boat before the money is settled, even to a professional hauler.',
          'Take dated photos of the boat on the trailer or in the slings, from every side, at pickup.',
          'Remove your registration numbers or decals if your state asks you to, and keep copies of everything you signed.',
        ],
      },
      {
        h: 'The tools for this step',
        list: [
          'Free on boatclosers.com: the HIN check and the lien check, so you can show a distant buyer clean results up front. No signup.',
          'BoatClosers ($249 flat per deal) gives you and the buyer one shared deal room for the offer, the deposit through Escrow.com or another escrow holder, survey and sea trial deadlines, your state’s closing documents and online signing. It isn’t a brokerage and never holds money.',
          'Selling without a broker means no percentage commission. If a broker charged 10% on a $60,000 boat, that would be $6,000; BoatClosers is $249 whatever the price.',
        ],
      },
      { h: 'A note on legal advice', paras: [NOT_LEGAL] },
    ],
    faq: [
      {
        q: 'Is it safe to sell a boat to someone out of state?',
        a: 'Yes, as long as you don’t sign the title or release the boat until the full price is cleared or held by escrow for you. Most long-distance problems come from shipping the boat or the title before the money is truly settled.',
      },
      {
        q: 'Should I mail the title before I get paid?',
        a: 'No. Sign and send the title only after the money has cleared or escrow confirms it holds the funds for release to you. Use tracked overnight mail and keep copies of both sides.',
      },
      {
        q: 'Do I have to register the boat in the buyer’s state?',
        a: 'No. The buyer titles and registers it in their state. You sign over your title and file any seller notice your own state requires.',
      },
      {
        q: 'The buyer wants to send a cashier’s check for more than the price. Is that OK?',
        a: 'Treat it as a red flag. Overpayment with a request to send back the difference is a well-known scam, and a fake cashier’s check can bounce days after your bank shows the money. Ask for escrow or a wire for the exact amount.',
      },
      {
        q: 'Who pays to ship the boat?',
        a: 'Usually the buyer, and they usually book the transporter. Put who arranges and pays for pickup, and the pickup date, in your written agreement.',
      },
    ],
    cta: 'bc',
    related: [
      { slug: 'sell-a-boat-without-a-broker', title: 'Selling a boat without a broker' },
      { slug: 'boat-buyer-overpayment-scam', title: 'The boat buyer overpayment scam' },
      { slug: 'how-to-sign-over-a-boat-title', title: 'How to sign over a boat title' },
    ],
    sources: [
      { name: 'Texas Parks and Wildlife: Buying or selling a boat or outboard motor', url: 'https://tpwd.texas.gov/fishboat/boat/owner/buying_and_selling/' },
      { name: 'Wisconsin DNR: Seller checklist for boat sales', url: 'https://dnr.wisconsin.gov/sites/default/files/topic/Permits/vehicleRegistrations/SellerChecklistBoatSales.pdf' },
    ],
  },
  // ───────────────────────────────────────────────── buyer, wrong name on the title
  {
    slug: 'buying-a-boat-seller-not-on-title',
    title: 'Buying a Boat When the Seller’s Name Isn’t on the Title',
    h1: 'The Seller’s Name',
    h1Accent: 'Isn’t on the Title',
    description:
      'The person selling the boat isn’t the owner on the title. When that is fine (a spouse, an estate, a power of attorney), when it is title jumping, and exactly what to ask for before you pay.',
    dateModified: '2027-01-01',
    intro:
      'You found the boat, the price is right, and then the seller hands you a title with somebody else’s name on it. Maybe it is signed on the back already. “I bought it last year and never got around to transferring it,” they say. This happens a lot in private boat sales, and sometimes it is innocent. But it is the moment to slow down, because whoever is named on that title is the only person who can sell you the boat.',
    sections: [
      {
        h: 'The short answer',
        paras: [
          'Only buy from the owner named on the title (or on the Coast Guard documentation), or from someone who can show you, in writing, that they have the legal right to sign for that owner. If the seller bought the boat and never put it in their own name, ask them to title it first, then sell it to you. If they won’t, walk away or hold your money in escrow until the paperwork is right.',
        ],
      },
      {
        h: 'Why it matters to you, the buyer',
        paras: [
          'Your state titles the boat to you based on the chain of paperwork. When the last link is missing, the office can reject your application, ask for documents the seller never had, or send you down a much longer bonded-title or court-order route. Meanwhile you have paid for a boat you can’t register.',
          'It can also hide real problems. A title that is passed along without ever being put in the seller’s name is often called title jumping or an open title. People do it to skip the tax and fees on their own purchase, to flip boats without being licensed as a dealer, or to keep a loan, a salvage history or a theft out of sight. Many states treat it as against the law, and in Florida knowingly selling a forged or fraudulently obtained title is a felony. Even where the seller means no harm, you are the one left holding a title that doesn’t connect to you.',
        ],
      },
      {
        h: 'When a different name can be perfectly fine',
        paras: ['Not every mismatch is a problem. These are common and fixable, as long as you get the right paper:'],
        list: [
          'Spouse or family member selling for the owner. The owner signs the title and bill of sale themselves, or the seller shows a signed (often notarized) power of attorney for the boat.',
          'Two owners, one seller. If the title says “and”, both owners usually sign. If it says “or”, one may be enough. This varies by state, so check before closing.',
          'The owner died. The executor or personal representative sells, with a copy of the death certificate and the court paper (letters testamentary or similar) that names them. Some states have a small-estate affidavit instead.',
          'A business owns it. Whoever signs shows they can sign for the company, for example a corporate resolution or LLC paperwork naming them.',
          'Name changed by marriage. The seller shows ID plus the marriage certificate or other proof tying the two names together.',
          'The owner is selling through a dealer or a broker. The dealer or broker should have the owner’s signed title or a power of attorney, and their own paperwork showing who is selling.',
        ],
      },
      {
        h: 'When to walk away (or at least stop paying)',
        list: [
          'The seller says they bought it but can’t or won’t put it in their name first.',
          'The title is signed by the owner but the buyer’s name, price and date are blank.',
          'The seller can’t produce a bill of sale from the owner on the title to themselves.',
          'The owner on the title can’t be reached, or the seller won’t let you call them.',
          'The HIN on the boat doesn’t match the title, or the title shows a lender.',
          'There are several boats for sale at once, all on titles in other people’s names.',
        ],
      },
      {
        h: 'What to do, step by step',
        ordered: true,
        list: [
          'Ask up front, in writing: “Is the boat titled in your name?” Before you drive anywhere.',
          'Compare the seller’s photo ID to the name on the title, and the HIN on the transom to the HIN on the title, character by character.',
          'Run a free HIN check and a lien check before any money moves.',
          'If the seller isn’t the owner, ask which of the situations above applies and get a copy of the paper that proves it (power of attorney, letters testamentary, company authority).',
          'If the seller bought it and never transferred it, ask them to title it in their own name first. It costs them their own tax and fees, which is exactly what they owed when they bought it.',
          'Call your state’s boat titling office (or the local tax collector in some states) with the specifics and ask what they will accept. Five minutes on the phone beats a rejected application.',
          'For a Coast Guard documented boat, order an Abstract of Title from the National Vessel Documentation Center. It shows the owner of record and any recorded mortgages. You will need a bill of sale from that owner of record.',
          'Put the deal in writing with a purchase agreement that says the seller delivers a clean title, in the owner’s name, signed correctly, and that your money is only released when that happens.',
          'Pay at the moment the correctly signed title and bill of sale change hands, or hold the funds in escrow until they do.',
        ],
      },
      {
        h: 'It depends on your state',
        paras: [
          'States differ on which boats get titles at all, how old or small a boat can be and still skip a title, whether signatures need a notary, and what they will accept when the chain is broken. Texas, for example, tells buyers not to buy without an original title signed on the front and back and a bill of sale from the person named on the title or their legally documented representative, and to file the transfer within 45 working days. Other states have different forms and deadlines. Your state agency’s buyer page or a phone call settles it for your deal.',
        ],
      },
      {
        h: 'If you already paid',
        paras: [
          'Don’t panic, and don’t sit on it. Contact the seller right away and ask them to either title the boat in their name and sign it to you properly, or get the owner on the title to sign. Keep every message, receipt and photo. Then ask your state’s titling office what they need from you. If the seller disappears, or the boat turns out to be stolen or have a loan on it, talk to a local attorney before you spend more money on it.',
        ],
      },
    ],
    faq: [
      {
        q: 'The title is signed by the owner but the buyer line is blank. Can I just fill in my name?',
        a: 'That is an open title, and it is the classic sign of title jumping. The owner signed it over to someone who never titled it, and now it is being passed along. Some offices will reject it, and it leaves you with no paper trail back to the person you actually paid. Ask the seller to title it in their name first, or get a bill of sale chain from the owner to the seller.',
      },
      {
        q: 'Is a power of attorney enough to sell a boat?',
        a: 'Often, yes, if it clearly gives the seller authority over the boat or the owner’s property, is signed by the owner, and is notarized where your state requires. Get a copy for your files, and check your state’s titling office accepts the form before you pay.',
      },
      {
        q: 'Why would a seller not put the boat in their own name?',
        a: 'Usually to avoid paying the tax and fees on their own purchase, because they flip boats, or simply because they never got around to it. Sometimes it is to hide a loan, a salvage history or theft. You don’t need to know which one. You just need the title fixed before your money moves.',
      },
      {
        q: 'What if the boat is Coast Guard documented instead of titled?',
        a: 'Then the owner of record at the National Vessel Documentation Center is who has to sell it. Order an Abstract of Title to see the owner and any recorded mortgages, and get a bill of sale signed by that owner.',
      },
    ],
    cta: 'both',
    related: [
      { slug: 'how-to-sign-over-a-boat-title', title: 'How to sign over a boat title' },
      { slug: 'how-to-tell-if-a-boat-is-stolen', title: 'How to tell if a boat is stolen' },
      { slug: 'sell-a-boat-without-a-title', title: 'Selling a boat without a title' },
    ],
    sources: [
      { name: 'Texas Parks and Wildlife: Buying or selling a boat or outboard motor', url: 'https://tpwd.texas.gov/fishboat/boat/owner/buying_and_selling/' },
      { name: 'Wisconsin DNR: Buyer checklist for boat sales', url: 'https://dnr.wisconsin.gov/sites/default/files/topic/Permits/vehicleRegistrations/BuyerChecklistBoatSales.pdf' },
      { name: 'Florida Statutes section 328.05 (title fraud)', url: 'https://flsenate.gov/Laws/Statutes/2024/0328.05' },
    ],
  },
]
