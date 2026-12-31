import { cn } from "@/lib/utils";

/**
 * Detailed Split-Leaf Tropical Monstera SVG with shaded forest-sage gradient,
 * deep fenestration cuts, central midrib, and lateral veins.
 */
function TropicalMonsteraSvg({
  idPrefix,
  className,
  style,
}: {
  idPrefix: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const bodyGrad = `${idPrefix}-monstera-body`;
  const rimGrad = `${idPrefix}-monstera-rim`;

  return (
    <svg
      viewBox="0 0 260 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={style}
      className={className}
    >
      <defs>
        <linearGradient id={bodyGrad} x1="40" y1="24" x2="220" y2="256" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2A6F4B" />
          <stop offset="52%" stopColor="#1A4B32" />
          <stop offset="100%" stopColor="#0E2C1D" />
        </linearGradient>
        <linearGradient id={rimGrad} x1="30" y1="20" x2="220" y2="250" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4ADE80" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#10B981" stopOpacity="0.06" />
        </linearGradient>
      </defs>

      {/* Outer Monstera Leaf Blade with Fenestration Notches */}
      <path
        d="M132 18C94 18 62 40 44 74C68 72 92 80 106 94C82 88 56 92 32 108C22 136 22 166 32 194C58 182 84 182 104 190C80 194 56 206 42 226C58 250 88 266 126 268C130 270 134 270 138 268C176 266 206 250 222 226C208 206 184 194 160 190C180 182 206 182 232 194C242 166 242 136 232 108C208 92 182 88 158 94C172 80 196 72 220 74C202 40 170 18 132 18Z"
        fill={`url(#${bodyGrad})`}
        stroke={`url(#${rimGrad})`}
        strokeWidth="1.4"
      />

      {/* Inner Oval Fenestration Holes */}
      <ellipse cx="106" cy="134" rx="11" ry="6" transform="rotate(-24 106 134)" fill="#081710" fillOpacity="0.72" />
      <ellipse cx="158" cy="134" rx="11" ry="6" transform="rotate(24 158 134)" fill="#081710" fillOpacity="0.72" />
      <ellipse cx="108" cy="170" rx="9" ry="5" transform="rotate(-18 108 170)" fill="#081710" fillOpacity="0.68" />
      <ellipse cx="156" cy="170" rx="9" ry="5" transform="rotate(18 156 170)" fill="#081710" fillOpacity="0.68" />

      {/* Central Midrib & Lateral Leaf Veins */}
      <path
        d="M132 24C131 104 131 188 132 274"
        stroke="#368B5E"
        strokeOpacity="0.55"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M132 68C108 58 82 56 56 62M132 112C98 104 64 108 36 122M132 156C100 150 68 156 40 172M132 204C106 202 80 212 58 230M132 68C156 58 182 56 208 62M132 112C166 104 200 108 228 122M132 156C164 150 196 156 224 172M132 204C158 202 184 212 206 230"
        stroke="#081710"
        strokeOpacity="0.48"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Multi-Pinna Tropical Fern Frond SVG with arching central rachis and 10 pairs
 * of slender, pointed opposite leaflets (matching the lush jungle border fronds).
 */
function MultiPinnaFernSvg({
  idPrefix,
  className,
  style,
}: {
  idPrefix: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const pinnaGrad = `${idPrefix}-fern-pinna`;
  const rungs = [
    { y: 232, spread: 44, len: 52 },
    { y: 210, spread: 48, len: 56 },
    { y: 188, spread: 50, len: 58 },
    { y: 166, spread: 48, len: 55 },
    { y: 144, spread: 45, len: 50 },
    { y: 122, spread: 40, len: 45 },
    { y: 100, spread: 34, len: 39 },
    { y: 80, spread: 28, len: 32 },
    { y: 60, spread: 21, len: 24 },
    { y: 42, spread: 14, len: 16 },
  ];

  return (
    <svg
      viewBox="0 0 200 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={style}
      className={className}
    >
      <defs>
        <linearGradient id={pinnaGrad} x1="26" y1="16" x2="174" y2="248" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2F7C54" />
          <stop offset="58%" stopColor="#1B4F35" />
          <stop offset="100%" stopColor="#0F3020" />
        </linearGradient>
      </defs>

      {/* Terminal Tip Pinna */}
      <path
        d="M100 10C94 22 93 32 100 40C107 32 106 22 100 10Z"
        fill={`url(#${pinnaGrad})`}
      />

      {/* Paired Slender Pointed Fern Pinnae */}
      {rungs.map((r, i) => (
        <g key={i}>
          <path
            d={`M100 ${r.y}C${88 - r.spread * 0.35} ${r.y - 12} ${100 - r.len * 0.78} ${r.y - 22} ${100 - r.len} ${r.y - 26}C${100 - r.len * 0.65} ${r.y - 10} ${92 - r.spread * 0.25} ${r.y - 2} 100 ${r.y}Z`}
            fill={`url(#${pinnaGrad})`}
          />
          <path
            d={`M100 ${r.y - 3}C${112 + r.spread * 0.35} ${r.y - 15} ${100 + r.len * 0.78} ${r.y - 25} ${100 + r.len} ${r.y - 29}C${100 + r.len * 0.65} ${r.y - 13} ${108 + r.spread * 0.25} ${r.y - 5} 100 ${r.y - 3}Z`}
            fill={`url(#${pinnaGrad})`}
          />
        </g>
      ))}

      {/* Central Rachis Stem */}
      <path
        d="M100 256C99 178 99 96 100 18"
        stroke="#398F62"
        strokeOpacity="0.65"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Broad Ribbed Tropical Taro / Philodendron Leaf + Sword Grass Cluster for bottom corners.
 */
function BroadTropicalClusterSvg({
  idPrefix,
  className,
  style,
}: {
  idPrefix: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const leafGrad = `${idPrefix}-broad-leaf`;

  return (
    <svg
      viewBox="0 0 280 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={style}
      className={className}
    >
      <defs>
        <linearGradient id={leafGrad} x1="20" y1="30" x2="220" y2="270" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2B724D" />
          <stop offset="55%" stopColor="#194931" />
          <stop offset="100%" stopColor="#0C271A" />
        </linearGradient>
      </defs>

      {/* Tall Botanical Grass Blades Behind */}
      <path d="M116 280C128 214 156 154 196 108C170 162 150 220 140 280H116Z" fill="#17442E" fillOpacity="0.75" />
      <path d="M148 280C168 228 202 182 246 148C214 192 188 236 172 280H148Z" fill="#1E563A" fillOpacity="0.68" />
      <path d="M84 280C86 208 104 138 134 84C118 144 108 212 106 280H84Z" fill="#153E29" fillOpacity="0.72" />

      {/* Main Broad Ribbed Tropical Leaf */}
      <path
        d="M14 36C74 40 128 74 154 128C178 178 172 234 142 276H24C-4 226 -8 158 4 96C8 74 10 54 14 36Z"
        fill={`url(#${leafGrad})`}
        stroke="#4ADE80"
        strokeOpacity="0.18"
        strokeWidth="1.3"
      />
      {/* Leaf Ribs */}
      <path
        d="M16 42C58 116 94 194 118 276"
        stroke="#399163"
        strokeOpacity="0.55"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M44 92C78 96 108 108 132 126M66 138C98 142 126 154 148 172M86 186C114 190 138 200 156 216M44 92C24 112 10 136 2 162M66 138C44 160 28 186 18 214"
        stroke="#081710"
        strokeOpacity="0.46"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Small Emerald Leaf Particle that gently drifts & rotates through the air.
 */
function FloatingLeafParticleSvg({
  idSuffix,
  className,
}: {
  idSuffix: string;
  className?: string;
}) {
  const gradId = `drift-leaf-grad-${idSuffix}`;
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id={gradId} x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#86EFAC" />
          <stop offset="50%" stopColor="#34D399" />
          <stop offset="100%" stopColor="#15803D" />
        </linearGradient>
      </defs>
      <path
        d="M27 5C17 5 9.5 9.5 6.5 17C5.4 19.8 5.2 23 5.6 26C8.6 26.4 11.8 26.2 14.6 25C22.1 22 26.8 14.6 27 5Z"
        fill={`url(#${gradId})`}
        fillOpacity="0.82"
      />
      <path
        d="M4.5 27.5C9.5 22.2 15.5 16.8 23.2 11.2"
        stroke="#DCFCE7"
        strokeOpacity="0.55"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

const FLOATING_LEAVES: Array<{
  id: string;
  left: string;
  sizeClass: string;
  animClass: string;
  delay: string;
  duration: string;
  opacityClass?: string;
}> = [
  {
    id: "fl-1",
    left: "5%",
    sizeClass: "h-5 w-5 sm:h-6 sm:w-6",
    animClass: "animate-leaf-drift-a",
    delay: "-1.5s",
    duration: "14.5s",
    opacityClass: "opacity-65",
  },
  {
    id: "fl-2",
    left: "16%",
    sizeClass: "h-4 w-4 sm:h-5 sm:w-5",
    animClass: "animate-leaf-drift-b",
    delay: "-7.2s",
    duration: "17.5s",
    opacityClass: "opacity-85",
  },
  {
    id: "fl-3",
    left: "29%",
    sizeClass: "h-4 w-4 sm:h-5 sm:w-5",
    animClass: "animate-leaf-drift-a",
    delay: "-4.5s",
    duration: "16s",
    opacityClass: "opacity-55",
  },
  {
    id: "fl-4",
    left: "44%",
    sizeClass: "h-3.5 w-3.5 sm:h-4 sm:w-4",
    animClass: "animate-leaf-drift-b",
    delay: "-11.2s",
    duration: "19s",
    opacityClass: "opacity-80",
  },
  {
    id: "fl-5",
    left: "58%",
    sizeClass: "h-4 w-4 sm:h-5 sm:w-5",
    animClass: "animate-leaf-drift-a",
    delay: "-8.4s",
    duration: "15.5s",
    opacityClass: "opacity-85",
  },
  {
    id: "fl-6",
    left: "72%",
    sizeClass: "h-5 w-5 sm:h-6 sm:w-6",
    animClass: "animate-leaf-drift-b",
    delay: "-2.8s",
    duration: "15s",
    opacityClass: "opacity-60",
  },
  {
    id: "fl-7",
    left: "84%",
    sizeClass: "h-4 w-4 sm:h-5 sm:w-5",
    animClass: "animate-leaf-drift-a",
    delay: "-12.6s",
    duration: "17s",
    opacityClass: "opacity-80",
  },
  {
    id: "fl-8",
    left: "93%",
    sizeClass: "h-4 w-4 sm:h-5 sm:w-5",
    animClass: "animate-leaf-drift-b",
    delay: "-5.8s",
    duration: "16.5s",
    opacityClass: "opacity-70",
  },
];

/**
 * Global Biophilic Jungle Canopy Frame & Drifting Breeze Leaves.
 * Mounted once in `(public)/layout.tsx`, bringing living tropical foliage to ALL features.
 */
export function BotanicalBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* TOP-LEFT CLUSTER: Multi-Pinna Fern Fronds + Veined Split-Leaf Monstera */}
      <div className="absolute -left-12 -top-6 h-56 w-56 rotate-[128deg] opacity-40 sm:h-72 sm:w-72 sm:opacity-55">
        <MultiPinnaFernSvg
          idPrefix="bg-tl-fern-a"
          style={{ animationDelay: "-1.1s" }}
          className="animate-leaf-sway-slow h-full w-full"
        />
      </div>
      <div className="absolute left-12 -top-14 hidden h-56 w-56 rotate-[108deg] opacity-45 sm:block lg:h-64 lg:w-64">
        <MultiPinnaFernSvg
          idPrefix="bg-tl-fern-b"
          style={{ animationDelay: "-3.4s" }}
          className="animate-leaf-sway h-full w-full"
        />
      </div>
      <div className="absolute -left-20 top-6 h-56 w-56 rotate-[38deg] opacity-45 sm:-left-16 sm:h-76 sm:w-76 sm:opacity-60">
        <TropicalMonsteraSvg
          idPrefix="bg-tl-monstera"
          style={{ animationDelay: "-0.4s" }}
          className="animate-leaf-sway h-full w-full"
        />
      </div>

      {/* MID-LEFT FROND: Subtle Fern Peeking Inward */}
      <div className="absolute -left-24 top-[42%] hidden h-60 w-60 rotate-[68deg] opacity-35 md:block">
        <MultiPinnaFernSvg
          idPrefix="bg-ml-fern"
          style={{ animationDelay: "-4.8s" }}
          className="animate-leaf-sway-slow h-full w-full"
        />
      </div>

      {/* TOP-RIGHT CLUSTER: Upper Fern Frond + Large Angled Monstera + Lower Fern */}
      <div className="absolute right-10 -top-14 hidden h-56 w-56 -rotate-[112deg] opacity-45 sm:block lg:h-64 lg:w-64">
        <MultiPinnaFernSvg
          idPrefix="bg-tr-fern-a"
          style={{ animationDelay: "-2.7s" }}
          className="animate-leaf-sway-slow h-full w-full"
        />
      </div>
      <div className="absolute -right-20 top-6 h-60 w-60 -rotate-[36deg] opacity-45 sm:-right-14 sm:h-80 sm:w-80 sm:opacity-60">
        <TropicalMonsteraSvg
          idPrefix="bg-tr-monstera"
          style={{ animationDelay: "-2.1s" }}
          className="animate-leaf-sway h-full w-full"
        />
      </div>
      <div className="absolute -right-20 top-56 hidden h-60 w-60 -rotate-[66deg] opacity-40 md:block">
        <MultiPinnaFernSvg
          idPrefix="bg-mr-fern"
          style={{ animationDelay: "-5.2s" }}
          className="animate-leaf-sway-slow h-full w-full"
        />
      </div>

      {/* BOTTOM-LEFT CLUSTER: Broad Ribbed Tropical Leaf + Sword Grass + Fern */}
      <div className="absolute -bottom-10 left-12 hidden h-56 w-56 rotate-[28deg] opacity-40 sm:block">
        <MultiPinnaFernSvg
          idPrefix="bg-bl-fern"
          style={{ animationDelay: "-3.9s" }}
          className="animate-leaf-sway-slow h-full w-full"
        />
      </div>
      <div className="absolute -bottom-12 -left-12 h-60 w-60 opacity-45 sm:-bottom-10 sm:-left-8 sm:h-80 sm:w-80 sm:opacity-60">
        <BroadTropicalClusterSvg
          idPrefix="bg-bl-broad"
          style={{ animationDelay: "-1.6s" }}
          className="animate-leaf-sway h-full w-full"
        />
      </div>

      {/* BOTTOM-RIGHT CLUSTER: Multi-Pinna Fern + Monstera & Broad Leaves */}
      <div className="absolute -bottom-8 right-10 hidden h-56 w-56 -rotate-[30deg] opacity-42 sm:block">
        <MultiPinnaFernSvg
          idPrefix="bg-br-fern"
          style={{ animationDelay: "-0.9s" }}
          className="animate-leaf-sway h-full w-full"
        />
      </div>
      <div className="absolute -bottom-14 -right-14 h-60 w-60 -scale-x-100 opacity-45 sm:-bottom-10 sm:-right-8 sm:h-76 sm:w-76 sm:opacity-58">
        <BroadTropicalClusterSvg
          idPrefix="bg-br-broad"
          style={{ animationDelay: "-4.1s" }}
          className="animate-leaf-sway-slow h-full w-full"
        />
      </div>

      {/* Soft Center Vignette so Cards & Typography Always Remain Crisp */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_66%_74%_at_50%_50%,rgba(8,23,16,0.52)_0%,rgba(8,23,16,0.12)_68%,transparent_100%)]" />
    </div>
  );
}

/**
 * Background Drifting Forest Leaves Overlay (`z-0`, `pointer-events-none`)
 * so small green leaves gently glide behind text & cards without obstructing typography.
 */
export function FloatingForestLeaves() {
  return (
    <div
      aria-hidden="true"
      className="z-0 pointer-events-none fixed inset-0 overflow-hidden select-none [contain:strict]"
    >
      {FLOATING_LEAVES.map((leaf) => (
        <div
          key={leaf.id}
          style={{
            left: leaf.left,
            animationDelay: leaf.delay,
            animationDuration: leaf.duration,
          }}
          className={cn(
            "absolute top-0 transform-gpu",
            leaf.animClass,
            leaf.opacityClass
          )}
        >
          <FloatingLeafParticleSvg
            idSuffix={leaf.id}
            className={leaf.sizeClass}
          />
        </div>
      ))}
    </div>
  );
}

/**
 * Swaying multi-pinna fern & veined monstera accents for individual section corners
 * across Hero, My Projects, Experience, About, Project Detail, and Contact.
 */
export function SectionLeafAccents({
  variant = "monstera-fern",
  className,
}: {
  variant?: "hero" | "monstera-fern" | "fern-monstera" | "contact";
  className?: string;
}) {
  const uid = `sec-${variant}`;
  return (
    <div
      aria-hidden="true"
      className={cn(
        "z-0 pointer-events-none absolute inset-0 overflow-hidden select-none",
        className
      )}
    >
      {/* Corner A: Veined Monstera Silhouette */}
      <div
        className={cn(
          "absolute h-48 w-48 opacity-30 sm:h-64 sm:w-64 sm:opacity-40",
          variant === "fern-monstera"
            ? "-left-14 top-4 rotate-[32deg]"
            : "-right-14 top-4 -rotate-[32deg]"
        )}
      >
        <TropicalMonsteraSvg
          idPrefix={`${uid}-m`}
          style={{
            animationDelay:
              variant === "hero"
                ? "-0.8s"
                : variant === "contact"
                  ? "-3.1s"
                  : "-1.9s",
          }}
          className="animate-leaf-sway h-full w-full"
        />
      </div>

      {/* Corner B: Multi-Pinna Fern Frond */}
      <div
        className={cn(
          "absolute h-44 w-44 opacity-30 sm:h-60 sm:w-60 sm:opacity-42",
          variant === "fern-monstera"
            ? "-bottom-10 -right-10 -rotate-[38deg]"
            : "-bottom-10 -left-10 rotate-[38deg]"
        )}
      >
        <MultiPinnaFernSvg
          idPrefix={`${uid}-f`}
          style={{
            animationDelay:
              variant === "hero"
                ? "-3.6s"
                : variant === "contact"
                  ? "-1.2s"
                  : "-4.7s",
          }}
          className="animate-leaf-sway-slow h-full w-full"
        />
      </div>
    </div>
  );
}

/**
 * Multi-Pinna Fern Fronds tucked behind the Hero RB Monogram (left & right diagonal fronds).
 */
export function MonogramFernBackdrop({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none select-none",
        className
      )}
    >
      {/* Left Diagonal Multi-Pinna Fern */}
      <div className="absolute bottom-8 -left-6 h-56 w-44 -rotate-[34deg] opacity-55 lg:h-64 lg:w-52">
        <MultiPinnaFernSvg
          idPrefix="hero-mono-fern-l"
          style={{ animationDelay: "-1.4s" }}
          className="animate-leaf-sway h-full w-full"
        />
      </div>
      {/* Right Diagonal Multi-Pinna Fern */}
      <div className="absolute bottom-8 -right-6 h-56 w-44 rotate-[34deg] opacity-55 lg:h-64 lg:w-52">
        <MultiPinnaFernSvg
          idPrefix="hero-mono-fern-r"
          style={{ animationDelay: "-3.8s" }}
          className="animate-leaf-sway-slow h-full w-full"
        />
      </div>
    </div>
  );
}

/**
 * Botanical Fern & Monstera Fronds tucked directly behind the Contact / Quick Inquiry form card
 * (matching the lush foliage peeking from behind the form edges in the reference video).
 */
export function FormBotanicalBackplate({ idPrefix = "form-foliage" }: { idPrefix?: string }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -inset-6 z-0 overflow-visible select-none"
    >
      {/* Top-Left Fern Peeking Behind Form */}
      <div className="absolute -left-7 top-4 h-44 w-36 -rotate-[38deg] opacity-55 sm:-left-10 sm:h-52 sm:w-44">
        <MultiPinnaFernSvg
          idPrefix={`${idPrefix}-tl`}
          style={{ animationDelay: "-1.2s" }}
          className="animate-leaf-sway h-full w-full"
        />
      </div>
      {/* Bottom-Left Fern Cluster Peeking Behind Form */}
      <div className="absolute -bottom-6 -left-8 h-44 w-40 -rotate-[24deg] opacity-60 sm:-left-11 sm:h-52 sm:w-44">
        <MultiPinnaFernSvg
          idPrefix={`${idPrefix}-bl`}
          style={{ animationDelay: "-3.5s" }}
          className="animate-leaf-sway-slow h-full w-full"
        />
      </div>
      {/* Right Fern & Monstera Peeking Behind Form */}
      <div className="absolute -right-6 top-16 h-44 w-36 rotate-[36deg] opacity-50 sm:-right-9 sm:h-48 sm:w-40">
        <MultiPinnaFernSvg
          idPrefix={`${idPrefix}-tr`}
          style={{ animationDelay: "-2.4s" }}
          className="animate-leaf-sway-slow h-full w-full"
        />
      </div>
      <div className="absolute -bottom-7 -right-6 h-36 w-36 rotate-[26deg] opacity-50 sm:h-44 sm:w-44">
        <TropicalMonsteraSvg
          idPrefix={`${idPrefix}-br`}
          style={{ animationDelay: "-0.7s" }}
          className="animate-leaf-sway h-full w-full"
        />
      </div>
    </div>
  );
}

export function LeafSproutIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-3.5 w-3.5", className)}
    >
      <path
        d="M16.8 3.2C11.4 3.2 7.1 5.6 5.2 9.8C4.4 11.6 4.2 13.7 4.4 15.6C6.3 15.8 8.4 15.6 10.2 14.8C14.4 12.9 16.8 8.6 16.8 3.2Z"
        fill="currentColor"
        fillOpacity="0.28"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M3.2 16.8C5.8 14.2 8.8 11.4 12.6 8.6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
