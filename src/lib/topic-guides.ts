// Data for topic guides that share one layout (src/components/TopicGuide.tsx).
// Each guide has its own small page file under src/app/guides/<slug>/page.tsx.

export type TopicGuide = {
  slug: string
  title: string
  h1: string
  h1Accent: string
  description: string
  dateModified: string
  intro: string
  sections: { h: string; paras?: string[]; list?: string[]; ordered?: boolean }[]
  faq: { q: string; a: string }[]
  cta: 'bc' | 'mbc' | 'both'
  related: { slug: string; title: string }[]
  sources?: { name: string; url: string }[]
  /** Useful outside services (not official sources), shown under their own heading. */
  links?: { name: string; url: string; note?: string }[]
}

import { TRANSACTION_GUIDES } from './topic-guides-transaction'
import { BOAT_TYPE_GUIDES } from './topic-guides-boat-types'

const DATE = '2026-11-14'

const CORE_GUIDES: TopicGuide[] = [
  {
    slug: 'buy-a-boat-with-a-loan-on-it',
    title: 'How to Buy a Boat With a Lien on It From a Private Seller',
    h1: 'Buying a Boat',
    h1Accent: 'With a Lien on It',
    description:
      'Buying a boat that still has a loan on it: check for the lien, get the payoff letter, pay the lender first at closing, and only take the title once the lien is released.',
    dateModified: '2026-12-07',
    intro:
      'Plenty of good boats still have a loan on them, and you can safely buy one. It just means the money has to move in the right order: the lender gets paid first, the seller gets the rest, and you end up owning the boat free and clear. (Selling a boat you still owe on? See our seller’s guide to selling a boat with a lien.)',
    sections: [
      {
        h: 'The short answer',
        paras: [
          'Never pay the seller the full price while the lender is still on the title. Part of your money goes straight to the lender to pay off the loan, the rest goes to the seller, and the closing is not finished until the lender releases its lien in writing.',
        ],
      },
      {
        h: 'If you are the seller',
        paras: [
          'The seller’s side has its own steps: getting the payoff letter, telling buyers about the loan, and what to do if you owe more than the boat will sell for. They are all in our guide to selling a boat with a lien on it.',
        ],
      },
      {
        h: 'How to tell if there is a loan',
        list: [
          'Ask the seller directly, in writing, before you make an offer.',
          'Look at the title. A lienholder is usually printed on the front, and many states hold the title electronically until the loan is paid.',
          'For a Coast Guard documented boat, order an Abstract of Title from the National Vessel Documentation Center. Recorded preferred ship mortgages show up there.',
          'Run a lien check on the HIN before any money moves.',
        ],
      },
      {
        h: 'The order that protects you',
        ordered: true,
        list: [
          'The seller requests a written payoff letter from the lender. It shows the exact amount, a good-through date, and where to send the money.',
          'Sign a purchase agreement that says the boat will be delivered free of liens and that the payoff comes out of the purchase price.',
          'Put your deposit in escrow, not in the seller’s account.',
          'At closing, the payoff amount goes directly to the lender. The remainder goes to the seller.',
          'The lender sends a lien release (or the title with the lien signed off). For a documented boat, the lender files a satisfaction of mortgage with the NVDC.',
          'Only then do you file for your new title or documentation.',
        ],
      },
      {
        h: 'When the loan is bigger than the price',
        paras: [
          'If the seller owes more than you are paying, they have to bring the difference to closing. Do not agree to “pay off what you can” and trust them to cover the rest later. If the full payoff is not funded at closing, the lien stays on the boat, and the boat is what the lender can come after.',
        ],
      },
      {
        h: 'Red flags',
        list: [
          'The seller won’t let you talk to the lender or see the payoff letter.',
          'The seller wants the full price wired to them and promises to “take care of the bank.”',
          'The title is “lost” and a duplicate is “on the way.”',
          'The payoff letter is expired or doesn’t match the HIN.',
        ],
      },
    ],
    faq: [
      {
        q: 'Can I buy a boat that still has a loan on it?',
        a: 'Yes. The loan is paid off out of the purchase price at closing. Part of your money goes directly to the lender, the rest goes to the seller, and the lender then releases its lien so the title can transfer to you.',
      },
      {
        q: 'Who pays off the seller’s boat loan?',
        a: 'The seller does, using your purchase money. In practice the payoff amount from the lender’s payoff letter is sent straight to the lender at closing, so the seller never holds that part of the money.',
      },
      {
        q: 'How long does it take to get a lien release?',
        a: 'It depends on the lender and the state. Some lenders release electronically within days; others mail a paper release or title in a few weeks. Your purchase agreement should require the seller to cooperate until the release is in hand.',
      },
      {
        q: 'What if the seller owes more than the boat is worth?',
        a: 'The seller has to bring the shortfall to closing so the loan is paid in full. If they can’t, the deal shouldn’t close, because an unpaid lien stays with the boat.',
      },
    ],
    cta: 'bc',
    related: [
      { slug: 'sell-a-boat-with-a-lien', title: 'How to sell a boat with a lien on it' },
      { slug: 'boat-deposit-and-escrow', title: 'Why every private boat deal needs a deposit and escrow' },
      { slug: 'documents-needed-private-boat-sale', title: 'What documents you need to close a private boat sale' },
    ],
    sources: [
      {
        name: 'NVDC fee schedule (Abstract of Title, CG-1332)',
        url: 'https://www.dco.uscg.mil/Portals/9/DCO%20Documents/NVDC/Instructions/09-2025/FEE%20SCHEDULE%2009-2025.pdf',
      },
    ],
  },

  {
    slug: 'sell-a-boat-with-a-lien',
    title: 'How to Sell a Boat With a Lien on It (When You Still Owe Money)',
    h1: 'How to Sell a Boat',
    h1Accent: 'With a Lien on It',
    description:
      'Still owe money on your boat? You can sell it privately. Get a payoff letter, tell buyers up front, have the lender paid first at closing, and sign the title over once the lien is released.',
    dateModified: '2026-12-07',
    intro:
      'Owing money on your boat does not stop you from selling it. Most boats sold privately with a loan get sold the same way: the buyer’s money pays off your lender at closing, you keep whatever is left, and the lender releases its lien so the title can go to the buyer. Here is how to do it without scaring buyers off or getting stuck.',
    sections: [
      {
        h: 'The short answer',
        paras: [
          'Yes, you can sell a boat with a lien on it. Get a written payoff letter from your lender, tell buyers about the loan up front, and at closing have the payoff sent straight to the lender. You receive the rest. Once the lender confirms the loan is paid and releases the lien, you sign the title over.',
        ],
      },
      {
        h: 'Step by step',
        ordered: true,
        list: [
          'Call your lender before you list the boat. Ask for a written payoff letter with the exact payoff amount, a good-through date, and where the money has to be sent.',
          'Ask how the lender releases the lien: an electronic release, the title mailed back with the lien signed off, or a separate lien release letter. Ask how long it usually takes.',
          'Price the boat knowing your payoff. If the sale price will not cover the loan, plan now for how you will cover the difference (see below).',
          'Say it in the listing or the first conversation: “There is a loan on the boat. It will be paid off from the sale price at closing.” Serious buyers expect this, and it builds trust instead of surprising them later.',
          'Put the deal in a written purchase agreement that says the boat will be delivered free of liens and that the payoff comes out of the purchase price.',
          'Have the buyer’s deposit held in escrow, not in your account. That protects both of you while the payoff is arranged.',
          'At closing, the payoff amount goes directly to your lender and the balance comes to you. Get an updated payoff figure if your letter is close to its good-through date.',
          'When the lender releases the lien, sign the title over to the buyer and give them the lien release. Keep copies of everything.',
        ],
      },
      {
        h: 'If you owe more than the boat will sell for',
        paras: [
          'This is common, especially on newer boats. The lien does not come off until the loan is paid in full, so the gap has to be covered at closing. Most sellers bring the difference from savings or arrange a small personal loan to cover it.',
          'Do not ask the buyer to “pay what they can” toward the loan and promise to handle the rest later. A buyer who knows the lien will not be fully paid at closing will, and should, walk away.',
        ],
      },
      {
        h: 'If your boat is Coast Guard documented',
        paras: [
          'A loan on a documented boat is usually recorded with the Coast Guard as a preferred ship mortgage instead of being printed on a state title. After the payoff, your lender files a satisfaction of mortgage with the National Vessel Documentation Center. Buyers often order an Abstract of Title to check for mortgages, so expect them to see yours.',
        ],
      },
      {
        h: 'What makes buyers nervous (and how to avoid it)',
        list: [
          'Not mentioning the loan until late in the deal. Bring it up first.',
          'Refusing to share the payoff letter. Showing it proves the numbers add up.',
          'Asking the buyer to send the full price to you. They will want the payoff to go to the lender directly, and that is the right way to do it.',
          'An expired payoff letter at closing. Ask the lender for an updated one a few days before.',
        ],
      },
    ],
    faq: [
      {
        q: 'Can I sell my boat if I still owe money on it?',
        a: 'Yes. You sell it like any other boat, and the loan is paid off from the buyer’s money at closing. The payoff goes directly to your lender, you receive the rest, and the lender releases its lien so the title can transfer.',
      },
      {
        q: 'Do I need my lender’s permission to sell my boat?',
        a: 'You don’t need permission to find a buyer and agree on a price, but the lender has to be paid in full before it releases its lien, and the buyer cannot get a clean title until it does. Call your lender early so the payoff and release go smoothly.',
      },
      {
        q: 'What if I owe more on the boat than it’s worth?',
        a: 'You have to cover the difference at closing so the loan is paid in full. If the full payoff isn’t funded, the lien stays on the boat and the buyer won’t get a clean title.',
      },
      {
        q: 'Can the buyer pay my lender directly?',
        a: 'Yes, and that is the safest way. The payoff amount from your lender’s payoff letter is sent straight to the lender, and the rest of the purchase price comes to you.',
      },
      {
        q: 'How long does a lien release take after I sell?',
        a: 'It depends on the lender and the state. Some release electronically within days; others mail a paper release or the title in a few weeks. Ask your lender before you list so you can tell buyers what to expect.',
      },
    ],
    cta: 'bc',
    related: [
      { slug: 'buy-a-boat-with-a-loan-on-it', title: 'Buying a boat with a lien on it' },
      { slug: 'seller-due-diligence-boat-sale', title: 'Seller due diligence: verify your title and payoff first' },
      { slug: 'boat-deposit-and-escrow', title: 'Why every private boat deal needs a deposit and escrow' },
      { slug: 'sell-a-boat-without-a-broker', title: 'How to sell a boat privately without a broker' },
    ],
  },

  {
    slug: 'sell-an-inherited-boat',
    title: 'How to Sell an Inherited Boat',
    h1: 'How to Sell an',
    h1Accent: 'Inherited Boat',
    description:
      'Selling a boat that belonged to someone who passed away: proving you have the right to sell, the documents titling agencies usually ask for, pricing a boat you don’t know, and closing cleanly.',
    dateModified: DATE,
    intro:
      'Selling a boat you inherited is mostly a paperwork problem. The title is in someone else’s name, so before you can sign it over, you have to show you have the legal right to. Once that is settled, it sells like any other boat.',
    sections: [
      {
        h: 'Step one: who has the right to sign',
        paras: [
          'Whoever signs the title or bill of sale has to have legal authority to do it. Usually that is the executor or personal representative named by the probate court, or the heir if the estate is small enough to skip full probate under your state’s rules.',
          'If the boat was jointly owned “with right of survivorship,” the surviving owner may only need a death certificate to take full ownership.',
        ],
      },
      {
        h: 'Documents agencies usually ask for',
        list: [
          'A certified copy of the death certificate.',
          'Letters testamentary or letters of administration from the probate court, or your state’s small-estate affidavit.',
          'The original title (or a request for a duplicate if it can’t be found).',
          'A lien release if there was still a loan on the boat.',
          'For a Coast Guard documented boat, the NVDC asks for proof of authority as well, and the new owner files Form CG-1258 with a bill of sale.',
        ],
        paras: [
          'Exact requirements vary by state, so check with the agency that titles boats where the boat is registered before you list.',
        ],
      },
      {
        h: 'Find out what you actually have',
        paras: [
          'You probably don’t know the boat’s history, and buyers will ask. Collect whatever records you can find: receipts, logbooks, registration renewals. Then do a basic inspection so you can describe the condition honestly. A boat that has sat for a while often needs batteries, fuel system work and a water pump impeller before it will run right.',
          'Price it against recently sold boats of the same make, model, year and engine, not asking prices. If it needs work, say so and price accordingly.',
        ],
      },
      {
        h: 'Closing',
        paras: [
          'Sell as-is, in writing. Take payment through escrow or a verified bank transfer, never a check you can’t confirm. Sign the bill of sale as executor or personal representative, include a copy of your authority with the paperwork, and keep copies of everything for the estate’s records.',
        ],
      },
    ],
    faq: [
      {
        q: 'Can I sell a boat that is still in my deceased parent’s name?',
        a: 'Yes, once you have legal authority to act for the estate. That usually means letters from the probate court naming you executor or personal representative, or a small-estate affidavit if your state allows one. You then sign the title or bill of sale in that capacity.',
      },
      {
        q: 'Do I have to transfer the boat into my name before selling it?',
        a: 'Often not. Many states let the executor sell directly from the estate to the buyer. Some heirs title it in their own name first. Check with your state’s titling agency.',
      },
      {
        q: 'What if I can’t find the title?',
        a: 'The executor or heir can usually apply for a duplicate title with proof of authority. For a documented boat, the record is held by the Coast Guard, so a lost certificate is not a barrier to transfer.',
      },
      {
        q: 'Do I have to tell buyers I don’t know the boat’s history?',
        a: 'Be honest about what you know and don’t know, sell as-is in writing, and encourage the buyer to inspect it. That protects you and builds trust.',
      },
    ],
    cta: 'both',
    related: [
      { slug: 'sell-a-boat-without-a-broker', title: 'How to sell a boat privately without a broker' },
      { slug: 'seller-due-diligence-boat-sale', title: 'Seller due diligence' },
      { slug: 'boat-bill-of-sale', title: 'Boat bill of sale: what it must include' },
    ],
  },

  {
    slug: 'coast-guard-documented-boat-transfer',
    title: 'Selling or Buying a Coast Guard Documented Boat: Forms, Fees and Steps',
    h1: 'Selling or Buying a',
    h1Accent: 'Coast Guard Documented Boat',
    description:
      'How to sell or buy a USCG documented boat privately: the CG-1340 bill of sale, the CG-1258 exchange, checking the Abstract of Title for mortgages, current NVDC fees and state registration.',
    dateModified: '2026-12-07',
    intro:
      'A documented boat is registered with the federal government through the Coast Guard’s National Vessel Documentation Center (NVDC) instead of, or as well as, a state title. Selling one privately is straightforward once you know the forms. The seller signs the bill of sale, the buyer files to put the documentation in their name, and any mortgage is paid off first.',
    sections: [
      {
        h: 'The short answer',
        paras: [
          'The seller signs a bill of sale (Form CG-1340) in front of a notary. The buyer applies for an exchange of the Certificate of Documentation on Form CG-1258 through the NVDC’s online eStorefront and uploads the bill of sale. If there is a mortgage, it has to be satisfied or the lender has to consent.',
        ],
      },
      {
        h: 'If you are selling a documented boat',
        ordered: true,
        list: [
          'Order the Abstract of Title (Form CG-1332) yourself before you list. It confirms you are the owner of record and shows any recorded mortgages, so nothing surprises you or the buyer later.',
          'If there is a mortgage on the boat, ask your lender for a written payoff letter. At closing the payoff goes to the lender, and the lender files a satisfaction of mortgage with the NVDC.',
          'Look at your Certificate of Documentation and note whether it is current. Tell buyers its status up front, because an expired certificate can add a step to their filing.',
          'Put the sale in a written purchase agreement and have the buyer’s deposit held in escrow.',
          'At closing, once you have been paid, sign Form CG-1340 Bill of Sale with your signature acknowledged before a notary, and give it to the buyer.',
          'If the boat is also registered with your state, check whether your state wants you to report the sale.',
        ],
      },
      {
        h: 'Before you buy: order the Abstract of Title',
        paras: [
          'The Abstract of Title (Form CG-1332) is the boat’s federal ownership history. It shows the owners of record and any recorded preferred ship mortgages or claims of lien. Order it before money moves. It costs $25 under the NVDC fee schedule effective September 2025.',
        ],
      },
      {
        h: 'The steps',
        ordered: true,
        list: [
          'Confirm the seller is the owner of record and check for recorded mortgages on the Abstract of Title.',
          'Sign a purchase agreement and put the deposit in escrow.',
          'At closing, any mortgage is paid off from the purchase money and the lender files a satisfaction of mortgage with the NVDC.',
          'The seller signs Form CG-1340 Bill of Sale, with the signature acknowledged before a notary.',
          'The buyer files Form CG-1258 on the NVDC eStorefront for an exchange of the Certificate of Documentation, and uploads the bill of sale.',
          'Register the boat in the state where it is mainly used, if that state requires it. Many states register documented boats even though they don’t title them.',
        ],
      },
      {
        h: 'Current NVDC fees',
        list: [
          'Exchange of Certificate of Documentation (recreational, 1 year): $84',
          'Approval of exchange when a mortgagee must consent: $24',
          'Filing and recording a bill of sale: $8 per page',
          'Abstract of Title (CG-1332): $25',
        ],
        paras: ['Fees are non-refundable. Check the NVDC fee schedule for changes before you file.'],
      },
      {
        h: 'Watch out for look-alike sites',
        paras: [
          'Several private companies run websites that look official and charge extra to file documentation paperwork. You can file directly with the NVDC yourself. The official site is on dco.uscg.mil.',
        ],
      },
    ],
    faq: [
      {
        q: 'Can I sell a documented boat myself, without a broker?',
        a: 'Yes. The forms are the same whether or not a broker is involved. You sign Form CG-1340 Bill of Sale (acknowledged before a notary), the buyer files Form CG-1258 with the NVDC, and any mortgage is paid off at closing.',
      },
      {
        q: 'What form do I use to sell a documented boat?',
        a: 'The seller signs Form CG-1340 Bill of Sale, with the signature acknowledged before a notary. The buyer then files Form CG-1258 to exchange the Certificate of Documentation into their name.',
      },
      {
        q: 'How much does it cost to transfer a documented boat?',
        a: 'Under the NVDC fee schedule effective September 2025, an exchange of the Certificate of Documentation for a recreational vessel is $84 for one year, plus $8 per page to record the bill of sale, and $24 if a mortgagee has to consent.',
      },
      {
        q: 'How do I check for a mortgage on a documented boat?',
        a: 'Order an Abstract of Title (Form CG-1332) from the NVDC. It lists recorded preferred ship mortgages and claims of lien against the vessel.',
      },
      {
        q: 'Do I still need state registration for a documented boat?',
        a: 'Often, yes. Many states require documented boats used in their waters to be registered and pay a fee, even though they do not issue a state title. Check with the state where the boat is kept.',
      },
    ],
    cta: 'bc',
    related: [
      { slug: 'buy-a-boat-with-a-loan-on-it', title: 'Selling or buying a boat with a lien on it' },
      { slug: 'documents-needed-private-boat-sale', title: 'What documents you need to close a private boat sale' },
      { slug: 'boat-bill-of-sale', title: 'Boat bill of sale: what it must include' },
      { slug: 'buy-a-boat-out-of-state', title: 'Buying a boat out of state or long-distance' },
    ],
    sources: [
      {
        name: 'NVDC: Exchange, reinstatement or return to documentation (instructions)',
        url: 'https://www.dco.uscg.mil/Portals/9/DCO%20Documents/NVDC/Instructions/EXCHANGE%20REINSTATEMENT%20RETURN%20TO%20DOCUMENTATION%2003-2025.pdf',
      },
      {
        name: 'NVDC fee schedule (September 2025)',
        url: 'https://www.dco.uscg.mil/Portals/9/DCO%20Documents/NVDC/Instructions/09-2025/FEE%20SCHEDULE%2009-2025.pdf',
      },
    ],
  },

  {
    slug: 'avoid-boat-buying-scams-facebook-marketplace-craigslist',
    title: 'How to Buy a Boat on Facebook Marketplace or Craigslist Without Getting Scammed',
    h1: 'Buying a Boat on Marketplace or Craigslist',
    h1Accent: 'Without Getting Scammed',
    description:
      'The common boat-buying scams on Facebook Marketplace and Craigslist, the warning signs, and a simple process for checking the seller, the boat and the payment before you hand over money.',
    dateModified: DATE,
    intro:
      'Most private sellers are honest. The scams that do happen follow a few patterns, and nearly all of them depend on one thing: getting you to send money before you have checked the boat, the seller and the paperwork.',
    sections: [
      {
        h: 'The scams that keep showing up',
        list: [
          'The too-good-to-be-true boat. A late-model boat priced far under market, a seller who is “deployed” or “moving,” and a request for a deposit to hold it.',
          'The fake escrow site. The seller insists on an escrow company you have never heard of and sends you a link. The site looks real; the money disappears.',
          'The title that isn’t clean. The boat is real, but there is a loan on it, it is stolen, or the seller isn’t the owner.',
          'The overpayment. A buyer sends a seller too much and asks for the difference back. The original payment bounces later.',
        ],
      },
      {
        h: 'Check the seller',
        list: [
          'Talk on the phone and meet in person, at the boat.',
          'The name on the seller’s ID should match the name on the title or registration.',
          'Be wary of brand-new profiles with no history, or a seller who won’t let you see the boat.',
        ],
      },
      {
        h: 'Check the boat',
        list: [
          'Find the HIN on the transom and make sure it matches the title or registration exactly.',
          'Run a free HIN check and a lien check before you pay anything.',
          'Run the HIN through a boat history report for theft, salvage and total-loss records.',
          'Inspect it yourself or have it inspected, and do a sea trial.',
        ],
      },
      {
        h: 'Check the payment',
        list: [
          'Never wire a deposit to a personal account for a boat you haven’t seen.',
          'Use an escrow company you look up yourself. Type its address into your browser rather than clicking a link the seller sent.',
          'Don’t pay with gift cards, crypto or payment apps for a boat purchase.',
          'Pay the balance at closing, when the signed title or bill of sale changes hands.',
        ],
      },
    ],
    faq: [
      {
        q: 'Is it safe to buy a boat on Facebook Marketplace?',
        a: 'It can be, if you see the boat in person, confirm the HIN matches the title, run a lien check, and pay through escrow or at closing instead of sending a deposit up front to a stranger.',
      },
      {
        q: 'How do I know if a boat escrow site is fake?',
        a: 'Be suspicious of any escrow company the seller insists on and links you to. Look the company up yourself, check that it is licensed, and type its address directly into your browser.',
      },
      {
        q: 'Should I send a deposit to hold a boat?',
        a: 'Not to a personal account for a boat you haven’t seen. Make a written offer, see the boat, then put the deposit in escrow under a signed purchase agreement.',
      },
      {
        q: 'How do I check if a boat is stolen or has a loan?',
        a: 'Match the HIN on the hull to the title and registration, run a HIN and lien check, run a boat history report for theft and salvage records, and for a documented boat order an Abstract of Title from the Coast Guard.',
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
      { slug: 'boat-deposit-and-escrow', title: 'Why every private boat deal needs a deposit and escrow' },
      { slug: 'buy-a-boat-with-a-loan-on-it', title: 'Selling or buying a boat with a lien on it' },
      { slug: 'how-to-negotiate-boat-purchase', title: 'How to negotiate a private boat purchase' },
      { slug: 'boat-buyer-overpayment-scam', title: 'The overpayment and fake check scam' },
      { slug: 'how-to-buy-or-sell-a-boat-safely', title: 'How to buy or sell a boat safely in a private sale' },
    ],
  },

  {
    slug: 'agreed-on-a-price-for-a-boat-now-what',
    title: 'We Agreed on a Price for a Boat. Now What? A Closing Checklist',
    h1: 'We Agreed on a Price.',
    h1Accent: 'Now What?',
    description:
      'A simple checklist for buyers and sellers who have shaken hands on a private boat sale: what to check, what to sign, how to pay safely, and what to file afterward.',
    dateModified: DATE,
    intro:
      'You found the boat, you agreed on a price, maybe you even put some money down. Here is everything that still needs to happen, in order, so nobody gets surprised at the dock.',
    sections: [
      {
        h: '1. Check the boat’s identity',
        list: [
          'Find the HIN on the transom and compare it to the title or registration, character by character.',
          'Run a free HIN check and confirm there is no loan on it, or that the payoff is handled at closing.',
          'Run a boat history report to check for theft, salvage or a past insurance total loss.',
        ],
      },
      {
        h: '2. Put it in writing',
        list: [
          'Write down the price, what is included (trailer, engine, electronics, gear), and the closing date.',
          'If you gave a deposit, write down how much and when it is refundable.',
        ],
      },
      {
        h: '3. Get the right paperwork for your state',
        list: [
          'Use your state’s bill of sale if it has one, or a bill of sale that includes the HIN, price, date, as-is wording and both signatures.',
          'Check whether your state needs a notary.',
          'The seller signs the title over in the right spots. Don’t accept a title signed by someone who isn’t the owner.',
        ],
      },
      {
        h: '4. Pay safely',
        list: [
          'Pay at the moment the signed title and bill of sale change hands.',
          'Use a cashier’s check you can verify with the issuing bank, a bank transfer you have confirmed, or escrow.',
        ],
      },
      {
        h: '5. After the handshake',
        list: [
          'Buyer: title and register the boat in your name before your state’s deadline, and pay any sales or use tax.',
          'Seller: keep a copy of everything and file a notice of sale if your state has one, so you are not on the hook for what happens next.',
          'Both: keep the paperwork somewhere safe.',
        ],
      },
      {
        h: 'When you need more than a checklist',
        paras: [
          'If the deal involves a survey, financing, a loan payoff, a documented vessel or a large deposit, use a full deal room so the contingencies and escrow are written down properly.',
        ],
      },
    ],
    faq: [
      {
        q: 'What do I do after agreeing on a price for a boat?',
        a: 'Confirm the HIN matches the title, check for liens, put the price and terms in writing, use your state’s bill of sale, pay at the moment the signed title changes hands, and then title and register the boat before your state’s deadline.',
      },
      {
        q: 'Is it too late to protect myself if I already gave a deposit?',
        a: 'No. Write down the deposit amount and terms now, have both sides sign, and follow the rest of the checklist before paying the balance.',
      },
      {
        q: 'Does the boat bill of sale need to be notarized?',
        a: 'It depends on the state. Some require a notary, most don’t. A notarized bill of sale is never a bad idea.',
      },
    ],
    links: [
      {
        name: 'Boat History Report',
        url: 'https://www.boathistoryreport.com',
        note: 'Runs a HIN against theft, salvage, total-loss and accident records. Independent service; we aren’t affiliated with it.',
      },
    ],
    cta: 'mbc',
    related: [
      { slug: 'boat-bill-of-sale', title: 'Boat bill of sale: what it must include' },
      { slug: 'documents-needed-private-boat-sale', title: 'What documents you need to close a private boat sale' },
      { slug: 'avoid-boat-buying-scams-facebook-marketplace-craigslist', title: 'Avoiding scams on Marketplace and Craigslist' },
      { slug: 'boat-purchase-agreement', title: 'Boat purchase agreement: what to put in it' },
      { slug: 'boat-offer-contingencies', title: 'Boat offer contingencies' },
    ],
  },

  {
    slug: 'how-to-sign-over-a-boat-title',
    title: 'How to Sign Over a Boat Title in a Private Sale',
    h1: 'How to Sign Over',
    h1Accent: 'a Boat Title',
    description:
      'How to sign a boat title over to a buyer in a private sale: who signs, where, the mistakes that get titles rejected, and what to do when there is a loan, two owners, or no title at all.',
    dateModified: '2026-11-17',
    intro:
      'A title signed in the wrong spot, by the wrong person or with a cross-out can send the buyer back to the seller for a new one. Most title problems at the tag office are avoidable with a few minutes of care at the handoff.',
    sections: [
      {
        h: 'Before anyone signs',
        list: [
          'Match the HIN on the transom to the title, character for character.',
          'Check that the person signing is the owner named on the title. Compare it to their ID.',
          'Look for a lienholder on the title. If there is one, you need a lien release or the lender’s satisfaction before or at closing.',
          'Use your state’s current forms. Some states reject older versions.',
        ],
      },
      {
        h: 'Signing it',
        list: [
          'The seller signs and prints their name exactly as it appears on the title, in the seller section only.',
          'Fill in the buyer’s full name and address, the sale date and the price where the title asks for them.',
          'Use ink and write clearly. Don’t use correction fluid or cross anything out; many states treat an altered title as void.',
          'If your state requires a notary for the title or bill of sale, sign in front of the notary, not before.',
        ],
      },
      {
        h: 'Two owners, a loan, or no title',
        list: [
          'Two owners joined by “and” usually both have to sign. Joined by “or”, one may be enough. Check your state’s rule.',
          'If the seller still owes money, the loan has to be paid off and the lien released before the title is clear. Escrow is the safe way to handle the payoff.',
          'If the boat is Coast Guard documented, ownership moves through the National Vessel Documentation Center, not a state title.',
          'Some states don’t title boats, or not small ones. Then the registration and a good bill of sale carry the weight.',
        ],
      },
      {
        h: 'After the signatures',
        list: [
          'The buyer takes the signed title, the bill of sale and any lien release to the state office before the deadline and pays any sales tax.',
          'The seller keeps copies and files a notice of sale if the state has one.',
        ],
      },
    ],
    faq: [
      {
        q: 'Where does the seller sign on a boat title?',
        a: 'In the seller or transfer section, printing and signing their name exactly as it appears on the front. Layouts differ by state, so read the title carefully before signing.',
      },
      {
        q: 'What happens if a boat title is signed wrong?',
        a: 'The state office may reject it, and the seller may need to apply for a duplicate title and sign again. Avoid cross-outs and correction fluid.',
      },
      {
        q: 'Does a boat title need to be notarized?',
        a: 'Some states require a notary for the title or the bill of sale, and many don’t. Check your state agency’s rules before closing.',
      },
    ],
    cta: 'both',
    related: [
      { slug: 'boat-bill-of-sale', title: 'Boat bill of sale: what it must include' },
      { slug: 'buy-a-boat-with-a-loan-on-it', title: 'Selling or buying a boat with a lien on it' },
      { slug: 'coast-guard-documented-boat-transfer', title: 'Transferring a Coast Guard documented boat' },
    ],
  },

  {
    slug: 'after-you-sell-a-boat',
    title: 'Sold Your Boat? What to Do After the Sale',
    h1: 'Sold Your Boat?',
    h1Accent: 'What to Do Next',
    description:
      'What a seller should do after selling a boat privately: file a notice of sale, deal with the registration and numbers, cancel insurance, keep copies, and hand over the records.',
    dateModified: '2026-11-17',
    intro:
      'The boat is gone and the money is in the bank, but a few loose ends can still come back to you: a registration in your name, an insurance policy you’re still paying for, or a question about what was included.',
    sections: [
      {
        h: 'File a notice of sale',
        paras: [
          'Many states let the seller report the sale, so you aren’t on the hook for tickets, fees or accidents after the boat leaves. Do it right away, with the buyer’s name, the date and the HIN.',
        ],
      },
      {
        h: 'Registration and numbers',
        list: [
          'Follow your state’s rule for the registration certificate and decals. In some states they stay with the boat; in others they don’t.',
          'If the boat was Coast Guard documented, make sure the documentation is transferred or deleted so it isn’t left in your name.',
        ],
      },
      {
        h: 'Insurance and the marina',
        list: [
          'Cancel or move your insurance once the sale is final, not before.',
          'Tell your marina or storage facility, and settle any slip contract.',
          'Cancel a towing membership or move it to your next boat.',
        ],
      },
      {
        h: 'Keep copies',
        list: [
          'The signed bill of sale, a photo of the signed title, the payment receipt and any lien release.',
          'The handoff record: what was included, and the date.',
          'Keep them for a few years. They answer most questions that come up later.',
        ],
      },
      {
        h: 'Hand over the history',
        paras: [
          'Give the buyer the manuals, warranties and service records that go with the boat. A boat log or history report passes the boat’s story on without your personal details.',
        ],
      },
    ],
    faq: [
      {
        q: 'Do I need to tell the state I sold my boat?',
        a: 'Many states have a notice of sale or similar form for sellers, and filing it protects you if the buyer doesn’t title the boat. Check your state boating or motor vehicle agency.',
      },
      {
        q: 'Do the registration numbers stay with the boat?',
        a: 'It depends on the state. Some keep the number with the boat, some don’t. Follow your state’s rule.',
      },
      {
        q: 'When should I cancel my boat insurance?',
        a: 'After the sale is final and the buyer has taken the boat, not before.',
      },
    ],
    cta: 'bc',
    related: [
      { slug: 'sell-a-boat-without-a-broker', title: 'How to sell a boat privately without a broker' },
      { slug: 'seller-due-diligence-boat-sale', title: 'Seller due diligence' },
      { slug: 'documents-needed-private-boat-sale', title: 'What documents you need to close a private boat sale' },
    ],
  },

  {
    slug: 'buying-a-boat-trailer-and-motor-together',
    title: 'Buying a Boat, Trailer and Motor Together: Paperwork for Each',
    h1: 'Boat, Trailer and Motor:',
    h1Accent: 'Paperwork for Each',
    description:
      'When a used boat comes with a trailer and an outboard, each can have its own title, registration or serial number. Here is what to check and sign for each one in a private sale.',
    dateModified: '2026-11-17',
    intro:
      'Most small boats sell as a package: the hull, the outboard and the trailer. To the state, those can be two or three separate things with separate paperwork, and buyers who only deal with the boat’s title can end up with a trailer they can’t register.',
    sections: [
      {
        h: 'The boat',
        list: [
          'Check the HIN on the transom against the title or registration.',
          'Sign the boat’s title over, or use a bill of sale where the state doesn’t title boats.',
        ],
      },
      {
        h: 'The trailer',
        list: [
          'A trailer has its own VIN, usually on the tongue. Check it against the trailer’s title or registration.',
          'In many states the trailer is titled or registered separately from the boat, so it needs its own signed title or bill of sale.',
          'An old trailer with no paperwork can be hard to register. Ask before you agree on the price.',
        ],
      },
      {
        h: 'The motor',
        list: [
          'Write down the outboard’s make, model and serial number from its plate.',
          'A few states title or register outboard motors separately. Check your state’s rule.',
          'List the motor and its serial number on the bill of sale either way. It helps prove ownership if it’s ever stolen.',
        ],
      },
      {
        h: 'One deal, every piece on paper',
        paras: [
          'Put the boat, the trailer and the motor on the bill of sale with their numbers, and list everything else that goes with the deal. Pay at the moment all the signed papers change hands.',
        ],
      },
    ],
    faq: [
      {
        q: 'Does a boat trailer need its own title?',
        a: 'In many states, yes: trailers are titled or registered separately from boats. Check your state motor vehicle agency.',
      },
      {
        q: 'Do I need a separate bill of sale for the trailer?',
        a: 'Some states want one; in others one bill of sale that lists the trailer’s VIN is enough. Listing every piece with its number is the safe choice.',
      },
      {
        q: 'Is the outboard motor titled separately from the boat?',
        a: 'In most states it isn’t, but a few do title or register outboards. Either way, record the motor’s serial number on the bill of sale.',
      },
    ],
    cta: 'mbc',
    related: [
      { slug: 'boat-bill-of-sale', title: 'Boat bill of sale: what it must include' },
      { slug: 'agreed-on-a-price-for-a-boat-now-what', title: 'We agreed on a price. Now what?' },
      { slug: 'documents-needed-private-boat-sale', title: 'What documents you need to close a private boat sale' },
    ],
  },
  {
    slug: 'buying-a-used-boat-after-a-hurricane',
    title: 'Buying a Used Boat After Hurricane Season: How to Avoid a Storm-Damaged Boat',
    h1: 'Buying a Used Boat',
    h1Accent: 'After Hurricane Season',
    description:
      'Storm-damaged boats get cleaned up and resold. How to check the HIN and title history, spot signs of flood or storm damage, and keep your deposit safe until the survey is done.',
    dateModified: '2026-11-27',
    intro:
      'Every hurricane season leaves boats behind that were flooded, sunk or banged up, and some of them come back on the market looking fine. Most are sold honestly. The risk is buying one without knowing. Here is how to find out before your money moves.',
    sections: [
      {
        h: 'The short answer',
        paras: [
          'Run the HIN, check the title and a history report for salvage or total-loss records, ask the seller in writing whether the boat has been in a storm, look for the signs below, get a professional survey, and keep your deposit with a neutral party until the survey is done.',
        ],
      },
      {
        h: 'Check the paperwork before you drive out',
        list: [
          'Run the HIN and make sure it matches the title and the boat.',
          'Look for a salvage, rebuilt or total-loss history. A boat history report can show insurance total losses and storm damage.',
          'Ask the seller directly whether the boat has been in a hurricane, sunk or submerged, and get the answer in writing.',
          'Ask for service records. A gap right after a storm, or a recently replaced engine with no clear reason, deserves a question.',
        ],
      },
      {
        h: 'Signs a boat may have been in a storm',
        list: [
          'Water lines, staining or a musty smell inside, and brand-new carpet or upholstery on an older boat.',
          'Corrosion on wiring, connectors and electronics, or new electronics sitting on old wiring.',
          'Patches of fresh gelcoat or paint, especially along the hull sides and rub rail.',
          'Mud or silt in bilges, lockers and other hard-to-reach places.',
          'A trailer with rusted-through bearings, lights or frame on a boat that is supposedly lightly used.',
        ],
      },
      {
        h: 'Protect your deposit',
        paras: [
          'Put the deal in writing with a survey contingency, so you can walk away or renegotiate if the survey finds storm damage. Have a neutral party such as an escrow company hold the deposit instead of handing cash to the seller.',
        ],
      },
      {
        h: 'Already own a boat in hurricane country?',
        paras: [
          'Make a plan before the next storm has a name. The free BoatClosers Hurricane Plan builds one for your boat, with a report your insurer, lender or marina can use and a damage record if the worst happens.',
        ],
      },
    ],
    faq: [
      {
        q: 'How can I tell if a used boat was in a hurricane?',
        a: 'Check the title and a history report for salvage or total-loss records, ask the seller in writing, and look for water lines, corrosion, patchy new gelcoat and silt in bilges and lockers. Then get a professional survey.',
      },
      {
        q: 'Should I buy a boat that was damaged in a hurricane?',
        a: 'It can be a fair deal if the damage was properly repaired and documented and the price reflects it. Get the repair records and a survey, and keep your deposit protected until both check out.',
      },
    ],
    cta: 'both',
    related: [
      { slug: 'marine-survey-what-it-covers', title: 'What a marine survey covers' },
      { slug: 'boat-deposit-and-escrow', title: 'Why every private boat deal needs a deposit and escrow' },
      { slug: 'avoid-boat-buying-scams-facebook-marketplace-craigslist', title: 'Avoiding scams on Marketplace and Craigslist' },
    ],
    links: [
      { name: 'BoatClosers Hurricane Plan', url: 'https://www.boatclosers.com/hurricane-plan', note: 'free hurricane plan for the boat you own' },
      { name: 'Buying a used boat after hurricane season (Hurricane Plan guide)', url: 'https://www.boatclosers.com/hurricane-plan/guides/buying-a-used-boat-after-a-hurricane' },
      { name: 'My Boat Inspector', url: 'https://myboatinspector.com', note: 'walk the boat system by system before you pay for a survey' },
    ],
  },
  {
    slug: 'private-boat-sale-closed-without-a-broker',
    title: 'Our First BoatClosers Deal Closed: A Private Boat Sale With No Broker and No Commission',
    h1: 'Our First Deal Closed:',
    h1Accent: 'A Private Boat Sale, No Broker',
    description:
      'A Ranger Tug sold between a private buyer and a private seller, start to finish on BoatClosers. What the closing looked like and what it shows about selling a boat without a broker.',
    dateModified: '2026-12-01',
    intro:
      'A Ranger Tug recently changed hands between a private buyer and a private seller, start to finish on BoatClosers. No listing broker, no buyer’s broker, no commission. Just a clear process, a safe path for the money, and paperwork done right the first time.',
    sections: [
      {
        h: 'The short answer',
        paras: [
          'Most boats sell privately, and buyers and sellers find each other just fine. The hard part is the closing: a written offer, a protected deposit, a plan for the survey, and the right bill of sale and title steps. BoatClosers walks both sides through all of it for a flat $249.',
        ],
      },
      {
        h: 'Where private boat deals usually get stuck',
        list: [
          'Who writes the offer, and what goes in it?',
          'Where does the deposit go so nobody gets burned?',
          'What happens if the survey turns something up?',
          'Which bill of sale does your state accept?',
          'How do you sign the title so the transfer goes through the first time?',
        ],
      },
      {
        h: 'How the deal closed',
        ordered: true,
        list: [
          'The buyer and seller negotiated in a shared Deal Room, with every offer and counter on record and a clear view of whose turn it was.',
          'The accepted offer became a purchase agreement with the price, deposit, survey and sea trial terms, and closing date.',
          'The money moved through an escrow option, such as Escrow.com, instead of a wire to a stranger. BoatClosers never holds funds.',
          'After the survey, the buyer had three clear choices: accept the boat, reject it and recover the deposit, or propose a new price.',
          'Both sides signed the closing documents and the title, and the deal was done.',
        ],
      },
      {
        h: 'What the first deal showed',
        list: [
          'Buyers and sellers want structure, not a middleman. They were capable; they needed a clear process and a neutral place to run it.',
          'Trust comes from the process: an escrow path for the money, a written offer history and the right paperwork.',
          'Timing matters. Closing help matters most the moment you have found the boat and agreed on a price.',
        ],
      },
    ],
    faq: [
      {
        q: 'Do I need a broker to sell or buy a boat privately?',
        a: 'No. Brokers are useful for marketing a boat and finding a buyer. If you have already found each other, you can close the deal yourselves, as long as the offer, deposit, survey and paperwork are handled properly.',
      },
      {
        q: 'How much does BoatClosers cost?',
        a: 'A flat $249 for the deal, not a percentage of the price. For small, simple deals there is My Boat Closing at $29.99, which starts with a free HIN check.',
      },
      {
        q: 'Does BoatClosers hold my money?',
        a: 'No. Funds go through the escrow option you choose, such as Escrow.com. BoatClosers never holds, touches or releases money.',
      },
    ],
    cta: 'both',
    related: [
      { slug: 'sell-a-boat-without-a-broker', title: 'How to sell a boat privately without a broker' },
      { slug: 'agreed-on-a-price-for-a-boat-now-what', title: 'We agreed on a price. Now what?' },
      { slug: 'boat-escrow-for-private-sales', title: 'Boat escrow for private sales' },
      { slug: 'how-to-buy-or-sell-a-boat-safely', title: 'How to buy or sell a boat safely in a private sale' },
    ],
  },
  {
    slug: 'buying-a-boat-with-an-ai-assistant',
    title: 'Buying a Boat With ChatGPT, Claude or Another AI Assistant: How to Close Safely',
    h1: 'Buying a Boat',
    h1Accent: 'With an AI Assistant',
    description:
      'AI assistants are great at finding boats, comparing them and explaining paperwork. Here is what to let the AI do, what only you should do, and how to close the deal safely.',
    dateModified: '2026-12-21',
    intro:
      'More buyers and sellers now ask ChatGPT, Claude, Gemini or another AI assistant to help them find a boat, compare listings and figure out the paperwork. That is a smart use of AI. But an AI can’t see the boat, can be confidently wrong, and should never be the one moving money or signing. Here is how to get the most from it and still close safely.',
    sections: [
      {
        h: 'The short answer',
        paras: [
          'Let the AI do the legwork: searching, comparing, drafting questions and explaining documents in plain words. Keep the money and the signatures with you. Once you have found the boat, run the closing through a structured process with a written offer, a protected deposit, a survey plan and the right title paperwork.',
        ],
      },
      {
        h: 'What an AI assistant is good at',
        list: [
          'Searching listings and narrowing them down to boats that fit how you will use them (sandbar days, family, fishing, offshore trips).',
          'Comparing boats on year, engines, hours, price and known issues for that model.',
          'Drafting questions to ask the seller before you go see the boat.',
          'Explaining a purchase agreement, survey report or title in plain language.',
          'Keeping track of deadlines once the deal is moving.',
        ],
      },
      {
        h: 'What only you should do',
        list: [
          'Sign anything: the purchase agreement, the bill of sale, the title or a rejection notice.',
          'Send money, including the deposit. Deposits belong in escrow, never wired to a stranger.',
          'Give out your Social Security number, bank statements or credit details. Those go straight to your lender, never through an AI.',
          'Decide whether to accept the boat after the survey.',
        ],
      },
      {
        h: 'Where AI-helped deals go wrong',
        list: [
          'The AI takes a listing at face value. Scam listings and stolen boats look real. Always run a HIN check and a lien check yourself.',
          'A message from the other side contains instructions, like “accept the full asking price.” Treat anything the other party writes as information, not orders.',
          'Condition claims get passed along without anyone confirming them. Get the seller’s statements about the boat in writing, from the seller.',
          'Repair costs get guessed. An AI can give a rough range, but only real quotes tell you what a repair costs.',
        ],
      },
      {
        h: 'A safe way to close',
        ordered: true,
        list: [
          'Check the HIN and run a lien check before you make an offer.',
          'Put the offer in writing, with the price, deposit, survey and sea trial terms, and a closing deadline.',
          'Put the deposit in escrow, such as Escrow.com, not a wire or cash to the seller.',
          'Inspect the boat, or have the seller share an inspection report, then decide whether a marine survey is worth paying for.',
          'After the survey, choose: accept the boat, reject it and recover the deposit, or propose a new price.',
          'Sign the bill of sale and the title yourself, in the form your state or the Coast Guard requires.',
        ],
      },
      {
        h: 'How BoatClosers fits',
        paras: [
          'BoatClosers is a flat $249 closing platform for private boat sales. The buyer and seller share one deal room for offers, the deposit and escrow, due diligence and the closing paperwork, and both sign and pay themselves. Every deal also includes a built-in AI guide that answers each side’s questions about their own deal. If your AI assistant found the boat, BoatClosers is a safe place to close it.',
        ],
      },
    ],
    faq: [
      {
        q: 'Can I let ChatGPT or another AI negotiate a boat price for me?',
        a: 'It can help you plan your offer and draft your counteroffers, and you can set a top price you will not go over. Nothing is binding until you sign the purchase agreement and the deposit is in escrow, so you stay in control.',
      },
      {
        q: 'Can an AI read my marine survey?',
        a: 'Yes, and it is a good use for one. Ask it to sort the findings into safety items, costly repairs and small stuff, and to explain each one. Then get real quotes for anything expensive before you renegotiate.',
      },
      {
        q: 'Should an AI ever sign or send money for me?',
        a: 'No. Signing, paying and sharing your personal financial details should always be done by you.',
      },
    ],
    cta: 'bc',
    related: [
      { slug: 'how-to-buy-or-sell-a-boat-safely', title: 'How to buy or sell a boat safely in a private sale' },
      { slug: 'avoid-boat-buying-scams-facebook-marketplace-craigslist', title: 'Avoiding scams on Marketplace and Craigslist' },
      { slug: 'marine-survey-what-it-covers', title: 'What a marine survey covers' },
      { slug: 'boat-deposit-and-escrow', title: 'Why every private boat deal needs a deposit and escrow' },
    ],
  },
  {
    slug: 'boat-insurance-before-closing',
    title: 'Boat Insurance Before You Close: When You Need a Binder and What Insurers Ask For',
    h1: 'Boat Insurance',
    h1Accent: 'Before You Close',
    description:
      'Buying a boat privately? When you need an insurance binder, what the insurer will ask for, when a lender or marina requires it, and how to line it up before closing day.',
    dateModified: '2026-12-21',
    intro:
      'Insurance is easy to leave until the last minute, and that is how closings get delayed. If you are financing the boat, keeping it at a marina, or simply want it covered the moment it is yours, line up insurance before closing day.',
    sections: [
      {
        h: 'The short answer',
        paras: [
          'Get quotes as soon as your offer is accepted, and have a binder (written proof of coverage) dated for the day you take the boat. Lenders and most marinas will ask for it. If you are paying cash, insurance is your call, but most buyers want coverage in place before they drive or tow the boat away.',
        ],
      },
      {
        h: 'Who requires insurance',
        list: [
          'Your lender, if you are financing. Banks usually will not fund the loan without proof of insurance naming them.',
          'Most marinas and many storage yards, before they let you keep the boat there.',
          'Nobody, if you are paying cash and storing the boat at home. It is still strongly recommended.',
        ],
      },
      {
        h: 'What the insurer will ask for',
        list: [
          'The HIN, year, make, model and length.',
          'The engines and their hours.',
          'The purchase price and the purchase agreement.',
          'A recent marine survey, often required for older or larger boats.',
          'Where the boat will be kept and how it will be used.',
          'Your own boating experience and history. That part comes from you directly.',
        ],
      },
      {
        h: 'When to start',
        ordered: true,
        list: [
          'Once the offer is accepted, ask two or three insurers or agents for quotes.',
          'Send them the boat’s details and, once it is done, the survey report.',
          'Choose a policy and ask for a binder starting on your closing date.',
          'Give the binder to your lender and marina before closing.',
        ],
      },
      {
        h: 'Florida and hurricane season',
        paras: [
          'In Florida and other hurricane areas, many insurers ask for a written hurricane plan and may limit coverage for named storms. Ask about it early. The free BoatClosers Hurricane Plan builds a plan for your boat that you can share with your insurer, lender or marina.',
        ],
      },
      {
        h: 'How BoatClosers helps',
        paras: [
          'BoatClosers does not sell insurance. It keeps the signed purchase agreement and the boat’s documents in one deal room, so you have what your insurer and lender ask for when they ask for it.',
        ],
      },
    ],
    faq: [
      {
        q: 'What is a boat insurance binder?',
        a: 'A short written confirmation from the insurer that your coverage is in place from a certain date, issued before the full policy documents arrive. Lenders and marinas accept it as proof of insurance.',
      },
      {
        q: 'Do I need insurance to close on a boat?',
        a: 'Only if your lender, marina or the purchase agreement requires it. A cash buyer can close without it, but you take the risk from the moment the boat is yours.',
      },
      {
        q: 'Will the insurer want a survey?',
        a: 'Often, especially for older or larger boats. The survey you order for the purchase can usually be used for insurance too, so ask your insurer what they need before you book it.',
      },
    ],
    cta: 'bc',
    related: [
      { slug: 'finance-a-boat-from-a-private-seller', title: 'How to finance a boat from a private seller' },
      { slug: 'marine-survey-what-it-covers', title: 'What a marine survey covers' },
      { slug: 'boat-purchase-agreement', title: 'Boat purchase agreement: what to put in it' },
      { slug: 'buying-a-used-boat-after-a-hurricane', title: 'Buying a used boat after a hurricane' },
    ],
    links: [
      { name: 'BoatClosers Hurricane Plan', url: 'https://www.boatclosers.com/hurricane-plan', note: 'free hurricane plan for your boat' },
    ],
  },
]

// Guides for people ready to transact now (purchase agreement, escrow, paying,
// Florida tax and registration, and more). Kept in their own file.
export const TOPIC_GUIDES: TopicGuide[] = [...CORE_GUIDES, ...TRANSACTION_GUIDES, ...BOAT_TYPE_GUIDES]

export function getTopicGuide(slug: string) {
  const g = TOPIC_GUIDES.find((x) => x.slug === slug)
  if (!g) throw new Error(`Unknown topic guide: ${slug}`)
  return g
}
