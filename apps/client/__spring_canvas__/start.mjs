import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
const root = path.resolve(process.cwd(), '../..');
process.chdir(root);
const out = 'dist/apps/client';
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out + '/.well-known', { recursive: true });
fs.cpSync('apps/client/src/assets', out + '/assets', { recursive: true });
fs.copyFileSync('apps/client/src/assets/.well-known/assetlinks.json', out + '/.well-known/assetlinks.json');
fs.copyFileSync('apps/client/src/assets/favicon.ico', out + '/favicon.ico');
fs.copyFileSync('apps/client/src/assets/robots.txt', out + '/robots.txt');
fs.copyFileSync('CHANGELOG.md', out + '/assets/CHANGELOG.md');
fs.copyFileSync('LICENSE', out + '/assets/LICENSE');
const port = process.env.PORT || '4200';
const child = spawn(process.execPath, ['node_modules/nx/dist/bin/nx.js', 'run', 'client:serve:development-en', '--ssl=false', '--hmr=false', '--port=' + port, '--host=127.0.0.1', '--verbose'], {
  stdio: 'inherit',
  env: { ...process.env, NX_DAEMON: 'false', NX_ISOLATE_PLUGINS: 'false', NX_SOCKET_DIR: '/tmp/nx-tmp', NX_NO_CLOUD: 'true' }
});
child.on('exit', (c) => process.exit(c ?? 1));
