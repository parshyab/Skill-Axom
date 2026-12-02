export function Steps({
  steps,
}: {
  steps: Array<{ title: string; body: string }>;
}) {
  return (
    <ol className="space-y-4">
      {steps.map((step, index) => (
        <li key={step.title} className="glass-card flex gap-4 p-5 md:p-6">
          <span
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-tea/20 text-lg font-bold text-tea"
            aria-hidden
          >
            {index + 1}
          </span>
          <div>
            <h3 className="font-semibold text-rice">{step.title}</h3>
            <p className="mt-1 text-ink/75">{step.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}