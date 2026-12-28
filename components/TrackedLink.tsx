import Link from "next/link";
import type { ReactNode } from "react";

type BaseProps = {
  className?: string;
  children: ReactNode;
};

type ProjectLinkProps = BaseProps & {
  href: string;
  slug: string;
  title: string;
};

type OutboundLinkProps = BaseProps & {
  href: string;
  label: string;
  target?: string;
  rel?: string;
};

// The click listener in v.js reads these attributes.
export function ProjectLink({ href, title, className, children }: ProjectLinkProps) {
  return (
    <Link href={href} className={className} prefetch={false} data-track="project_click" data-track-label={title}>
      {children}
    </Link>
  );
}

// Without data-track, v.js sorts the click by destination: profile, project or outbound.
export function OutboundLink({ href, label, className, target = "_blank", rel = "noreferrer", children }: OutboundLinkProps) {
  return (
    <a href={href} target={target} rel={rel} className={className} data-track-label={label}>
      {children}
    </a>
  );
}
