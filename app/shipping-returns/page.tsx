import type { Metadata } from "next";
import PolicyPage from "@/components/general/policyPage";

export const metadata: Metadata = { title: "Shipping & Returns | Skincare" };

const RATES = [
  { tier: "Complimentary Express Shipping", time: "2–3 business days", rate: "Free on orders over ₹999", highlight: true },
  { tier: "Standard Ground", time: "4–6 business days", rate: "₹99 (orders up to ₹999)" },
  { tier: "International Priority", time: "6–10 business days", rate: "₹1,999 (free over ₹19,999)" },
];

const SECTIONS = [
  {
    title: "Processing & Temperature Control",
    body: "Orders placed before 2:00 PM IST, Monday through Friday, are packed the same day in FSC-certified protective paperboard. During extreme summer and winter weather, cold-pressed oils and lipid creams travel via temperature-moderated courier routes.",
  },
  {
    title: "Complimentary Freebies",
    body: "Qualifying orders receive 1 complimentary gift at ₹999+, 2 gifts at ₹2,999+ and 3 gifts at ₹4,999+, packed with your items at no extra shipping cost.",
  },
  {
    title: "30-Day Returns",
    body: "If your skin is not visibly calmer within 30 days of delivery, contact concierge@skincare-studio.com with your order number for a complimentary return label and full refund.",
  },
];

export default function ShippingPage() {
  return (
    <PolicyPage
      eyebrow="Support & Dispatch"
      title="Shipping & Delivery Policy"
      meta="Last updated: December 2026 · Dispatched from our studio in India"
      sections={SECTIONS}
    >
      
<div className="mt-6 overflow-hidden rounded border border-outline-variant bg-white">

  {/* Mobile layout */}
  <div className="divide-y divide-outline-variant md:hidden">
    {RATES.map((row) => (
      <div key={row.tier} className="space-y-3 p-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-xs font-bold text-primary">
            {row.tier}
          </h3>

          {row.highlight && (
            <span className="shrink-0 bg-surface-container px-2 py-1 text-[9px] font-bold uppercase text-success">
              Recommended
            </span>
          )}
        </div>

        <div className="flex items-center justify-between gap-3 text-xs">
          <span className="text-secondary">Transit Time</span>
          <span className="font-medium">{row.time}</span>
        </div>

        <div className="flex items-center justify-between gap-3 text-xs">
          <span className="text-secondary">Shipping Rate</span>
          <span className={`font-medium ${row.highlight ? "font-bold text-success" : ""}`}>
            {row.rate}
          </span>
        </div>
      </div>
    ))}
  </div>

  {/* Desktop table */}
  <table className="hidden w-full text-left text-xs md:table">
    <thead className="bg-surface-container uppercase text-secondary">
      <tr>
        <th scope="col" className="p-3">Service Tier</th>
        <th scope="col" className="p-3">Transit Time</th>
        <th scope="col" className="p-3">Rate</th>
      </tr>
    </thead>

    <tbody className="divide-y divide-outline-variant">
      {RATES.map((row) => (
        <tr key={row.tier}>
          <th scope="row" className="p-3">{row.tier}</th>
          <td className="p-3 text-secondary">{row.time}</td>
          <td className={`p-3 ${row.highlight ? "font-bold text-success" : ""}`}>
            {row.rate}
          </td>
        </tr>
      ))}
    </tbody>
  </table>

</div>

    </PolicyPage>
  );
}