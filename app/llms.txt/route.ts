import { getPlans } from "@/lib/content-server";
import { formatInr, site } from "@/lib/site";

export function GET() {
  const plans = getPlans();
  const body = `# Skill Axom (skillaxom.in)

Skill Axom teaches AI in Assamese to complete beginners in Northeast India — school students and working professionals aged 25+.

## Audience
- Complete beginners; phone-first; bilingual Assamese and English
- No coding required for AI Basics

## Courses and prices (INR)
- AI Basics: ${formatInr(plans.courses[0].price)} one-time
- AI at Work: ${formatInr(plans.courses[1].price)} one-time
- Yearly Learner: ${formatInr(plans.yearly[0].price)} / year
- Yearly Pro: ${formatInr(plans.yearly[1].price)} / year

## Key pages
- Home: ${site.url}/en
- Start here: ${site.url}/en/start
- Courses: ${site.url}/en/courses
- Free prompts: ${site.url}/en/prompts
- AI tools directory: ${site.url}/en/tools
- Free PDF downloads: ${site.url}/en/downloads
- FAQ: ${site.url}/en/faq
- Contact: ${site.url}/en/contact

## Founder
Parshya Bora — Skill Axom

Contact: ${site.contactEmail}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}