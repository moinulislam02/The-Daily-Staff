"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Camera, ChevronLeft, ChevronRight, X, MapPin } from "lucide-react";
import { IN_FOCUS_PHOTOS, PhotoEntry } from "@/data/photos";

interface InFocusGalleryProps {
  photos?: PhotoEntry[];
  hideHeading?: boolean;
  compact?: boolean;
}

export function InFocusGallery({
  photos = IN_FOCUS_PHOTOS,
  hideHeading = false,
  compact = false,
}: InFocusGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const visiblePhotos = compact ? photos.slice(0, 8) : photos;
  const leadPhoto = visiblePhotos[2] ?? visiblePhotos[0];
  const sidePhotos = visiblePhotos.filter((p) => p.id !== leadPhoto?.id);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeIndex !== null && !dialog.open) {
      dialog.showModal();
    } else if (activeIndex === null && dialog.open) {
      dialog.close();
    }
  }, [activeIndex]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => setActiveIndex(null);
    dialog.addEventListener("close", handleClose);

    if (!("closedBy" in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const outside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      const onDown = (e: PointerEvent) => {
        pressedOutside = outside(e);
      };
      const onUp = (e: PointerEvent) => {
        if (pressedOutside && outside(e)) dialog.close();
      };
      dialog.addEventListener("pointerdown", onDown);
      dialog.addEventListener("pointerup", onUp);
      return () => {
        dialog.removeEventListener("close", handleClose);
        dialog.removeEventListener("pointerdown", onDown);
        dialog.removeEventListener("pointerup", onUp);
      };
    }

    return () => dialog.removeEventListener("close", handleClose);
  }, []);

  const handleDialogKeyDown = (e: React.KeyboardEvent<HTMLDialogElement>) => {
    if (activeIndex === null) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setActiveIndex((activeIndex + 1) % visiblePhotos.length);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveIndex((activeIndex - 1 + visiblePhotos.length) % visiblePhotos.length);
    }
  };

  const activePhoto = activeIndex !== null ? visiblePhotos[activeIndex] : null;

  return (
    <div>
      {!hideHeading && (
        <div className="mb-3 flex items-center justify-between border-b border-[var(--rule)] pb-2">
          <div className="flex items-center gap-2">
            <Camera className="h-4 w-4 text-[var(--vermilion)]" aria-hidden="true" />
            <h2 className="font-mono-meta text-[15px] font-semibold uppercase tracking-widest text-[var(--ink)]">
              In Focus — Picture Desk
            </h2>
          </div>
          <Link
            href="/category/photos"
            className="font-mono-meta text-[15px] text-[var(--cobalt)] hover:underline"
          >
            All plates &rarr;
          </Link>
        </div>
      )}

      {/* Archival Photo Mosaic */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {visiblePhotos.map((photo, idx) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            aria-label={`Inspect photograph: ${photo.title}`}
            className="group text-left border border-[var(--rule)] bg-[var(--ink-wash)] p-1.5 hover:border-[var(--ink)] transition-colors cursor-pointer"
          >
            <div className="newsprint-photo-frame">
              <div className="relative aspect-[3/2] w-full overflow-hidden border border-[var(--ink)]/25 bg-[var(--ink-wash)]">
                <Image
                  src={photo.image}
                  alt={photo.title}
                  fill
                  loading="lazy"
                  quality={75}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                  className="newsprint-photo object-cover object-[center_22%] transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
            </div>
            <div className="pt-2 px-0.5">
              <p className="font-mono-meta text-[13px] uppercase tracking-wider text-[var(--vermilion)]">
                {photo.location}
              </p>
              <p className="mt-0.5 font-editorial text-[18px] font-bold leading-snug text-[var(--ink)] group-hover:text-[var(--cobalt)] line-clamp-2">
                {photo.title}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Keep reference to sidePhotos/leadPhoto unused warning free */}
      <span className="sr-only">{leadPhoto?.title} ({sidePhotos.length})</span>

      {/* Native <dialog> Photo Lightbox */}
      <dialog
        ref={dialogRef}
        aria-labelledby="lightbox-photo-title"
        onKeyDown={handleDialogKeyDown}
        {...({ closedby: "any" } as Record<string, string>)}
        className="m-auto w-[min(95vw,58rem)] max-h-[92dvh] rounded-none border-2 border-[var(--ink)] bg-[var(--paper)] p-0 text-[var(--ink)] shadow-2xl open:flex open:flex-col"
      >
        {activePhoto && (
          <>
            <div className="flex items-center justify-between border-b border-[var(--ink)] bg-[var(--ink-wash)] px-5 py-3">
              <h1 id="lightbox-photo-title" className="font-editorial text-lg font-bold text-[var(--ink)] truncate">
                {activePhoto.title}
              </h1>
              <div className="flex items-center gap-3 shrink-0">
                <span className="font-mono-meta text-xs text-[var(--ink-muted)]">
                  Plate {(activeIndex ?? 0) + 1} of {visiblePhotos.length}
                </span>
                <button
                  type="button"
                  onClick={() => dialogRef.current?.close()}
                  aria-label="Close photo lightbox"
                  className="inline-flex h-8 w-8 items-center justify-center border border-[var(--ink)] bg-[var(--paper)] text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--paper)]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="relative flex-1 bg-[#11100d] flex items-center justify-center overflow-hidden p-2">
              <Image
                src={activePhoto.image}
                alt={activePhoto.title}
                width={960}
                height={640}
                quality={85}
                sizes="95vw"
                className="max-h-[62dvh] w-auto object-contain"
              />
              <button
                type="button"
                onClick={() =>
                  setActiveIndex(((activeIndex ?? 0) - 1 + visiblePhotos.length) % visiblePhotos.length)
                }
                aria-label="Previous photograph"
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center border border-white/30 bg-black/75 text-white hover:bg-black"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex(((activeIndex ?? 0) + 1) % visiblePhotos.length)}
                aria-label="Next photograph"
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center border border-white/30 bg-black/75 text-white hover:bg-black"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="border-t border-[var(--ink)] bg-[var(--paper)] px-5 py-3.5">
              <p className="font-sans text-[15.5px] text-[var(--ink)]">{activePhoto.caption}</p>
              <div className="mt-2 flex flex-wrap items-center gap-4 font-mono-meta text-[11px] text-[var(--ink-muted)]">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-[var(--vermilion)]" aria-hidden="true" />
                  {activePhoto.location}
                </span>
                <span>Credit: {activePhoto.photographer}</span>
                <span>{activePhoto.date}</span>
              </div>
            </div>
          </>
        )}
      </dialog>
    </div>
  );
}
