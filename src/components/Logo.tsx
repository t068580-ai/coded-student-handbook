export function Sparkle({ className = "", title }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden={title ? undefined : true} role={title ? "img" : undefined}>
      {title ? <title>{title}</title> : null}
      <path
        fill="currentColor"
        d="M12 0c.9 6.4 4.2 10.4 12 12-7.8 1.6-11.1 5.6-12 12-.9-6.4-4.2-10.4-12-12C7.8 10.4 11.1 6.4 12 0Z"
      />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`} dir="ltr">
      <span className="rounded-[5px] border border-current px-1.5 py-[1px] font-mono text-[11px] font-semibold tracking-[0.14em]">
        CODED
      </span>
      <Sparkle className="h-4 w-4 text-teal-400" />
    </span>
  );
}
