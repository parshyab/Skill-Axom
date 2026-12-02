import Link from "next/link";
import { Globe, Mail, Share2 } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { navGroups } from "@/lib/navigation";
import { site, whatsappUrl, type Locale } from "@/lib/site";

const groupKeys = ["learn", "useAi", "resources", "company"] as const;

export async function Footer({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "nav" });
  const tf = await getTranslations({ locale, namespace: "footer" });

  return (
    <footer className="mt-16 border-t border-mist bg-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-2 lg:grid-cols-4">
        {groupKeys.map((group) => (
          <div key={group}>
            <h2 className="text-sm font-bold text-tea">{t(group)}</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {navGroups[group].map((item) => (
                <li key={item.href}>
                  <Link href={`/${locale}${item.href}`} className="text-ink/80 hover:text-tea">
                    {t(item.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-mist px-4 py-6">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 text-sm text-ink/80 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-4">
            <Link href={`/${locale}/privacy`}>{t("privacy")}</Link>
            <Link href={`/${locale}/terms`}>{t("terms")}</Link>
            <Link href="/sitemap.xml">{t("sitemap")}</Link>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {site.social.instagram ? (
              <a href={site.social.instagram} aria-label="Instagram" className="text-tea">
                <Share2 className="h-5 w-5" />
              </a>
            ) : (
              <span className="text-ink/50">Instagram @skillaxom</span>
            )}
            {site.social.youtube ? (
              <a href={site.social.youtube} aria-label="YouTube" className="text-tea">
                <Globe className="h-5 w-5" />
              </a>
            ) : null}
            {site.social.facebook ? (
              <a href={site.social.facebook} aria-label="Facebook" className="text-tea">
                <Globe className="h-5 w-5" />
              </a>
            ) : null}
          </div>
          <div className="space-y-1">
            <p>
              <Mail className="mr-1 inline h-4 w-4" aria-hidden />
              {tf("email")}:{" "}
              <a href={`mailto:${site.contactEmail}`} className="text-tea">
                {site.contactEmail}
              </a>
            </p>
            <p>
              {tf("whatsapp")}:{" "}
              <a href={whatsappUrl(locale)} className="text-tea">
                {site.whatsapp || "[WHATSAPP_NUMBER]"}
              </a>
            </p>
          </div>
        </div>
        <p className="mx-auto mt-4 max-w-6xl text-xs text-ink/60">
          © {new Date().getFullYear()} Skill Axom
        </p>
      </div>
    </footer>
  );
}
