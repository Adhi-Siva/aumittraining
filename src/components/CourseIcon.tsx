import {
  Coffee,
  Terminal,
  Braces,
  Code2,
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
  sm: "size-[3.75rem] rounded-2xl",
  lg: "size-24 rounded-[1.75rem]",
} as const;

const glyphSizes = {
  sm: "size-7",
  lg: "size-11",
} as const;

const categoryMap: Record<string, string> = {
  "c-programming": "programming",
  cpp: "programming",
  java: "programming",
  python: "programming",
  "web-development": "web",
  devops: "cloud",
  cloud: "cloud",
  aws: "cloud",
  "ui-ux": "creative",
  "digital-marketing": "creative",
  "manual-testing": "testing",
  "automation-testing": "testing",
  "data-analytics": "data",
  "MS Word": "office",
  "MS Excel": "office",
  "MS PowerPoint": "office",
  Tally: "office",
  AutoCAD: "design",
};

const categoryTokens: Record<string, { from: string; to: string; icon: string }> = {
  programming: { from: "var(--icon-cyan)", to: "var(--icon-blue)", icon: "var(--icon-cyan)" },
  web: { from: "var(--icon-indigo)", to: "var(--icon-purple)", icon: "var(--icon-violet)" },
  cloud: { from: "var(--icon-sky)", to: "var(--icon-purple)", icon: "var(--icon-sky)" },
  creative: { from: "var(--icon-pink)", to: "var(--icon-coral)", icon: "var(--icon-pink)" },
  testing: { from: "var(--icon-emerald)", to: "var(--icon-teal)", icon: "var(--icon-emerald)" },
  data: { from: "var(--icon-amber)", to: "var(--icon-orange)", icon: "var(--icon-amber)" },
  office: { from: "var(--icon-blue)", to: "var(--icon-indigo)", icon: "var(--icon-blue)" },
  design: { from: "var(--icon-coral)", to: "var(--icon-orange)", icon: "var(--icon-coral)" },
};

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
  const category = categoryMap[name] ?? "programming";
  const tokens = (categoryTokens[category] ?? categoryTokens["programming"])!;

  return (
    <span
      className={cn(
        "group/icon relative grid shrink-0 place-items-center overflow-hidden border-2 text-white transition-all duration-500 ease-out",
        "hover:scale-110 hover:rotate-[-6deg] hover:shadow-[0_0_40px_-12px_var(--glow-color)]",
        "animate-icon-float",
        sizes[size],
        className,
      )}
      style={
        {
          "--icon-from": tokens.from,
          "--icon-to": tokens.to,
          "--icon-glow": tokens.icon,
          "--glow-color": tokens.icon,
          background: `radial-gradient(120% 120% at 20% 0%, var(--icon-from) 0%, transparent 60%), linear-gradient(145deg, oklch(0.22 0.1 272 / 0.85), oklch(0.14 0.08 274 / 0.92))`,
          borderColor: tokens.from,
          boxShadow: `0 8px 28px -12px ${tokens.from}, inset 0 1px 0 oklch(1 0 0 / 0.15)`,
        } as React.CSSProperties
      }
      aria-hidden="true"
    >
      {/* ambient glow core */}
      <span
        className="pointer-events-none absolute inset-0 opacity-60 transition-opacity duration-500 group-hover/icon:opacity-100"
        style={{
          background: `radial-gradient(circle at 50% 50%, var(--icon-glow) 0%, transparent 70%)`,
        }}
      />
      {/* top sheen */}
      <span
        className="absolute inset-x-0 top-0 h-1/2 opacity-30"
        style={{
          background: `linear-gradient(180deg, oklch(1 0 0 / 0.25), transparent)`,
        }}
      />
      {/* shimmer sweep */}
      <span
        className="absolute -inset-10 -translate-x-full rotate-12 bg-[linear-gradient(105deg,transparent_30%,oklch(1_0_0_/_0.35)_50%,transparent_70%)] transition-transform duration-700 ease-out group-hover/icon:translate-x-full"
      />
      <Glyph
        className={cn(
          "relative z-10 drop-shadow-[0_0_10px_var(--icon-glow)] transition-transform duration-500 group-hover/icon:scale-110",
          glyphSizes[size],
        )}
        strokeWidth={1.5}
      />
    </span>
  );
}
