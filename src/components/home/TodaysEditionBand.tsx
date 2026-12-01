import { THE_DAY_IN_NUMBERS } from "@/data/broadsheet";
import { InFocusGallery } from "@/components/home/InFocusGallery";

export function TodaysEditionBand() {
  const topNumbers = THE_DAY_IN_NUMBERS.slice(0, 5);

  return (
    <section
      aria-label="In focus and the day in numbers"
      className="deferred-section grid grid-cols-1 gap-7 py-6 border-b border-[var(--ink)] lg:grid-cols-6"
    >
      {/* Left 4 cols: Picture Desk In Focus */}
      <div className="lg:col-span-4">
        <InFocusGallery compact />
      </div>

      {/* Right 2 cols: The Day in Numbers */}
      <aside className="lg:col-span-2 border border-[var(--ink)] bg-[var(--ink-wash)] p-5 flex flex-col justify-between">
        <div>
          <div className="border-b-2 border-[var(--ink)] pb-2">
            <h2 className="font-editorial text-[26px] font-bold text-[var(--ink)]">
              The day in numbers
            </h2>
          </div>

          <dl className="divide-y divide-[var(--rule)]">
            {topNumbers.map((item) => (
              <div
                key={item.label}
                className="flex items-baseline justify-between gap-4 py-3.5 first:pt-3.5 last:pb-1"
              >
                <dt className="font-sans text-[16px] leading-snug text-[var(--ink)]">
                  {item.label}
                </dt>
                <dd className="shrink-0 font-masthead text-[34px] leading-none text-[var(--ink)]">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <p className="mt-4 border-t border-[var(--rule)] pt-2.5 font-mono-meta text-[13px] uppercase tracking-wider text-[var(--ink-muted)]">
          Dhaka Data Desk
        </p>
      </aside>
    </section>
  );
}
