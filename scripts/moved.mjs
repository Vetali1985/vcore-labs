// Old address only: with MOVED_TO set, every built page sends visitors to the same page on the new site.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const target = process.env.MOVED_TO?.trim().replace(/\/+$/, "");

if (target) {
  const { origin } = new URL(target);
  const pages = readdirSync("out", { recursive: true })
    .map((file) => file.replaceAll("\\", "/"))
    .filter((file) => file.endsWith(".html") && !file.startsWith("google"));

  for (const page of pages) {
    const file = join("out", page);
    const path = page.startsWith("404") ? "" : page.replace(/index\.html$/, "");
    const tags =
      `<script>location.replace(${JSON.stringify(origin)}+location.pathname+location.search+location.hash)</script>` +
      `<meta http-equiv="refresh" content="0;url=${origin}/${path}">`;
    writeFileSync(file, readFileSync(file, "utf8").replace(/<head>/, `<head>${tags}`));
  }
  console.log(`Moved: ${pages.length} pages now lead to ${origin}`);
}
