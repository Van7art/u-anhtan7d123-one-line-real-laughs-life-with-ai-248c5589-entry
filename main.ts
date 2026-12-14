// Winning variant: "Auto-reply" — the assistant's cheerful default reply
// quietly commits its owner to everything, including their own surprise party.
import { mkdirSync, writeFileSync } from "node:fs";

const line: string =
  "My AI assistant auto-replies 'Sounds good!' to everything, so I now agree to meetings, marathons, and my own surprise party.";

if (line.trim() !== line || line.length === 0) {
  throw new Error("Entry line must be non-empty and already trimmed.");
}
if (/[\r\n\t]/.test(line) || line.includes("  ")) {
  throw new Error("Entry line must be a single clean line.");
}
if (line.length > 140) {
  throw new Error(`Entry line is ${line.length} characters; the limit is 140.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
