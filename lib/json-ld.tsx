import { t } from "./content-types";
import { getFaqs, getPlans } from "./content-server";
import { formatInr, site, type Locale } from "./site";

export function OrganizationJsonLd() {
  const sameAs = [site.social.instagram, site.social.youtube, site.social.facebook].filter(
    Boolean,
  );
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.url,
    logo: `${site.url}/logo.png`,
    sameAs,
    founder: {
      "@type": "Person",
      name: site.founder.name,
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function PersonJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.founder.name,
    jobTitle: "Founder",
    worksFor: { "@type": "Organization", name: site.name },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function FAQJsonLd({ locale }: { locale: Locale }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: getFaqs().map((item) => ({
      "@type": "Question",
      name: t(item.question, locale),
      acceptedAnswer: { "@type": "Answer", text: t(item.answer, locale) },
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function BreadcrumbJsonLd({
  items,
  locale,
}: {
  items: Array<{ name: string; path: string }>;
  locale: Locale;
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${site.url}/${locale}${item.path}`,
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function CourseOffersJsonLd({ locale }: { locale: Locale }) {
  const plans = getPlans();
  const courses = [
    {
      name: "AI Basics",
      description:
        locale === "as"
          ? "শূন্যৰ পৰা ChatGPT আৰু Gemini ব্যৱহাৰ শিকক"
          : "Learn ChatGPT and Gemini from zero",
      price: plans.courses[0].price,
    },
    {
      name: "AI at Work",
      description:
        locale === "as"
          ? "অফিছৰ কাম AIৰ সৈতে দ্ৰুত কৰক"
          : "Speed up office work with AI",
      price: plans.courses[1].price,
    },
  ];

  const graph = [
    ...courses.map((c) => ({
      "@type": "Course",
      name: c.name,
      description: c.description,
      provider: { "@type": "Organization", name: site.name },
      offers: {
        "@type": "Offer",
        price: c.price,
        priceCurrency: "INR",
        availability: "https://schema.org/InStock",
        url: `${site.url}/${locale}/courses`,
      },
    })),
    ...plans.yearly.map((p) => ({
      "@type": "Offer",
      name: t(p.name, locale),
      price: p.price,
      priceCurrency: "INR",
      url: `${site.url}/${locale}/courses`,
      description: `${formatInr(p.price)} / year`,
    })),
  ];

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }),
      }}
    />
  );
}

export function HowToStartJsonLd({ locale }: { locale: Locale }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: locale === "as" ? "প্ৰথম তিনি পদক্ষেপ" : "Your first three steps",
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: locale === "as" ? "পথ বাছক" : "Pick your path",
        text: locale === "as" ? "ছাত্ৰ বা কৰ্মচাৰী" : "Student or professional",
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: locale === "as" ? "তিনি কাম কৰক" : "Do three small tasks",
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: locale === "as" ? "AI Basics চাওক" : "See AI Basics course",
        url: `${site.url}/${locale}/courses`,
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function ArticleJsonLd(input: {
  locale: Locale;
  title: string;
  slug: string;
  date: string;
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.title,
    datePublished: input.date,
    author: { "@type": "Person", name: site.founder.name },
    publisher: {
      "@type": "Organization",
      name: site.name,
      logo: { "@type": "ImageObject", url: `${site.url}/logo.png` },
    },
    mainEntityOfPage: `${site.url}/${input.locale}/news/${input.slug}`,
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}