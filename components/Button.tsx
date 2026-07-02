import Link from "next/link";

type Variant = "primary" | "secondary" | "ghost";

const styles: Record<Variant, string> = {
  primary:
    "bg-gold-500 text-navy-900 hover:bg-gold-600 hover:text-white shadow-sm",
  secondary:
    "bg-navy-800 text-white hover:bg-navy-700",
  ghost:
    "border border-white/40 text-white hover:bg-white/10",
};

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center rounded-md px-5 py-2.5 text-sm font-semibold ${styles[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
