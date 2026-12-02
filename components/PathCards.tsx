import Link from "next/link";
import { GraduationCap, Briefcase } from "lucide-react";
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
    <section className="section-pad py-12">
      <h2 className="text-center text-2xl font-bold text-rice md:text-4xl">{heading}</h2>
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        <div className="glass-card p-6 md:p-8">
          <GraduationCap className="h-8 w-8 text-tea" aria-hidden />
          <h3 className="mt-4 text-xl font-semibold text-rice">{student.title}</h3>
          <p className="mt-2 text-ink/75">{student.body}</p>
          <Link
            href={`/${locale}/start#student`}
            className="mt-4 inline-block font-semibold text-tea underline-offset-4 hover:underline"
          >
            {student.cta}
          </Link>
        </div>
        <div className="glass-card p-6 md:p-8">
          <Briefcase className="h-8 w-8 text-tea" aria-hidden />
          <h3 className="mt-4 text-xl font-semibold text-rice">{professional.title}</h3>
          <p className="mt-2 text-ink/75">{professional.body}</p>
          <Link
            href={`/${locale}/start#professional`}
            className="mt-4 inline-block font-semibold text-tea underline-offset-4 hover:underline"
          >
            {professional.cta}
          </Link>
        </div>
      </div>
    </section>
  );
}