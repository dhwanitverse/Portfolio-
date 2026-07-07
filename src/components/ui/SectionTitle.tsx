interface SectionTitleProps {
  label: string;
}

export default function SectionTitle({ label }: SectionTitleProps) {
  return (
    <div className="mb-8 md:mb-10">
      <h2 className="section-label font-semibold uppercase tracking-[0.14em] text-[var(--text-primary)]">
        {label}
      </h2>
    </div>
  );
}
