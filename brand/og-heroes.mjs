/**
 * Link previews of the job pages: each one is the page's own hero, without the navbar.
 * Run again after changing a hero or adding a job, then bump the ?v= of the image in the page:
 *
 *   npm run build && node brand/og-heroes.mjs
 *
 * Needs Google Chrome (set CHROME to use another path).
 */
import { execFile } from "node:child_process";
import { mkdtemp, readdir, readFile, rm } from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import sharp from "sharp";

const chrome = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const root = fileURLToPath(new URL("..", import.meta.url));
const dist = join(root, "dist");
const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".woff2": "font/woff2" };

const jobs = (await readdir(join(dist, "careers"), { withFileTypes: true })).filter((entry) => entry.isDirectory()).map((entry) => entry.name);
const pages = [{ path: "careers", image: "og-emplois" }, ...jobs.map((id) => ({ path: `careers/${id}`, image: `og-${id}` }))];

// The hero fills the picture, at its final state, with slightly tighter and larger text than on the site.
const css = `<style>
  body > header, main > :not(section:first-child), footer { display: none !important; }
  html { scrollbar-width: none; }
  main > section:first-child { height: 100vh !important; min-height: 0 !important; padding-top: 1.9rem !important; }
  main > section:first-child h1:not(:only-child) { font-size: 6.9vw !important; }
  main > section:first-child h1:only-child { font-size: 11.2vw !important; padding-top: 4rem; }
  main > section:first-child p { margin-top: 0.8rem !important; max-width: 46rem !important; font-size: 1.65rem !important; }
  main > section:first-child p + div > a { margin-top: 1.1rem !important; padding-block: 0.9rem !important; }
  *, *::before, *::after { animation: none !important; transition: none !important; }
</style></head>`;

const server = createServer(async (request, response) => {
  const path = normalize(decodeURIComponent(new URL(request.url, "http://localhost").pathname));
  const file = join(dist, extname(path) ? path : join(path, "index.html"));
  try {
    const body = await readFile(file);
    response.setHeader("Content-Type", types[extname(file)] ?? "application/octet-stream");
    response.end(extname(file) === ".html" ? body.toString().replace("</head>", css) : body);
  } catch {
    response.writeHead(404).end();
  }
});
await new Promise((done) => server.listen(0, "127.0.0.1", done));

const work = await mkdtemp(join(tmpdir(), "nafuu-og-"));
try {
  for (const { path, image } of pages) {
    const shot = join(work, `${image}.png`);
    await promisify(execFile)(chrome, [
      "--headless", "--hide-scrollbars", `--user-data-dir=${join(work, "profile")}`, "--window-size=1440,756",
      "--force-device-scale-factor=2", "--virtual-time-budget=3000", `--screenshot=${shot}`,
      `http://127.0.0.1:${server.address().port}/${path}`,
    ]);
    const output = join(root, "public/images", `${image}.jpg`);
    const { size } = await sharp(shot).resize(1200, 630).jpeg({ quality: 88, mozjpeg: true, chromaSubsampling: "4:4:4" }).toFile(output);
    console.log(`public/images/${image}.jpg`, `${Math.round(size / 1024)} KB`);
  }
} finally {
  server.close();
  await rm(work, { recursive: true, force: true });
}
