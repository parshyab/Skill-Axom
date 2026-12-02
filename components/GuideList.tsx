import { BookOpen } from "lucide-react";

export function GuideList({
  items,
}: {
  items: Array<{ title: string; description: string }>;
}) {
  return (
    <ul className="space-y-4">
      {items.map((item) => (
        <li key={item.title} className="glass-card flex gap-3 p-5 md:p-6">
          <BookOpen className="mt-0.5 h-5 w-5 shrink-0 text-tea" aria-hidden />
          <div>
            <h3 className="font-semibold text-rice">{item.title}</h3>
            <p className="mt-1 text-ink/75">{item.description}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}