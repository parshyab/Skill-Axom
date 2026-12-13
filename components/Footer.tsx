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
    <footer className="border-t border-border">
      <CinematicBand src={visuals.hero} alt="Horizon at dusk" heightClass="h-[min(60vw,480px)]">
        <div className="mx-auto max-w-lg text-center">
          <h2 className="text-balance font-display text-2xl font-normal tracking-tight text-rice sm:text-3xl md:text-5xl">
            The work doesn&apos;t stop. Neither does learning.
          </h2>
          <p className="mt-3 text-sm text-ink/80">
            From your first prompt to live classes — Skill Axom grows with you.
          </p>
          <ButtonLink href={`/${locale}/start`} className="mt-8" variant="primary">
            {t("startHere")}
          </ButtonLink>
        </div>
      </CinematicBand>
      <div className="bg-surface px-4 py-12 sm:px-5 sm:py-14 md:px-8">
        <div className="mx-auto flex max-w-[1120px] flex-col gap-10 md:flex-row md:justify-between">
          <div>
            <p className="font-display text-lg text-rice">Skill Axom</p>
            <p className="mt-2 max-w-xs text-sm text-ink/65">
              Learn AI in Assamese for students and working professionals in Northeast India.
            </p>
          </div>
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {groupKeys.map((group) => (
              <div key={group}>
                <p className="eyebrow text-ink/80">{t(group)}</p>
                <ul className="mt-3 space-y-2 text-sm">
                  {navGroups[group].map((item) => (
                    <li key={item.href}>
                      <Link href={`/${locale}${item.href}`} className="text-ink/65 hover:text-rice">
                        {t(item.key)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mx-auto mt-12 flex max-w-[1120px] min-w-0 flex-col gap-6 border-t border-border pt-8 text-[13px] text-ink/60 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            <Link href={`/${locale}/privacy`}>{t("privacy")}</Link>
            <Link href={`/${locale}/terms`}>{t("terms")}</Link>
            <Link href="/sitemap.xml">{t("sitemap")}</Link>
          </div>
          <div className="flex items-center gap-3">
            {site.social.instagram ? (
              <a href={site.social.instagram} aria-label="Instagram" className="text-rice/80">
                <Share2 className="h-4 w-4" />
              </a>
            ) : (
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-rice/80 hover:text-rice"
              >
                Instagram {site.social.instagramHandle}
              </a>
            )}
            {site.social.youtube ? (
              <a href={site.social.youtube} aria-label="YouTube" className="text-rice/80">
                <Globe className="h-4 w-4" />
              </a>
            ) : null}
          </div>
          <div className="break-anywhere min-w-0">
            <p>
              <Mail className="mr-1 inline h-4 w-4 shrink-0" aria-hidden />
              <a href={`mailto:${site.contactEmail}`} className="hover:text-rice">
                {site.contactEmail}
              </a>
            </p>
            <p className="mt-1">
              <a href={whatsappUrl(locale)} className="hover:text-rice">
                {tf("whatsapp")}
              </a>
            </p>
          </div>
        </div>
        <p className="mx-auto mt-6 max-w-[1120px] text-center text-xs text-ink/40">
          © {new Date().getFullYear()} Skill Axom
        </p>
      </div>
    </footer>
  );
}