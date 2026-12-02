import { Reveal } from "@/components/motion/Reveal";

const stats = [
  {
    value: "10 min",
    label: "Your first AI step",
    detail: "New here? Start with a ten-minute path on your phone.",
  },
  {
    value: "₹499",
    label: "AI Basics",
    detail: "Live classes in Assamese. No coding. Your phone is enough.",
  },
  {
    value: "2",
    label: "Assamese + English",
    detail: "Teach in the language you think in, with English for tool names.",
  },
];

export function StatRow() {
  return (
    <section className="section-pad border-y border-border py-14 md:py-20">
      <Reveal>
        <h2 className="mx-auto max-w-3xl text-center font-display text-2xl font-normal tracking-tight text-rice md:text-4xl md:leading-tight">
          The way people study and work is changing. Most lessons are still only in English.
        </h2>
      </Reveal>
      <div className="mt-12 grid gap-10 sm:grid-cols-3 sm:gap-6">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08}>
            <div className="text-center sm:text-left">
              <p className="font-display text-4xl tracking-tight text-rice md:text-5xl">{s.value}</p>
              <p className="mt-2 text-sm font-medium text-rice/90">{s.label}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink/60">{s.detail}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}