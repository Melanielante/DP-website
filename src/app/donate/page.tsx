import type { Metadata } from "next";
import Link from "next/link";
import CheckList from "@/components/ui/CheckList";
import CopyButton from "@/components/ui/CopyButton";
import CtaBanner from "@/components/ui/CtaBanner";
import { ArrowRightIcon, HeartIcon, ShieldIcon } from "@/components/ui/Icons";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import { donateHeadline, donateIntro, donorPromises, otherWaysToGive, whatYourGiftSupports } from "@/content/donate";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Donate",
  description:
    "Support Desert Pasture's work with farming and fishing families, women entrepreneurs and young people across Kenya.",
};

export default function DonatePage() {
  const { mpesa, bank, onlineUrl } = site.donate;
  const hasChannels = Boolean(mpesa || bank || onlineUrl);

  return (
    <>
      <PageHero
        eyebrow="Donate"
        title={donateHeadline}
        intro={donateIntro}
        image="/images/work/youth-sports-community.webp"
        imageAlt="Young people and community members gathered for a Youth for Sports day"
        actions={
          <a href="#give" className="btn-primary group px-8 py-4 text-lg">
            <HeartIcon className="size-5" /> Give today
          </a>
        }
      />

      {/* Ways to give */}
      <section id="give" className="section scroll-mt-20">
        <div className="container-site">
          <SectionHeading
            eyebrow="Ways to give"
            title="Choose how you'd like to give"
            intro="Give once or regularly, as an individual, a family, a group or a business."
          />

          {hasChannels ? (
            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {mpesa && (
                <div className="card-solid-teal floating">
                  <h3>M-Pesa</h3>
                  <dl className="mt-5 space-y-3">
                    <div>
                      <dt className="text-sm text-white/75">Paybill (business) number</dt>
                      <dd className="flex items-center text-3xl font-black tracking-wide">
                        {mpesa.paybill}
                        <CopyButton value={mpesa.paybill} label="paybill number" light />
                      </dd>
                    </div>
                    <div>
                      <dt className="text-sm text-white/75">Account number</dt>
                      <dd className="flex items-center text-xl font-bold tracking-wide">
                        {mpesa.account}
                        <CopyButton value={mpesa.account} label="M-Pesa account number" light />
                      </dd>
                    </div>
                  </dl>
                  <ol className="mt-5 list-decimal space-y-1 border-t border-white/15 pt-4 pl-5 text-sm text-white/90">
                    <li>Go to M-Pesa, then Lipa na M-Pesa</li>
                    <li>Select Pay Bill</li>
                    <li>Business number: <strong>{mpesa.paybill}</strong></li>
                    <li>Account number: <strong>{mpesa.account}</strong></li>
                    <li>Enter the amount and your PIN</li>
                  </ol>
                </div>
              )}
              {bank && (
                <div className="card floating [--float-delay:1.2s]">
                  <h3>Bank transfer</h3>
                  <dl className="mt-5 space-y-3">
                    <div><dt className="text-sm text-ink-soft">Bank</dt><dd className="font-bold">{bank.bankName}</dd></div>
                    <div><dt className="text-sm text-ink-soft">Account name</dt><dd className="font-bold">{bank.accountName}</dd></div>
                    <div>
                      <dt className="text-sm text-ink-soft">Account number</dt>
                      <dd className="flex items-center text-xl font-bold tracking-wide">
                        {bank.accountNumber}
                        <CopyButton value={bank.accountNumber} label="bank account number" />
                      </dd>
                    </div>
                    {bank.branch && <div><dt className="text-sm text-ink-soft">Branch</dt><dd className="font-bold">{bank.branch}</dd></div>}
                    {bank.swift && (
                      <div>
                        <dt className="text-sm text-ink-soft">SWIFT code (international transfers)</dt>
                        <dd className="flex items-center font-bold tracking-wide">
                          {bank.swift}
                          <CopyButton value={bank.swift} label="SWIFT code" />
                        </dd>
                      </div>
                    )}
                  </dl>
                </div>
              )}
              {onlineUrl ? (
                <div className="card-solid-orange floating [--float-delay:2.4s]">
                  <h3>Give online</h3>
                  <p className="mt-3 text-white/90">Give securely by card.</p>
                  <a href={onlineUrl} target="_blank" rel="noopener noreferrer" className="btn-white mt-6">
                    Donate online <ArrowRightIcon className="size-4" />
                  </a>
                </div>
              ) : (
                <div className="card-solid-orange floating flex flex-col md:col-span-2 lg:col-span-1 [--float-delay:2.4s]">
                  <HeartIcon className="size-9 text-white" />
                  <h3 className="mt-4">Pledge or ask us</h3>
                  <p className="mt-3 flex-1 text-white/90">
                    Planning a larger gift, a regular donation or a gift from your business? Tell us and we&rsquo;ll be in touch.
                  </p>
                  <Link href="/contact" className="btn-white mt-6 self-start">
                    Contact us <ArrowRightIcon className="size-4" />
                  </Link>
                </div>
              )}
            </div>
          ) : (
            /* Fallback until donation channels are confirmed */
            <div className="mt-12 grid gap-6 lg:grid-cols-[1.3fr_1fr]">
              <div data-reveal className="card-solid-orange relative isolate overflow-hidden md:p-12">
                <div className="absolute -right-24 -bottom-32 -z-10 hidden size-72 rounded-full bg-orange opacity-30 blur-3xl md:block" aria-hidden />
                <HeartIcon className="floating size-12 text-white" />
                <h3 className="mt-6 text-3xl md:text-4xl">Pledge your support today</h3>
                <p className="mt-4 max-w-xl text-lg text-white/90">
                  Our M-Pesa, bank and online giving channels are being set up as we complete our registration. Tell
                  us how you&rsquo;d like to give and we&rsquo;ll contact you personally with the details.
                </p>
                <Link href="/contact" className="btn-white group mt-8 px-8 py-4 text-lg">
                  Make a pledge
                  <ArrowRightIcon className="size-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
              <div data-reveal className="card flex flex-col justify-center">
                <h3>Coming soon</h3>
                <ul className="mt-5 space-y-4">
                  {["M-Pesa Paybill", "Bank transfer", "Online card giving"].map((c) => (
                    <li key={c} className="flex items-center justify-between gap-4 rounded-xl bg-surface px-4 py-3">
                      <span className="font-bold text-ink">{c}</span>
                      <span className="rounded-pill bg-orange-tint px-3 py-1 text-xs font-bold tracking-wide text-orange-deep uppercase">
                        Soon
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* What your gift supports */}
      <section className="section bg-teal text-white">
        <div className="container-site">
          <SectionHeading
            eyebrow="Where your gift goes"
            title="What your support makes possible"
            className="[&_.eyebrow]:text-orange-tint [&_h2]:text-white"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {whatYourGiftSupports.map((w, i) => (
              <Link
                key={w.title}
                href={`/programmes/${w.programme}`}
                className="group lift floating rounded-card bg-white/10 p-7 ring-1 ring-white/20 backdrop-blur-sm hover:bg-white/15"
                style={{ ["--float-delay" as string]: `${i * 1.1}s` }}
              >
                <span className="text-5xl font-black text-orange" aria-hidden>0{i + 1}</span>
                <h3 className="mt-3 text-xl text-white">{w.title}</h3>
                <p className="mt-3 text-white/85">{w.text}</p>
                <span className="mt-5 inline-flex items-center gap-2 font-bold text-orange-tint">
                  Learn more <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="section">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Accountability"
              title="Every shilling accounted for"
              intro="We are building an organisation that is accountable for every resource entrusted to it."
            />
            <Link href="/about/governance" className="mt-6 inline-flex items-center gap-2 font-bold text-orange-deep hover:text-teal">
              How we are governed <ArrowRightIcon className="size-4" />
            </Link>
          </div>
          <div data-reveal className="card-teal floating">
            <ShieldIcon className="size-10 text-teal" />
            <h3 className="mt-4">Our commitments to donors</h3>
            <p className="mt-1 text-ink-soft">We will:</p>
            <CheckList items={donorPromises} className="mt-5" />
          </div>
        </div>
      </section>

      {/* Other ways */}
      <section className="section bg-surface">
        <div className="container-site">
          <SectionHeading eyebrow="More ways to help" title="Other ways to give" />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {otherWaysToGive.map((o) => (
              <Link key={o.title} href={o.href} className="group card lift flex flex-col">
                <h3 className="text-xl">{o.title}</h3>
                <p className="mt-2 flex-1 text-ink-soft">{o.text}</p>
                <span className="mt-5 inline-flex items-center gap-2 font-bold text-orange-deep group-hover:text-teal">
                  {o.cta} <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        tone="orange"
        title="Questions about giving?"
        text="We'd be glad to talk about how your support can make the biggest difference."
        primary={{ label: "Contact us", href: "/contact" }}
        secondary={{ label: "Our Impact", href: "/impact" }}
      />
    </>
  );
}
