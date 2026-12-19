/**
 * Candidate security notice: the copy for /candidate-security and the short
 * notices on the homepage, careers and job pages.
 *
 * Wording follows the recruitment fraud notice drafted for LinkedIn and the
 * website (December 2026), with additions from Dipti's advisory draft
 * (headline, warning signs, evidence step, legal notice). Edit it here and
 * every placement updates.
 *
 * The page is indexed and in the sitemap, so candidates searching for the
 * look-alike domain find it. The short notices elsewhere (alert bar, homepage,
 * careers) keep data-nosnippet so they never become other pages' snippets.
 */

export const candidateSecurity = {
  path: "/candidate-security",

  /** The only domain we send recruitment email from. */
  officialDomain: "ubique-systems.com",

  /** The look-alike domain used to impersonate us. */
  lookalikeDomain: "ubique-system.com",

  /** Where candidates forward a message to have it checked. */
  verifyEmail: "verify@ubique-systems.com",

  lastUpdated: "2026-12-19",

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
    "Ask for Aadhaar, PAN, passport, bank or salary documents before you have interviewed with our team and received an offer from an @ubique-systems.com address.",
    "Ask you to install remote-access apps on your phone or computer.",
    "Ask you to buy equipment, training or certification from a supplier we name.",
    "Interview candidates or make job offers only through WhatsApp, Telegram, SMS or personal email accounts such as Gmail or Yahoo.",
  ],

  warningSigns: [
    'You are asked to pay a fee, deposit or "refundable" amount.',
    "The sender's domain is not exactly ubique-systems.com.",
    "Real @ubique-systems.com addresses appear in the CC line. That does not make an email genuine: check who it is from.",
    "You get an offer without a proper interview, or one that seems too good to be true.",
    "You are pressed to act quickly or to keep the offer confidential.",
    'You receive meeting, training or "knowledge transfer" invites from addresses you don\'t recognise.',
    "Payment is requested to a personal bank account or UPI ID.",
    "A familiar name is used: real names and job titles are often copied from LinkedIn onto look-alike email addresses.",
    "A website that looks like ours but is not at ubique-systems.com. Check the address bar before you enter any details.",
  ],

  /** Short line for the site-wide alert bar above the header. */
  alertBar: {
    long: "Fraud alert: Ubique Systems never asks for money at any stage of recruitment, and only emails from @ubique-systems.com.",
    short: "Fraud alert: we never charge any fee.",
  },

  /** Illustrative look-alike tricks for the "Spot the difference" section. */
  spotTheDifference: {
    lookalikes: [
      {
        fake: "ubique-system.com",
        why: "One missing letter: the \"s\" at the end of \"systems\". This is the domain being used to impersonate us now.",
      },
      {
        fake: "ubique-systerns.com",
        why: "\"rn\" placed together can look like \"m\" when you read quickly.",
      },
    ],
    deceptiveUrl: "ubique-systems.com.jobs-verification.example.com",
    deceptiveUrlPoints: [
      "The address starts with \"ubique-systems.com\", so it looks familiar.",
      "But the site really belongs to the name at the end, example.com, not to Ubique Systems.",
      "Always read the complete address, not only the first familiar words.",
    ],
  },

  /** Common scams, as cards. */
  scenarios: [
    {
      label: "Look-alike domain",
      title: "Extra, missing or swapped letters",
      text: "A fake domain may differ from ours by a single character, or add words such as \"careers\" or \"hr\".",
    },
    {
      label: "Fake recruiter",
      title: "Copied identity on WhatsApp or LinkedIn",
      text: "Fraudsters reuse real employees' names, photos and job titles. A familiar name or professional profile is not proof of identity.",
    },
    {
      label: "Fake meeting invites",
      title: "Training or \"knowledge transfer\" sessions",
      text: "Invites to KT, induction or training calls for a project you never interviewed for, sent from addresses that are not @ubique-systems.com.",
    },
    {
      label: "Offer-letter scam",
      title: "Branded PDF plus a \"refundable\" fee",
      text: "Fake offer letters can carry our logo, signatures, salary details and joining dates, then ask for a deposit to \"activate\" the offer.",
    },
    {
      label: "Interview or training fee",
      title: "Payment to book a slot",
      text: "The payment may be called registration, scheduling, background verification or document processing. We never charge for any of these.",
    },
    {
      label: "Equipment scam",
      title: "Buy a laptop from an \"approved vendor\"",
      text: "You are told to buy equipment, software or certification from a named supplier and promised reimbursement later.",
    },
    {
      label: "OTP / KYC scam",
      title: "\"Verification\" that collects your details",
      text: "Requests for OTPs, banking passwords, card details or remote-access codes. No genuine hiring step needs any of these.",
    },
    {
      label: "QR / UPI scam",
      title: "\"Scan to receive\" that actually takes money",
      text: "A QR code or UPI request presented as a refund, joining bonus or verification amount. Read exactly what your payment app says before approving.",
    },
    {
      label: "Guaranteed placement",
      title: "A paid shortcut to a Ubique Systems job",
      text: "A consultant or \"internal contact\" offers to bypass our process for a fee. Paying a third party never secures a role with us.",
    },
  ],

  /** Fictional sample message for "Anatomy of a scam". */
  anatomy: {
    sender: "HR Team, Ubique Systems",
    address: "hr@ubique-system.com",
    cc: ["name.surname@ubique-systems.com", "onboarding@ubique-system.com"],
    message:
      "Congratulations! You have been selected for an SAP consultant project with our client. Please join tomorrow's knowledge-transfer session. To confirm your slot, pay a refundable onboarding fee of ₹2,499 within 2 hours. Your joining process will be activated once payment is received.",
    flags: [
      {
        title: "Look-alike sender",
        text: "ubique-system.com is missing the \"s\". It is not our domain.",
      },
      {
        title: "Real addresses in CC",
        text: "Genuine-looking @ubique-systems.com addresses in CC are there to make the email look internal. Only the From address counts.",
      },
      {
        title: "Unexpected certainty",
        text: "You are \"selected\" without a proper interview with our team.",
      },
      {
        title: "Payment request",
        text: "Calling it \"refundable\" does not make a recruitment fee genuine.",
      },
      {
        title: "Artificial urgency",
        text: "A short deadline is meant to stop you checking with us first.",
      },
    ],
  },

  /** Impersonation aimed at clients, vendors and partners. */
  beyondRecruitment: [
    "Fake vendor or supplier registration fees, said to be needed to work with Ubique Systems.",
    "Purchase orders or procurement requests sent from look-alike domains.",
    "Invoices or payment instructions that suddenly change our bank account details.",
    "A \"consultant\" asking for money to secure a Ubique Systems contract or partnership.",
    "Messages impersonating our leadership that ask for urgent transfers, gift cards or credentials.",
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
