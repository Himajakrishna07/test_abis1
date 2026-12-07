import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { ClientEntry } from "@/data/clients";

interface ClientTileCardProps {
  client: ClientEntry;
  variant: "marquee" | "grid";
  isDuplicate?: boolean;
}

/**
 * Shared white-card client tile used in both the homepage marquee and /clients grid.
 * Renders an accessible external link when client.url is present, or a static card otherwise.
 */
export default function ClientTileCard({
  client,
  variant,
  isDuplicate = false,
}: ClientTileCardProps) {
  const isLinked = Boolean(client.url);
  const sizeClass =
    variant === "marquee" ? "w-[220px] h-[100px] shrink-0" : "w-full h-[100px]";
  const hiddenDupClass =
    variant === "marquee" && isDuplicate ? "motion-reduce:hidden" : "";
  const paddingClass = client.logo ? "px-6 py-4" : "px-5 py-3 text-center";

  const baseClass = [
    "group/tile relative flex items-center justify-center rounded-2xl bg-white border border-abis-light shadow-card transition-all duration-200",
    sizeClass,
    paddingClass,
    hiddenDupClass,
  ]
    .filter(Boolean)
    .join(" ");

  const interactiveClass = isLinked
    ? "cursor-pointer hover:-translate-y-1 hover:shadow-card-hover hover:border-abis-blue hover:bg-abis-offwhite focus-visible:outline-none focus-visible:-translate-y-1 focus-visible:shadow-card-hover focus-visible:border-abis-blue focus-visible:bg-abis-offwhite focus-visible:ring-2 focus-visible:ring-abis-blue focus-visible:ring-offset-2"
    : "cursor-default";

  const inner = (
    <>
      {client.logo ? (
        client.darkLogo ? (
          <div
            className={
              isLinked
                ? "rounded-xl bg-abis-navy px-4 py-2 flex items-center justify-center grayscale opacity-80 group-hover/tile:grayscale-0 group-hover/tile:opacity-100 group-focus-visible/tile:grayscale-0 group-focus-visible/tile:opacity-100 [@media(hover:none)]:grayscale-0 [@media(hover:none)]:opacity-100 transition-all duration-200"
                : "rounded-xl bg-abis-navy px-4 py-2 flex items-center justify-center grayscale opacity-80 [@media(hover:none)]:grayscale-0 [@media(hover:none)]:opacity-100"
            }
          >
            <Image
              src={client.logo}
              alt={`${client.name} logo`}
              width={128}
              height={40}
              sizes="128px"
              loading={variant === "marquee" ? "eager" : undefined}
              className="max-h-[40px] max-w-[128px] w-auto h-auto object-contain"
            />
          </div>
        ) : (
          <Image
            src={client.logo}
            alt={`${client.name} logo`}
            width={152}
            height={54}
            sizes={variant === "marquee" ? "152px" : "(max-width: 640px) 140px, 152px"}
            loading={variant === "marquee" ? "eager" : undefined}
            className={
              isLinked
                ? "max-h-[54px] max-w-[152px] w-auto h-auto object-contain grayscale opacity-80 group-hover/tile:grayscale-0 group-hover/tile:opacity-100 group-focus-visible/tile:grayscale-0 group-focus-visible/tile:opacity-100 [@media(hover:none)]:grayscale-0 [@media(hover:none)]:opacity-100 transition-all duration-200"
                : "max-h-[54px] max-w-[152px] w-auto h-auto object-contain grayscale opacity-80 [@media(hover:none)]:grayscale-0 [@media(hover:none)]:opacity-100"
            }
          />
        )
      ) : (
        <span
          className={`text-xs sm:text-sm font-semibold text-abis-navy leading-snug line-clamp-3 transition-colors duration-200 ${
            isLinked
              ? "group-hover/tile:text-abis-blue group-hover/tile:underline group-focus-visible/tile:text-abis-blue group-focus-visible/tile:underline underline-offset-4"
              : ""
          }`}
        >
          {client.name}
        </span>
      )}

      {isLinked && (
        <ArrowUpRight
          aria-hidden="true"
          className="pointer-events-none absolute top-2.5 right-2.5 w-3.5 h-3.5 text-abis-blue opacity-40 group-hover/tile:opacity-100 group-hover/tile:translate-x-0.5 group-hover/tile:-translate-y-0.5 group-focus-visible/tile:opacity-100 [@media(hover:none)]:opacity-70 transition-all duration-200"
        />
      )}
    </>
  );

  if (client.url) {
    return (
      <a
        href={client.url}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={isDuplicate ? -1 : 0}
        aria-hidden={isDuplicate || undefined}
        aria-label={
          isDuplicate ? undefined : `Visit ${client.name} website (opens in a new tab)`
        }
        className={`${baseClass} ${interactiveClass}`}
      >
        {inner}
      </a>
    );
  }

  return (
    <div aria-hidden={isDuplicate || undefined} className={`${baseClass} ${interactiveClass}`}>
      {inner}
    </div>
  );
}
