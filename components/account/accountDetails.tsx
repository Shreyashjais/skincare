import Link from "next/link";

export default function AccountDetails({
  user,
}: {
  user: { name: string; email: string; phone: string };
}) {
  const rows = [
    ["Full Name", user.name],
    ["Email Address", user.email],
    ["Mobile Number", user.phone],
  ];

  return (
    <section className="border border-outline-variant bg-white p-4 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-display text-xl text-text">Account Details</h2>
        <Link
          href="/change-password"
          className="text-xs font-semibold text-primary underline underline-offset-4"
        >
          Change Password
        </Link>
      </div>

      <dl className="mt-4 grid gap-4 sm:grid-cols-2">
        {rows.map(([label, value]) => (
          <div key={label} className="min-w-0">
            <dt className="text-xs text-secondary">{label}</dt>
            <dd className="mt-1 wrap-break-word text-sm text-text">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}