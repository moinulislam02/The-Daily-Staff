"use client";

import React from "react";
import { trackEvent } from "@/lib/analytics";

interface TrackedEmailLinkProps {
  email: string;
  location: string;
  className?: string;
}

export function TrackedEmailLink({
  email,
  location,
  className = "",
}: TrackedEmailLinkProps) {
  return (
    <a
      href={`mailto:${email}`}
      onClick={() =>
        trackEvent("email_click", {
          link_type: "email",
          link_location: location,
        })
      }
      className={className}
    >
      {email}
    </a>
  );
}
