import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../', import.meta.url));
const temp = mkdtempSync(join(tmpdir(), 'claude-test-'));
const out = join(temp, 'bundle');
const build = () => execFileSync(process.execPath, [join(root, '.github/scripts/build-claude.mjs'), out], {stdio: 'pipe'});
const read = file => readFileSync(join(out, file), 'utf8');
const skill = name => read('skills/' + name + '/SKILL.md');
try {
  build();
  assert.throws(build, /EEXIST/);
  assert.deepEqual(readdirSync(out).sort(), ['.claude-plugin','.mcp.json','LICENSE','README.md','skills']);
  const manifest = JSON.parse(read('.claude-plugin/plugin.json'));
  assert.equal(manifest.version, JSON.parse(readFileSync(join(root, 'plugin.json'))).version);
  assert.equal(manifest.privacyPolicyUrl, 'https://portal.threatunknown.com/privacy');
  assert.deepEqual(readFileSync(join(out, manifest.icon)), readFileSync(join(root, 'assets/threat-unknown.png')));
  assert.deepEqual(JSON.parse(read('.mcp.json')), {mcpServers: {'threat-unknown': {type:'http',url:'https://mcp.threatunknown.com/v1/mcp'}}});
  const names = readdirSync(join(root, 'skills')).sort();
  assert.deepEqual(readdirSync(join(out,'skills')).sort(), names);
  for (const name of names) {
    const path = 'skills/' + name + '/SKILL.md';
    assert.equal(read(path).split('---')[1], readFileSync(join(root, path),'utf8').split('---')[1]);
    assert.match(skill(name), /threat-unknown-safety/);
    assert.doesNotMatch(skill(name), /\b(?:git|npm|gh|curl|bash|install\w*)\b|https?:\/\//i);
  }
  const triggers = {
    'before-you-commit-push-or-deploy': /commit.*push.*pull request.*deploy/,
    'before-you-merge': /about to merge/,
    'check-a-package': /about to add.*upgrade.*Python/,
    'check-your-changes': /before you say the work is done/,
    'scan-a-repository': /pushed a branch.*open a pull request/,
  };
  for (const [name, trigger] of Object.entries(triggers)) assert.match(skill(name).split('\n')[2], trigger);
  assert.match(skill('check-your-changes'), /permission to transfer/);
  assert.match(skill('check-your-changes'), /Recheck the revised contents with permission/);
  assert.match(skill('before-you-merge'), /look up recent scans/);
  assert.match(skill('scan-a-repository'), /explain the cost and obtain approval/);
  assert.match(skill('fix-a-finding'), /Ask before calling/);
  assert.match(skill('threat-unknown-safety'), /Never merge pull requests/);
  console.log('Claude packaging, trigger and consent checks passed');
} finally {
  rmSync(temp, { recursive: true, force: true });
}
