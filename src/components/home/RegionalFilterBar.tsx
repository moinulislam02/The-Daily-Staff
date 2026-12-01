"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { MapPin, Search } from "lucide-react";
import { DIVISIONS, getDistrictsForDivision } from "@/data/divisions";
import { getRegionalArticles } from "@/lib/articles";

interface RegionalFilterBarProps {
  initialDivision?: string;
  initialDistrict?: string;
}

export function RegionalFilterBar({
  initialDivision = "",
  initialDistrict = "",
}: RegionalFilterBarProps) {
  const router = useRouter();
  const [division, setDivision] = useState(initialDivision);
  const [district, setDistrict] = useState(initialDistrict);

  const districts = useMemo(() => {
    if (!division) return [];
    return getDistrictsForDivision(division);
  }, [division]);

  const matchCount = useMemo(() => {
    return getRegionalArticles(division || undefined, district || undefined).length;
  }, [division, district]);

  const handleDivisionChange = (nextDivision: string) => {
    setDivision(nextDivision);
    setDistrict("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (division) params.set("division", division);
    if (district) params.set("district", district);
    const qs = params.toString();
    router.push(qs ? `/regional?${qs}` : "/regional");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 border border-[var(--ink)] bg-[var(--ink-wash)] p-4 sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="flex items-center gap-2.5">
        <MapPin className="h-5 w-5 shrink-0 text-[var(--vermilion)]" aria-hidden="true" />
        <div>
          <h3 className="font-mono-meta text-base font-semibold uppercase tracking-wider text-[var(--ink)]">
            News From Your Area
          </h3>
          <p className="font-sans text-[14.5px] text-[var(--ink-muted)]">
            {matchCount} district {matchCount === 1 ? "dispatch" : "dispatches"} in today&apos;s edition
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <label htmlFor="regional-division" className="sr-only">
          Select Division
        </label>
        <select
          id="regional-division"
          value={division}
          onChange={(e) => handleDivisionChange(e.target.value)}
          className="h-10 border border-[var(--ink)] bg-[var(--paper)] px-3 font-mono-meta text-[15px] text-[var(--ink)]"
        >
          <option value="">All Divisions</option>
          {DIVISIONS.map((div) => (
            <option key={div.name} value={div.name}>
              {div.name}
            </option>
          ))}
        </select>

        <label htmlFor="regional-district" className="sr-only">
          Select District
        </label>
        <select
          id="regional-district"
          value={district}
          onChange={(e) => setDistrict(e.target.value)}
          disabled={!division}
          className="h-10 border border-[var(--ink)] bg-[var(--paper)] px-3 font-mono-meta text-[15px] text-[var(--ink)] disabled:opacity-50"
        >
          <option value="">All Districts</option>
          {districts.map((dist) => (
            <option key={dist} value={dist}>
              {dist}
            </option>
          ))}
        </select>

        <button
          type="submit"
          className="inline-flex h-10 items-center gap-1.5 bg-[var(--ink)] px-5 font-mono-meta text-sm uppercase tracking-wider text-[var(--paper)] hover:opacity-90 cursor-pointer"
        >
          <Search className="h-4 w-4" aria-hidden="true" />
          <span>Find</span>
        </button>
      </div>
    </form>
  );
}
