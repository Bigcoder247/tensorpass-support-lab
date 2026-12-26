import { spawn } from 'node:child_process';
import path from 'node:path';

const nodeModules = path.resolve('node_modules');
const command = process.platform === 'win32' ? 'vercel.cmd' : 'vercel';
const nodePath = [nodeModules, process.env.NODE_PATH].filter(Boolean).join(path.delimiter);

const child = spawn(command, ['dev'], {
  stdio: 'inherit',
  shell: process.platform === 'win32',
  env: { ...process.env, NODE_PATH: nodePath },
});

child.on('error', (error) => {
  console.error(`Could not start Vercel locally: ${error.message}`);
  process.exitCode = 1;
});

child.on('exit', (code, signal) => {
  process.exitCode = code ?? (signal ? 1 : 0);
});
