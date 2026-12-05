import Image from "next/image";
import { clients } from "@/data/clients";

export default function ClientTileGrid() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
      {clients.map((client) => {
        if (client.logo) {
          return (
            <div
              key={client.slug}
              tabIndex={0}
              aria-label={client.name}
              className="group h-24 px-4 rounded-xl bg-white border border-abis-light shadow-card hover:shadow-card-hover hover:border-abis-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-abis-blue focus-visible:ring-offset-2 focus-visible:border-abis-blue flex items-center justify-center transition-all duration-200"
            >
              <Image
                src={client.logo}
                alt={`${client.name} logo`}
                width={140}
                height={56}
                className="max-h-11 w-auto max-w-full object-contain grayscale opacity-75 group-hover:grayscale-0 group-hover:opacity-100 group-focus-visible:grayscale-0 group-focus-visible:opacity-100 transition-all duration-200"
              />
            </div>
          );
        }

        return (
          <div
            key={client.slug}
            tabIndex={0}
            aria-label={client.name}
            className="group h-24 px-3 rounded-xl bg-abis-pale border border-abis-light shadow-card hover:bg-white hover:shadow-card-hover hover:border-abis-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-abis-blue focus-visible:ring-offset-2 focus-visible:bg-white focus-visible:border-abis-blue flex items-center justify-center text-center transition-all duration-200"
          >
            <span className="text-xs sm:text-sm font-semibold text-abis-navy opacity-80 group-hover:opacity-100 group-hover:text-abis-blue group-focus-visible:opacity-100 group-focus-visible:text-abis-blue leading-snug transition-all duration-200">
              {client.name}
            </span>
          </div>
        );
      })}
    </div>
  );
}
