import { site } from '@/lib/site';

/** The questions on the home page and on /faq (which also gives them to search engines). */
export const FAQS = [
  [
    'Who is Krakye for?',
    'Schools in Ghana that want the whole school in one place: the head and the office on the web, teachers and parents on their phones.',
  ],
  [
    'Do parents and teachers need smartphones?',
    'For the apps, yes: Android or iPhone. Teachers sign in with their email and parents with the phone number your school has for them. Everything in the apps is also on the admin side.',
  ],
  [
    'How do we pay?',
    `Once a year, by mobile money or card. Start with a free ${site.trialDays}-day trial; you don't need a card to begin.`,
  ],
  [
    'What happens if our subscription ends?',
    'You get a short grace period with full access. After that your school becomes read-only: nothing is deleted, and parents and teachers can still see their records until you renew.',
  ],
  [
    'Can we use our own grading and fees?',
    'Yes. Your school sets its own assessment weights, grade scale, terms and fee items. Results stay provisional until you release them.',
  ],
  [
    'Who can see what?',
    "Parents only see their own children. Teachers see the classes and subjects they teach. The head and the office see the whole school.",
  ],
] as const;
