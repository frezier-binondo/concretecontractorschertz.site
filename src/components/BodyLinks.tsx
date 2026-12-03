import Link from "next/link";
import { ExternalLink } from "lucide-react";
import React from "react";

interface BodyLinkProps {
  href: string;
  children: React.ReactNode;
  dark?: boolean;
  className?: string;
}

export function BodyLink({
  href,
  children,
  dark = false,
  className = "",
}: BodyLinkProps) {
  return (
    <Link
      href={href}
      className={`${dark ? "body-link-dark" : "body-link"} ${className}`}
    >
      {children}
    </Link>
  );
}

interface ExternalBodyLinkProps {
  href: string;
  children: React.ReactNode;
  dark?: boolean;
  className?: string;
}

export function ExternalBodyLink({
  href,
  children,
  dark = false,
  className = "",
}: ExternalBodyLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${
        dark ? "body-link-dark" : "body-link"
      } inline-flex items-baseline gap-1 ${className}`}
    >
      <span>{children}</span>
      <ExternalLink className="inline h-3.5 w-3.5 shrink-0 translate-y-0.5" aria-hidden="true" />
    </a>
  );
}
