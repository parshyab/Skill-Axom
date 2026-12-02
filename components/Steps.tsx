export function Steps({
  steps,
}: {
  steps: Array<{ title: string; body: string }>;
}) {
  return (
    <ol className="space-y-4">
      {steps.map((step, index) => (
        <li
          key={step.title}
          className="flex gap-4 rounded-2xl border border-mist bg-white p-5"
        >
          <span
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-tea text-lg font-bold text-white"
            aria-hidden
          >
            {index + 1}
          </span>
          <div>
            <h3 className="font-semibold text-ink">{step.title}</h3>
            <p className="mt-1 text-ink/80">{step.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}