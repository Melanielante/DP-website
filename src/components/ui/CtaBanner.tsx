import Link from "next/link";

type Action = { label: string; href: string };

type Props = {
  title: string;
  text?: string;
  primary: Action;
  secondary?: Action;
};

/** The "one clear next step" block that closes most pages. */
export default function CtaBanner({ title, text, primary, secondary }: Props) {
  return (
    <section className="section">
      <div className="container-site">
        <div className="flex flex-col gap-8 rounded-card bg-teal px-8 py-12 text-white md:flex-row md:items-center md:justify-between md:px-14">
          <div className="max-w-2xl">
            <h2 className="text-white">{title}</h2>
            {text && <p className="mt-4 text-lg text-white/85">{text}</p>}
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Link href={primary.href} className="btn-primary">
              {primary.label}
            </Link>
            {secondary && (
              <Link href={secondary.href} className="btn-ghost-light">
                {secondary.label}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
