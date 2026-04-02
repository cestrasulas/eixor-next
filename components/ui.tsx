export function MarkGrid() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(10,19,34,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(10,19,34,0.08)_1px,transparent_1px)] bg-[size:56px_56px]" />
      <div className="absolute left-0 top-0 h-px w-full bg-[linear-gradient(90deg,transparent,rgba(13,27,52,0.25),transparent)]" />
      <div className="absolute bottom-0 left-0 h-px w-full bg-[linear-gradient(90deg,transparent,rgba(13,27,52,0.12),transparent)]" />
      <div className="absolute right-[12%] top-[18%] h-44 w-44 rounded-full border border-[#0D1B34]/10" />
      <div className="absolute right-[9%] top-[15%] h-60 w-60 rounded-full border border-[#0D1B34]/10" />
    </div>
  );
}

export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#6D7A8D]">
      {children}
    </div>
  );
}

export function PrimaryButton({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      className="inline-flex items-center justify-center rounded-full bg-[#0D1B34] px-6 py-3 text-sm font-medium text-white transition hover:translate-y-[-1px] hover:bg-[#13284C]"
    >
      {children}
    </a>
  );
}

export function SecondaryButton({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      className="inline-flex items-center justify-center rounded-full border border-[#0D1B34]/14 bg-white px-6 py-3 text-sm font-medium text-[#0D1B34] transition hover:border-[#0D1B34]/25 hover:bg-[#F8FAFC]"
    >
      {children}
    </a>
  );
}
