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
    <section>
      <h2 className="text-2xl font-bold text-tea">{heading}</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-mist bg-white p-6">
          <GraduationCap className="h-8 w-8 text-tea" aria-hidden />
          <h3 className="mt-3 text-xl font-semibold">{student.title}</h3>
          <p className="mt-2 text-ink/80">{student.body}</p>
          <Link
            href={`/${locale}/start#student`}
            className="mt-4 inline-block font-semibold text-tea underline-offset-4 hover:underline"
          >
            {student.cta}
          </Link>
        </div>
        <div className="rounded-2xl border border-mist bg-white p-6">
          <Briefcase className="h-8 w-8 text-tea" aria-hidden />
          <h3 className="mt-3 text-xl font-semibold">{professional.title}</h3>
          <p className="mt-2 text-ink/80">{professional.body}</p>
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