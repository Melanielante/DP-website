import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/forms/ContactForm";
import { ArrowUpRightIcon, MailIcon, PhoneIcon, PinIcon } from "@/components/ui/Icons";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import { site, telHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Desert Pasture about our programmes, partnerships, volunteering, media or general questions.",
};

export default function ContactPage() {
  const { email, phone, address } = site.contact;

  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="Let's start a"
        highlight="conversation."
        intro="Reach out about our programmes, resources or opportunities to work together."
      />

      <section className="section bg-white">
        <div className="container-site grid items-start gap-[clamp(24px,6vw,90px)] lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Based in Kenya" title="Get in" highlight="touch." />
            <div className="card mt-6">
              <PinIcon className="size-[22px] text-teal" />
              <h3 className="mt-3">Kenya</h3>
              {email || phone || address ? (
                <ul className="mt-3 space-y-2">
                  {address && <li className="text-ink-soft">{address}</li>}
                  {email && (
                    <li className="flex items-center gap-2">
                      <MailIcon className="size-4 text-teal" />
                      <a href={`mailto:${email}`} className="font-bold text-teal underline-offset-4 hover:underline">{email}</a>
                    </li>
                  )}
                  {phone && (
                    <li className="flex items-center gap-2">
                      <PhoneIcon className="size-4 text-teal" />
                      <a href={telHref(phone)} className="font-bold text-teal underline-offset-4 hover:underline">{phone}</a>
                    </li>
                  )}
                </ul>
              ) : (
                <p className="mt-2 text-ink-soft">
                  We work nationally across all 47 counties. Our office address, email, phone and official social channels
                  will be listed here shortly. In the meantime, send us a message using the form.
                </p>
              )}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/partnerships" className="btn-outline">
                Partnership Enquiries <ArrowUpRightIcon className="size-[18px]" />
              </Link>
              <Link href="/feedback" className="btn-outline">Report a concern</Link>
            </div>
            <p className="mt-6 rounded-2xl bg-food p-5 text-sm text-ink">
              <strong>Raising a concern?</strong> For feedback, complaints, safeguarding or fraud concerns, please use our{" "}
              <Link href="/feedback" className="font-bold text-teal underline underline-offset-4">
                confidential reporting page
              </Link>
              .
            </p>
          </div>

          <div className="rounded-[20px] bg-sage p-[clamp(17px,4vw,37px)]">
            <h2 className="text-[clamp(1.7rem,3vw,2.4rem)]">Send an enquiry</h2>
            <p className="mt-2 mb-6 text-ink-soft">We aim to reply within a few working days.</p>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
