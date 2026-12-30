import type { Project } from "@/types/database";

/**
 * Rich Biophilic dark-emerald UI mockup thumbnails for projects when `thumbnail_url` is null,
 * matching the visual mockup cards in the Biophilic Nature design specification.
 */
export function ProjectMockupPreview({ project }: { project: Project }) {
  const slug = project.slug.toLowerCase();

  if (slug.includes("kafe-kita")) {
    return (
      <div className="relative flex h-full w-full items-end justify-center overflow-hidden bg-gradient-to-br from-[#133827] via-[#0D271B] to-[#081911] px-4 pt-5">
        {/* Desktop POS & KDS Split View */}
        <div className="relative z-10 h-[86%] w-[88%] rounded-t-xl border-x border-t border-emerald-400/30 bg-[#07160F] p-2.5 shadow-2xl">
          <div className="flex items-center justify-between border-b border-emerald-500/15 pb-1.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#4ADE80]" />
              <span className="font-mono text-[8px] font-bold text-[#ECFDF5]">
                Kafe Kita · POS &amp; KDS FIFO
              </span>
            </div>
            <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 font-mono text-[7px] text-[#4ADE80]">
              Rust + React
            </span>
          </div>

          <div className="mt-2 grid grid-cols-2 gap-1.5">
            <div className="rounded-lg border border-emerald-500/20 bg-[#0C2419] p-1.5">
              <div className="flex items-center justify-between text-[6px]">
                <span className="font-mono font-bold text-[#4ADE80]">
                  MEJA #T05 · A-012
                </span>
                <span className="rounded bg-emerald-500/20 px-1 text-[#4ADE80]">
                  DIMASAK
                </span>
              </div>
              <p className="mt-1 text-[6.5px] text-[#ECFDF5]">
                2x Es Kopi Susu Gula Aren
              </p>
              <p className="text-[6px] text-[#A7C4B5]">1x Croissant · Less ice</p>
            </div>
            <div className="rounded-lg border border-emerald-500/20 bg-[#0C2419] p-1.5">
              <div className="flex items-center justify-between text-[6px]">
                <span className="font-mono font-bold text-amber-300">
                  MEJA #T02 · A-013
                </span>
                <span className="rounded bg-amber-400/20 px-1 text-amber-300">
                  BARU
                </span>
              </div>
              <p className="mt-1 text-[6.5px] text-[#ECFDF5]">
                1x Matcha Latte Oat
              </p>
              <p className="text-[6px] text-[#A7C4B5]">QRIS Verified · WIB</p>
            </div>
          </div>

          <div className="mt-2 flex items-center justify-between rounded bg-[#0C2419]/80 px-2 py-1 font-mono text-[6.5px]">
            <span className="text-[#A7C4B5]">Pay-First · Wake Lock KDS</span>
            <span className="text-[#4ADE80]">Live Sync</span>
          </div>
        </div>

        {/* Overlapping Mobile QR Self-Order Card */}
        <div className="absolute bottom-0 right-3.5 z-20 flex h-[64%] w-[78px] flex-col justify-between rounded-t-xl border-x-2 border-t-2 border-emerald-400/40 bg-[#0A1E15] p-2 shadow-2xl">
          <div>
            <p className="text-[6.5px] font-bold text-[#4ADE80]">QR Order</p>
            <p className="mt-0.5 font-mono text-[10px] font-extrabold text-white">
              A-012
            </p>
            <p className="text-[5.5px] text-[#A7C4B5]">Bayar dalam 14:20</p>
          </div>
          <span className="rounded bg-[#10B981] py-0.5 text-center text-[6px] font-bold text-[#05180F]">
            Self-Order
          </span>
        </div>

        <span className="absolute bottom-2.5 left-3 z-20 rounded-md border border-emerald-400/25 bg-[#081710]/85 px-2.5 py-0.5 text-[10px] font-semibold text-[#ECFDF5] backdrop-blur-md">
          Kafe Kita POS
        </span>
      </div>
    );
  }

  if (slug.includes("finchat")) {
    return (
      <div className="relative flex h-full w-full items-end justify-center gap-3 overflow-hidden bg-gradient-to-br from-[#133827] via-[#0E2A1D] to-[#081911] px-4 pt-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 left-1/2 h-32 w-44 -translate-x-1/2 rounded-full bg-emerald-400/15 blur-2xl"
        />

        {/* Left Phone: Finance Balance & Trend */}
        <div className="relative z-10 flex h-[88%] w-[108px] flex-col rounded-t-2xl border-x-2 border-t-2 border-emerald-300/25 bg-[#07150F] p-2.5 shadow-2xl">
          <div className="mx-auto mb-2 h-1 w-8 rounded-full bg-white/20" />
          <p className="text-[8px] font-medium text-[#6B8F7E]">Total Balance</p>
          <p className="mt-0.5 font-mono text-xs font-bold text-[#ECFDF5]">
            Rp 8.59M
          </p>
          <span className="mt-0.5 inline-block w-fit rounded bg-emerald-500/20 px-1 py-0.2 text-[7px] font-semibold text-[#4ADE80]">
            +14.2% Cashflow
          </span>
          {/* Mini Sparkline */}
          <svg
            viewBox="0 0 90 36"
            className="mt-2 h-8 w-full"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M2 28C14 26 18 18 28 20C38 22 44 10 56 12C68 14 74 4 88 6"
              stroke="#4ADE80"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M2 28C14 26 18 18 28 20C38 22 44 10 56 12C68 14 74 4 88 6V35H2V28Z"
              fill="url(#finchatFill)"
            />
            <defs>
              <linearGradient id="finchatFill" x1="0" y1="4" x2="0" y2="35" gradientUnits="userSpaceOnUse">
                <stop stopColor="#22C55E" stopOpacity="0.35" />
                <stop offset="1" stopColor="#22C55E" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
          <div className="mt-auto space-y-1">
            <div className="flex items-center justify-between rounded bg-emerald-950/80 px-1.5 py-1 text-[7px]">
              <span className="text-[#A7C4B5]">BCA Wallet</span>
              <span className="font-mono text-[#4ADE80]">62%</span>
            </div>
            <div className="flex items-center justify-between rounded bg-emerald-950/80 px-1.5 py-1 text-[7px]">
              <span className="text-[#A7C4B5]">FinChat NLP</span>
              <span className="font-mono text-emerald-300">Ready</span>
            </div>
          </div>
        </div>

        {/* Right Phone: Receipt OCR Scanner */}
        <div className="relative z-10 flex h-[84%] w-[104px] flex-col rounded-t-2xl border-x-2 border-t-2 border-emerald-300/25 bg-[#0A1D14] p-2.5 shadow-2xl">
          <div className="mx-auto mb-1.5 h-1 w-8 rounded-full bg-white/20" />
          <div className="flex items-center justify-between text-[7px] text-[#4ADE80]">
            <span>ONNX OCR</span>
            <span>0.6s</span>
          </div>
          {/* Receipt inside green OCR viewfinder */}
          <div className="relative mt-1.5 flex flex-1 flex-col justify-between rounded-lg border border-dashed border-[#4ADE80]/60 bg-[#ECFDF5] p-2 text-[#081710]">
            <div>
              <div className="h-1.5 w-10 rounded bg-emerald-900/40" />
              <div className="mt-1.5 space-y-1">
                <div className="flex justify-between text-[6px] font-mono">
                  <span>Kopi Susu</span>
                  <span>24.000</span>
                </div>
                <div className="flex justify-between text-[6px] font-mono">
                  <span>Roti Bakar</span>
                  <span>18.500</span>
                </div>
              </div>
            </div>
            <div className="border-t border-emerald-900/25 pt-1 flex justify-between font-mono text-[7px] font-bold text-emerald-800">
              <span>TOTAL</span>
              <span>42.500</span>
            </div>
          </div>
        </div>

        <span className="absolute bottom-2.5 left-3 z-20 rounded-md border border-emerald-400/25 bg-[#081710]/85 px-2.5 py-0.5 text-[10px] font-semibold text-[#ECFDF5] backdrop-blur-md">
          FinChat
        </span>
      </div>
    );
  }

  if (slug.includes("absensi")) {
    return (
      <div className="relative flex h-full w-full items-end justify-center overflow-hidden bg-gradient-to-br from-[#133827] via-[#0D271B] to-[#081911] px-5 pt-5">
        {/* Tablet Attendance Dashboard */}
        <div className="relative z-10 h-[86%] w-[86%] rounded-t-xl border-x-2 border-t-2 border-emerald-300/25 bg-[#F4FBF7] p-2.5 text-[#081710] shadow-2xl">
          <div className="flex items-center justify-between border-b border-emerald-900/10 pb-1.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#10B981]" />
              <span className="text-[8px] font-bold text-[#081710]">
                SMK Attendance · RBAC
              </span>
            </div>
            <span className="rounded bg-emerald-100 px-1.5 py-0.5 font-mono text-[7px] font-semibold text-emerald-800">
              GPS Verified
            </span>
          </div>

          <div className="mt-2 grid grid-cols-3 gap-1.5">
            <div className="rounded bg-emerald-50 p-1.5">
              <p className="text-[6px] text-emerald-700">Present</p>
              <p className="font-mono text-[10px] font-extrabold text-emerald-950">
                96.4%
              </p>
            </div>
            <div className="rounded bg-emerald-50 p-1.5">
              <p className="text-[6px] text-emerald-700">Roles</p>
              <p className="font-mono text-[10px] font-extrabold text-emerald-950">
                6 Roles
              </p>
            </div>
            <div className="rounded bg-emerald-50 p-1.5">
              <p className="text-[6px] text-emerald-700">Radius</p>
              <p className="font-mono text-[10px] font-extrabold text-emerald-700">
                &lt; 80m
              </p>
            </div>
          </div>

          <div className="mt-2 space-y-1">
            {["XII TKJ 1 · 34/35 Hadir", "XI RPL 2 · 36/36 Hadir", "X TKJ 3 · 33/34 Hadir"].map(
              (row) => (
                <div
                  key={row}
                  className="flex items-center justify-between rounded bg-slate-100 px-2 py-1 text-[7px]"
                >
                  <span className="font-medium text-slate-800">{row}</span>
                  <span className="rounded-full bg-emerald-500/20 px-1.5 text-[6px] font-bold text-emerald-800">
                    Active
                  </span>
                </div>
              )
            )}
          </div>
        </div>

        {/* Overlapping Mobile QR Pass */}
        <div className="absolute bottom-0 right-4 z-20 flex h-[68%] w-[82px] flex-col items-center rounded-t-xl border-x-2 border-t-2 border-emerald-400/40 bg-[#081710] p-2 text-center shadow-2xl">
          <span className="text-[7px] font-semibold text-[#4ADE80]">
            QR Check-In
          </span>
          {/* Vector QR matrix */}
          <div className="mt-1.5 grid h-12 w-12 grid-cols-4 gap-0.5 rounded bg-white p-1">
            <span className="bg-[#081710]" />
            <span className="bg-[#081710]" />
            <span className="bg-emerald-600" />
            <span className="bg-[#081710]" />
            <span className="bg-[#081710]" />
            <span className="bg-white" />
            <span className="bg-[#081710]" />
            <span className="bg-white" />
            <span className="bg-emerald-600" />
            <span className="bg-[#081710]" />
            <span className="bg-white" />
            <span className="bg-[#081710]" />
            <span className="bg-[#081710]" />
            <span className="bg-white" />
            <span className="bg-[#081710]" />
            <span className="bg-[#081710]" />
          </div>
          <span className="mt-1 font-mono text-[6px] text-[#A7C4B5]">
            GPS OK · 12m
          </span>
        </div>

        <span className="absolute bottom-2.5 left-3 z-20 rounded-md border border-emerald-400/25 bg-[#081710]/85 px-2.5 py-0.5 text-[10px] font-semibold text-[#ECFDF5] backdrop-blur-md">
          Attendance System
        </span>
      </div>
    );
  }

  if (slug.includes("rsa")) {
    return (
      <div className="relative flex h-full w-full items-end justify-center overflow-hidden bg-gradient-to-br from-[#123524] via-[#0B2318] to-[#07150E] px-4 pt-5">
        <div className="relative z-10 h-[86%] w-[92%] rounded-t-xl border-x border-t border-emerald-400/30 bg-[#07160F] p-3 shadow-2xl">
          {/* Window Controls */}
          <div className="flex items-center justify-between border-b border-emerald-500/15 pb-2">
            <div className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
              <span className="h-2 w-2 rounded-full bg-emerald-500/40" />
              <span className="h-2 w-2 rounded-full bg-emerald-500/20" />
              <span className="ml-1.5 font-mono text-[8px] font-semibold text-[#ECFDF5]">
                RSA Protector · RSAPDF02
              </span>
            </div>
            <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 font-mono text-[7px] text-[#4ADE80]">
              AES-256-GCM
            </span>
          </div>

          <div className="mt-2.5 grid grid-cols-2 gap-2">
            <div className="rounded-lg border border-dashed border-emerald-400/40 bg-[#0C2419]/80 p-2 text-center">
              <p className="font-mono text-[7px] font-semibold text-[#4ADE80]">
                Encrypt PDF
              </p>
              <p className="mt-1 text-[7px] text-[#A7C4B5]">
                contract.pdf → .rsapdf
              </p>
              <span className="mt-1.5 inline-block rounded-full bg-[#10B981] px-2 py-0.5 text-[6px] font-bold text-[#05180F]">
                Verified Tag
              </span>
            </div>

            <div className="space-y-1.5">
              <div className="rounded-lg border border-emerald-500/20 bg-[#0C2419]/70 p-1.5">
                <p className="font-mono text-[7px] text-[#4ADE80]">
                  RSA-3072 OAEP
                </p>
                <p className="text-[6px] text-[#A7C4B5]">
                  SHA-256 Key Wrapping
                </p>
              </div>
              <div className="rounded-lg border border-emerald-500/20 bg-[#0C2419]/70 p-1.5">
                <p className="font-mono text-[7px] text-emerald-300">
                  PKCS#8 Keypair
                </p>
                <p className="text-[6px] text-[#A7C4B5]">
                  Tamper-proof GCM AAD
                </p>
              </div>
            </div>
          </div>
        </div>

        <span className="absolute bottom-2.5 left-3 z-20 rounded-md border border-emerald-400/25 bg-[#081710]/85 px-2.5 py-0.5 text-[10px] font-semibold text-[#ECFDF5] backdrop-blur-md">
          RSA Protector
        </span>
      </div>
    );
  }

  if (slug.includes("dompetkuu")) {
    return (
      <div className="relative flex h-full w-full items-end justify-center overflow-hidden bg-gradient-to-br from-[#133827] via-[#0D271B] to-[#081911] px-4 pt-5">
        <div className="relative z-10 h-[86%] w-[92%] rounded-t-xl border-x border-t border-emerald-400/30 bg-[#07160F] p-3 shadow-2xl">
          <div className="flex items-center justify-between border-b border-emerald-500/15 pb-2">
            <span className="font-mono text-[8px] font-bold text-[#ECFDF5]">
              DompetKuu · Multi-Panel Filament
            </span>
            <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 font-mono text-[7px] text-[#4ADE80]">
              Admin · Parent · Child
            </span>
          </div>
          <div className="mt-2.5 grid grid-cols-3 gap-1.5">
            <div className="rounded-lg border border-emerald-500/20 bg-[#0C2419] p-2">
              <p className="text-[6px] text-[#A7C4B5]">Family Budget</p>
              <p className="mt-0.5 font-mono text-[9px] font-bold text-[#4ADE80]">
                82% Safe
              </p>
            </div>
            <div className="rounded-lg border border-emerald-500/20 bg-[#0C2419] p-2">
              <p className="text-[6px] text-[#A7C4B5]">Approvals</p>
              <p className="mt-0.5 font-mono text-[9px] font-bold text-[#ECFDF5]">
                3 Queue
              </p>
            </div>
            <div className="rounded-lg border border-emerald-500/20 bg-[#0C2419] p-2">
              <p className="text-[6px] text-[#A7C4B5]">Audit Log</p>
              <p className="mt-0.5 font-mono text-[9px] font-bold text-emerald-300">
                Active
              </p>
            </div>
          </div>
        </div>
        <span className="absolute bottom-2.5 left-3 z-20 rounded-md border border-emerald-400/25 bg-[#081710]/85 px-2.5 py-0.5 text-[10px] font-semibold text-[#ECFDF5] backdrop-blur-md">
          DompetKuu
        </span>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full items-end justify-center overflow-hidden bg-gradient-to-br from-[#133827] via-[#0D271B] to-[#081911] px-4 pt-5">
      <div className="relative z-10 h-[86%] w-[92%] rounded-t-xl border-x border-t border-emerald-400/30 bg-[#07160F] p-3 shadow-2xl">
        <div className="flex items-center justify-between border-b border-emerald-500/15 pb-2">
          <span className="font-mono text-[8px] font-bold text-[#ECFDF5]">
            {project.title.split("—")[0]?.trim() || "System Architecture"}
          </span>
          <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 font-mono text-[7px] text-[#4ADE80]">
            {project.tech_stack[0] || "App"}
          </span>
        </div>
        <div className="mt-3 space-y-1.5">
          <div className="flex items-center justify-between rounded bg-[#0C2419] px-2 py-1.5 font-mono text-[7px]">
            <span className="text-[#A7C4B5]">Catalog &amp; Real-Time Stock</span>
            <span className="text-[#4ADE80]">Synced</span>
          </div>
          <div className="flex items-center justify-between rounded bg-[#0C2419] px-2 py-1.5 font-mono text-[7px]">
            <span className="text-[#A7C4B5]">Cart &amp; Receipt Engine</span>
            <span className="text-emerald-300">Ready</span>
          </div>
        </div>
      </div>
      <span className="absolute bottom-2.5 left-3 z-20 rounded-md border border-emerald-400/25 bg-[#081710]/85 px-2.5 py-0.5 text-[10px] font-semibold text-[#ECFDF5] backdrop-blur-md">
        {project.tech_stack.slice(0, 2).join(" · ") || "Software Build"}
      </span>
    </div>
  );
}
