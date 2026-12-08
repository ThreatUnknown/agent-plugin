import { execFileSync } from 'node:child_process';
import { cpSync, mkdtempSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../', import.meta.url));
const destination = process.argv[2];
if (process.argv.length !== 3 || !destination.endsWith('.zip')) {
  console.error('Usage: node .github/scripts/build-openai-package.mjs /path/to/plugin.zip');
  process.exit(2);
}

execFileSync(process.execPath, [join(root, '.github/scripts/check-plugin.mjs')], { stdio: 'inherit' });

const output = resolve(destination);
const workdir = mkdtempSync(join(dirname(output), '.threat-unknown-package-'));
try {
  const archive = join(workdir, basename(output));
  const mcp = JSON.parse(readFileSync(join(root, 'mcp.json'), 'utf8'));
  // The portable MCP schema has no extension field. Add OpenAI's auth settings in the upload only.
  mcp.mcpServers['threat-unknown'].extensions = {
    'com.openai': {
      auth: {
        type: 'oauth',
        authorizationUrl: 'https://powerful-dragon-51.authkit.app/oauth2/authorize',
        tokenUrl: 'https://powerful-dragon-51.authkit.app/oauth2/token',
        registrationUrl: 'https://powerful-dragon-51.authkit.app/oauth2/register',
        client: { mode: 'dcr' },
      },
    },
  };

  const contents = ['plugin.json', 'mcp.json', 'skills', 'assets', 'README.md', 'LICENSE'];
  const packageRoot = join(workdir, 'package');
  cpSync(join(root, 'skills'), join(packageRoot, 'skills'), { recursive: true });
  for (const path of ['plugin.json', 'assets', 'README.md', 'LICENSE']) {
    cpSync(join(root, path), join(packageRoot, path), { recursive: true });
  }
  writeFileSync(join(packageRoot, 'mcp.json'), `${JSON.stringify(mcp, null, 2)}\n`);
  execFileSync('zip', ['-qr', archive, ...contents], { cwd: packageRoot, stdio: 'inherit' });
  renameSync(archive, output);
  console.log(output);
} finally {
  rmSync(workdir, { force: true, recursive: true });
}
