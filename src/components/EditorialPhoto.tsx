import React from "react";
import Image from "next/image";

interface EditorialPhotoProps {
  src: string;
  alt: string;
  caption?: string;
  credit?: string;
  sizes?: string;
  aspectClass?: string;
  maxHeightClass?: string;
  priority?: boolean;
  quality?: number;
}

export function EditorialPhoto({
  src,
  alt,
  caption,
  credit,
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw",
  aspectClass = "aspect-[16/10]",
  maxHeightClass = "",
  priority = false,
  quality,
}: EditorialPhotoProps) {
  const resolvedQuality = quality ?? (priority ? 85 : 75);

  return (
    <figure>
      <div className="newsprint-photo-frame">
        <div
          className={`relative w-full overflow-hidden border border-[var(--ink)]/25 bg-[var(--ink-wash)] ${aspectClass} ${maxHeightClass}`}
        >
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            quality={resolvedQuality}
            unoptimized={src.startsWith("/api/media/")}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : undefined}
            className="newsprint-photo object-cover object-[center_22%] transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </div>
      </div>
      {(caption || credit) && (
        <figcaption className="mt-2 flex items-start justify-between gap-3 border-b border-[var(--rule)] pb-2">
          <span className="font-sans text-[14px] leading-snug text-[var(--ink-muted)]">
            {caption}
          </span>
          {credit && (
            <span className="shrink-0 border border-[var(--rule)] px-2 py-0.5 font-mono-meta text-[12px] uppercase tracking-wider text-[var(--ink-muted)]">
              {credit}
            </span>
          )}
        </figcaption>
      )}
    </figure>
  );
}
