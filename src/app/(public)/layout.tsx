import { Footer } from "@/components/layout/Footer";
import { NavShell } from "@/components/layout/NavShell";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import { LanguageProvider } from "@/components/providers/LanguageProvider";
import {
  BotanicalBackdrop,
  FloatingForestLeaves,
} from "@/components/ui/BotanicalDecor";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <LanguageProvider>
      <SmoothScrollProvider>
        <div className="moss-ambient-bg relative flex min-h-screen flex-col text-[#F4FBF7]">
          <BotanicalBackdrop />
          <NavShell />
          <main className="relative z-10 flex-1">{children}</main>
          <div className="relative z-10">
            <Footer />
          </div>
          <FloatingForestLeaves />
        </div>
      </SmoothScrollProvider>
    </LanguageProvider>
  );
}
