export const navGroups = {
  learn: [
    { href: "/start", key: "startHere" as const },
    { href: "/courses", key: "courses" as const },
    { href: "/prompts", key: "prompts" as const },
  ],
  useAi: [
    { href: "/tools", key: "tools" as const },
    { href: "/demos", key: "demos" as const },
  ],
  resources: [
    { href: "/downloads", key: "downloads" as const },
    { href: "/news", key: "news" as const },
    { href: "/locations", key: "locations" as const },
  ],
  company: [
    { href: "/about", key: "about" as const },
    { href: "/faq", key: "faq" as const },
    { href: "/contact", key: "contact" as const },
    { href: "/careers", key: "careers" as const },
    { href: "/press", key: "press" as const },
  ],
} as const;