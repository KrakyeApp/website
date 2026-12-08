import type { Metadata } from 'next';
import Link from 'next/link';
import { ContactList, LegalPage } from '@/components/legal-page';
import { pageMetadata } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Support · Krakye',
  description:
    'Help with the Krakye Teacher and Krakye Parent apps: activating your account, signing in, fees, payments, and how to reach us.',
  path: '/support',
});

export default function SupportPage() {
  return (
    <LegalPage
      title="How can we"
      accent="help?"
      intro={
        <p>
          Help for schools, teachers and parents using Krakye, the Krakye Teacher app and the Krakye Parent app. If your
          question isn’t answered here, contact us and a person will get back to you.
        </p>
      }
    >
      <h2 id="contact">Contact Us</h2>
      <ContactList />
      <p>
        Please tell us your name, your school, which app you’re using (Teacher or Parent, iPhone or Android) and what
        happened. A screenshot helps.
      </p>

      <h2>Who to Ask</h2>
      <ul>
        <li>
          <strong>Your school</strong> looks after your records: pupils, classes, grades, attendance, bills and who has
          access. If a grade, bill or name is wrong, ask your school to correct it.
        </li>
        <li>
          <strong>Krakye</strong> looks after the apps and the system: problems signing in, codes not arriving, errors,
          crashes and payments that didn’t go through.
        </li>
      </ul>

      <h2>Getting Started</h2>
      <h3>Parents and guardians</h3>
      <ol>
        <li>Your child’s school adds you to Krakye with your phone number.</li>
        <li>Install Krakye Parent, open it and tap Activate account.</li>
        <li>Enter your school code and phone number. We’ll text you a 6-letter code.</li>
        <li>Enter the code and create your password.</li>
      </ol>
      <h3>Teachers and staff</h3>
      <ol>
        <li>Your school adds you as a staff member with your email address.</li>
        <li>Install Krakye Teacher, open it and activate your account.</li>
        <li>Enter your school code and email address. We’ll email you a 6-digit code.</li>
        <li>Enter the code and create your password.</li>
      </ol>
      <p>Your school can give you its school code.</p>

      <h2>Common Questions</h2>
      <h3>My code hasn’t arrived</h3>
      <p>
        Wait a minute, then tap “Didn’t receive a code? Resend”. Check that you entered the same phone number or email
        your school has for you. Email codes can land in spam. If it still doesn’t come, contact us.
      </p>
      <h3>The app can’t find my account</h3>
      <p>
        Your school hasn’t added you yet, or has a different phone number or email for you. Ask your school to check
        your details.
      </p>
      <h3>I forgot my password</h3>
      <p>On the sign-in screen, tap Forgot password and follow the steps. We’ll send a code to reset it.</p>
      <h3>I have more than one child at the school</h3>
      <p>Krakye Parent shows all your children. You can switch between them in the app.</p>
      <h3>I paid fees but the bill hasn’t changed</h3>
      <p>
        Online payments usually show within a few minutes. If you were charged and it still doesn’t show, contact us
        with the date, amount and your payment reference. Payments go to your school, so questions about refunds go to
        your school.
      </p>
      <h3>Some features are missing or locked</h3>
      <p>
        Your school chooses which features it uses and what each person can see. If you think something is missing,
        ask your school.
      </p>
      <h3>Which phones are supported?</h3>
      <p>Krakye Teacher and Krakye Parent run on iPhone and on Android phones. Keep the app up to date for the latest fixes.</p>

      <h2 id="delete-account">Closing Your Account and Deleting Your Data</h2>
      <p>Your account belongs to your school’s Krakye, so there are two ways to close it:</p>
      <ul>
        <li>
          <strong>Ask your school</strong> to remove you. You will no longer be able to sign in.
        </li>
        <li>
          <strong>Ask us</strong> using any of the contact details above. Tell us your name, your school and the phone
          number or email on your account. We will confirm it’s you, close the account, and delete your personal
          information.
        </li>
      </ul>
      <p>
        Schools may need to keep some records, such as attendance, results and fee payments, for their own records or
        because the law requires it. Our <Link href="/privacy">Privacy Policy</Link> explains what we keep and for how
        long.
      </p>

      <h2>Schools</h2>
      <p>
        School administrators can get help with setting up, billing and their account through the{' '}
        <Link href={site.supportUrl}>contact form</Link>. See also our <Link href="/faq">questions page</Link>, our{' '}
        <Link href="/terms">Terms of Use</Link> and our <Link href="/privacy">Privacy Policy</Link>.
      </p>
    </LegalPage>
  );
}
