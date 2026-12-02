import Link from "next/link";
import { GraduationCap, Briefcase } from "lucide-react";
import { Reveal } from "./motion/Reveal";
import type { Locale } from "@/lib/site";

export function PathCards({
  locale,
  heading,
  student,
  professional,
}: {
  locale: Locale;
  heading: string;
  student: { title: string; body: string; cta: string };
  professional: { title: string; body: string; cta: string };
}) {
  return (
    <section className="section-pad">
      <Reveal>
        <h2 className="text-center font-display text-3xl font-normal tracking-tight text-rice md:text-5xl">
          {heading}
        </h2>
      </Reveal>
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        <Reveal delay={0.05}>
          <div className="nouva-card p-6 md:p-8">
            <GraduationCap className="h-6 w-6 text-rice/80" aria-hidden />
            <h3 className="mt-4 text-xl font-medium text-rice">{student.title}</h3>
            <p className="mt-2 text-sm text-ink/70">{student.body}</p>
            <Link
              href={`/${locale}/start#student`}
              className="mt-4 inline-block text-sm font-medium text-rice underline-offset-4 hover:underline"
            >
              {student.cta}
            </Link>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="nouva-card p-6 md:p-8">
            <Briefcase className="h-6 w-6 text-rice/80" aria-hidden />
            <h3 className="mt-4 text-xl font-medium text-rice">{professional.title}</h3>
            <p className="mt-2 text-sm text-ink/70">{professional.body}</p>
            <Link
              href={`/${locale}/start#professional`}
              className="mt-4 inline-block text-sm font-medium text-rice underline-offset-4 hover:underline"
            >
              {professional.cta}
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}