import { getPublicProfile } from "@/lib/data/portfolio";
import { getInitials } from "@/lib/utils";
import { PillNav } from "./PillNav";

export async function NavShell() {
  const profile = await getPublicProfile();
  const monogram = getInitials(profile.name);

  return <PillNav monogram={monogram} cvUrl={profile.cv_url} />;
}
