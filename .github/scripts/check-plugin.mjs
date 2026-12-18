// Checks this plugin before it ships. Run: node .github/scripts/check-plugin.mjs
//
// The client manifests restate the same
// name, version and server address, and nothing at runtime compares them. The plugin also
// promises customers it is instruction-only: Markdown, JSON, and the listing icon. This script holds both. .git and .github are not part of what an agent loads.
import { readFileSync, readdirSync, lstatSync, statSync, existsSync } from 'node:fs';
import { join, relative, extname, basename, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
// The address the Threat Unknown server checks a sign-in's audience against. A manifest that
// drifts from it is a plugin whose every sign-in fails.
const PROD_SERVER = 'https://mcp.threatunknown.com/v1/mcp';
const PUBLIC_HOSTS = new Set(['threatunknown.com', 'www.threatunknown.com', 'github.com', 'agent-plugins.org']);
const INTERNAL_NEEDLES = ['mcp-dev', 'localhost', '127.0.0.1', 'ngrok', 'trycloudflare', 'portal-dev', 'tunnel'];
// An instruction file a coding agent loads on its own from the folder it works in.
const AUTOLOADED_INSTRUCTIONS = /^(CLAUDE|AGENTS|GEMINI)(\.local)?\.md$/i;
const NOT_SHIPPED = new Set(['.git', '.github']);
const LISTING_ICON = 'assets/threat-unknown.png';
const MANIFESTS = ['.claude-plugin/plugin.json', '.claude-plugin/marketplace.json', '.mcp.json', 'plugin.json', 'mcp.json', 'gemini-extension.json', '.antigravity-plugin/plugin.json', 'mcp_config.json'];

const problems = [];
const fail = (msg) => problems.push(msg);
const read = (rel) => readFileSync(join(ROOT, rel), 'utf8');

function walk(dir) {
  return readdirSync(dir).flatMap((entry) => {
    if (dir === ROOT && NOT_SHIPPED.has(entry)) return [];
    const full = join(dir, entry);
    const entryStat = lstatSync(full);
    if (entryStat.isSymbolicLink()) {
      fail(`${relative(ROOT, full)} is a symbolic link`);
      return [];
    }
    return entryStat.isDirectory() ? [full, ...walk(full)] : [full];
  });
}

// Manifests
const json = {};
for (const rel of MANIFESTS) {
  try { json[rel] = JSON.parse(read(rel)); } catch (err) { fail(`${rel} does not parse: ${err.message}`); }
}
if (MANIFESTS.every((rel) => json[rel])) {
  const marketplace = json['.claude-plugin/marketplace.json'];
  if (marketplace.plugins?.length !== 1) fail('marketplace.json must list exactly one plugin');
  const entry = marketplace.plugins?.[0] ?? {};
  const agy = json['.antigravity-plugin/plugin.json'];
  const names = [agy.name, json['.claude-plugin/plugin.json'].name, entry.name, json['plugin.json'].name, json['gemini-extension.json'].name];
  if (new Set(names).size !== 1) fail(`the plugin name differs between manifests: ${names.join(', ')}`);
  if (!/^(?!.*(?:--|\.\.))[a-z0-9](?:[a-z0-9.-]*[a-z0-9])?$/.test(names[0] ?? '')) fail(`plugin name breaks the Agent Plugins name rule: ${names[0]}`);

  const versions = ['.claude-plugin/plugin.json', 'plugin.json', 'gemini-extension.json', '.antigravity-plugin/plugin.json'].map((rel) => json[rel].version);
  if (!/^\d+\.\d+\.\d+$/.test(versions[0] ?? '')) fail(`version is not x.y.z: ${versions[0]}`);
  if (new Set(versions).size !== 1) fail(`the version differs between manifests: ${versions.join(', ')}`);
  if (entry.version !== undefined) fail('marketplace.json must not carry a version: plugin.json wins over it');
  if (entry.source !== './') fail('marketplace.json must point at this folder (source "./")');

  const servers = [
    { rel: '.mcp.json', urlKey: 'url', type: 'http' },
    { rel: 'mcp.json', urlKey: 'url', type: 'streamable-http' },
    // Gemini CLI: httpUrl is streamable HTTP; its url means the legacy SSE transport.
    { rel: 'gemini-extension.json', urlKey: 'httpUrl', type: undefined },
  ];
  const serverNames = new Set();
  for (const { rel, urlKey, type } of servers) {
    const map = json[rel].mcpServers ?? {};
    const keys = Object.keys(map);
    if (keys.length !== 1) { fail(`${rel} must declare exactly one server`); continue; }
    serverNames.add(keys[0]);
    const server = map[keys[0]];
    if (server[urlKey] !== PROD_SERVER) fail(`${rel} points at ${server[urlKey]}, not ${PROD_SERVER}`);
    if (server.type !== type) fail(`${rel} server type is ${server.type}, expected ${type}`);
    // Sign-in is OAuth in the customer's own agent: a header is a credential or a routing override.
    if (server.headers !== undefined) fail(`${rel} declares headers`);
    if (server.command !== undefined) fail(`${rel} declares a command`);
    if (server.extensions !== undefined) fail(`${rel} declares vendor-only MCP settings`);
  }
  if (serverNames.size !== 1) fail('the server is named differently between manifests');

  // Antigravity prefixes tool names with both plugin and server. Keep the alias short
  // so longer tool names still fit the 64-character limit.
  const agyServers = json['mcp_config.json'].mcpServers;
  const agyServer = agyServers?.tu;
  if (Object.keys(agyServers ?? {}).length !== 1 || agyServer?.serverUrl !== PROD_SERVER ||
      Object.keys(agyServer ?? {}).length !== 1) fail('Antigravity must use only the hosted tu server');
  if (agy.logo !== LISTING_ICON || agy.displayName !== 'Threat Unknown' ||
      agy.author?.name !== 'Threat Unknown' || agy.description !== json['gemini-extension.json'].description) {
    fail('Check the Antigravity listing, author, description and icon');
  }
  if (!Array.isArray(agy.suggestedPrompts) || agy.suggestedPrompts.length < 1 ||
      agy.suggestedPrompts.length > 3 || agy.suggestedPrompts.some(p => typeof p !== 'string' || !p.trim())) {
    fail('Antigravity needs one to three starter prompts');
  }

  const contextFile = json['gemini-extension.json'].contextFileName;
  if (!contextFile || !existsSync(join(ROOT, contextFile))) fail(`gemini-extension.json context file is missing: ${contextFile}`);
  else if (AUTOLOADED_INSTRUCTIONS.test(contextFile)) fail(`gemini-extension.json context file has an auto-loaded name: ${contextFile}`);

  const listing = json['plugin.json'].extensions?.['com.openai']?.interface;
  if (typeof listing?.shortDescription !== 'string' || !listing.shortDescription.trim() || listing.shortDescription.length > 30) {
    fail('OpenAI subtitle must contain 1 to 30 characters');
  }
  if (listing?.logo !== `./${LISTING_ICON}` || listing?.composerIcon !== `./${LISTING_ICON}`) {
    fail(`OpenAI listing must use ./${LISTING_ICON} for both icon fields`);
  }
  if (json['.claude-plugin/plugin.json'].icon !== `./${LISTING_ICON}`) {
    fail(`Claude listing must use ./${LISTING_ICON} for its icon`);
  }
  if (!existsSync(join(ROOT, LISTING_ICON))) fail(`${LISTING_ICON} is missing`);

  for (const rel of MANIFESTS) {
    for (const key of ['hooks', 'commands', 'agents', 'monitors', 'lspServers', 'channels', 'userConfig']) {
      if (json[rel][key] !== undefined) fail(`${rel} declares ${key}`);
    }
  }
}

// Skills
const skillDirs = readdirSync(join(ROOT, 'skills')).filter((d) => statSync(join(ROOT, 'skills', d)).isDirectory());
if (skillDirs.length === 0) fail('no skills');
for (const dir of skillDirs) {
  const rel = `skills/${dir}/SKILL.md`;
  if (!existsSync(join(ROOT, rel))) { fail(`${rel} is missing`); continue; }
  const match = read(rel).match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) { fail(`${rel} has no frontmatter block`); continue; }
  const fields = {};
  for (const line of match[1].split('\n')) {
    // Plain key: value lines only; anything richer (allowed-tools above all) is refused.
    const kv = line.match(/^([a-z-]+): (.+)$/);
    if (!kv) fail(`${rel} frontmatter line is not "key: value": ${line}`);
    else fields[kv[1]] = kv[2];
  }
  if (Object.keys(fields).sort().join(',') !== 'description,name') fail(`${rel} frontmatter must hold exactly name and description`);
  if (fields.name !== dir) fail(`${rel} name must match its folder`);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(fields.name ?? '') || (fields.name ?? '').length > 64) fail(`${rel} name breaks the skill name rule`);
  // Triggering conditions only: an agent that reads a workflow summary follows it instead of the skill.
  if (!/^Use when /.test(fields.description ?? '')) fail(`${rel} description must start "Use when "`);
  if ((fields.description ?? '').length >= 1024) fail(`${rel} description is 1024 characters or more`);
  if (match[2].split('\n').length >= 300) fail(`${rel} body is 300 lines or more`);
  // Claude Code runs a line of the form !`command` when the skill loads.
  if (/!`/.test(match[2])) fail(`${rel} contains a !\`command\` line`);
}

// Instruction-only, and public
const all = walk(ROOT);
const files = all.filter((p) => statSync(p).isFile());
for (const p of files) {
  const rel = relative(ROOT, p);
  if ((statSync(p).mode & 0o111) !== 0) fail(`${rel} is executable`);
  if (rel === LISTING_ICON) {
    const png = readFileSync(p);
    if (png.length < 24 || png.subarray(0, 16).toString('hex') !== '89504e470d0a1a0a0000000d49484452') {
      fail(`${rel} must be a PNG`);
    } else {
      const width = png.readUInt32BE(16);
      if (width !== png.readUInt32BE(20) || width < 512 || width > 2048 || png.length >= 2_000_000) {
        fail(`${rel} must be square, 512–2048 pixels wide, and under 2 MB`);
      }
    }
    continue;
  }
  if (!['.md', '.json'].includes(extname(p)) && rel !== 'LICENSE') fail(`${rel} is not Markdown or JSON`);
  if (AUTOLOADED_INSTRUCTIONS.test(basename(p))) fail(`${rel} is an instruction file coding agents load on their own`);
  const text = readFileSync(p, 'utf8');
  for (const needle of INTERNAL_NEEDLES) if (text.toLowerCase().includes(needle)) fail(`${rel} mentions ${needle}`);
  for (const url of text.match(/https?:\/\/[^\s"'`<>)]+/g) ?? []) {
    const { host } = new URL(url);
    const licenseCitation = rel === 'LICENSE' && host === 'www.apache.org';
    if (url !== PROD_SERVER && url !== 'https://portal.threatunknown.com/privacy' && !PUBLIC_HOSTS.has(host) && !licenseCitation) fail(`${rel} links to ${url}`);
  }
}
const banned = new Set(['hooks', 'bin', 'scripts', 'commands', 'agents', 'monitors']);
for (const p of all.filter((x) => statSync(x).isDirectory())) {
  if (banned.has(basename(p))) fail(`${relative(ROOT, p)}: a ${basename(p)} folder would run on the customer's machine`);
}

if (problems.length > 0) {
  console.error(`${problems.length} problem(s):\n${problems.map((p) => `- ${p}`).join('\n')}`);
  process.exit(1);
}
console.log(`Plugin checks passed: ${MANIFESTS.length} manifests, ${skillDirs.length} skills, ${files.length} files.`);
