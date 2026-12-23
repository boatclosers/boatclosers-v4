// The free AI prompts on /boat-ai-prompts. People copy one into ChatGPT, Claude
// or another AI and fill in the [brackets]. The prompts never mention BoatClosers:
// only the page around them does. `id` is the link to one prompt (#lowball), used
// by our posts, so don't change an id once it has been shared.

export type BoatPrompt = {
  id: string
  title: string
  when: string
  prompt: string
  more: { label: string; href: string }
}

export const PROMPT_GROUPS: { id: string; heading: string; prompts: BoatPrompt[] }[] = [
  {
    id: 'buyers',
    heading: 'Prompts for buyers',
    prompts: [
      {
        id: 'check-the-boat',
        title: 'Check the boat before you offer',
        when: 'Use it when you’ve found a boat and haven’t made an offer yet.',
        prompt:
          "I'm looking at a used boat from a private seller: [year, make, model, engines and hours], asking $[price], in [state]. First, ask me up to 5 questions, one at a time, about what I know so far. If I say \"skip\", go straight to the lists. Then give me: 1) a walk-around checklist for this kind of boat, 2) the problems that cost the most to fix, 3) the paperwork I should see before I offer, including the HIN, title, registration and any loan or lien, and 4) what should make me walk away. Tell me what needs a marine surveyor or mechanic. If you aren't sure about this exact model, say so instead of guessing.",
        more: { label: 'Run the free HIN check', href: '/hin-check' },
      },
      {
        id: 'ask-the-seller',
        title: 'Questions to ask the seller',
        when: 'Use it before you call or drive out to see the boat.',
        prompt:
          "I'm about to contact the private seller of this boat. Here is the listing: [paste the listing]. Write the 10 most important questions to ask, in the order I should ask them, based on what the listing says and what it leaves out. For each one, tell me what a good answer sounds like and what answer should worry me. Then write a short, friendly first message I can send with only the top 3 questions.",
        more: { label: '7 things to check before you send a deposit', href: '/found-the-boat' },
      },
      {
        id: 'first-offer',
        title: 'Write a fair first offer',
        when: 'Use it when you’ve seen the boat and want it.',
        prompt:
          "I want to make an offer on a [year, make, model] listed at $[price] in [state]. Here's what I found when I looked at it: [problems, hours, age of engines, anything missing]. Here are similar boats for sale: [paste 2 or 3 listings, or write none]. Help me pick an opening offer and a top price, and show your reasoning. Don't make up comparable sales. Then write a polite offer message that covers price, deposit, time for a survey and sea trial, how I get my deposit back if the boat fails, what stays with the boat, a closing date, and the date my offer expires. Keep my top price out of the message. Say that nothing is final until we both sign a written purchase agreement.",
        more: { label: 'How to negotiate a private boat purchase', href: '/guides/how-to-negotiate-boat-purchase' },
      },
      {
        id: 'survey',
        title: 'Make sense of the survey',
        when: 'Use it when the survey is back and you need to decide.',
        prompt:
          "I'm buying a [year, make, model] for $[agreed price]. My deadline to accept or reject it is [date]. Here are the survey and sea trial findings: [paste the findings, with names and addresses removed]. Sort them into: 1) unsafe, fix before using the boat, 2) expensive, 3) normal for its age. Tell me which ones could hold up insurance or a loan, which ones need a written repair quote, and don't guess at costs you can't support. Then lay out my choices: take it as is, ask for a lower price, ask for repairs, or walk away. Write a calm message to the seller for the choice that fits best. Remind me to get any change in writing, signed by both of us, before my deadline.",
        more: { label: 'What to do when a survey comes back bad', href: '/guides/boat-survey-came-back-bad' },
      },
    ],
  },
  {
    id: 'sellers',
    heading: 'Prompts for sellers',
    prompts: [
      {
        id: 'paperwork',
        title: 'Get your paperwork ready',
        when: 'Use it before you list, or as soon as a buyer shows up.',
        prompt:
          "I'm selling my [year, make, model] myself in [state]. It is [state titled / Coast Guard documented / not sure]. There [is / is not] a loan on it. It [does / does not] come with a trailer. The title is in the name of [just me / me and someone else / a company]. Give me a checklist of every document I need, in the order I should get them, and what usually holds up a sale. Cover the loan payoff and lien release, who has to sign, and whether the motor or trailer needs its own title. Tell me exactly which state or Coast Guard office to confirm each item with, because rules change.",
        more: { label: 'Documents you need for a private boat sale', href: '/guides/documents-needed-private-boat-sale' },
      },
      {
        id: 'lowball',
        title: 'Answer the lowball',
        when: 'Use it when somebody offers half.',
        prompt:
          "I'm selling my [year, make, model] for $[price]. A buyer just sent this: [paste the message]. Here's what's true about my boat: [hours, recent work, known problems]. The lowest I'd take is $[amount]. Keep that number private and never put it in a reply. Write 3 short replies I can text back: one friendly, one funny, one firm. Each should hold my price or make a small counter, give one real reason the boat is worth it, and ask for a written offer with a deposit. Use only the facts I gave you, and don't say anything my known problems contradict.",
        more: { label: 'Have a serious buyer? Here’s what to do next', href: '/have-a-buyer' },
      },
      {
        id: 'fake-buyer',
        title: 'Spot a fake buyer',
        when: 'Use it when something feels off.',
        prompt:
          "I'm selling a boat for $[price] and I want to know if this buyer is real. Here are their messages: [paste them, with phone numbers and addresses removed]. List anything that matches a known scam, such as paying more than the price, a cashier's check, a shipper I have to pay, buying without seeing the boat, asking for a verification code, sending me to a site to buy a report, or picking an escrow company I've never heard of. Tell me what looks normal too. Then give me 3 simple things to ask that a real buyer won't mind. Explain how to confirm the money is really mine before I hand over the title or the keys. Don't tell me it's safe just because you see no red flags.",
        more: { label: 'The boat buyer overpayment scam', href: '/guides/boat-buyer-overpayment-scam' },
      },
    ],
  },
  {
    id: 'both-sides',
    heading: 'Prompts for both sides',
    prompts: [
      {
        id: 'handshake',
        title: 'Handshake to closed',
        when: 'Use it when you’ve agreed on a price and don’t know what comes next.',
        prompt:
          'I just agreed to [buy / sell] a [year, make, model] for $[price] in [state], with no broker. We have nothing in writing yet. List every step from here to the title being transferred. For each step, tell me who does it, what gets signed, and what can go wrong. Include the purchase agreement, deposit, survey and sea trial, loan or lien check, insurance, final payment, bill of sale, and title. Mark the steps where people lose money. Finish with the 3 things I should do today. Tell me what to confirm with my state.',
        more: { label: 'Agreed on a price? Now what', href: '/guides/agreed-on-a-price-for-a-boat-now-what' },
      },
      {
        id: 'deposit',
        title: 'Who holds the deposit',
        when: 'Use it before any money moves.',
        prompt:
          "I'm [buying / selling] a boat for $[price] with someone I don't know, and we're talking about a $[amount] deposit. Compare the ways to handle it: paid straight to the seller, held by an escrow company, or no deposit. For each one, tell me the risk to the buyer and the risk to the seller. Then list what our written agreement should say about the deposit: when it's due, who holds it, when the buyer gets it back, when the seller keeps it, and the deadline. Tell me how to check that an escrow company is real. Explain it in plain words, and tell me when it's worth asking a lawyer.",
        more: { label: 'How deposits and escrow work', href: '/guides/boat-deposit-and-escrow' },
      },
      {
        id: 'closing-day',
        title: 'Closing day',
        when: 'Use it a few days before you meet.',
        prompt:
          "I'm [buying / selling] a [year, make, model] for $[price] in [state], and we close on [date]. The boat is [state titled / Coast Guard documented / not sure] and [has / does not have] a trailer. Make me a one-page closing day checklist in the order things should happen: what to bring, what to check on the boat, what to sign, how to confirm the payment is real by calling the bank at a number I look up myself, and when the keys and title change hands. Then list what I have to do in the week after, such as title transfer, notice of sale, taxes, registration and insurance. Tell me which items to confirm with my state.",
        more: { label: 'Print the buyer and seller checklist', href: '/boat-deal-checklist' },
      },
    ],
  },
]
