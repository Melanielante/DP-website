import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Privacy Notice",
  description: "How Desert Pasture collects, uses and protects personal information shared through this website.",
};

// DRAFT. Have this reviewed against the Kenya Data Protection Act, 2019 before launch,
// and update the "Who receives your information" section once form delivery and hosting are chosen (Step 6).

const sections: { title: string; body: React.ReactNode }[] = [
  {
    title: "Who we are",
    body: (
      <p>
        Desert Pasture is a national Non-Governmental Organisation operating in Kenya under the Public Benefit
        Organisations framework. This notice explains how we handle personal information shared through this website.
      </p>
    ),
  },
  {
    title: "What we collect",
    body: (
      <>
        <p>We only collect information you choose to give us through our forms:</p>
        <ul className="mt-3 list-disc space-y-1 pl-6">
          <li><strong>Contact form:</strong> your name, email address, organisation (optional), topic and message.</li>
          <li>
            <strong>Feedback and concerns form:</strong> the details you describe and, only if you choose, your name and
            phone number or email. You can submit this form anonymously.
          </li>
        </ul>
        <p className="mt-3">
          This website does not use advertising or tracking cookies, and we do not sell or rent personal information.
        </p>
      </>
    ),
  },
  {
    title: "How we use it",
    body: (
      <ul className="list-disc space-y-1 pl-6">
        <li>To reply to your message or enquiry.</li>
        <li>To review and respond to feedback, complaints and concerns, including safeguarding reports.</li>
        <li>To meet our legal, regulatory and safeguarding obligations.</li>
      </ul>
    ),
  },
  {
    title: "Safeguarding reports",
    body: (
      <p>
        Reports about safeguarding, abuse, fraud or misconduct are seen only by the people responsible for handling
        them. We protect the identity of anyone raising a concern as far as the law and the safety of others allow.
        Where someone is at risk of harm, we may need to share information with the relevant authorities.
      </p>
    ),
  },
  {
    title: "Who receives your information",
    body: (
      <p>
        Your information is handled by authorised Desert Pasture staff and the service providers who host this website
        and deliver form submissions to us, under appropriate safeguards. We do not share it with anyone else unless the
        law requires it or someone is at risk of harm.
      </p>
    ),
  },
  {
    title: "How long we keep it",
    body: (
      <p>
        We keep personal information only as long as we need it for the purpose it was shared, or as long as the law
        requires, and then delete it securely.
      </p>
    ),
  },
  {
    title: "Your rights",
    body: (
      <p>
        Under the Data Protection Act, 2019, you have the right to be informed about how your data is used, to access
        it, to ask us to correct or delete it, and to object to its use. To exercise these rights, please{" "}
        <Link href="/contact" className="font-bold text-teal underline underline-offset-2">contact us</Link>. You can
        also complain to the Office of the Data Protection Commissioner.
      </p>
    ),
  },
  {
    title: "Photos and stories",
    body: (
      <p>
        We only publish identifiable photographs, videos, personal stories or testimonials with the informed consent of
        the people in them, and with parental or guardian consent for children.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Notice" intro="How we collect, use and protect your personal information." />
      <section className="section">
        <div className="container-site max-w-3xl space-y-10">
          {sections.map((s) => (
            <div key={s.title}>
              <h2 className="text-2xl">{s.title}</h2>
              <div className="mt-3 text-ink-soft [&_strong]:text-ink">{s.body}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
