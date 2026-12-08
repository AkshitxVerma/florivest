// Education-only guides, built as static pages at /learn/<slug>/.
// Rules: no tips, no buy/sell calls, no return promises. Facts about Angel One's process are
// described generally; the visitor is always pointed to Angel One's own page for current charges.

export type Guide = {
  slug: string;
  title: string; // <title> and H1
  description: string; // meta description (≤ 160 chars)
  keywords: string;
  intro: string;
  sections: { h: string; p?: string[]; list?: string[]; steps?: string[] }[];
  faqs: [string, string][];
};

export const GUIDES: Guide[] = [
  {
    slug: 'open-angel-one-demat-account',
    title: 'How to open an Angel One Demat account (step by step)',
    description: 'Step-by-step guide to opening a free Angel One Demat and trading account online, with in-person help available in Dwarka, New Delhi.',
    keywords: 'open Angel One demat account, Angel One account opening, demat account Dwarka, demat account Delhi',
    intro: 'Opening an Angel One Demat and trading account takes about 15 minutes on your phone if your documents are ready. Here is every step, in order, and where people usually get stuck.',
    sections: [
      { h: 'Before you start', list: ['PAN card', 'Aadhaar linked to your current mobile number (for the OTP and e-sign)', 'Your bank account details, plus a cancelled cheque or bank statement', 'A plain white paper with your signature, and good light for a selfie'] },
      { h: 'The steps', steps: [
        'Open the sign-up link and enter your mobile number. Verify it with the OTP.',
        'Add and verify your email address.',
        'Enter your PAN and date of birth exactly as printed on the PAN card.',
        'Fetch your Aadhaar details through DigiLocker (you approve this with an Aadhaar OTP).',
        'Add your bank account. A small test credit (penny drop) checks that the name matches.',
        'Upload your signature and take the selfie or in-person verification (IPV) shown on screen.',
        'Add a nominee, or choose to opt out.',
        'Review and e-sign the account forms with your Aadhaar OTP.'
      ] },
      { h: 'After you submit', p: ['Angel One verifies the application and sends your client ID by SMS and email once the account is active. If something needs fixing, the app shows what is pending. That is the stage where most people call for help.', 'Charges (brokerage, statutory charges and any annual maintenance) are set by Angel One. Check its official pricing page before you begin.'] },
      { h: 'Want someone to sit with you?', p: ['Florivest (MEKB) is an Authorized Person of Angel One Limited in Dwarka Sector 27, near Yashobhoomi Convention Centre. Visit, message us on WhatsApp or request a callback, and we will go through each screen with you. There is no extra fee for our help.'] }
    ],
    faqs: [
      ['How long does it take to open an Angel One Demat account?', 'Filling in the form takes about 15 minutes. Activation usually follows once Angel One has verified your documents; the app shows the status.'],
      ['Can I open the account without visiting an office?', 'Yes, it is fully online. Visiting a desk like ours only helps if you want a person beside you for KYC and the app setup.'],
      ['Is there a fee for Florivest’s help?', 'No. We help you open and use your Angel One account at no extra cost to you.']
    ]
  },
  {
    slug: 'demat-account-documents',
    title: 'Documents needed to open a Demat account in India (checklist)',
    description: 'Checklist of documents for opening a Demat and trading account in India: PAN, Aadhaar, bank proof, signature, selfie, and income proof for F&O.',
    keywords: 'documents for demat account, demat account documents list, KYC documents demat, income proof for F&O',
    intro: 'Keep these ready before you start, and opening a Demat account becomes one sitting instead of three.',
    sections: [
      { h: 'Required for every account', list: [
        'PAN card: the name and date of birth must match what you type.',
        'Aadhaar: linked to your current mobile number, because the OTP and e-sign depend on it. Your PAN must also be linked to Aadhaar.',
        'Bank proof: a cancelled cheque or a recent bank statement showing your name, account number and IFSC.',
        'Signature: on plain white paper, photographed clearly.',
        'Selfie or in-person verification: done live in the app.'
      ] },
      { h: 'Only for Futures & Options (F&O) and commodities', p: ['Exchanges require income proof before derivatives trading is switched on. Commonly accepted: the latest ITR acknowledgement, a salary slip, Form 16, a 6-month bank statement or a net-worth certificate. The app lists what it accepts.'] },
      { h: 'Common mismatches that stop the application', list: [
        'A different spelling of your name on PAN, Aadhaar and bank account',
        'An old mobile number still linked to Aadhaar',
        'PAN not linked to Aadhaar (PAN becomes inoperative)',
        'A blurry or cropped photo of the cheque or signature'
      ] },
      { h: 'Need a second pair of eyes?', p: ['At our desk in Dwarka Sector 27 we check your documents before you submit, so the application doesn’t bounce back. Message us on WhatsApp or request a callback.'] }
    ],
    faqs: [
      ['Is Aadhaar mandatory for a Demat account?', 'For the online process, yes: Aadhaar with a linked mobile number is used for DigiLocker and e-sign. An offline process with physical forms may be possible; ask the broker.'],
      ['Do I need income proof to buy shares?', 'No. Income proof is only needed to activate Futures & Options and commodity segments.']
    ]
  },
  {
    slug: 'demat-account-kyc-stuck',
    title: 'Demat account KYC stuck or rejected? Common reasons and fixes',
    description: 'Why Demat account applications get stuck at KYC (name mismatch, Aadhaar mobile, PAN–Aadhaar link, bank verification) and how to fix each one.',
    keywords: 'demat KYC rejected, Angel One KYC pending, account opening stuck, KYC problem demat',
    intro: 'Most stuck applications come down to a handful of fixable problems. Find yours below.',
    sections: [
      { h: 'Name doesn’t match', p: ['PAN, Aadhaar and your bank account must show the same name. Small differences (initials, a missing middle name) can trigger a manual review. Fix: use the name exactly as on PAN, and if your bank record differs, ask your bank to update it.'] },
      { h: 'No Aadhaar OTP', p: ['The OTP goes to the mobile number linked to Aadhaar. If you changed numbers, update it at an Aadhaar Seva Kendra first. E-sign and DigiLocker won’t work until then.'] },
      { h: 'PAN is inoperative', p: ['A PAN not linked to Aadhaar is inoperative, and KYC fails. Check and link it on the Income Tax e-filing portal.'] },
      { h: 'Bank verification failed', p: ['The small test deposit (penny drop) failed or returned a different name. Re-check the account number and IFSC, or add a different account in your own name.'] },
      { h: 'Photo, signature or selfie rejected', p: ['Retake them in daylight, on a plain background, with nothing cropped. Sign on white paper with a dark pen.'] },
      { h: 'KYC “on hold” with the KRA', p: ['If your earlier KYC record (from another broker or a mutual fund) is on hold, the new account can’t proceed until it is fixed. The app or support team will tell you what is missing.'] },
      { h: 'Still stuck?', p: ['Bring your phone to our desk in Dwarka Sector 27, or send us a WhatsApp message with the error you see (never your OTP or password). We will tell you exactly what to fix.'] }
    ],
    faqs: [
      ['Why is my Angel One account opening still pending?', 'Usually because a document is being verified manually or something needs correcting. The app shows what is pending. Name mismatches and the Aadhaar mobile number are the most common causes.'],
      ['Will anyone ask me for my OTP?', 'No genuine helper needs your OTP, password or PIN. Never share them, including with us.']
    ]
  },
  {
    slug: 'apply-ipo-with-upi',
    title: 'How to apply for an IPO with UPI in the Angel One app',
    description: 'How an IPO application with UPI works in the Angel One app: choosing lots, cut-off price, approving the UPI mandate, fund blocking and allotment.',
    keywords: 'apply IPO Angel One, IPO UPI mandate, how to apply IPO online, IPO application help Delhi',
    intro: 'Applying for an IPO is a few taps once your account is active. The part people miss is approving the UPI mandate in time. This guide explains how it works, not which IPO to apply for.',
    sections: [
      { h: 'The steps', steps: [
        'Open the IPO section in the Angel One app and choose the open issue.',
        'Enter the number of lots. Retail applicants can usually tick “cut-off price”.',
        'Enter your UPI ID (it must be in your own name, linked to your own bank account).',
        'Submit, then open your UPI app and approve the mandate request.',
        'The application is complete only after the mandate is approved, before the issue’s cut-off time.'
      ] },
      { h: 'What happens to the money', p: ['The amount is blocked in your bank account, not debited (ASBA). If shares are allotted, only that amount is debited and the shares arrive in your Demat account. If not, the block is released.'] },
      { h: 'Things to know', list: [
        'Read the offer document (RHP) before applying. An IPO carries market risk like any listed share.',
        'Allotment is not guaranteed and is decided by the registrar under exchange rules.',
        'No cheques or cash are needed. Never pay anyone to “get you an allotment”.'
      ] },
      { h: 'First time?', p: ['We can sit with you for your first application so you learn the mandate step. We won’t tell you which IPO to pick.'] }
    ],
    faqs: [
      ['Is money deducted when I apply for an IPO?', 'No. With UPI (ASBA) the amount is only blocked. It is debited if shares are allotted and released if not.'],
      ['I forgot to approve the UPI mandate. Is my application valid?', 'No. The application only counts once the mandate is approved before the issue’s cut-off time.']
    ]
  },
  {
    slug: 'what-is-an-authorized-person',
    title: 'What is an Authorized Person (AP) of Angel One?',
    description: 'What an Authorized Person of a stock broker like Angel One does, what they cannot do, and how your money and shares stay with the broker.',
    keywords: 'Angel One authorized person, what is authorized person, Angel One sub broker Dwarka, Angel One partner Delhi',
    intro: 'An Authorized Person (AP) is a local partner of a SEBI-registered stock broker, approved through the stock exchanges. Earlier, many people called them sub-brokers.',
    sections: [
      { h: 'What an AP does', list: ['Helps you open an account with the broker', 'Helps with KYC, documents and the app', 'Answers questions about how the platform works', 'Is a local, in-person point of contact'] },
      { h: 'What an AP cannot do', list: ['Accept cash, cheques or securities in their own name: your money goes straight from your bank account to the broker', 'Promise or guarantee returns', 'Trade in your account without your instructions'] },
      { h: 'Who holds your account?', p: ['Your account, money and shares are with the broker, Angel One Limited (SEBI Reg. No. INZ000161534), and your shares sit in your own Demat account. Your contract notes and statements come from Angel One.'] },
      { h: 'About Florivest', p: ['Florivest is the trading name of MEKB, an Authorized Person of Angel One Limited, with a desk in Dwarka Sector 27, New Delhi, near Yashobhoomi Convention Centre. We help with account opening, KYC and the app. We do not give investment advice, stock tips or buy/sell calls.'] }
    ],
    faqs: [
      ['Is an Authorized Person the same as a sub-broker?', 'Broadly, yes. SEBI merged the old sub-broker category into Authorized Persons, who work under a SEBI-registered stock broker.'],
      ['Is it safe to open an account through an Authorized Person?', 'The account is opened directly with the broker, and funds move only between your bank and the broker. Check that the AP is listed with the exchanges and never pay money to the AP personally.']
    ]
  }
];
