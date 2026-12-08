import type { Metadata } from 'next';
import Link from 'next/link';
import { ContactList, LegalPage } from '@/components/legal-page';
import { pageMetadata } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Terms of Use · Krakye',
  description:
    'The terms for using Krakye: the school management system, the Krakye Teacher and Krakye Parent apps, and this website.',
  path: '/terms',
});

const UPDATED = '8 December 2026';

export default function TermsPage() {
  const { name, address, country } = site.legal;
  return (
    <LegalPage
      title="Terms of"
      accent="Use."
      updated={UPDATED}
      intro={
        <p>
          These terms cover Krakye: the school management system at {site.adminHost}, the Krakye Teacher and Krakye
          Parent apps, and this website. By using any of them, you agree to these terms. Please read them with our{' '}
          <Link href="/privacy" className="font-semibold text-purple underline underline-offset-4">
            Privacy Policy
          </Link>
          .
        </p>
      }
    >
      <h2>1. Who We Are</h2>
      <p>
        Krakye is provided by {name}
        {address ? `, ${address}` : ''}, {country} (“Krakye”, “we”, “us”). You can reach us using the details in
        section 16.
      </p>

      <h2>2. Who Can Use Krakye</h2>
      <p>Krakye is used by schools and by the people a school invites:</p>
      <ul>
        <li>
          <strong>Schools</strong> sign up, choose a plan and manage their own account. The person who signs a school up
          confirms they are allowed to act for that school.
        </li>
        <li>
          <strong>Staff</strong>, such as teachers and administrators, get an account when their school adds them.
        </li>
        <li>
          <strong>Parents and guardians</strong> get an account when their child’s school adds them.
        </li>
      </ul>
      <p>
        The Krakye Teacher and Krakye Parent apps only work for people their school has added. If your school stops
        using Krakye, or removes you, you will no longer be able to sign in.
      </p>
      <p>The apps are made for adults: staff and parents or guardians. They are not meant to be used by children.</p>

      <h2>3. Your Account</h2>
      <ul>
        <li>You activate your account with your school code and a one-time code we send to your phone or email.</li>
        <li>Keep your password private. You are responsible for what happens under your account.</li>
        <li>Tell your school or us straight away if you think someone else has used your account.</li>
        <li>Your school decides what you can see and do in Krakye, and can change it at any time.</li>
      </ul>

      <h2>4. The School’s Responsibilities</h2>
      <p>A school that uses Krakye agrees to:</p>
      <ul>
        <li>enter records that are accurate, and correct them when they are not;</li>
        <li>
          have the right to put pupils’, parents’ and staff members’ information into Krakye, including any consent the
          law requires;
        </li>
        <li>add only people who should have access, and remove them when they leave;</li>
        <li>keep its administrator accounts secure.</li>
      </ul>
      <p>
        Grades, attendance, bills and other school records are the school’s records. If something looks wrong, the
        school is the first place to ask.
      </p>

      <h2>5. Acceptable Use</h2>
      <p>When you use Krakye, you must not:</p>
      <ul>
        <li>use another person’s account, or try to see information you have not been given access to;</li>
        <li>enter false information, or use Krakye to harass, mislead or harm anyone;</li>
        <li>copy, sell or share other people’s information from Krakye except as your school allows;</li>
        <li>try to break, overload, reverse engineer or get around the security of Krakye;</li>
        <li>use Krakye in a way that breaks the law.</li>
      </ul>

      <h2>6. School Subscriptions</h2>
      <ul>
        <li>
          Schools pay for Krakye by the year. The current plans and prices are on our{' '}
          <Link href="/pricing">pricing page</Link>.
        </li>
        <li>New schools get a free trial of {site.trialDays} days. No payment details are needed to start it.</li>
        <li>
          When a subscription or trial ends, the school keeps full access for a short grace period. After that, its
          account becomes read-only until it renews: records can be viewed but not changed.
        </li>
      </ul>

      <h2>7. Paying School Fees in the App</h2>
      <p>Where a school has turned on online payments, parents can pay school fees in Krakye Parent.</p>
      <ul>
        <li>
          Payments are processed by Paystack, a licensed payment provider, and are subject to Paystack’s terms. We do not
          see or store your full card or mobile money details.
        </li>
        <li>The money goes to your school’s account. Krakye does not hold it.</li>
        <li>
          The amount shown before you pay includes a processing charge: the payment provider’s fee plus a 1% Krakye
          service fee. Your school receives the full amount you chose to pay towards your bills.
        </li>
        <li>
          Fees are owed to your school, so refunds are a matter between you and your school, under its own refund
          policy. The processing charge is not refundable.
        </li>
        <li>You get a receipt in the app for every successful payment.</li>
      </ul>

      <h2>8. Your School’s Data</h2>
      <p>
        Each school owns the information it puts into Krakye. We use it only to run Krakye for that school, as described
        in our <Link href="/privacy">Privacy Policy</Link>. A school can ask us for a copy of its data, or for its data
        to be deleted, when it stops using Krakye.
      </p>

      <h2>9. Our Rights in Krakye</h2>
      <p>
        Krakye, its apps, design, logos and software belong to us or our licensors. We give you a personal,
        non-exclusive, non-transferable right to use them for your school’s work or your child’s schooling, under these
        terms. You may not copy, change or resell them.
      </p>

      <h2>10. Changes, Updates and Availability</h2>
      <p>
        We keep improving Krakye, so features may change. We may update the apps automatically or ask you to install an
        update. We work to keep Krakye available, but it may sometimes be unavailable for maintenance or for reasons
        outside our control.
      </p>

      <h2>11. Suspension and Ending</h2>
      <p>
        We may suspend or close an account that breaks these terms or puts other users or Krakye at risk. A school can
        stop using Krakye at any time. You can ask for your account to be closed as described on our{' '}
        <Link href="/support#delete-account">support page</Link>.
      </p>

      <h2>12. Disclaimer</h2>
      <p>
        Krakye is provided “as is”. We work hard to keep it accurate and reliable, but we cannot promise it will be free
        of errors or always available. School records are entered by schools, and we are not responsible for their
        accuracy.
      </p>

      <h2>13. Limit of Liability</h2>
      <p>
        As far as the law allows, we are not liable for indirect or consequential loss, or for loss of profit, data or
        goodwill. For a school, our total liability for any claim is limited to the subscription fees it paid us in the
        12 months before the claim. Nothing in these terms limits liability that cannot be limited by law.
      </p>

      <h2>14. Apps From the Apple App Store</h2>
      <p>If you downloaded Krakye Teacher or Krakye Parent from the Apple App Store, these extra terms apply:</p>
      <ul>
        <li>
          These terms are between you and {name}, not Apple. We, not Apple, are responsible for the apps and their
          content.
        </li>
        <li>
          Your right to use the apps is limited to Apple-branded devices you own or control, as allowed by the Usage
          Rules in the Apple Media Services Terms and Conditions.
        </li>
        <li>
          We, not Apple, are responsible for maintaining and supporting the apps. Apple has no obligation to provide any
          maintenance or support for them.
        </li>
        <li>
          If an app fails to meet any warranty that applies, you may tell Apple, and Apple will refund the purchase price
          for it, if any. The apps are free to download. As far as the law allows, Apple has no other warranty
          obligation for the apps, and any other claims, losses, liabilities, damages, costs or expenses from a failure
          to meet a warranty are our responsibility.
        </li>
        <li>
          We, not Apple, are responsible for handling any claims by you or anyone else about the apps or your use of
          them, including product liability claims, claims that an app fails to meet a legal or regulatory requirement,
          and claims under consumer protection, privacy or similar laws.
        </li>
        <li>
          If anyone claims that an app or your use of it infringes their intellectual property rights, we, not Apple,
          are responsible for investigating, defending, settling and discharging that claim.
        </li>
        <li>
          You confirm that you are not located in a country subject to a United States Government embargo, or one the
          United States Government has designated as “terrorist supporting”, and that you are not listed on any United
          States Government list of prohibited or restricted parties.
        </li>
        <li>You must follow any third-party terms that apply when you use the apps, such as your mobile network’s.</li>
        <li>
          Apple and its subsidiaries are third-party beneficiaries of these terms. Once you accept them, Apple has the
          right to enforce them against you as a third-party beneficiary.
        </li>
      </ul>

      <h2>15. Law and Changes to These Terms</h2>
      <p>
        These terms are governed by the laws of {country}, and the courts of {country} will settle any disputes. If we
        change these terms, we will update the date at the top of this page, and tell schools and users of important
        changes. If you keep using Krakye after a change, you accept the new terms.
      </p>

      <h2>16. Contact Us</h2>
      <p>For questions, complaints or claims about Krakye or these terms, contact {name}:</p>
      <ContactList />
    </LegalPage>
  );
}
