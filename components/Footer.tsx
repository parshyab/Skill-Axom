import Link from "next/link";
import { Globe, Mail, Share2 } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { navGroups } from "@/lib/navigation";
import { site, whatsappUrl, type Locale } from "@/lib/site";
import { CinematicBand } from "./CinematicBand";
import { visuals } from "@/lib/visuals";
import { ButtonLink } from "./ui/Button";

const groupKeys = ["learn", "useAi", "resources", "company"] as const;

export async function Footer({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "nav" });
  const tf = await getTranslations({ locale, namespace: "footer" });

  return (
    <footer className="mt-20 border-t border-border">
      <CinematicBand src={visuals.nightHills} alt="Layered hills at night" heightClass="h-[280px]">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-rice md:text-3xl">
            AI-ৰ প্ৰথম খোজ আজিয়েই দিয়ক।
          </h2>
          <p className="mt-2 text-ink/80">Take your first AI step today.</p>
          <ButtonLink href={`/${locale}/start`} className="mt-6">
            {t("startHere")}
          </ButtonLink>
        </div>
      </CinematicBand>
      <div className="bg-surface-2 px-4 py-12">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2 lg:grid-cols-4">
          {groupKeys.map((group) => (
            <div key={group}>
              <h2 className="eyebrow">{t(group)}</h2>
              <ul className="mt-4 space-y-2 text-sm">
                {navGroups[group].map((item) => (
                  <li key={item.href}>
                    <Link href={`/${locale}${item.href}`} className="text-ink/70 hover:text-tea">
                      {t(item.key)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mx-auto mt-10 flex max-w-6xl flex-col gap-4 border-t border-border pt-8 text-sm text-ink/70 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-4">
            <Link href={`/${locale}/privacy`}>{t("privacy")}</Link>
            <Link href={`/${locale}/terms`}>{t("terms")}</Link>
            <Link href="/sitemap.xml">{t("sitemap")}</Link>
          </div>
          <div className="flex items-center gap-3">
            {site.social.instagram ? (
              <a href={site.social.instagram} aria-label="Instagram" className="text-tea">
                <Share2 className="h-5 w-5" />
              </a>
            ) : (
              <span>Instagram @skillaxom</span>
            )}
            {site.social.youtube ? (
              <a href={site.social.youtube} aria-label="YouTube" className="text-tea">
                <Globe className="h-5 w-5" />
              </a>
            ) : null}
          </div>
          <div className="space-y-1">
            <p>
              <Mail className="mr-1 inline h-4 w-4" aria-hidden />
              <a href={`mailto:${site.contactEmail}`} className="text-tea">
                {site.contactEmail}
              </a>
            </p>
            <p>
              <a href={whatsappUrl(locale)} className="text-tea">
                {tf("whatsapp")}
              </a>
            </p>
          </div>
        </div>
        <p className="mx-auto mt-6 max-w-6xl text-center text-xs text-ink/40">
          © {new Date().getFullYear()} Skill Axom
        </p>
      </div>
    </footer>
  );
}