import { Reveal } from "@/components/motion/Reveal";

export function DashboardCard({
  title,
  description,
  children,
  delay = 0,
}: {
  title: string;
  description: string;
  children?: React.ReactNode;
  delay?: number;
}) {
  return (
    <Reveal delay={delay} className="nouva-card flex h-full flex-col p-6 md:p-8">
      <div className="mb-6 min-h-[140px] rounded-xl border border-white/5 bg-black/40 p-4">
        {children ?? (
          <div className="space-y-2">
            <div className="h-2 w-3/4 rounded-full bg-white/10" />
            <div className="h-2 w-1/2 rounded-full bg-white/10" />
            <div className="mt-4 flex gap-2">
              {[40, 65, 50, 80].map((h) => (
                <div
                  key={h}
                  className="w-full rounded-sm bg-gradient-to-t from-tea/40 to-tea/10"
                  style={{ height: `${h}px` }}
                />
              ))}
            </div>
          </div>
        )}
      </div>
      <h3 className="font-display text-xl font-medium tracking-tight text-rice md:text-2xl">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink/65 md:text-base">{description}</p>
    </Reveal>
  );
}