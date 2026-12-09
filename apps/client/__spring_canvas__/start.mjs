import { spawn } from 'node:child_process';
import path from 'node:path';
const root = path.resolve(process.cwd(), '../..');
const port = process.env.PORT || '4200';
const env = { ...process.env, NX_DAEMON: 'false', NX_ISOLATE_PLUGINS: 'false' };
const bin = path.join(root, 'node_modules/nx/dist/bin/nx.js');
const child = spawn(process.execPath, [bin, 'run', 'client:serve', '--configuration=development-en', '--port=' + port, '--ssl=false', '--host=127.0.0.1'], { cwd: root, env, stdio: 'inherit' });
child.on('exit', (c) => process.exit(c ?? 1));
process.on('SIGTERM', () => child.kill('SIGTERM'));
