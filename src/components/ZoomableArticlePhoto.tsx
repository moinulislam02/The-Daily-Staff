"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Maximize2, X } from "lucide-react";
import { EditorialPhoto } from "@/components/EditorialPhoto";

interface ZoomableArticlePhotoProps {
  src: string;
  alt: string;
  caption?: string;
  credit?: string;
  sizes?: string;
}

export function ZoomableArticlePhoto({
  src,
  alt,
  caption,
  credit,
  sizes = "(max-width: 1024px) 100vw, 820px",
}: ZoomableArticlePhotoProps) {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => setOpen(false);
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

  return (
    <div>
      <div className="group relative">
        <EditorialPhoto
          src={src}
          alt={alt}
          caption={caption}
          credit={credit}
          sizes={sizes}
          aspectClass="aspect-[16/10]"
          maxHeightClass="max-h-[500px]"
          priority
        />
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Inspect full photograph"
          className="no-print absolute right-3 top-3 inline-flex items-center gap-1.5 border border-[var(--ink)] bg-[var(--paper)]/90 px-2.5 py-1 font-mono-meta text-[11.5px] uppercase tracking-wider text-[var(--ink)] opacity-85 transition-opacity group-hover:opacity-100 hover:bg-[var(--ink)] hover:text-[var(--paper)] cursor-pointer"
        >
          <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Inspect</span>
        </button>
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="article-lightbox-title"
        {...({ closedby: "any" } as Record<string, string>)}
        className="m-auto w-[min(95vw,64rem)] max-h-[92dvh] rounded-none border-2 border-[var(--ink)] bg-[var(--paper)] p-0 text-[var(--ink)] shadow-2xl open:flex open:flex-col"
      >
        <div className="flex items-center justify-between gap-4 border-b border-[var(--ink)] bg-[var(--ink-wash)] px-5 py-3">
          <h1 id="article-lightbox-title" className="font-editorial text-lg font-bold text-[var(--ink)] truncate">
            {alt}
          </h1>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close photograph inspection"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[var(--ink)] bg-[var(--paper)] text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--paper)] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 bg-[#11100d] flex items-center justify-center overflow-hidden p-2">
          <Image
            src={src}
            alt={alt}
            width={1200}
            height={800}
            quality={85}
            unoptimized={src.startsWith("/api/media/")}
            sizes="95vw"
            className="max-h-[68dvh] w-auto object-contain"
          />
        </div>

        {(caption || credit) && (
          <div className="border-t border-[var(--ink)] bg-[var(--paper)] px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
            <p className="font-sans text-[14.5px] text-[var(--ink)]">{caption}</p>
            {credit && (
              <span className="border border-[var(--rule)] px-2 py-0.5 font-mono-meta text-[12px] uppercase tracking-wider text-[var(--ink-muted)]">
                {credit}
              </span>
            )}
          </div>
        )}
      </dialog>
    </div>
  );
}
