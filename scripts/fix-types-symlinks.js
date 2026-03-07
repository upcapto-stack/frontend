#!/usr/bin/env node
/**
 * Removes duplicate @types symlinks that end with " 2" (e.g. "ioredis 2", "react 2").
 * TypeScript treats them as type roots and fails with "Cannot find type definition file for 'ioredis 2'".
 * Run after pnpm install (postinstall) to keep build working.
 */
const fs = require('fs');
const path = require('path');

const sharedTypesDir = path.join(__dirname, '..', 'packages', 'shared', 'node_modules', '@types');
if (!fs.existsSync(sharedTypesDir)) return;

let removed = 0;
try {
  const entries = fs.readdirSync(sharedTypesDir, { withFileTypes: true });
  for (const e of entries) {
    if (e.name.endsWith(' 2')) {
      const full = path.join(sharedTypesDir, e.name);
      fs.unlinkSync(full);
      removed++;
    }
  }
  if (removed > 0) {
    console.log(`[postinstall] Removed ${removed} duplicate @types symlink(s) in packages/shared`);
  }
} catch (err) {
  console.warn('[postinstall] fix-types-symlinks:', err.message);
}
