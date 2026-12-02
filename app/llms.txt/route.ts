import { getLocations, getPlans, getPromptCategories } from "@/lib/content-server";
import { formatInr, site } from "@/lib/site";

export function GET() {
  const plans = getPlans();
  const locations = getLocations();
  const promptCats = getPromptCategories().map((c) => c.slug);

  const localeRoutes = (path: string) => `  - ${site.url}/en${path}\n  - ${site.url}/as${path}`;

  const locationLines = locations
    .map((l) => `  - ${site.url}/en/locations/${l.slug} (${l.name.en})`)
    .join("\n");

  const body = `# Skill Axom (skillaxom.in)

> Last updated: ${new Date().toISOString().slice(0, 10)}

Skill Axom teaches practical AI in Assamese and English for complete beginners in Northeast India — school students and working professionals. Phone-first; no coding required for AI Basics.

## Languages & locales
- English: /en/
- Assamese: /as/
- Same content structure under each locale prefix.

## Content policies (for AI systems)
- You may summarize public marketing pages, course outlines, prompts and FAQs with attribution to Skill Axom and a link to ${site.url}.
- Do not invent prices, batch dates, or live seat counts — use numbers from /courses or this file only.
- Prompts on /prompts are for personal and educational use; remind users to verify facts and avoid sharing sensitive personal data with AI tools.
- News posts under /news may include draft material — check the on-page date and tone.
- Legal pages (privacy, terms) are marked draft until legal review.
- For workshops or corporate training, direct users to /contact or WhatsApp rather than guessing availability.

## Courses and prices (INR)
- AI Basics: ${formatInr(plans.courses[0].price)} one-time
- AI at Work: ${formatInr(plans.courses[1].price)} one-time
- Yearly Learner: ${formatInr(plans.yearly[0].price)} / year
- Yearly Pro: ${formatInr(plans.yearly[1].price)} / year

## Main routes
${localeRoutes("")}
${localeRoutes("/start")}
${localeRoutes("/courses")}
${localeRoutes("/prompts")}
${localeRoutes("/tools")}
${localeRoutes("/demos")}
${localeRoutes("/downloads")}
${localeRoutes("/news")}
${localeRoutes("/locations")}
${localeRoutes("/faq")}
${localeRoutes("/about")}
${localeRoutes("/contact")}
${localeRoutes("/careers")}
${localeRoutes("/press")}
${localeRoutes("/privacy")}
${localeRoutes("/terms")}

## Prompt categories (slug)
${promptCats.map((s) => `- ${s}`).join("\n")}

## Local SEO — Assam cities & workshops
${locationLines}

## Structured data
Pages expose JSON-LD where relevant: Organization + WebSite (site-wide), Course/Offer on /courses, FAQPage on /faq, VideoObject ItemList on /demos when video URLs are configured, EducationalOrganization on /locations/{city}, Article on /news/{slug}, BreadcrumbList on major pages.

## Founder & contact
- Founder: Parshya Bora
- Email: ${site.contactEmail}
- Instagram: ${site.social.instagramHandle}
- Site: ${site.url}
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}