import { mkdtempSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import path from 'node:path';
const root = fileURLToPath(new URL('../', import.meta.url));
const temp = mkdtempSync(path.join(tmpdir(), 'math-expo-proofs-'));
const lean = process.env.LEAN || 'lean';
const env = { ...process.env, LEAN_PATH: [temp, process.env.LEAN_PATH].filter(Boolean).join(path.delimiter) };
if (path.isAbsolute(lean)) env.PATH = path.dirname(lean) + path.delimiter + env.PATH;
function run(args) {
  const result = spawnSync(lean, args, { cwd: root, env, encoding: 'utf8', maxBuffer: 40 * 1024 * 1024 });
  if (result.error || result.status !== 0) throw Error(result.error?.message || result.stdout + result.stderr);
  return result.stdout;
}
try {
  run(['-o', path.join(temp, 'Comparison.olean'), 'lean/Comparison.lean']);
  const data = JSON.parse(run(['--run', 'scripts/ExportProofs.lean', 'Comparison', 'ProofComparison.viaLibrary', 'ProofComparison.viaInduction']));
  const source = readFileSync(path.join(root, 'lean/Comparison.lean'), 'utf8');
  data.sourceSha256 = createHash('sha256').update(source).digest('hex');
  for (const node of data.nodes) {
    const name = node.id.split('.').at(-1);
    if (data.roots.includes(node.id)) node.source = source.match(new RegExp('theorem ' + name + '[\\s\\S]*?(?=\\n\\n|$)'))[0];
  }
  writeFileSync(path.join(root, 'public/comparison.json'), JSON.stringify(data, null, 2) + '\n');
  console.log('Exported ' + data.nodes.length + ' dependencies from ' + data.corpus.declarations + ' loaded declarations.');
} finally {
  rmSync(temp, { recursive: true, force: true });
}
