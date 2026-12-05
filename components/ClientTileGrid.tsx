"use client";

import { useState } from "react";
import { Search, X } from "lucide-react";
import { clients } from "@/data/clients";
import ClientTileCard from "@/components/ClientTileCard";

export default function ClientTileGrid() {
  const [query, setQuery] = useState("");
  const normalized = query.trim().toLowerCase();
  const filtered = normalized
    ? clients.filter((client) =>
        client.name.toLowerCase().includes(normalized)
      )
    : clients;

  return (
    <div className="space-y-6">
      {/* Name filter bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="relative w-full sm:max-w-sm">
          <Search
            className="pointer-events-none w-4 h-4 text-abis-blue absolute left-3.5 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter clients by name..."
            aria-label="Filter clients by name"
            className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-white border border-abis-light text-sm text-fg placeholder:text-fg-subtle shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-abis-blue focus-visible:border-abis-blue transition-colors"
          />
          {query.length > 0 && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-lg text-fg-subtle hover:text-abis-blue hover:bg-abis-pale focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-abis-blue transition-colors"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>

        {normalized && (
          <p className="text-sm text-fg-muted" aria-live="polite">
            Showing <span className="font-semibold text-fg">{filtered.length}</span> of{" "}
            {clients.length} clients
          </p>
        )}
      </div>

      {/* Grid or empty state */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {filtered.map((client) => (
            <ClientTileCard key={client.slug} client={client} variant="grid" />
          ))}
        </div>
      ) : (
        <div className="rounded-card bg-abis-offwhite border border-abis-light p-8 text-center shadow-card">
          <p className="text-sm sm:text-base font-medium text-fg mb-4">
            No matches found for &ldquo;{query.trim()}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => setQuery("")}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-abis-light text-sm font-semibold text-abis-blue shadow-card hover:bg-abis-blue hover:text-white hover:border-abis-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-abis-blue transition-all duration-200"
          >
            Clear search
          </button>
        </div>
      )}
    </div>
  );
}
