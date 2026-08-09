import {
  Coffee,
  Terminal,
  Braces,
  Code2,
  Snake,
  Cloud,
  Server,
  ServerCog,
  Palette,
  Megaphone,
  ClipboardCheck,
  Bot,
  BarChart3,
  FileText,
  Table2,
  Presentation,
  Calculator,
  Ruler,
  GraduationCap,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

const iconMap: Record<string, LucideIcon> = {
  "c-programming": Terminal,
  cpp: Braces,
  java: Coffee,
  python: Code2,
  "web-development": Code2,
  devops: ServerCog,
  cloud: Cloud,
  aws: Server,
  "ui-ux": Palette,
  "digital-marketing": Megaphone,
  "manual-testing": ClipboardCheck,
  "automation-testing": Bot,
  "data-analytics": BarChart3,
  "MS Word": FileText,
  "MS Excel": Table2,
  "MS PowerPoint": Presentation,
  Tally: Calculator,
  AutoCAD: Ruler,
};

const sizes = {
  sm: "size-14 rounded-xl",
  lg: "size-20 rounded-2xl",
} as const;

const glyphSizes = {
  sm: "size-6",
  lg: "size-9",
} as const;

export function CourseIcon({
  name,
  size = "sm",
  className,
}: {
  name: string;
  size?: keyof typeof sizes;
  className?: string;
}) {
  const Glyph = iconMap[name] ?? GraduationCap;
  return (
    <span
      className={cn(
        "group/icon relative grid shrink-0 place-items-center overflow-hidden border border-primary/30 bg-primary/10 text-primary transition-all duration-500",
        "shadow-[0_0_0_0_transparent] group-hover:-translate-y-0.5 group-hover:border-primary/60 group-hover:shadow-[var(--shadow-gold)]",
        sizes[size],
        className,
      )}
      aria-hidden="true"
    >
      <span className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,color-mix(in_oklab,var(--primary)_38%,transparent),transparent_70%)] opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
      <span className="absolute -inset-8 -translate-x-full bg-[linear-gradient(75deg,transparent,color-mix(in_oklab,var(--primary)_45%,transparent),transparent)] transition-transform duration-[900ms] ease-out group-hover:translate-x-full" />
      <Glyph
        className={cn(
          "relative transition-transform duration-500 group-hover:scale-110 group-hover:rotate-[-6deg]",
          glyphSizes[size],
        )}
        strokeWidth={1.75}
      />
    </span>
  );
}
