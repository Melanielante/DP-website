import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="section">
      <div className="container-site max-w-2xl text-center">
        <span className="eyebrow">404</span>
        <h1>We couldn&rsquo;t find that page</h1>
        <p className="lead mt-6">
          The page may have moved, or it&rsquo;s still being built. Try one of these instead.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-primary">Go to home</Link>
          <Link href="/programmes" className="btn-outline">Our programmes</Link>
          <Link href="/contact" className="btn-outline">Contact us</Link>
        </div>
      </div>
    </section>
  );
}
