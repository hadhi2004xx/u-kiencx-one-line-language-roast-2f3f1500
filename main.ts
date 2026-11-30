import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a one-line roast of a programming language, at most 160
// characters, with the language named in the first word so no line
// can mistake the target. The observation is the borrow checker's
// bedside manner: Rust's compiler rejects the code, then the fix,
// then the apology, and files all three rejections under safety.
const charge = "Rust: the only language where the compiler rejects your code, your fix, and your apology,";
const sentence = "then calls it 'for your safety.'";
const line = `${charge} ${sentence}`;

// Gate self-check: this contest's sealed scorer only judges UTF-8
// text of 1 to 160 characters on a single line, never blank.
if (line.length < 1 || line.length > 160 || line.includes("\n") || !line.trim()) {
  throw new Error(`roast out of gate bounds: ${line.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
