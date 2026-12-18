// Build a clean, connector-only distribution from the current source checkout.
// Never copy a working tree wholesale or evaluate content from the release branch.
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../', import.meta.url));
if (process.argv.length !== 3) throw new Error('Expected a new output directory');
const output = resolve(process.argv[2]);
execFileSync(process.execPath, [join(root, '.github/scripts/check-plugin.mjs')], { stdio: 'inherit' });
const text = path => readFileSync(join(root, path), 'utf8');
const variants = '.github/claude';
const skills = readdirSync(join(root, 'skills')).sort();
const shared = new Set(['check-a-package', 'triage-findings', 'pen-test-status']);
const files = new Map();
const manifest = JSON.parse(text('.claude-plugin/plugin.json'));
const icon = readFileSync(join(root, manifest.icon));
manifest.icon = './.claude-plugin/icon.png';
files.set('.claude-plugin/plugin.json', JSON.stringify(manifest, null, 2) + '\n');
files.set('.claude-plugin/icon.png', icon);
files.set('.mcp.json', text('.mcp.json'));
files.set('LICENSE', text('LICENSE'));
files.set('README.md', text(variants + '/README.md'));

for (const name of skills) {
  const path = 'skills/' + name + '/SKILL.md';
  const source = text(path);
  const header = source.match(/^---\n[\s\S]*?\n---\n/)[0];
  // Share trigger conditions with every client. Require a reviewed connector workflow
  // for every new skill unless its entire body is already safe to share.
  const body = shared.has(name) ? source.slice(header.length).trimStart() : text(variants + '/' + name + '.md');
  const skill = header + '\n' + body;
  if (!body.startsWith('# ') || /https?:\/\/|\b(?:git|gh|sudo|bash|curl|wget|npx|npm|pip|yarn|pnpm|install\w*|download\w*|sessionstart)\b|!\x60|\$\{|\$[A-Z_]|\.(?:json|yaml|yml)\b|--allowedTools|&#\d+;/i.test(skill)) {
    throw new Error(path + ': review local commands, configuration names and links before publishing');
  }
  files.set(path, skill);
}
if (/\b(?:install\w*|download\w*|npm|npx|curl|wget)\b/i.test(files.get('README.md'))) {
  throw new Error('Directory README contains setup commands or package manager references');
}
mkdirSync(output); // Refuse existing destinations, including previous output with stale files.
for (const [file, data] of files) {
  mkdirSync(dirname(join(output, file)), { recursive: true });
  writeFileSync(join(output, file), data);
}
console.log('Claude directory bundle: ' + skills.length + ' skills, ' + files.size + ' files, version ' + manifest.version);
