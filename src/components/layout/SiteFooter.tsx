import Image from "next/image";
import Link from "next/link";
import { footerNav, legalLinks, site } from "@/lib/site";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from "@/components/ui/Icons";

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
    <footer className="mt-auto border-t border-line bg-surface">
      <div className="container-site grid grid-cols-2 gap-x-6 gap-y-10 py-16 lg:grid-cols-12 lg:gap-x-8">
        {/* Brand column */}
        <div className="col-span-2 lg:col-span-4">
          <Link href="/" aria-label="Desert Pasture — home" className="inline-block">
            <Image src="/brand/logo.png" alt="Desert Pasture" width={412} height={234} className="h-16 w-auto" />
          </Link>
          <p className="mt-5 max-w-sm text-ink-soft">{site.description}</p>

          {(email || phone || address) && (
            <ul className="mt-6 space-y-2 text-ink-soft">
              {email && (
                <li className="flex items-center gap-3">
                  <MailIcon className="size-5 shrink-0 text-teal" />
                  <a href={`mailto:${email}`} className="hover:text-teal">{email}</a>
                </li>
              )}
              {phone && (
                <li className="flex items-center gap-3">
                  <PhoneIcon className="size-5 shrink-0 text-teal" />
                  <a href={`tel:${phone.replace(/\s+/g, "")}`} className="hover:text-teal">{phone}</a>
                </li>
              )}
              {address && (
                <li className="flex items-start gap-3">
                  <MapPinIcon className="mt-1 size-5 shrink-0 text-teal" />
                  <span>{address}</span>
                </li>
              )}
            </ul>
          )}

          {socials.length > 0 && (
            <ul className="mt-6 flex gap-2">
              {socials.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Desert Pasture on ${label}`}
                    className="inline-flex size-10 items-center justify-center rounded-pill bg-white text-teal ring-1 ring-line hover:bg-teal hover:text-white"
                  >
                    <Icon className="size-5" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Link columns */}
        {footerNav.map((col) => (
          <nav key={col.title} aria-label={col.title} className="lg:col-span-2">
            <h2 className="text-base font-bold tracking-wide text-teal uppercase">{col.title}</h2>
            <ul className="mt-4 space-y-2.5">
              {col.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-ink-soft hover:text-teal">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        {/* Report a concern — required by the plan's accountability commitments (8.10) */}
        <div className="col-span-2 sm:col-span-1 lg:col-span-2">
          <h2 className="text-base font-bold tracking-wide text-teal uppercase">Accountability</h2>
          <p className="mt-4 text-sm text-ink-soft">
            Have feedback or a safeguarding concern? Tell us confidentially.
          </p>
          <Link href="/feedback" className="btn-outline mt-4 px-4 py-2 text-sm whitespace-nowrap">
            Report a concern
          </Link>
        </div>
      </div>

      <div className="bg-teal text-white">
        <div className="container-site flex flex-col gap-3 py-6 text-sm md:flex-row md:items-center md:justify-between">
          <p className="text-white/85">
            © <CopyrightYear /> {site.name}. {site.inclusionNote}
          </p>
          <ul className="flex shrink-0 gap-5">
            {legalLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-white/85 underline-offset-4 hover:text-white hover:underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
