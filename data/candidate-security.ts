/**
 * Candidate security notice: the copy for /candidate-security and the short
 * notices on the homepage, careers and job pages.
 *
 * Wording follows the recruitment fraud notice drafted for LinkedIn and the
 * website (December 2026), with additions from Dipti's advisory draft
 * (headline, warning signs, evidence step, legal notice). Edit it here and
 * every placement updates.
 *
 * The page is deliberately kept out of search results (noindex, not in the
 * sitemap): it exists for candidates we send to it, not to rank for searches
 * that pair our name with "fraud".
 */

export const candidateSecurity = {
  path: "/candidate-security",

  /** The only domain we send recruitment email from. */
  officialDomain: "ubique-systems.com",

  /** The look-alike domain used to impersonate us. */
  lookalikeDomain: "ubique-system.com",

  /**
   * Where candidates forward a message to have it checked.
   * TODO: switch to a dedicated inbox (e.g. verify@) once IT has created it.
   */
  verifyEmail: "info@ubique-systems.com",

  lastUpdated: "2026-12-17",

  headline: "Ubique Systems will never ask you for money",

  intro:
    "Fraudsters may impersonate Ubique Systems employees, recruiters or representatives, or our clients, to send fake interview invitations, job offers and meeting invites, and to ask candidates for money or personal information. Many of these messages come from look-alike domains such as ubique-system.com, which are not connected to Ubique Systems in any way.",

  genuine: [
    "Official emails come only from addresses ending in @ubique-systems.com. Check every letter.",
    "Our only official website is www.ubique-systems.com.",
    "Genuine openings are published on our website and our official LinkedIn page.",
    "Our recruitment process includes proper interviews with our team before any offer is made.",
  ],

  never: [
    "Ask for any payment, deposit or fee at any stage of recruitment or onboarding, or to secure a role or project.",
    "Ask for bank, card or payment details, or for passwords, PINs or one-time codes.",
    "Ask you to install remote-access apps on your phone or computer.",
    "Ask you to buy equipment, training or certification from a supplier we name.",
    "Interview candidates or make job offers only through WhatsApp, Telegram, SMS or personal email accounts such as Gmail or Yahoo.",
  ],

  warningSigns: [
    'You are asked to pay a fee, deposit or "refundable" amount.',
    "The sender's domain is not exactly ubique-systems.com.",
    "You get an offer without a proper interview, or one that seems too good to be true.",
    "You are pressed to act quickly or to keep the offer confidential.",
    'You receive meeting, training or "knowledge transfer" invites from addresses you don\'t recognise.',
    "Payment is requested to a personal bank account or UPI ID.",
    "A familiar name is used: real names and job titles are often copied from LinkedIn onto look-alike email addresses.",
    "A website that looks like ours but is not at ubique-systems.com. Check the address bar before you enter any details.",
  ],

  steps: [
    {
      title: "Stop.",
      text: "Don't reply, make any payment, or share documents or personal details.",
    },
    {
      title: "Keep the evidence:",
      text: "emails, chat screenshots, phone numbers, payment receipts, and any UPI IDs or bank details you were given.",
    },
    {
      title: "Tell us.",
      text: "Forward the message, including the sender's full email address, so we can check it and warn others.",
      showEmail: true,
    },
    {
      title: "If you've lost money,",
      text: "contact your bank straight away and report it to your local police or national cybercrime reporting service.",
    },
  ],

  legalNotice:
    "Ubique Systems and its group companies have not authorised any person or entity to make job offers, collect money or conduct meetings on their behalf other than through official @ubique-systems.com email addresses. Any person who deals with such individuals or entities does so at their own risk. Ubique Systems and its group companies, directors and employees accept no responsibility for any loss arising from such dealings, and reserve the right to take legal action against those misusing the Ubique name.",
} as const;

/**
 * One line for candidate-facing emails (application and enquiry
 * acknowledgements), so every reply we send carries the same reassurance.
 */
export const SAFETY_LINE = `Please note: we only ever contact you from an @${candidateSecurity.officialDomain} address, and we never ask candidates for any fee or payment. If you're unsure whether a message is from us, see www.${candidateSecurity.officialDomain}${candidateSecurity.path}`;
