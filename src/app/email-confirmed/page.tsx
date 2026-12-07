import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: { absolute: "Email confirmed · Tomorrow’s Tech AI" },
  robots: { index: false, follow: false },
};

export default function EmailConfirmedPage() {
  return (
    <section className="max-w-2xl mx-auto px-6 py-24">
      <div className="card card-accent p-8 md:p-10">
        <div className="eyebrow mb-3">● Email confirmed</div>
        <h1 className="text-2xl md:text-3xl font-medium tracking-tight mb-3">Thanks. We know how to reach you.</h1>
        <p className="text-[color:var(--color-text-secondary)] leading-relaxed mb-6">
          We&apos;ll be in touch within one business day.
        </p>
        <Link href="/free" className="btn-secondary text-sm">
          See the free guides
        </Link>
      </div>
    </section>
  );
}
