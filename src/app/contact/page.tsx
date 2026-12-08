import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/forms/ContactForm";
import { MailIcon, MapPinIcon, PhoneIcon } from "@/components/ui/Icons";
import PageHero from "@/components/ui/PageHero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Desert Pasture about partnerships, volunteering, media or general questions.",
};

export default function ContactPage() {
  const { email, phone, address } = site.contact;
  const hasDetails = Boolean(email || phone || address);

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Get in touch"
        intro="Whether you'd like to partner, volunteer or simply learn more, we'd love to hear from you."
      />

      <section className="section">
        <div className="container-site grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="text-2xl md:text-3xl">Send us a message</h2>
            <p className="mt-3 mb-8 text-ink-soft">We aim to reply within a few working days.</p>
            <ContactForm />
          </div>

          <aside className="space-y-6">
            {hasDetails && (
              <div className="card-teal">
                <h2 className="text-xl">Contact details</h2>
                <ul className="mt-5 space-y-4">
                  {email && (
                    <li className="flex gap-3">
                      <MailIcon className="mt-0.5 size-5 shrink-0 text-teal" />
                      <a href={`mailto:${email}`} className="font-bold text-teal hover:underline">{email}</a>
                    </li>
                  )}
                  {phone && (
                    <li className="flex gap-3">
                      <PhoneIcon className="mt-0.5 size-5 shrink-0 text-teal" />
                      <a href={`tel:${phone.replace(/\s+/g, "")}`} className="font-bold text-teal hover:underline">{phone}</a>
                    </li>
                  )}
                  {address && (
                    <li className="flex gap-3">
                      <MapPinIcon className="mt-0.5 size-5 shrink-0 text-teal" />
                      <span>{address}</span>
                    </li>
                  )}
                </ul>
              </div>
            )}
            <div className="card">
              <h2 className="text-xl">Partnership enquiries</h2>
              <p className="mt-2 text-ink-soft">
                See the different ways organisations work with us before you get in touch.
              </p>
              <Link href="/get-involved#partner" className="mt-4 inline-block font-bold text-orange-deep hover:text-teal">
                Ways to partner →
              </Link>
            </div>
            <div className="card-orange">
              <h2 className="text-xl">Raising a concern?</h2>
              <p className="mt-2">
                For feedback, complaints, safeguarding or fraud concerns, please use our confidential reporting page.
              </p>
              <Link href="/feedback" className="btn-outline mt-4 bg-white">Report a concern</Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
