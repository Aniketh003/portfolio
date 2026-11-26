export function FieldNotesArtwork() {
  return (
    <div
      role="img"
      aria-label="The Curious Mind — Field Notes Vol. 001 typographic print by Dathrao Busavaly: Stay curious. Keep building."
      className="relative flex h-full w-full select-none flex-col justify-between overflow-hidden bg-[#ECE4D3] p-4 text-[#2B1F17] sm:p-[18px]"
    >
      {/* Subtle archival paper grain texture */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.09] mix-blend-multiply"
      >
        <filter id="field-notes-paper-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#field-notes-paper-grain)" />
      </svg>

      {/* Subtle imperfect ink-press fiber texture */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.06] mix-blend-multiply"
      >
        <filter id="field-notes-ink-speckle">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.24"
            numOctaves="2"
            seed="7"
            stitchTiles="stitch"
          />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0.17  0 0 0 0 0.12  0 0 0 0 0.09  0 0 0 0.55 0"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#field-notes-ink-speckle)" />
      </svg>

      {/* Inset hairline press border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[7px] border border-[#2B1F17]/15"
      />

      {/* Top masthead */}
      <div className="relative z-10">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="font-mono text-[8.5px] font-medium uppercase leading-tight tracking-[0.18em] text-[#2B1F17] sm:text-[9px]">
              DATHRAO BUSAVALY
            </p>
            <p className="mt-0.5 font-mono text-[7.5px] uppercase leading-tight tracking-[0.16em] text-[#5C4A3C] sm:text-[8px]">
              FIELD NOTES / VOL. 001
            </p>
          </div>
          <span className="font-mono text-[7.5px] uppercase tracking-[0.14em] text-[#5C4A3C]">
            NO. 001
          </span>
        </div>

        <div className="mt-2.5">
          <div className="h-px w-full bg-[#2B1F17]/30" />
          <div className="-mt-px h-[1.5px] w-7 bg-[#2B1F17]" />
        </div>
      </div>

      {/* Center asymmetric display typography */}
      <div className="relative z-10 my-auto py-2">
        <p className="font-serif text-[2.05rem] leading-[0.95] tracking-[-0.03em] text-[#2B1F17]/95 sm:text-[2.375rem]">
          <span className="block font-normal">Stay</span>
          <span className="block pl-6 font-normal italic text-[#33241A] sm:pl-7">
            curious.
          </span>
          <span className="mt-0.5 block font-normal">Keep</span>
          <span className="block pl-6 font-normal italic text-[#33241A] sm:pl-7">
            building.
          </span>
        </p>
      </div>

      {/* Bottom editorial colophon */}
      <div className="relative z-10">
        <div className="mb-2.5 h-px w-full bg-[#2B1F17]/25" />

        <p className="font-mono text-[7px] uppercase leading-snug tracking-[0.15em] text-[#5C4A3C] sm:text-[7.5px]">
          A PERSONAL COLLECTION OF
        </p>
        <p className="mt-0.5 font-mono text-[7.5px] font-medium uppercase leading-snug tracking-[0.12em] text-[#2B1F17]/90 sm:text-[8px]">
          IDEAS · EXPERIMENTS · DISCOVERIES
        </p>

        <div className="mt-2.5 flex items-center justify-between border-t border-[#2B1F17]/20 pt-2">
          <span className="font-mono text-[7px] uppercase tracking-[0.2em] text-[#2B1F17] sm:text-[7.5px]">
            INDEPENDENTLY CURIOUS
          </span>
          <svg
            viewBox="0 0 12 12"
            fill="none"
            className="h-2.5 w-2.5 shrink-0 text-[#2B1F17]/65"
            aria-hidden="true"
          >
            <path
              d="M6 1L11 6L6 11L1 6L6 1Z"
              stroke="currentColor"
              strokeWidth="1"
            />
            <circle cx="6" cy="6" r="1.2" fill="currentColor" />
          </svg>
        </div>
      </div>
    </div>
  );
}
