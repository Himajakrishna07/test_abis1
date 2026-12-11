import Image from "next/image";
import { ImageIcon } from "lucide-react";
import type { LifeAtAbisImage } from "@/data/lifeAtAbis";

interface LifeGalleryProps {
  images: LifeAtAbisImage[];
  columns?: "two" | "three";
}

export default function LifeGallery({ images, columns = "three" }: LifeGalleryProps) {
  const gridColumns =
    columns === "two"
      ? "grid-cols-1 sm:grid-cols-2"
      : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";

  return (
    <div className={`grid ${gridColumns} gap-5`}>
      {images.map((image, index) => (
        <figure
          key={`${image.eventLabel ?? "gallery"}-${index}`}
          className="overflow-hidden rounded-2xl border border-abis-light bg-abis-offwhite"
        >
          <div className="relative aspect-[4/3] overflow-hidden">
            {image.src ? (
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover"
              />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center">
                <div className="rounded-xl border border-abis-light bg-white p-3 shadow-card">
                  <ImageIcon className="h-6 w-6 text-abis-blue" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-abis-blue">
                    {image.eventLabel ?? "Event Photo"}
                  </p>
                  <p className="mt-1 text-sm text-fg-subtle">Photo Coming Soon</p>
                </div>
              </div>
            )}
          </div>
          {(image.caption || image.eventLabel) && (
            <figcaption className="border-t border-abis-light bg-white px-4 py-3">
              {image.caption && <p className="text-sm font-semibold text-fg">{image.caption}</p>}
              {image.eventLabel && (
                <p className="mt-0.5 text-xs text-fg-subtle">{image.eventLabel}</p>
              )}
            </figcaption>
          )}
        </figure>
      ))}
    </div>
  );
}
