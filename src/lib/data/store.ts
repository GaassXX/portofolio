import fs from "node:fs/promises";
import path from "node:path";
import type {
  ContactMessage,
  Experience,
  Profile,
  Project,
} from "@/types/database";

export interface PortfolioStore {
  profile: Profile;
  projects: Project[];
  experiences: Experience[];
  contacts: ContactMessage[];
}

export const PORTFOLIO_JSON_PATH = path.join(
  process.cwd(),
  "src",
  "data",
  "portfolio.json"
);

export async function readPortfolioStore(): Promise<PortfolioStore> {
  const raw = await fs.readFile(PORTFOLIO_JSON_PATH, "utf-8");
  const parsed = JSON.parse(raw) as Partial<PortfolioStore>;

  return {
    profile: parsed.profile as Profile,
    projects: Array.isArray(parsed.projects) ? parsed.projects : [],
    experiences: Array.isArray(parsed.experiences) ? parsed.experiences : [],
    contacts: Array.isArray(parsed.contacts) ? parsed.contacts : [],
  };
}

export async function writePortfolioStore(
  store: PortfolioStore
): Promise<void> {
  const serialized = `${JSON.stringify(store, null, 2)}\n`;
  await fs.mkdir(path.dirname(PORTFOLIO_JSON_PATH), { recursive: true });
  await fs.writeFile(PORTFOLIO_JSON_PATH, serialized, "utf-8");
}
