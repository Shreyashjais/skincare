import type { Metadata } from "next";
import ContactForm from "@/components/contact/contactForm";

export const metadata: Metadata = { title: "Contact Us | Skincare" };

const DETAILS = [
  { label: "Email Rhode", value: "rhode@skincare-studio.com" },
  { label: "Studio Hours", value: "Monday – Friday, 9:00 AM – 6:00 PM IST" },
  { label: "Apothecary Studio", value: "Graphix Tower, Noida, 201301, India" },
];

export default function ContactPage() {
  return (
    <section className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_1.4fr] lg:py-14">
      <div>
        <p className="text-[11px] font-bold uppercase text-secondary">Client Concierge</p>
        <h1 className="mt-1 font-display text-3xl sm:text-4xl text-text">We’re Here to Help</h1>
        <p className="mt-3 text-sm leading-6 text-secondary">
          Questions about an order, layering routines or batch ingredients? Write to our studio team
          and we’ll respond within one business day.
        </p>

        <dl className="mt-5 space-y-4 border border-outline-variant bg-surface-container p-4">
          {DETAILS.map((item) => (
            <div key={item.label}>
              <dt className="text-[11px] font-bold uppercase text-secondary">{item.label}</dt>
              <dd className="mt-1 wrap-break-word text-sm">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <ContactForm />
    </section>
  );
}