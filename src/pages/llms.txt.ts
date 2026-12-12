// The site as Markdown, for agents (D4). It is made from the same file as the
// page, src/data/sites.json.
import type { APIRoute } from "astro";
import { data } from "../data/sites";

export const GET: APIRoute = ({ site }) => {
  const lines = [`# xoxo.sh`, "", `> ${data.title}. ${data.lead}`, ""];
  for (const group of data.groups) {
    lines.push(`## ${group.title}`, "");
    for (const entry of group.sites) {
      lines.push(
        entry.description
          ? `- [${entry.name}](${entry.url}): ${entry.description}`
          : `- [${entry.name}](${entry.url})`
      );
    }
    lines.push("");
  }
  lines.push(`This page: ${site?.href ?? "https://xoxo.sh/"}`, "");
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
};
