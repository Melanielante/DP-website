import type { Metadata } from "next";
import FeedbackForm from "@/components/forms/FeedbackForm";
import CheckList from "@/components/ui/CheckList";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import { complaintsAssurances, complaintsProcess } from "@/content/governance";

export const metadata: Metadata = {
  title: "Feedback & Report a Concern",
  description:
    "Give feedback or confidentially report a complaint, safeguarding concern or suspected fraud about Desert Pasture's work.",
};

// Kenyan national helplines. Verify before launch.
const helplines = [
  { name: "Police, fire and ambulance emergencies", number: "999 or 112" },
  { name: "Childline Kenya (children at risk)", number: "116" },
  { name: "National gender-based violence helpline", number: "1195" },
];

export default function FeedbackPage() {
  return (
    <>
      <PageHero
        eyebrow="Accountability"
        title="Feedback & report a concern"
        intro="We want to hear from you, whether it's a suggestion, a complaint or a serious concern. Everyone who takes part in or works with our programmes can tell us, safely and confidentially."
      />

      {/* Emergency notice */}
      <section className="pt-12 md:pt-16">
        <div className="container-site">
          <div role="note" className="rounded-card border-l-4 border-orange-deep bg-orange-tint p-6 md:p-8">
            <h2 className="text-xl md:text-2xl">Is someone in immediate danger?</h2>
            <p className="mt-2">This form is not monitored around the clock. In an emergency, contact:</p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-3">
              {helplines.map((h) => (
                <li key={h.name} className="rounded-xl bg-white p-4">
                  <span className="block text-2xl font-black text-teal">{h.number}</span>
                  <span className="text-sm text-ink-soft">{h.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-site grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <h2 className="text-2xl md:text-3xl">Tell us what happened</h2>
            <p className="mt-3 mb-8 text-ink-soft">
              You can stay anonymous. Only the people responsible for handling reports will see what you share.
            </p>
            <FeedbackForm />
          </div>

          <aside className="space-y-8 lg:col-span-2">
            <div className="card-teal">
              <h2 className="text-xl">Our promise to you</h2>
              <CheckList items={complaintsAssurances} className="mt-5 text-[0.975rem]" />
            </div>
            <div>
              <SectionHeading title="What happens next" className="[&_h2]:text-xl" />
              <ol className="mt-5 space-y-4">
                {complaintsProcess.map((step, i) => (
                  <li key={step} className="flex gap-4">
                    <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-pill bg-teal text-sm font-black text-white">
                      {i + 1}
                    </span>
                    <span className="pt-1">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
