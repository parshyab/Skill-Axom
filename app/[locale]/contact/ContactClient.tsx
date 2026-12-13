"use client";

import { useState } from "react";
import { LeadForm } from "@/components/LeadForm";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageShell } from "@/components/PageShell";
import { site, whatsappUrl, type Locale } from "@/lib/site";

export function ContactClient({ locale }: { locale: Locale }) {
  const [showWorkshop, setShowWorkshop] = useState(false);

  return (
    <PageShell>
      <Breadcrumbs locale={locale} items={[{ label: "Home", href: "" }, { label: "Contact" }]} />
      <h1 className="page-title text-tea">কথা পাতোঁ আহক। (Let&apos;s talk.)</h1>
      <p className="prose-width mt-4">
        Questions about courses, workshops for your school or office, or collaborations? We reply
        within one working day.
      </p>
      <ul className="prose-width mt-6 max-w-none space-y-2 break-anywhere text-ink/85">
        <li>
          WhatsApp:{" "}
          <a href={whatsappUrl(locale)} className="text-tea underline">
            {site.whatsapp}
          </a>
        </li>
        <li>
          Email:{" "}
          <a href={`mailto:${site.contactEmail}`} className="text-tea underline">
            {site.contactEmail}
          </a>
        </li>
        <li>
          Instagram:{" "}
          <a
            href={site.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="text-tea underline"
          >
            {site.social.instagramHandle}
          </a>
        </li>
        <li>
          YouTube / Facebook:{" "}
          {site.social.youtube && site.social.facebook
            ? `${site.social.youtube} / ${site.social.facebook}`
            : "[links]"}
        </li>
      </ul>

      <section className="glass-card mt-10 p-4 sm:p-6">
        <h2 className="text-balance text-lg font-bold text-tea sm:text-xl">Workshops</h2>
        <p className="mt-2 text-ink/85">
          Want an AI workshop for your school, college or office? We run sessions in Assamese for
          groups of any size. → Request a workshop
        </p>
        <button
          type="button"
          className="mt-4 font-semibold text-tea underline"
          onClick={() => setShowWorkshop(true)}
        >
          Request a workshop
        </button>
        {showWorkshop ? (
          <div className="mt-4 min-w-0">
            <LeadForm locale={locale} defaultInterest="Workshop" />
          </div>
        ) : null}
      </section>
    </PageShell>
  );
}