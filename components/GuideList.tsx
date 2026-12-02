import { BookOpen } from "lucide-react";

export function GuideList({
  items,
}: {
  items: Array<{ title: string; description: string }>;
}) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item.title} className="nouva-card flex gap-3 p-5 md:p-6">
          <BookOpen className="mt-0.5 h-5 w-5 shrink-0 text-rice/70" aria-hidden />
          <div>
            <h3 className="font-medium text-rice">{item.title}</h3>
            <p className="mt-1 text-sm text-ink/65">{item.description}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}