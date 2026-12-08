import Link from "next/link";
import { ReactNode } from "react";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
}

const baseClass =
  "inline-flex min-h-11 items-center justify-center rounded px-5 py-2.5 text-sm font-bold uppercase tracking-wide transition";

const variants = {
  primary: "border-2 border-[#d71920] bg-[#d71920] !text-white hover:border-[#b51218] hover:bg-[#b51218]",
  secondary:
    "border-2 border-[#d71920] bg-white !text-[#d71920] hover:bg-red-50",
};

export function ButtonLink({ href, children, variant = "primary" }: ButtonLinkProps) {
  return (
    <Link href={href} className={`${baseClass} ${variants[variant]}`}>
      {children}
    </Link>
  );
}
