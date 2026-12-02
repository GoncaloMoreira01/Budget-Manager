import { readFile, writeFile } from 'node:fs/promises';

const envPath = new URL('../.env', import.meta.url);
const outputPath = new URL('../public/runtime-config.json', import.meta.url);

let initialOrigin = '';

try {
  const contents = await readFile(envPath, 'utf8');
  const entry = contents.split(/\r?\n/).find((line) => /^\s*INITIAL_ORIGIN\s*=/.test(line));

  if (entry) {
    initialOrigin = entry.slice(entry.indexOf('=') + 1).trim().replace(/^(['"])(.*)\1$/, '$2');
  }
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
}

await writeFile(outputPath, `${JSON.stringify({ initialOrigin }, null, 2)}\n`, 'utf8');
