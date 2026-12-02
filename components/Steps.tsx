export function Steps({
  steps,
}: {
  steps: Array<{ title: string; body: string }>;
}) {
  return (
    <ol className="space-y-3">
      {steps.map((step, index) => (
        <li key={step.title} className="nouva-card flex gap-4 p-4 md:p-5">
          <span
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 text-sm font-medium text-rice"
            aria-hidden
          >
            {index + 1}
          </span>
          <div>
            <h3 className="font-medium text-rice">{step.title}</h3>
            <p className="mt-1 text-sm text-ink/70">{step.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}