import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-16 text-center max-w-xl mx-auto">
      <p className="font-mono-meta text-xs uppercase tracking-widest text-[var(--vermilion)]">
        404 · Page Not Found in This Edition
      </p>
      <h1 className="mt-2 font-masthead uppercase text-5xl text-[var(--ink)]">
        Missing Clipping
      </h1>
      <p className="mt-3 font-editorial italic text-base text-[var(--ink-muted)]">
        The dispatch you requested is not filed under this slug. Return to today&apos;s front page or search The Morgue.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3 font-mono-meta text-xs uppercase tracking-wider">
        <Link href="/" className="bg-[var(--ink)] px-5 py-2.5 text-[var(--paper)]">
          &larr; Front Page
        </Link>
        <Link
          href="/search"
          className="border border-[var(--ink)] px-5 py-2.5 text-[var(--ink)] hover:bg-[var(--ink-wash)]"
        >
          Search The Morgue
        </Link>
      </div>
    </div>
  );
}
