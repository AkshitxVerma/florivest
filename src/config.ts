// ─────────────────────────────────────────────────────────────────────────────
// Fill in every value marked [ADD …] before going live. These appear in the
// header, contact section and the mandatory SEBI footer.
// ─────────────────────────────────────────────────────────────────────────────

export const site = {
  brand: 'Florivest',
  partnerLink: 'https://a.aonelink.in/ANGOne/wesnmAL', // MEKB referral link (opens Angel One sign-up with referrer MEKB)
  apName: 'MEKB',
  apCode: 'MEKB', // Angel One AP code, given by the owner on 25 Dec 2026
  apRegistration: '[ADD NSE / BSE / MCX AP registration no.]',
  officeAddress: 'Dwarka Sector 27, near Yashobhoomi Convention Centre, New Delhi',
  officeHours: 'Mon–Sat, 9:30 am – 6:30 pm',
  // Contact is WhatsApp + the callback form only (no direct calling).
  whatsappDisplay: '+91 78277 64515',
  whatsappNumber: '917827764515', // digits only, with 91
  telegram: 'https://t.me/+cNyy50FcQNU2Mjg9',
  instagram: 'https://www.instagram.com/florivestt/',
  brochure: '/brochure/florivest-client-brochure.pdf', // 8 pages; replace the file in public/brochure to update it
  email: '', // optional: shown only when filled in
  angelOne: {
    // Verify both against Angel One's current AP compliance kit before launch.
    sebiReg: 'INZ000161534',
    registeredOffice: '601, 6th Floor, Ackruti Centre Point, Central Road, MIDC, Andheri (East), Mumbai – 400093',
    otherRegs: '[ADD CDSL DP / AMFI ARN / compliance officer details from Angel One’s AP kit]',
    grievanceLink: 'https://www.angelone.in/investor-charter' // [VERIFY link from Angel One's AP kit]
  }
};

/** True once a value has been filled in (not empty and not an [ADD …] placeholder). */
export const filled = (v: string) => !!v && !v.includes('[ADD');

export const whatsappHref = (text = 'Hi Florivest, I want help opening a Demat account') =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`;

export const INTERESTS = [
  'Stocks & Intraday',
  'Futures & Options',
  'Mutual Funds & SIPs',
  'IPOs',
  'Not sure yet — need guidance on the app'
] as const;
