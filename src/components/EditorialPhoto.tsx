import React from "react";

interface EditorialPhotoProps {
  src: string;
  alt: string;
  caption?: string;
  credit?: string;
  width: number;
  height: number;
  aspectClass?: string;
  priority?: boolean;
}

export function EditorialPhoto({
  src,
  alt,
  caption,
  credit,
  width,
  height,
  aspectClass = "aspect-[16/10]",
  priority = false,
}: EditorialPhotoProps) {
  return (
    <figure>
      <div className="overflow-hidden border border-[var(--rule)] bg-[var(--ink-wash)] p-[3px]">
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          fetchPriority={priority ? "high" : undefined}
          loading={priority ? undefined : "lazy"}
          className={`newsprint-photo ${aspectClass} w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]`}
        />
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
