'use client';

import { motion } from 'motion/react';
import { useSearchParams } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { Select } from '@/components/select';
import { site } from '@/lib/site';

const TOPICS = [
  { key: 'demo', label: 'Book a demo', starter: "We'd like to see Krakye working for our school." },
  { key: 'early-access', label: 'Join the early group', starter: "We'd like our teachers and parents to try the apps early." },
  { key: 'pricing', label: 'Pricing and plans', starter: '' },
  { key: 'support', label: 'Help with our account', starter: '' },
  { key: 'other', label: 'Something else', starter: '' },
] as const;
type TopicKey = (typeof TOPICS)[number]['key'];

const ROLES = ['Head or proprietor', 'Bursar or accounts', 'School administrator', 'Teacher', 'Parent', 'Other'];
const DEMO_TIMES = ['Weekday morning', 'Weekday afternoon', 'Saturday', 'Any time'];

const field =
  'mt-2 w-full rounded-2xl border-2 border-ink/10 bg-white px-4 py-3 text-base text-ink outline-none transition placeholder:text-ink-faint focus:border-purple';

/**
 * The contact form. There is no inbox behind the site yet, so it writes the message out and
 * hands it to WhatsApp or the visitor's email app, addressed to Krakye's contact details.
 */
export function ContactForm() {
  const params = useSearchParams();
  const initial = TOPICS.find(topic => topic.key === params.get('topic'))?.key ?? 'demo';
  const [topic, setTopic] = useState<TopicKey>(initial);
  const [message, setMessage] = useState<string>(TOPICS.find(t => t.key === initial)?.starter ?? '');
  const [error, setError] = useState('');

  const chooseTopic = (key: TopicKey) => {
    // Swap the starter text only if they haven't written their own.
    const isStarter = !message || TOPICS.some(t => t.starter === message);
    setTopic(key);
    if (isStarter) setMessage(TOPICS.find(t => t.key === key)?.starter ?? '');
  };

  const send = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const data = new FormData(event.currentTarget);
    const value = (name: string) => String(data.get(name) ?? '').trim();
    if (!value('name') || !value('phone')) {
      setError('Please add your name and a phone number so we can reach you.');
      return;
    }
    setError('');
    const label = TOPICS.find(t => t.key === topic)?.label ?? 'Enquiry';
    const details = [
      `Name: ${value('name')}`,
      value('school') ? `School: ${value('school')}` : '',
      value('role') ? `Role: ${value('role')}` : '',
      `Phone: ${value('phone')}`,
      value('email') ? `Email: ${value('email')}` : '',
      topic === 'demo' && value('time') ? `Best time for a demo: ${value('time')}` : '',
    ].filter(Boolean);
    const text = [`${label} · Krakye`, details.join('\n'), message.trim()].filter(Boolean).join('\n\n');

    if (submitter?.value === 'whatsapp' && site.whatsapp) {
      window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    } else if (site.contactEmail) {
      const subject = `${label}${value('school') ? ` · ${value('school')}` : ''}`;
      window.location.href = `mailto:${site.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
    }
  };

  const canSend = Boolean(site.whatsapp || site.contactEmail);

  return (
    <form onSubmit={send} className="sketch relative rounded-[2rem] bg-white p-6 text-ink sm:p-9" noValidate>
      <fieldset>
        <legend className="font-semibold">What can we help with?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {TOPICS.map(t => (
            <button
              key={t.key}
              type="button"
              aria-pressed={topic === t.key}
              onClick={() => chooseTopic(t.key)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                topic === t.key ? 'bg-purple text-white' : 'bg-paper text-ink-soft hover:text-ink'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="font-semibold">Your name</span>
          <input name="name" autoComplete="name" required className={field} placeholder="e.g. Mrs Ama Mensah" />
        </label>
        <label className="block">
          <span className="font-semibold">School</span>
          <input name="school" autoComplete="organization" className={field} placeholder="e.g. Hope Basic School, Kumasi" />
        </label>
        <div>
          <span id="role-label" className="font-semibold">
            Your role
          </span>
          <Select name="role" options={ROLES} labelledBy="role-label" />
        </div>
        <label className="block">
          <span className="font-semibold">Phone</span>
          <input name="phone" type="tel" autoComplete="tel" required className={field} placeholder="e.g. 020 123 4567" />
        </label>
        <label className="block sm:col-span-2">
          <span className="font-semibold">
            Email <span className="font-normal text-ink-faint">(optional)</span>
          </span>
          <input name="email" type="email" autoComplete="email" className={field} placeholder="you@school.edu.gh" />
        </label>
        {topic === 'demo' ? (
          <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} className="sm:col-span-2">
            <span id="time-label" className="font-semibold">
              Best time for a demo
            </span>
            <Select name="time" options={DEMO_TIMES} labelledBy="time-label" />
          </motion.div>
        ) : null}
        <label className="block sm:col-span-2">
          <span className="font-semibold">Message</span>
          <textarea
            name="message"
            rows={4}
            value={message}
            onChange={event => setMessage(event.target.value)}
            className={`${field} resize-y`}
            placeholder="Tell us a little about your school and what you need."
          />
        </label>
      </div>

      {error ? (
        <p role="alert" className="mt-5 font-medium text-red">
          {error}
        </p>
      ) : null}

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        {site.whatsapp ? (
          <button
            type="submit"
            value="whatsapp"
            className="flex-1 rounded-full bg-[#0b7a3b] px-6 py-4 font-semibold text-white transition hover:-translate-y-0.5"
          >
            Send on WhatsApp
          </button>
        ) : null}
        {site.contactEmail ? (
          <button
            type="submit"
            value="email"
            className="flex-1 rounded-full bg-purple px-6 py-4 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-violet"
          >
            Send by email
          </button>
        ) : null}
      </div>
      {canSend ? (
        <p className="mt-4 text-sm text-ink-faint">Your message opens in WhatsApp or your email app, ready to send.</p>
      ) : null}
    </form>
  );
}
