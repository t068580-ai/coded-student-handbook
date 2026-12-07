/** Loading states shown instantly on navigation while a week or lesson streams in. */

function Bar({ className }: { className: string }) {
  return <div className={`animate-pulse rounded-lg bg-muted ${className}`} />;
}

export function LessonSkeleton() {
  return (
    <div aria-busy="true" aria-live="polite">
      <div className="border-b border-border bg-card">
        <div className="mx-auto grid max-w-[1240px] gap-8 px-4 pt-8 pb-10 sm:px-6 lg:grid-cols-[1.25fr_1fr]">
          <div className="space-y-4">
            <Bar className="h-4 w-48" />
            <Bar className="mt-8 h-4 w-32" />
            <Bar className="h-12 w-4/5" />
            <Bar className="h-5 w-full max-w-xl" />
            <Bar className="h-5 w-2/3 max-w-md" />
          </div>
          <Bar className="aspect-[4/3] w-full rounded-3xl" />
        </div>
      </div>
      <div className="mx-auto max-w-[1240px] space-y-5 px-4 py-12 sm:px-6">
        <Bar className="h-6 w-full max-w-2xl" />
        <Bar className="h-28 w-full max-w-3xl rounded-2xl" />
        <Bar className="h-48 w-full max-w-3xl rounded-2xl" />
      </div>
    </div>
  );
}

export function WeekSkeleton() {
  return (
    <div aria-busy="true" aria-live="polite">
      <div className="dark cover-bg">
        <div className="mx-auto max-w-[1240px] space-y-4 px-4 pt-8 pb-16 sm:px-6 lg:min-h-[520px]">
          <Bar className="h-4 w-40" />
          <Bar className="mt-10 h-5 w-28" />
          <Bar className="h-14 w-2/3 max-w-lg" />
          <Bar className="h-5 w-1/2 max-w-md" />
        </div>
      </div>
      <div className="mx-auto max-w-[1240px] space-y-3 px-4 py-16 sm:px-6">
        {Array.from({ length: 5 }, (_, i) => (
          <Bar key={i} className="h-24 w-full max-w-3xl rounded-2xl" />
        ))}
      </div>
    </div>
  );
}
