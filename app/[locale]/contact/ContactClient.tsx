"use client";

import { useState } from "react";
import { LeadForm } from "@/components/LeadForm";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { site, whatsappUrl, type Locale } from "@/lib/site";

export function ContactClient({ locale }: { locale: Locale }) {
  const [showWorkshop, setShowWorkshop] = useState(false);

  return (
    <div>
      <Breadcrumbs locale={locale} items={[{ label: "Home", href: "" }, { label: "Contact" }]} />
      <h1 className="text-3xl font-bold text-tea">কথা পাতোঁ আহক। (Let&apos;s talk.)</h1>
      <p className="mt-4 text-lg text-ink/85">
        Questions about courses, workshops for your school or office, or collaborations? We reply
        within one working day.
      </p>
      <ul className="mt-6 space-y-2 text-ink/85">
        <li>
          WhatsApp:{" "}
          <a href={whatsappUrl(locale)} className="text-tea underline">
            {site.whatsapp || "[WHATSAPP_NUMBER]"}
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

      <section className="glass-card mt-10 p-6">
        <h2 className="text-xl font-bold text-tea">Workshops</h2>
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
          <div className="mt-4">
            <LeadForm locale={locale} defaultInterest="Workshop" />
          </div>
        ) : null}
      </section>
    </div>
  );
}