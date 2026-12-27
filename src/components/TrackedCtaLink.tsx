"use client";

import React from "react";
import Link from "next/link";
import { trackEvent } from "@/lib/analytics";

interface TrackedCtaLinkProps {
  href: string;
  label: string;
  location: string;
  className?: string;
  children: React.ReactNode;
}

export function TrackedCtaLink({
  href,
  label,
  location,
  className = "",
  children,
}: TrackedCtaLinkProps) {
  return (
    <Link
      href={href}
      onClick={() =>
        trackEvent("cta_click", {
          cta_label: label,
          cta_location: location,
          destination_path: href,
        })
      }
      className={className}
    >
      {children}
    </Link>
  );
}
