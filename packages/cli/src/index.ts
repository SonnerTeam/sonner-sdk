#!/usr/bin/env node
import { Command } from 'commander';
import { randomBytes } from 'crypto';
import { logger } from '@sonner/core';

const program = new Command();

program
  .name('sonner')
  .description('Sonner CLI — helper for sonner.codes SDK')
  .version('0.1.0');

program.command('init').description('Initialize a sonner project').action(() => {
  logger.info('Initializing sonner project (placeholder)');
});

program.command('keygen').description('Generate a new keypair').action(() => {
  const key = randomBytes(32).toString('hex');
  console.log(key);
});

program.command('build').description('Build packages').action(async () => {
  logger.info('Run pnpm -w -r build');
});

program.command('deploy').description('Deploy to cluster (placeholder)').option('--cluster <url>', 'Cluster RPC URL').action((opts) => {
  logger.info('Deploy placeholder', opts.cluster);
});

program.command('simulate').description('Simulate a transaction').action(() => {
  logger.info('Simulate placeholder');
});

program.parseAsync();
