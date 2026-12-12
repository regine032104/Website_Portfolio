import Link from "next/link";
import { cn } from "@/lib/cn";

type Variant = "signal" | "ghost" | "accent" | "plain";

const styles: Record<Variant, string> = {
  signal:
    "border border-signal text-fg hover:bg-signal hover:text-bg [&_.btn-icon]:border-signal/60 hover:[&_.btn-icon]:border-bg/40",
  ghost: "border border-line-strong text-fg hover:border-fg [&_.btn-icon]:border-line-strong",
  accent: "bg-accent text-accent-fg hover:brightness-110 shadow-[0_10px_40px_-10px_var(--accent)]",
  plain: "text-fg hover:text-signal",
};

export const buttonBase =
  "group inline-flex items-center gap-3 rounded-full px-5 py-2.5 font-mono text-[0.7rem] font-medium uppercase tracking-[0.16em] transition-all duration-300 focus-visible:outline-offset-4";

type Props = {
  href: string;
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
  external?: boolean;
  download?: string | boolean;
  ariaLabel?: string;
};

export function LinkButton({ href, variant = "ghost", className, children, external, download, ariaLabel }: Props) {
  const cls = cn(buttonBase, styles[variant], className);
  if (external || download || href.startsWith("mailto:")) {
    return (
      <a
        href={href}
        className={cls}
        aria-label={ariaLabel}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...(download ? { download: typeof download === "string" ? download : true } : {})}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} aria-label={ariaLabel}>
      {children}
    </Link>
  );
}

/** Small circular icon holder used inside buttons, like the reference's arrow and play chips. */
export function BtnIcon({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("btn-icon -mr-2 grid size-7 place-items-center rounded-full border transition-colors", className)}>
      {children}
    </span>
  );
}
