import type { Metadata } from 'next';
import Link from 'next/link';
import { ContactList, LegalPage } from '@/components/legal-page';
import { pageMetadata } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Privacy Policy · Krakye',
  description:
    'What information Krakye, the Krakye Teacher app and the Krakye Parent app collect, why, who it is shared with, and your choices.',
  path: '/privacy',
});

const UPDATED = '8 December 2026';

export default function PrivacyPage() {
  const { name, country } = site.legal;
  return (
    <LegalPage
      title="Privacy"
      accent="Policy."
      updated={UPDATED}
      intro={
        <p>
          Schools trust Krakye with information about their pupils, parents and staff. This policy explains what we
          collect in the Krakye school management system, the Krakye Teacher and Krakye Parent apps and this website,
          why we collect it, and the choices you have.
        </p>
      }
    >
      <h2>1. Who We Are and Our Role</h2>
      <p>
        Krakye is provided by {name}, {country}. For school records, the school decides what information goes into
        Krakye and why. We process that information on the school’s behalf and on its instructions. For our own
        website and for running school subscriptions, we decide how information is used.
      </p>

      <h2>2. Information We Collect</h2>
      <h3>Information schools put into Krakye</h3>
      <ul>
        <li>Pupils: name, pupil number, class, photo if the school adds one, attendance, assessment scores, results and fee records.</li>
        <li>Parents and guardians: name, phone number, email if given, and which pupils they are linked to.</li>
        <li>Staff: name, email, phone number, role, the classes and subjects they teach, and their work attendance.</li>
        <li>School details: name, address, classes, timetables, bills, news and settings.</li>
      </ul>
      <h3>Information from using the apps</h3>
      <ul>
        <li>Account details: your sign-in identifier, your password (stored only in a scrambled, hashed form) and the one-time codes we send you.</li>
        <li>What you do in the app, such as registers taken, grades entered and payments made, so the school has an accurate record.</li>
        <li>A notification token for your device, so we can send you notifications.</li>
        <li>Basic technical information, such as the app version, to keep the apps working and up to date.</li>
      </ul>
      <h3>Payments</h3>
      <p>
        When a parent pays school fees online, Paystack processes the payment. We receive the payment’s amount, status,
        reference and method, such as mobile money or card. We do not receive or store full card numbers, PINs or mobile
        money PINs.
      </p>
      <h3>This website</h3>
      <p>
        If you contact us through the website, we receive what you send us, such as your name, school, phone number,
        email and message.
      </p>

      <h2>3. Device Permissions</h2>
      <ul>
        <li>
          <strong>Camera (Krakye Teacher):</strong> used to take a photo when you check in for work. The photo stays on
          your phone and is not uploaded to Krakye.
        </li>
        <li>
          <strong>Location (Krakye Teacher):</strong> used only at check-in, and only if your school has turned on
          location check-in. We check that you are within the school’s area. We do not store your location or track it
          at any other time.
        </li>
        <li>
          <strong>Notifications:</strong> used to tell you about things like new results, bills and school news. You can
          turn them off in your phone’s settings.
        </li>
        <li>
          <strong>Files and sharing:</strong> used when you choose to save or share a document, such as a report card.
        </li>
      </ul>
      <p>You can change these permissions at any time in your phone’s settings.</p>

      <h2>4. How We Use Information</h2>
      <ul>
        <li>to run Krakye for schools: records, registers, grades, results, fees, timetables and news;</li>
        <li>to show parents information about their own children, and staff information about the classes they teach;</li>
        <li>to verify your identity and keep accounts secure;</li>
        <li>to process fee payments and send receipts;</li>
        <li>to send codes, notifications and service messages;</li>
        <li>to provide support, fix problems and improve Krakye;</li>
        <li>to bill schools for their subscriptions;</li>
        <li>to meet our legal obligations.</li>
      </ul>
      <p>
        We do not sell personal information. We do not show ads, and we do not track you across other companies’ apps or
        websites.
      </p>

      <h2>5. Who We Share Information With</h2>
      <ul>
        <li>
          <strong>Your school</strong>, and the people at your school who are allowed to see it. Parents only see
          information about their own children.
        </li>
        <li>
          <strong>Service providers</strong> who help us run Krakye, only as much as they need:
          <ul>
            <li>Paystack, to process payments;</li>
            <li>our SMS provider, to send codes and messages by text;</li>
            <li>our email provider, to send codes and emails;</li>
            <li>Google Firebase Cloud Messaging and Apple Push Notification service, to deliver notifications;</li>
            <li>our cloud hosting, database and image storage providers, to store and serve Krakye securely.</li>
          </ul>
        </li>
        <li>
          <strong>Authorities</strong>, when the law requires it, or to protect the safety of pupils, users or others.
        </li>
      </ul>
      <p>Our providers may store information outside {country}. When they do, we require them to protect it.</p>

      <h2>6. Children’s Information</h2>
      <p>
        The Krakye apps are for staff and for parents and guardians, not for children. Pupils’ information is added by
        their school, which is responsible for having the right to do so. We use pupils’ information only to provide
        Krakye to their school, and never for advertising or profiling.
      </p>

      <h2>7. How Long We Keep Information</h2>
      <p>
        We keep a school’s information while it uses Krakye. When a school leaves, we delete or return its information
        after it asks us to, apart from what we must keep by law, such as payment and billing records. When a user’s
        account is closed, we delete their personal information, apart from records the school needs to keep, such as
        attendance, results and payments.
      </p>

      <h2>8. Security</h2>
      <p>
        We protect information with encrypted connections, hashed passwords, access controls that limit each person to
        what their school allows, and secure storage on your device for your sign-in session. No system is perfectly
        secure, so please keep your password private and tell us if you notice anything unusual.
      </p>

      <h2>9. Your Rights and Choices</h2>
      <p>
        Under {country}’s Data Protection Act, 2012 (Act 843), and other laws that apply, you can ask to see the
        personal information we hold about you, to correct it, or to delete it. You can also object to how it is used.
      </p>
      <ul>
        <li>For school records, such as grades or attendance, ask your school first. We will help your school respond.</li>
        <li>
          To close your account and delete your data, follow the steps on our{' '}
          <Link href="/support#delete-account">support page</Link>.
        </li>
        <li>You can turn off notifications, camera and location access in your phone’s settings.</li>
      </ul>
      <p>
        If you are unhappy with how we handle your information, please contact us first. You can also complain to the
        Data Protection Commission of Ghana.
      </p>

      <h2>10. Changes to This Policy</h2>
      <p>
        If we change this policy, we will update the date at the top of this page and tell schools and users about
        important changes.
      </p>

      <h2>11. Contact Us</h2>
      <p>For privacy questions or requests, contact {name}:</p>
      <ContactList />
    </LegalPage>
  );
}
