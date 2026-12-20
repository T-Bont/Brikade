import Link from "next/link";

type CtaLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost" | "olive";
  size?: "sm" | "md";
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
    "inline-flex items-center justify-center text-center font-semibold uppercase tracking-[0.12em] transition-colors";
  const width = fullWidth ? "w-full" : "";
  const sizes =
    size === "sm" ? "min-h-11 px-5 py-2 text-xs" : "min-h-11 px-7 py-3 text-sm";
  const styles =
    variant === "primary"
      ? "bg-accent text-background hover:bg-accent-hover"
      : variant === "olive"
        ? "bg-olive text-foreground hover:bg-olive-hover"
        : "border border-border text-foreground hover:border-accent hover:text-accent";

  return (
    <Link href={href} className={`${base} ${sizes} ${styles} ${width}`}>
      {children}
    </Link>
  );
}
