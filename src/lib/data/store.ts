import fs from "node:fs/promises";
import path from "node:path";
import bundledPortfolio from "@/data/portfolio.json";
import { isLocalAdminAllowed } from "@/lib/admin-guard";
import type {
  Certificate,
  ContactMessage,
  Experience,
  Profile,
  Project,
} from "@/types/database";

export interface PortfolioStore {
  profile: Profile;
  projects: Project[];
  experiences: Experience[];
  certificates: Certificate[];
  contacts: ContactMessage[];
}

export const PORTFOLIO_JSON_PATH = path.join(
  process.cwd(),
  "src",
  "data",
  "portfolio.json"
);

function normalizeStore(parsed: Partial<PortfolioStore>): PortfolioStore {
  return {
    profile: parsed.profile as Profile,
    projects: Array.isArray(parsed.projects) ? parsed.projects : [],
    experiences: Array.isArray(parsed.experiences) ? parsed.experiences : [],
    certificates: Array.isArray(parsed.certificates) ? parsed.certificates : [],
    contacts: Array.isArray(parsed.contacts) ? parsed.contacts : [],
  };
}

export async function readPortfolioStore(): Promise<PortfolioStore> {
  // On Vercel / production, read directly from the statically imported JSON module
  // so every change to portfolio.json updates the bundle hash and busts Vercel's cache automatically.
  if (!isLocalAdminAllowed()) {
    return normalizeStore(bundledPortfolio as unknown as Partial<PortfolioStore>);
  }

  const raw = await fs.readFile(PORTFOLIO_JSON_PATH, "utf-8");
  const parsed = JSON.parse(raw) as Partial<PortfolioStore>;
  return normalizeStore(parsed);
}

export async function writePortfolioStore(
  store: PortfolioStore
): Promise<void> {
  const serialized = `${JSON.stringify(store, null, 2)}\n`;
  await fs.mkdir(path.dirname(PORTFOLIO_JSON_PATH), { recursive: true });
  await fs.writeFile(PORTFOLIO_JSON_PATH, serialized, "utf-8");
}
