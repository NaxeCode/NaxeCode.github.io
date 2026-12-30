import type { ReactNode } from "react";

type BaseProps = {
  className?: string;
  children: ReactNode;
};

type OutboundLinkProps = BaseProps & {
  href: string;
  label: string;
  target?: string;
  rel?: string;
};

// Without data-track, v.js sorts the click by destination: profile, project or outbound.
export function OutboundLink({ href, label, className, target = "_blank", rel = "noreferrer", children }: OutboundLinkProps) {
  return (
    <a href={href} target={target} rel={rel} className={className} data-track-label={label}>
      {children}
    </a>
  );
}
