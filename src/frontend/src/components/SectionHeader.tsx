import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center" | "right";
  className?: string;
  accent?: boolean;
}

export function SectionHeader({
  title,
  subtitle,
  align = "center",
  className,
  accent = false,
}: SectionHeaderProps) {
  const alignClass = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  }[align];

  return (
    <div className={cn("space-y-2", alignClass, className)}>
      {accent && (
        <span className="inline-block text-xs font-semibold tracking-widest uppercase text-[oklch(var(--accent))] mb-1">
          PureEssence
        </span>
      )}
      <h2 className="font-display text-3xl font-bold tracking-tight text-foreground md:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
