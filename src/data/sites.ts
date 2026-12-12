// The sites of the page, typed. The data is in sites.json (D2): this file only gives it types.
import raw from "./sites.json";

export type Site = {
  name: string;
  // What the card shows as its title, when it is shorter than the name: "examples" for "chromedp/examples".
  title?: string;
  url: string;
  description?: string;
  // The file in public/logos/, for a project that has a logo.
  logo?: string;
  // "wordmark": the logo has the name in it, so it takes the place of the title of the card.
  // "mark": the logo is a symbol only. It floats at the top right, next to the title.
  // Whose logo it is, when it is not the logo of this project: "usql" for the icon on the card of dburl.
  logoName?: string;
  logoStyle?: "wordmark" | "mark";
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
