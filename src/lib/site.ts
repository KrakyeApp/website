/**
 * Links and facts used across the site. Fill in the real addresses before launch: the admin app's
 * address comes from NEXT_PUBLIC_ADMIN_URL (e.g. https://app.your-domain.com).
 */
const ADMIN_URL = (process.env.NEXT_PUBLIC_ADMIN_URL ?? 'https://krakyeadmin.vercel.app').replace(/\/$/, '');

export const site = {
  name: 'Krakye',
  /** Where a school starts its free trial (the admin app's school registration). */
  startTrialUrl: `${ADMIN_URL}/register-school`,
  signInUrl: `${ADMIN_URL}/login`,
  /** The admin panel's address as people would type it, e.g. app.krakye.com. */
  adminHost: ADMIN_URL.replace(/^https?:\/\//, ''),
  /**
   * Store links for the teacher and parent apps. Leave them empty while the apps are in testing:
   * the site then says "coming soon" for that store.
   */
  stores: {
    teacher: {
      play: process.env.NEXT_PUBLIC_TEACHER_PLAY_URL ?? '',
      appStore: process.env.NEXT_PUBLIC_TEACHER_APP_STORE_URL ?? '',
    },
    parent: {
      play: process.env.NEXT_PUBLIC_PARENT_PLAY_URL ?? '',
      appStore: process.env.NEXT_PUBLIC_PARENT_APP_STORE_URL ?? '',
    },
  },
  /** Where the contact page sends messages. Set at least one of these before launch. */
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? '',
  /** WhatsApp number in international form without "+", e.g. 233201234567. */
  whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '').replace(/\D/g, ''),
  /** A phone number to show as written, e.g. +233 20 123 4567. */
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE ?? '',
  /**
   * Who stands behind the terms and privacy policy. Apple asks for the developer's name and address
   * in an app's terms, so set both before the apps go live.
   */
  legal: {
    name: process.env.NEXT_PUBLIC_LEGAL_NAME ?? 'Krakye',
    address: process.env.NEXT_PUBLIC_LEGAL_ADDRESS ?? '',
    country: 'Ghana',
  },
  supportUrl: '/contact?topic=support',
  demoUrl: '/contact?topic=demo',
  trialDays: 14,
} as const;

/** The plans as the API defines them (krakye-api/src/modules/billing/plans.ts). */
export const plans = [
  {
    key: 'standard',
    name: 'Standard School',
    priceGhs: 2400,
    tagline: 'Everything you need to run daily academics, attendance and fees.',
    features: [
      'Unlimited students, teachers and parents',
      'Directory, admissions and class rosters',
      'Attendance, assessments and report cards',
      'Fee invoices, payments and receipts',
      'School news and timetable',
    ],
  },
  {
    key: 'pro',
    name: 'Pro Campus',
    priceGhs: 4200,
    tagline: 'The full campus: boarding, library, HR, shop and clubs.',
    highlighted: true,
    features: [
      'Everything in Standard School',
      'Library, clubs and school shop',
      'Hostels and boarding',
      'HR and staff records, leave and documents',
      'Help and support desk',
    ],
  },
] as const;
