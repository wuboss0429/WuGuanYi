import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { renderToString } from "react-dom/server";
import Home from "../client/src/pages/Home";

const indexPath = resolve("dist/public/index.html");
const source = await readFile(indexPath, "utf-8");
const markup = renderToString(<Home />);
if (!source.includes('<div id="root"></div>')) {
  throw new Error(
    "Expected app root was not found. Static HTML was not generated."
  );
}
await writeFile(
  indexPath,
  source.replace('<div id="root"></div>', `<div id="root">${markup}</div>`)
);
console.log("Generated readable static HTML for the portfolio homepage.");
