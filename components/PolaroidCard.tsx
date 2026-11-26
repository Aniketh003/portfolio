import Image from "next/image";
import { siteConfig } from "@/config/site";
import { FieldNotesArtwork } from "@/components/FieldNotesArtwork";

interface PolaroidCardProps {
  src?: string;
  alt?: string;
  caption?: string;
}

export function PolaroidCard({
  src,
  alt = siteConfig.profileImage.alt,
  caption = siteConfig.profileImage.caption,
}: PolaroidCardProps) {
  return (
    <figure className="relative mx-auto w-full max-w-[285px] rotate-2 transition-transform duration-500 ease-out hover:rotate-0 sm:max-w-[310px]">
      {/* Translucent masking tape strip */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-3 left-1/2 z-10 h-6 w-20 -translate-x-1/2 -rotate-1 border border-[var(--border)]/50 backdrop-blur-[1px]"
        style={{ backgroundColor: "var(--tape)" }}
      />

      {/* Tactile Polaroid frame */}
      <div
        className="border border-[var(--border)] bg-[var(--surface)] p-3.5 pb-6 transition-colors duration-200"
        style={{ boxShadow: "var(--polaroid-shadow)" }}
      >
        <div className="relative aspect-[4/4.2] w-full overflow-hidden border border-[var(--border)]/60 bg-[#ECE4D3]">
          {src ? (
            <Image
              src={src}
              alt={alt}
              fill
              priority
              sizes="(max-width: 640px) 285px, 310px"
              className="object-cover"
            />
          ) : (
            <FieldNotesArtwork />
          )}
        </div>

        <figcaption className="mt-4 text-center font-serif text-[0.9375rem] italic text-[var(--text-secondary)]">
          {caption}
        </figcaption>
      </div>
    </figure>
  );
}
