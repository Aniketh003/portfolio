interface ProjectDiagramProps {
  slug: string;
}

export function ProjectDiagram({ slug }: ProjectDiagramProps) {
  if (slug === "tripper-dash") {
    return (
      <figure className="my-8 border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7">
        <svg
          viewBox="0 0 880 290"
          className="h-auto w-full"
          role="img"
          aria-label="Tripper Dash iOS to Royal Enfield TFT and Tripper Pod communication diagram"
        >
          {/* Left node: iPhone App */}
          <rect
            x="16"
            y="24"
            width="248"
            height="242"
            rx="8"
            fill="var(--bg)"
            stroke="var(--border)"
            strokeWidth="1.25"
          />
          <text
            x="36"
            y="56"
            fill="var(--accent)"
            fontFamily="var(--font-mono)"
            fontSize="10.5"
            letterSpacing="1.8"
          >
            IOS 17+ CLIENT
          </text>
          <text
            x="36"
            y="84"
            fill="var(--text-primary)"
            fontFamily="var(--font-serif)"
            fontSize="20"
          >
            TripperDash
          </text>
          <line
            x1="36"
            y1="100"
            x2="244"
            y2="100"
            stroke="var(--border)"
            strokeWidth="1"
          />
          <text
            x="36"
            y="126"
            fill="var(--text-secondary)"
            fontFamily="var(--font-mono)"
            fontSize="11"
          >
            TripperDashClient (BSD UDP)
          </text>
          <text
            x="36"
            y="152"
            fill="var(--text-secondary)"
            fontFamily="var(--font-mono)"
            fontSize="11"
          >
            DashAuthCrypto (RSA / AES)
          </text>
          <text
            x="36"
            y="178"
            fill="var(--text-secondary)"
            fontFamily="var(--font-mono)"
            fontSize="11"
          >
            TFTProjectionService (H.264)
          </text>
          <text
            x="36"
            y="204"
            fill="var(--text-secondary)"
            fontFamily="var(--font-mono)"
            fontSize="11"
          >
            NavigationEngine + MapKit
          </text>
          <text
            x="36"
            y="238"
            fill="var(--text-tertiary)"
            fontFamily="var(--font-mono)"
            fontSize="10.5"
          >
            TripperPodClient (CoreBLE)
          </text>

          {/* Transport Links */}
          <line
            x1="264"
            y1="82"
            x2="584"
            y2="82"
            stroke="var(--accent)"
            strokeWidth="1.4"
          />
          <rect
            x="324"
            y="60"
            width="202"
            height="42"
            rx="4"
            fill="var(--surface)"
            stroke="var(--border)"
          />
          <text
            x="425"
            y="78"
            textAnchor="middle"
            fill="var(--text-primary)"
            fontFamily="var(--font-mono)"
            fontSize="10.5"
          >
            UDP / 2000 ↔ 2002
          </text>
          <text
            x="425"
            y="94"
            textAnchor="middle"
            fill="var(--text-secondary)"
            fontFamily="var(--font-mono)"
            fontSize="9.5"
          >
            K1G TLV · 1 Hz Heartbeat
          </text>

          <line
            x1="264"
            y1="146"
            x2="584"
            y2="146"
            stroke="var(--text-secondary)"
            strokeWidth="1.2"
            strokeDasharray="5 4"
          />
          <rect
            x="324"
            y="124"
            width="202"
            height="42"
            rx="4"
            fill="var(--surface)"
            stroke="var(--border)"
          />
          <text
            x="425"
            y="142"
            textAnchor="middle"
            fill="var(--text-primary)"
            fontFamily="var(--font-mono)"
            fontSize="10.5"
          >
            UDP / 5000 (RTP)
          </text>
          <text
            x="425"
            y="158"
            textAnchor="middle"
            fill="var(--text-secondary)"
            fontFamily="var(--font-mono)"
            fontSize="9.5"
          >
            526×300 Dome · ≤1380B MTU
          </text>

          <line
            x1="264"
            y1="230"
            x2="584"
            y2="230"
            stroke="var(--text-tertiary)"
            strokeWidth="1.2"
            strokeDasharray="3 3"
          />
          <rect
            x="324"
            y="209"
            width="202"
            height="40"
            rx="4"
            fill="var(--surface)"
            stroke="var(--border)"
          />
          <text
            x="425"
            y="226"
            textAnchor="middle"
            fill="var(--text-primary)"
            fontFamily="var(--font-mono)"
            fontSize="10.5"
          >
            BLE GATT 0xFEE0/FEE1
          </text>
          <text
            x="425"
            y="241"
            textAnchor="middle"
            fill="var(--text-secondary)"
            fontFamily="var(--font-mono)"
            fontSize="9.5"
          >
            20-Byte Navigation Frames
          </text>

          {/* Right Top Node: TFT Cluster */}
          <rect
            x="584"
            y="24"
            width="280"
            height="156"
            rx="8"
            fill="var(--bg)"
            stroke="var(--border)"
            strokeWidth="1.25"
          />
          <text
            x="604"
            y="54"
            fill="var(--accent)"
            fontFamily="var(--font-mono)"
            fontSize="10.5"
            letterSpacing="1.8"
          >
            WI-FI AP · 192.168.1.1
          </text>
          <text
            x="604"
            y="82"
            fill="var(--text-primary)"
            fontFamily="var(--font-serif)"
            fontSize="20"
          >
            Royal Enfield TFT Dash
          </text>
          <text
            x="604"
            y="112"
            fill="var(--text-secondary)"
            fontFamily="var(--font-mono)"
            fontSize="10.5"
          >
            Guerrilla 450 · Himalayan 450 · Bear 650
          </text>
          <text
            x="604"
            y="138"
            fill="var(--text-tertiary)"
            fontFamily="var(--font-mono)"
            fontSize="10.5"
          >
            CAN-Bus ECU + Joystick Input Events
          </text>

          {/* Right Bottom Node: Tripper Pod */}
          <rect
            x="584"
            y="198"
            width="280"
            height="68"
            rx="8"
            fill="var(--bg)"
            stroke="var(--border)"
            strokeWidth="1.25"
          />
          <text
            x="604"
            y="226"
            fill="var(--text-primary)"
            fontFamily="var(--font-serif)"
            fontSize="18"
          >
            Tripper Pod (350cc BLE)
          </text>
          <text
            x="604"
            y="248"
            fill="var(--text-secondary)"
            fontFamily="var(--font-mono)"
            fontSize="10.5"
          >
            Classic · Meteor · Hunter 350
          </text>
        </svg>
        <figcaption className="mt-4 font-serif text-[0.875rem] italic text-[var(--text-secondary)]">
          Dual transport architecture supporting high-bandwidth Wi-Fi/UDP projection for 450/650 TFT clusters and 20-byte BLE packets for 350cc Tripper Pods.
        </figcaption>
      </figure>
    );
  }

  if (slug === "progress-os") {
    return (
      <figure className="my-8 border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7">
        <svg
          viewBox="0 0 880 260"
          className="h-auto w-full"
          role="img"
          aria-label="Progress OS local-first Dexie IndexedDB and optional MongoDB cloud sync diagram"
        >
          {/* Left: UI Layer */}
          <rect
            x="16"
            y="24"
            width="250"
            height="212"
            rx="8"
            fill="var(--bg)"
            stroke="var(--border)"
            strokeWidth="1.25"
          />
          <text
            x="36"
            y="54"
            fill="var(--accent)"
            fontFamily="var(--font-mono)"
            fontSize="10.5"
            letterSpacing="1.8"
          >
            NEXT.JS 16 VIEWS
          </text>
          <text
            x="36"
            y="82"
            fill="var(--text-primary)"
            fontFamily="var(--font-serif)"
            fontSize="20"
          >
            Client Workspace
          </text>
          <line
            x1="36"
            y1="98"
            x2="246"
            y2="98"
            stroke="var(--border)"
            strokeWidth="1"
          />
          <text
            x="36"
            y="124"
            fill="var(--text-secondary)"
            fontFamily="var(--font-mono)"
            fontSize="11"
          >
            /maps/[id] · /my-day
          </text>
          <text
            x="36"
            y="150"
            fill="var(--text-secondary)"
            fontFamily="var(--font-mono)"
            fontSize="11"
          >
            /journal · /workout
          </text>
          <text
            x="36"
            y="176"
            fill="var(--text-secondary)"
            fontFamily="var(--font-mono)"
            fontSize="11"
          >
            /activity (Recharts)
          </text>
          <text
            x="36"
            y="206"
            fill="var(--text-tertiary)"
            fontFamily="var(--font-mono)"
            fontSize="10.5"
          >
            Cmd+K Palette · Quick Task (C)
          </text>

          {/* Arrow 1 */}
          <line
            x1="266"
            y1="130"
            x2="318"
            y2="130"
            stroke="var(--accent)"
            strokeWidth="1.4"
          />

          {/* Center: Dexie + Zod */}
          <rect
            x="318"
            y="24"
            width="250"
            height="212"
            rx="8"
            fill="var(--bg)"
            stroke="var(--accent)"
            strokeOpacity="0.6"
            strokeWidth="1.25"
          />
          <text
            x="338"
            y="54"
            fill="var(--accent)"
            fontFamily="var(--font-mono)"
            fontSize="10.5"
            letterSpacing="1.8"
          >
            LOCAL-FIRST STORE
          </text>
          <text
            x="338"
            y="82"
            fill="var(--text-primary)"
            fontFamily="var(--font-serif)"
            fontSize="20"
          >
            Dexie.js + Zod v4
          </text>
          <line
            x1="338"
            y1="98"
            x2="548"
            y2="98"
            stroke="var(--border)"
            strokeWidth="1"
          />
          <text
            x="338"
            y="124"
            fill="var(--text-secondary)"
            fontFamily="var(--font-mono)"
            fontSize="11"
          >
            learningMaps · todos
          </text>
          <text
            x="338"
            y="150"
            fill="var(--text-secondary)"
            fontFamily="var(--font-mono)"
            fontSize="11"
          >
            journalEntries · workoutPlans
          </text>
          <text
            x="338"
            y="176"
            fill="var(--text-secondary)"
            fontFamily="var(--font-mono)"
            fontSize="11"
          >
            useLiveQuery reactivity
          </text>
          <text
            x="338"
            y="206"
            fill="var(--text-tertiary)"
            fontFamily="var(--font-mono)"
            fontSize="10.5"
          >
            JSON import/export validation
          </text>

          {/* Arrow 2 */}
          <line
            x1="568"
            y1="130"
            x2="620"
            y2="130"
            stroke="var(--text-secondary)"
            strokeWidth="1.2"
            strokeDasharray="5 4"
          />

          {/* Right: Optional Sync */}
          <rect
            x="620"
            y="24"
            width="244"
            height="212"
            rx="8"
            fill="var(--bg)"
            stroke="var(--border)"
            strokeWidth="1.25"
          />
          <text
            x="640"
            y="54"
            fill="var(--text-secondary)"
            fontFamily="var(--font-mono)"
            fontSize="10.5"
            letterSpacing="1.8"
          >
            OPTIONAL SYNC
          </text>
          <text
            x="640"
            y="82"
            fill="var(--text-primary)"
            fontFamily="var(--font-serif)"
            fontSize="20"
          >
            NextAuth + MongoDB
          </text>
          <line
            x1="640"
            y1="98"
            x2="844"
            y2="98"
            stroke="var(--border)"
            strokeWidth="1"
          />
          <text
            x="640"
            y="124"
            fill="var(--text-secondary)"
            fontFamily="var(--font-mono)"
            fontSize="11"
          >
            Google OAuth (JWT)
          </text>
          <text
            x="640"
            y="150"
            fill="var(--text-secondary)"
            fontFamily="var(--font-mono)"
            fontSize="11"
          >
            /api/sync · /api/maps
          </text>
          <text
            x="640"
            y="176"
            fill="var(--text-secondary)"
            fontFamily="var(--font-mono)"
            fontSize="11"
          >
            /api/workout
          </text>
          <text
            x="640"
            y="206"
            fill="var(--text-tertiary)"
            fontFamily="var(--font-mono)"
            fontSize="10.5"
          >
            7-day soft-delete expiry
          </text>
        </svg>
        <figcaption className="mt-4 font-serif text-[0.875rem] italic text-[var(--text-secondary)]">
          Local-first reads and writes stay instantaneous in IndexedDB while NextAuth v5 and MongoDB provide optional multi-device synchronization.
        </figcaption>
      </figure>
    );
  }

  if (slug === "recall") {
    return (
      <figure className="my-8 border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7">
        <svg
          viewBox="0 0 880 270"
          className="h-auto w-full"
          role="img"
          aria-label="Recall client-side WASM apkg parser, FSRS and Gemini AI pipeline, and MongoDB Atlas architecture diagram"
        >
          {/* Left: Study Client + Browser Parser */}
          <rect
            x="16"
            y="24"
            width="254"
            height="222"
            rx="8"
            fill="var(--bg)"
            stroke="var(--border)"
            strokeWidth="1.25"
          />
          <text
            x="36"
            y="54"
            fill="var(--accent)"
            fontFamily="var(--font-mono)"
            fontSize="10.5"
            letterSpacing="1.8"
          >
            STUDY CLIENT
          </text>
          <text
            x="36"
            y="82"
            fill="var(--text-primary)"
            fontFamily="var(--font-serif)"
            fontSize="20"
          >
            Browser + WASM
          </text>
          <line
            x1="36"
            y1="98"
            x2="250"
            y2="98"
            stroke="var(--border)"
            strokeWidth="1"
          />
          <text
            x="36"
            y="124"
            fill="var(--text-secondary)"
            fontFamily="var(--font-mono)"
            fontSize="11"
          >
            Markdown · KaTeX · Cloze
          </text>
          <text
            x="36"
            y="150"
            fill="var(--text-secondary)"
            fontFamily="var(--font-mono)"
            fontSize="11"
          >
            .apkg: fflate + fzstd + sql.js
          </text>
          <text
            x="36"
            y="176"
            fill="var(--text-secondary)"
            fontFamily="var(--font-mono)"
            fontSize="11"
          >
            Canvas WebP diagram resize
          </text>
          <text
            x="36"
            y="208"
            fill="var(--text-tertiary)"
            fontFamily="var(--font-mono)"
            fontSize="10.5"
          >
            Space · 1–4 · E · S · Cmd+K
          </text>

          {/* Arrow 1 */}
          <line
            x1="270"
            y1="135"
            x2="318"
            y2="135"
            stroke="var(--accent)"
            strokeWidth="1.4"
          />

          {/* Center: Auth + FSRS + Gemini */}
          <rect
            x="318"
            y="24"
            width="254"
            height="222"
            rx="8"
            fill="var(--bg)"
            stroke="var(--accent)"
            strokeOpacity="0.6"
            strokeWidth="1.25"
          />
          <text
            x="338"
            y="54"
            fill="var(--accent)"
            fontFamily="var(--font-mono)"
            fontSize="10.5"
            letterSpacing="1.8"
          >
            NEXT.JS SERVER
          </text>
          <text
            x="338"
            y="82"
            fill="var(--text-primary)"
            fontFamily="var(--font-serif)"
            fontSize="20"
          >
            FSRS + Gemini AI
          </text>
          <line
            x1="338"
            y1="98"
            x2="552"
            y2="98"
            stroke="var(--border)"
            strokeWidth="1"
          />
          <text
            x="338"
            y="124"
            fill="var(--text-secondary)"
            fontFamily="var(--font-mono)"
            fontSize="11"
          >
            src/proxy.ts HMAC gate
          </text>
          <text
            x="338"
            y="150"
            fill="var(--text-secondary)"
            fontFamily="var(--font-mono)"
            fontSize="11"
          >
            ts-fsrs (90% retention)
          </text>
          <text
            x="338"
            y="176"
            fill="var(--text-secondary)"
            fontFamily="var(--font-mono)"
            fontSize="11"
          >
            Gemini 2.5 Flash (Topic/PDF)
          </text>
          <text
            x="338"
            y="208"
            fill="var(--text-tertiary)"
            fontFamily="var(--font-mono)"
            fontSize="10.5"
          >
            Zod-validated API routes
          </text>

          {/* Arrow 2 */}
          <line
            x1="572"
            y1="135"
            x2="620"
            y2="135"
            stroke="var(--accent)"
            strokeWidth="1.4"
          />

          {/* Right: MongoDB Atlas */}
          <rect
            x="620"
            y="24"
            width="244"
            height="222"
            rx="8"
            fill="var(--bg)"
            stroke="var(--border)"
            strokeWidth="1.25"
          />
          <text
            x="640"
            y="54"
            fill="var(--text-secondary)"
            fontFamily="var(--font-mono)"
            fontSize="10.5"
            letterSpacing="1.8"
          >
            PERSISTENCE
          </text>
          <text
            x="640"
            y="82"
            fill="var(--text-primary)"
            fontFamily="var(--font-serif)"
            fontSize="20"
          >
            MongoDB Atlas
          </text>
          <line
            x1="640"
            y1="98"
            x2="844"
            y2="98"
            stroke="var(--border)"
            strokeWidth="1"
          />
          <text
            x="640"
            y="124"
            fill="var(--text-secondary)"
            fontFamily="var(--font-mono)"
            fontSize="11"
          >
            decks · cards · reviewLogs
          </text>
          <text
            x="640"
            y="150"
            fill="var(--text-secondary)"
            fontFamily="var(--font-mono)"
            fontSize="11"
          >
            /api/study/batch
          </text>
          <text
            x="640"
            y="176"
            fill="var(--text-secondary)"
            fontFamily="var(--font-mono)"
            fontSize="11"
          >
            /api/cards/[id]/review
          </text>
          <text
            x="640"
            y="208"
            fill="var(--text-tertiary)"
            fontFamily="var(--font-mono)"
            fontSize="10.5"
          >
            maxPoolSize: 5 (M0 tuned)
          </text>
        </svg>
        <figcaption className="mt-4 font-serif text-[0.875rem] italic text-[var(--text-secondary)]">
          Browser-side WASM .apkg decoding and diagram compression offload heavy media work from serverless functions, leaving MongoDB Atlas and Gemini AI fast and lightweight.
        </figcaption>
      </figure>
    );
  }

  return null;
}
