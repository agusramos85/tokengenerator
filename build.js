const fs = require("node:fs");
const path = require("node:path");

const root = __dirname;
const output = path.join(root, "dist");

fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(path.join(output, "artifacts"), { recursive: true });

for (const file of ["index.html", "styles.css", "app.js"]) {
  fs.copyFileSync(path.join(root, file), path.join(output, file));
}

fs.copyFileSync(
  path.join(root, "artifacts", "AdvancedERC20.json"),
  path.join(output, "artifacts", "AdvancedERC20.json"),
);

console.log("ERC-20 generator built in dist/");
