import { t } from "./content-types";
import { getDemos, getFaqs, getLocation, getPlans } from "./content-server";
import { formatInr, site, type Locale } from "./site";

export function OrganizationJsonLd() {
  const sameAs = [site.social.instagram, site.social.youtube, site.social.facebook].filter(
    Boolean,
  );
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${site.url}/#organization`,
    name: site.name,
    url: site.url,
    logo: `${site.url}/logo.png`,
    sameAs,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: site.contactEmail,
      availableLanguage: ["English", "Assamese"],
      areaServed: "IN-AS",
    },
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
    "@id": `${site.url}/${locale}/faq#faq`,
    mainEntityOfPage: `${site.url}/${locale}/faq`,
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

export function WebSiteJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    name: site.name,
    url: site.url,
    inLanguage: ["en-IN", "as"],
    publisher: { "@id": `${site.url}/#organization` },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

function demoUrlValid(url: string): boolean {
  return Boolean(url && !url.startsWith("[") && (url.startsWith("http") || url.startsWith("/")));
}

export function DemoVideosJsonLd({ locale }: { locale: Locale }) {
  const demos = getDemos().filter((d) => demoUrlValid(d.embedUrl));
  if (demos.length === 0) return null;

  const data = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: locale === "as" ? "AI ডেমো ভিডিঅ'" : "AI demo videos",
    itemListElement: demos.map((demo, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "VideoObject",
        name: t(demo.caption, locale),
        description: t(demo.caption, locale),
        thumbnailUrl: demo.thumbnail.startsWith("http")
          ? demo.thumbnail
          : `${site.url}${demo.thumbnail}`,
        contentUrl: demo.embedUrl,
        embedUrl: demo.embedUrl,
        inLanguage: locale === "as" ? "as" : "en",
        publisher: { "@id": `${site.url}/#organization` },
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function LocationLearningJsonLd({
  locale,
  slug,
}: {
  locale: Locale;
  slug: string;
}) {
  const location = getLocation(slug);
  if (!location) return null;
  const pageUrl = `${site.url}/${locale}/locations/${slug}`;
  const plans = getPlans();

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "EducationalOrganization",
        "@id": `${pageUrl}#local`,
        name: `${site.name} – ${t(location.name, locale)}`,
        url: pageUrl,
        parentOrganization: { "@id": `${site.url}/#organization` },
        areaServed: {
          "@type": "City",
          name: t(location.name, locale),
          containedInPlace: {
            "@type": "AdministrativeArea",
            name: t(location.district, locale),
          },
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: location.geo.latitude,
          longitude: location.geo.longitude,
        },
        description: t(location.intro, locale),
      },
      {
        "@type": "Course",
        name: "AI Basics",
        description:
          locale === "as"
            ? "শূন্যৰ পৰা ChatGPT আৰু Gemini ব্যৱহাৰ শিকক"
            : "Learn ChatGPT and Gemini from zero",
        provider: { "@id": `${site.url}/#organization` },
        courseMode: "online",
        inLanguage: locale === "as" ? "as" : "en",
        availableLanguage: ["en", "as"],
        areaServed: t(location.name, locale),
        offers: {
          "@type": "Offer",
          price: plans.courses[0].price,
          priceCurrency: "INR",
          url: `${site.url}/${locale}/courses`,
        },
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

export function CourseOffersJsonLd({ locale }: { locale: Locale }) {
  const plans = getPlans();
  const courses = [
    {
      id: "ai-basics",
      name: "AI Basics",
      description:
        locale === "as"
          ? "শূন্যৰ পৰা ChatGPT আৰু Gemini ব্যৱহাৰ শিকক"
          : "Learn ChatGPT and Gemini from zero",
      price: plans.courses[0].price,
    },
    {
      id: "ai-at-work",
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
      "@id": `${site.url}/${locale}/courses#${c.id}`,
      name: c.name,
      description: c.description,
      provider: { "@id": `${site.url}/#organization` },
      courseMode: "online",
      inLanguage: locale === "as" ? "as" : "en",
      availableLanguage: ["en", "as"],
      teaches: "Artificial Intelligence literacy",
      educationalLevel: "Beginner",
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
      seller: { "@id": `${site.url}/#organization` },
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
