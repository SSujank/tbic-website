import { PageHeader, useTitle } from '@/components/ui';
import './PrivacyPage.css';

export default function PrivacyPage() {
  useTitle('Privacy policy');
  return (
    <div className="page-privacy container py-5 article-body">
      <PageHeader
        eyebrow="Privacy"
        title="Privacy policy"
        subtitle="How we look after your personal information."
      />
      <p>
        The Brain Injury Community Inc. respects your privacy and handles personal information in
        line with the Privacy Act 1988 (Cth) and the Australian Privacy Principles.
      </p>
      <h2>What we collect</h2>
      <p>
        We only collect what each feature needs: your name and email to create an account, the
        details you choose to add to your profile, your event registrations (including any access or
        dietary needs you tell us), messages and forum posts, and donation records for your tax
        receipts.
      </p>
      <h2>How we use it</h2>
      <p>
        To run events, send confirmations and reminders, reply to enquiries, issue receipts and
        report to our board and the ACNC. We never sell or share your information without your
        consent.
      </p>
      <h2>Payments</h2>
      <p>
        Card payments are processed by Stripe, a PCI-DSS certified payment provider. TBIC never sees
        or stores your full card details.
      </p>
      <h2>Your choices</h2>
      <p>
        You can view and update your details, change how we contact you, or ask us to delete your
        account at any time from your profile page or by emailing info@tbic.org.au.
      </p>
      <h2>Security</h2>
      <p>
        Passwords are stored securely (hashed), the site uses HTTPS, and access to member
        information is restricted to authorised TBIC staff.
      </p>
    </div>
  );
}
