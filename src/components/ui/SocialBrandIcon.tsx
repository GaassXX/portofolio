import { cn } from "@/lib/utils";

export type SocialBrand =
  | "github"
  | "linkedin"
  | "instagram"
  | "whatsapp"
  | "telegram";

const BRAND_META: Record<
  SocialBrand,
  { src: string; label: string; invert?: boolean }
> = {
  github: {
    src: "https://cdn.simpleicons.org/github/ffffff",
    label: "GitHub",
  },
  linkedin: {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linkedin/linkedin-plain.svg",
    label: "LinkedIn",
    invert: true,
  },
  instagram: {
    src: "https://cdn.simpleicons.org/instagram/ffffff",
    label: "Instagram",
  },
  whatsapp: {
    src: "https://cdn.simpleicons.org/whatsapp/ffffff",
    label: "WhatsApp",
  },
  telegram: {
    src: "https://cdn.simpleicons.org/telegram/ffffff",
    label: "Telegram",
  },
};

export function SocialBrandIcon({
  brand,
  className,
}: {
  brand: SocialBrand;
  className?: string;
}) {
  const { src, label, invert } = BRAND_META[brand];

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={label}
      loading="lazy"
      className={cn(
        "h-4 w-4 object-contain opacity-90 transition-opacity group-hover:opacity-100",
        invert && "brightness-0 invert",
        className
      )}
    />
  );
}
