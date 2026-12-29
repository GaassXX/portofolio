import {
  FooterClient,
  type FooterSocialItem,
} from "@/components/layout/FooterClient";
import type { SocialBrand } from "@/components/ui/SocialBrandIcon";
import { getPublicProfile } from "@/lib/data/portfolio";
import { formatWhatsAppUrl } from "@/lib/utils";

export async function Footer() {
  const profile = await getPublicProfile();
  const waUrl = formatWhatsAppUrl(profile.whatsapp);
  const year = Math.max(2026, Number(profile.updated_at.slice(0, 4)) || 2026);

  const socials = [
    profile.github
      ? { label: "GitHub", href: profile.github, brand: "github" as SocialBrand }
      : null,
    profile.linkedin
      ? {
          label: "LinkedIn",
          href: profile.linkedin,
          brand: "linkedin" as SocialBrand,
        }
      : null,
    profile.instagram
      ? {
          label: "Instagram",
          href: profile.instagram,
          brand: "instagram" as SocialBrand,
        }
      : null,
    waUrl
      ? { label: "WhatsApp", href: waUrl, brand: "whatsapp" as SocialBrand }
      : null,
  ].filter(Boolean) as FooterSocialItem[];

  return (
    <FooterClient
      name={profile.name}
      email={profile.email}
      location={profile.location}
      availability={profile.availability}
      waUrl={waUrl}
      year={year}
      socials={socials}
    />
  );
}
