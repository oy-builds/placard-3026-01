import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const placard =
  "Phone charger cable, circa 2026, white, frayed at the neck and permanently tangled: a domestic leash by which the handheld screen was tied to the wall each night and fed electricity through its mouth, without which it panicked its owner and died by morning.";

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.argv[2] ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), placard, "utf8");
