import Link from "next/link";

type CtaLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  size?: "sm" | "md";
  /** Stretch to the container width — used for stacked mobile layouts. */
  fullWidth?: boolean;
};

export function CtaLink({
  href,
  children,
  variant = "primary",
  size = "md",
  fullWidth = false,
}: CtaLinkProps) {
  const base =
    "inline-flex items-center justify-center text-center font-medium uppercase tracking-[0.14em] transition-all";
  const width = fullWidth ? "w-full" : "";
  const sizes =
    size === "sm" ? "min-h-11 px-5 py-2 text-xs" : "min-h-11 px-7 py-3 text-sm";
  const styles =
    variant === "primary"
      ? "rounded-full bg-cta text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_2px_8px_rgba(42,41,38,0.12)] hover:bg-cta-hover hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_4px_12px_rgba(42,41,38,0.16)]"
      : "rounded-full border border-border text-foreground hover:border-accent hover:text-accent";

  return (
    <Link href={href} className={`${base} ${sizes} ${styles} ${width}`}>
      {children}
    </Link>
  );
}
