import Image from "next/image";
import { clients, type ClientEntry } from "@/data/clients";

function GridTile({ client }: { client: ClientEntry }) {
  const isLinked = Boolean(client.url);

  const content = client.logo ? (
    <Image
      src={client.logo}
      alt={`${client.name} logo`}
      width={140}
      height={56}
      className="max-h-11 w-auto max-w-full object-contain grayscale opacity-75 group-hover:grayscale-0 group-hover:opacity-100 group-focus-visible:grayscale-0 group-focus-visible:opacity-100 transition-all duration-200"
    />
  ) : (
    <span
      className={`text-xs sm:text-sm font-semibold text-abis-navy leading-snug transition-all duration-200 ${
        isLinked
          ? "opacity-85 group-hover:opacity-100 group-hover:text-abis-blue group-focus-visible:opacity-100 group-focus-visible:text-abis-blue"
          : "opacity-85"
      }`}
    >
      {client.name}
    </span>
  );

  const baseClass = client.logo
    ? "group h-24 px-4 rounded-xl bg-white border border-abis-light shadow-card flex items-center justify-center transition-all duration-200"
    : "group h-24 px-3 rounded-xl bg-abis-pale border border-abis-light shadow-card flex items-center justify-center text-center transition-all duration-200";

  if (client.url) {
    const interactiveClass = client.logo
      ? "hover:shadow-card-hover hover:border-abis-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-abis-blue focus-visible:ring-offset-2 focus-visible:border-abis-blue"
      : "hover:bg-white hover:shadow-card-hover hover:border-abis-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-abis-blue focus-visible:ring-offset-2 focus-visible:bg-white focus-visible:border-abis-blue";

    return (
      <a
        href={client.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Visit ${client.name} website (opens in a new tab)`}
        className={`${baseClass} ${interactiveClass}`}
      >
        {content}
      </a>
    );
  }

  return <div className={baseClass}>{content}</div>;
}

export default function ClientTileGrid() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
      {clients.map((client) => (
        <GridTile key={client.slug} client={client} />
      ))}
    </div>
  );
}
