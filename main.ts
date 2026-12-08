const { mkdirSync, writeFileSync } = require("node:fs");
const { join } = require("node:path");

const message = "I renamed every variable to data2 because grep data2 now returns the entire codebase in one command. That is not a bug, that is a search strategy.";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), message, "utf8");
