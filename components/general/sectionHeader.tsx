interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  className?: string;
}

export default function SectionHeader({
  eyebrow,
  title,
  className = "",
}: SectionHeaderProps) {
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      <span className="font-body text-[10px] font-semibold uppercase tracking-[0.12em] text-secondary sm:text-[11px]">
        {eyebrow}
      </span>

      <h2 className="font-display text-[24px] leading-tight font-normal tracking-tight text-primary sm:text-[28px] lg:text-[32px]">
        {title}
      </h2>
    </div>
  );
}