interface SectionHeaderProps {
  label?: string;
  title: string;
  subtitle?: string;
  className?: string;
  align?: "left" | "center";
  accent?: string;
}

export default function SectionHeader({
  label,
  title,
  subtitle,
  className = "",
  align = "left",
  accent,
}: SectionHeaderProps) {
  const alignClass = align === "center" ? "text-center items-center" : "items-start";

  const titleWithAccent = accent
    ? title.replace(accent, `<span style="color:#AAFF00">${accent}</span>`)
    : title;

  return (
    <div className={`flex flex-col gap-3 ${alignClass} ${className}`}>
      {label && (
        <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-[#AAFF00]">
          <span className="w-4 h-px bg-[#AAFF00]" />
          {label}
        </span>
      )}
      <h2
        className="text-3xl sm:text-4xl lg:text-[48px] font-bold text-[#F5F5F5] leading-[1.1]"
        style={{ fontFamily: "var(--font-syne)" }}
        dangerouslySetInnerHTML={{ __html: titleWithAccent }}
      />
      {subtitle && (
        <p
          className={`text-[#888888] text-base sm:text-lg leading-relaxed ${
            align === "center" ? "max-w-2xl mx-auto" : "max-w-2xl"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
