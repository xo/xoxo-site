// The sites of the page, typed. The data is in sites.json (D2): this file only gives it types.
import raw from "./sites.json";

export type Site = {
  name: string;
  url: string;
  description?: string;
  // The file in public/logos/, for a project that has a logo.
  logo?: string;
};

export type Group = {
  id: string;
  title: string;
  // "cards" shows a card for each site. "chips" shows a short list of names.
  kind: "cards" | "chips";
  sites: Site[];
};

export const data = raw as unknown as { title: string; lead: string; groups: Group[] };
export const sites = data.groups.flatMap((group) => group.sites);
