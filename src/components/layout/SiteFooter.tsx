import Image from "next/image";
import Link from "next/link";
import NewsletterForm from "@/components/forms/NewsletterForm";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from "@/components/ui/Icons";
import { footerNav, site, telHref } from "@/lib/site";

const socials = [
  { label: "Facebook", href: site.social.facebook, Icon: FacebookIcon },
  { label: "LinkedIn", href: site.social.linkedin, Icon: LinkedinIcon },
  { label: "Instagram", href: site.social.instagram, Icon: InstagramIcon },
].filter((s): s is typeof s & { href: string } => Boolean(s.href));

// Cached so the year is fixed at build time (required with cacheComponents).
async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export default function SiteFooter() {
  const { email, phone, address } = site.contact;

  return (
    <footer className="on-dark mt-auto bg-teal-dark text-sm text-white">
      <div className="container-site grid gap-x-8 gap-y-10 pt-14 pb-6 sm:grid-cols-2 lg:grid-cols-[1.15fr_0.75fr_1fr_1.2fr]">
        {/* Brand */}
        <div>
          {/* Official logo on a light tile so the teal arch stays visible on dark green */}
          <Link href="/" aria-label="Desert Pasture — home" className="inline-block rounded-2xl bg-cream px-4 py-3">
            <Image src="/brand/logo.png" alt="Desert Pasture" width={412} height={234} className="h-14 w-auto" />
          </Link>
          <p className="mt-4 font-bold">{site.tagline}</p>
          <p className="mt-2 text-white/80">An independent Kenyan national development organisation.</p>
          {socials.length > 0 && (
            <ul className="mt-5 flex gap-2">
              {socials.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Desert Pasture on ${label}`}
                    className="grid size-10 place-items-center rounded-full bg-white/10 hover:bg-white/20"
                  >
                    <Icon className="size-5" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Link columns */}
        {footerNav.slice(0, 2).map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2 className="font-display text-[17px] font-extrabold tracking-normal text-white">{col.title}</h2>
            <ul className="mt-2">
              {col.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="flex min-h-11 items-center text-white/90 underline-offset-4 hover:text-white hover:underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        {/* Stay connected */}
        <div>
          <h2 className="font-display text-[17px] font-extrabold tracking-normal text-white">Stay connected</h2>
          {email || phone || address ? (
            <ul className="mt-3 space-y-2 text-white/90">
              {email && (
                <li className="flex items-center gap-2">
                  <MailIcon className="size-4 text-peach" />
                  <a href={`mailto:${email}`} className="hover:underline">{email}</a>
                </li>
              )}
              {phone && (
                <li className="flex items-center gap-2">
                  <PhoneIcon className="size-4 text-peach" />
                  <a href={telHref(phone)} className="hover:underline">{phone}</a>
                </li>
              )}
              {address && (
                <li className="flex items-start gap-2">
                  <MapPinIcon className="mt-0.5 size-4 text-peach" />
                  <span>{address}</span>
                </li>
              )}
            </ul>
          ) : (
            <p className="mt-3 text-white/80">Kenya · Contact and social details coming soon.</p>
          )}
          <NewsletterForm />
          <ul className="mt-4 flex flex-wrap gap-x-5">
            {footerNav[2].links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="flex min-h-11 items-center font-bold text-peach underline-offset-4 hover:underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container-site">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-white/30 py-4 text-white/80">
          <span>© <CopyrightYear /> {site.name}. {site.inclusionNote}</span>
          <span>Programme photos are from Desert Pasture activities, shared with consent. Some imagery is illustrative.</span>
          <Link href="/privacy" className="flex min-h-11 items-center underline">Privacy Policy</Link>
        </div>
      </div>
    </footer>
  );
}
