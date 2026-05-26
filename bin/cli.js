#!/usr/bin/env node

import { program } from 'commander';
import { rankThumbnails } from '../src/index.js';
import chalk from 'chalk';

program
  .name('thumb-a-b-tester')
  .description('Takes up to 5 image paths, mocks running a vision model, and uses an LLM to predict CTR and rank them.')
  .argument('<images...>', 'Paths to the thumbnail images (up to 5)')
  .action(async (images) => {
    if (images.length > 5) {
      console.error(chalk.red('Please provide a maximum of 5 images.'));
      process.exit(1);
    }
    try {
      await rankThumbnails(images);
    } catch (err) {
      console.error(chalk.red(`Error: ${err.message}`));
      process.exit(1);
    }
  });

program.parse();
