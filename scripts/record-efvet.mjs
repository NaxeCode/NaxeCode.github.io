import { readFile, writeFile } from 'node:fs/promises';
import { basename, join } from 'node:path';

const directory = process.argv[2];
if (!directory) throw new Error('Usage: node scripts/record-efvet.mjs <recordings directory>');
const read = async name => (await readFile(join(directory, name), 'utf8')).trimEnd().replaceAll('\r\n', '\n');

const sources = {};
async function recording(id, label, exitCode) {
  const findings = JSON.parse(await read(`${id}.json`));
  for (const { filePath, line, snippet } of findings) {
    sources[filePath] ??= (await read(basename(filePath))).split('\n');
    if (!sources[filePath][line - 1]?.includes(snippet)) throw new Error(`Source mismatch at ${filePath}:${line}`);
  }
  return { id, label, exitCode, findings };
}

const data = {
  label: `Recorded CLI output from efvet ${await read('version.txt')}`,
  scenarios: [await recording('unsafe', 'Unsafe migration', 1), await recording('safe', 'Safe expand and contract', 0)],
  sources,
  explain: await read('explain-ef003.txt'),
};
await writeFile(new URL('../data/efvet.json', import.meta.url), JSON.stringify(data, null, 2) + '\n');
