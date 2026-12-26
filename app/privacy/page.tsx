import type { Metadata } from "next";
import PolicyPage from "@/components/general/policyPage";

export const metadata: Metadata = { title: "Privacy Policy | Skincare" };

const SECTIONS = [
  {
    title: "Information We Collect",
    body: "When you place an order, create an account or subscribe to our newsletter, we collect your name, shipping address, email address and encrypted payment confirmation, solely to fulfil your orders and provide support.",
  },
  {
    title: "How We Use Your Data",
    body: "We use your contact and order details to process shipments, send tracking updates, manage your wishlist and recently viewed items and, only with your explicit opt-in, share seasonal batch releases.",
  },
  {
    title: "Zero Third-Party Data Sales",
    body: "Skincare never sells, rents or trades your personal information with data brokers. Payment credentials are processed directly through PCI-DSS compliant encrypted gateways.",
  },
  {
    title: "Your Rights & Contact",
    body: "You may request access, correction or deletion of your personal data at any time by writing to privacy@skincare-studio.com.",
  },
];

export default function PrivacyPage() {
  return (
    <PolicyPage
      eyebrow="Legal & Data Protection"
      title="Privacy Policy"
      meta="Effective Date: December 2026"
      sections={SECTIONS}
    />
  );
}