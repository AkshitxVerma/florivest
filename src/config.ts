// ─────────────────────────────────────────────────────────────────────────────
// Fill in every value marked [ADD …] before going live. These appear in the
// header, contact section and the mandatory SEBI footer.
// ─────────────────────────────────────────────────────────────────────────────

export const site = {
  brand: 'Florivest',
  partnerLink: 'https://www.angelone.in/open-demat-account', // [ADD your Angel One partner/referral link]
  apName: '[ADD registered AP name]',
  apRegistration: '[ADD NSE / BSE / MCX AP registration no.]',
  officeAddress: '[ADD office address], New Delhi',
  officeHours: 'Mon–Sat, 9:30 am – 6:30 pm',
  phoneDisplay: '+91 [ADD phone]',
  phoneHref: 'tel:+910000000000', // [ADD]
  whatsappNumber: '910000000000', // [ADD] digits only, with 91
  email: '[ADD email]',
  angelOne: {
    // Verify both against Angel One's current AP compliance kit before launch.
    sebiReg: 'INZ000161534',
    registeredOffice: '601, 6th Floor, Ackruti Centre Point, Central Road, MIDC, Andheri (East), Mumbai – 400093',
    otherRegs: '[ADD CDSL DP / AMFI ARN / compliance officer details from Angel One’s AP kit]',
    grievanceLink: 'https://www.angelone.in/investor-charter' // [VERIFY link from Angel One's AP kit]
  }
};

export const whatsappHref = (text = 'Hi Florivest, I want help opening a Demat account') =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`;

export const INTERESTS = [
  'Stocks & Intraday',
  'Futures & Options',
  'Mutual Funds & SIPs',
  'IPOs',
  'Not sure yet — need guidance on the app'
] as const;
