import { cn } from "@/lib/utils";

/**
 * Ambient tropical leaf & fern silhouettes for the Biophilic Deep Forest theme.
 * Pure decorative inline SVGs — lightweight, zero network cost, pointer-events-none.
 */
export function BotanicalBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Top-Left Tropical Fern & Palm Frond Silhouette */}
      <svg
        viewBox="0 0 340 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute -left-16 top-14 h-72 w-72 text-[#22C55E]/[0.07] sm:h-96 sm:w-96"
      >
        <path
          d="M-20 40C60 52 140 96 208 176"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M28 52C52 18 86 6 116 12C88 34 62 52 28 52Z"
          fill="currentColor"
        />
        <path
          d="M64 74C96 36 138 24 174 32C140 58 104 76 64 74Z"
          fill="currentColor"
        />
        <path
          d="M104 102C142 66 184 56 220 66C184 92 146 106 104 102Z"
          fill="currentColor"
        />
        <path
          d="M142 134C178 106 216 98 250 108C216 130 180 140 142 134Z"
          fill="currentColor"
        />
        <path
          d="M14 68C10 108 24 146 52 174C54 136 42 98 14 68Z"
          fill="currentColor"
        />
        <path
          d="M52 92C50 136 66 178 96 206C98 164 82 122 52 92Z"
          fill="currentColor"
        />
        <path
          d="M94 122C96 164 114 202 144 228C144 188 126 150 94 122Z"
          fill="currentColor"
        />
      </svg>

      {/* Top-Right Monstera Leaf Silhouette */}
      <svg
        viewBox="0 0 360 380"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute -right-20 top-24 h-80 w-80 text-[#22C55E]/[0.075] sm:h-[420px] sm:w-[420px]"
      >
        <path
          d="M320 40C254 22 184 44 144 98C174 96 206 108 220 124C194 116 162 118 130 136C116 164 114 198 124 228C154 212 188 210 212 220C184 222 152 234 134 258C152 292 188 316 232 322C242 292 264 268 290 258C272 280 258 304 254 326C304 324 348 286 364 228C336 226 308 214 292 198C316 204 344 204 368 192C378 132 360 68 320 40Z"
          fill="currentColor"
        />
        <path
          d="M336 28C276 126 226 224 186 346"
          stroke="#081710"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>

      {/* Bottom-Left Monstera & Fern Cluster */}
      <svg
        viewBox="0 0 360 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute -bottom-20 -left-16 h-72 w-72 text-[#10B981]/[0.065] sm:h-96 sm:w-96"
      >
        <path
          d="M36 320C102 338 172 316 212 262C182 264 150 252 136 236C162 244 194 242 226 224C240 196 242 162 232 132C202 148 168 150 144 140C172 138 204 126 222 102C204 68 168 44 124 38C114 68 92 92 66 102C84 80 98 56 102 34C52 36 8 74 -8 132C20 134 48 146 64 162C40 156 12 156 -12 168C-22 228 -4 292 36 320Z"
          fill="currentColor"
        />
      </svg>

      {/* Bottom-Right Tropical Fronds */}
      <svg
        viewBox="0 0 320 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute -bottom-14 -right-12 h-72 w-72 text-[#22C55E]/[0.065] sm:h-88 sm:w-88"
      >
        <path
          d="M320 290C246 258 174 202 118 122"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M276 262C256 294 222 308 190 304C216 280 244 264 276 262Z"
          fill="currentColor"
        />
        <path
          d="M240 236C212 272 172 288 136 282C168 256 202 238 240 236Z"
          fill="currentColor"
        />
        <path
          d="M202 206C170 242 130 254 96 248C128 222 164 208 202 206Z"
          fill="currentColor"
        />
        <path
          d="M284 242C290 202 278 164 252 136C248 174 260 212 284 242Z"
          fill="currentColor"
        />
        <path
          d="M246 214C250 172 236 132 208 104C204 144 218 184 246 214Z"
          fill="currentColor"
        />
      </svg>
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
