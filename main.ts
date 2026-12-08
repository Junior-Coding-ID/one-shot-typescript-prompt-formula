// One-Shot TypeScript Prompt Formula — entry writer.
// Reads entry.txt sitting next to this file and copies it
// byte-for-byte to <OUTPUT_DIR>/entry.txt. The copy is raw
// bytes on purpose: no re-encoding, no added newline, so the
// shipped entry stays exactly the verified 990-byte text.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const sourcePath: string = fileURLToPath(new URL('./entry.txt', import.meta.url));
const outputDir: string = process.env.OUTPUT_DIR ?? '/output';
const targetPath: string = join(outputDir, 'entry.txt');
const content: Buffer = readFileSync(sourcePath);

mkdirSync(outputDir, { recursive: true });
writeFileSync(targetPath, content);
console.log(`Wrote ${targetPath} (${content.length} bytes)`);
