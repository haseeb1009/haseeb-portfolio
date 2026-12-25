// Renders "/" to static HTML so crawlers get the content without running JavaScript.
import { readFile, rm, writeFile } from "node:fs/promises";

const template = new URL("../dist/index.html", import.meta.url);
const serverDir = new URL("../dist-ssr/", import.meta.url);
const placeholder = '<div id="root"></div>';

const { render } = await import(new URL("entry-server.js", serverDir).href);
const html = await readFile(template, "utf8");
const body = render("/");

if (!html.includes(placeholder)) throw new Error("Pre-render: root placeholder not found");
if (!body.includes("<h1")) throw new Error("Pre-render: rendered page has no <h1>");

await writeFile(template, html.replace(placeholder, () => `<div id="root">${body}</div>`));
await rm(serverDir, { recursive: true, force: true });
console.log(`Pre-rendered / (${body.length} characters)`);
