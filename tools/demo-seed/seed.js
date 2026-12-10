#!/usr/bin/env node
/* Rebuild the demo workspace. Dry run by default:
 *
 *   node tools/demo-seed/seed.js            # build it, print the totals, roll back
 *   node tools/demo-seed/seed.js --commit   # keep it
 *
 * DEMO_EMAIL picks the account (default alf.cromsjo+demo@gmail.com); DB_PATH
 * picks the database. See README.md for what a re-run costs.
 */
const H = require('./lib.js');
const { build } = require('./graph.js');

const commit = process.argv.includes('--commit');

try {
  // One transaction: either the whole graph lands or none of it does.
  H.db.transaction(() => {
    build();
    if (!commit) throw new Error('__ROLLBACK__');
  })();
  console.log('\ncommitted — open the app as the demo user to see it');
} catch (e) {
  if (e.message !== '__ROLLBACK__') throw e;
  const swept = H.removeWrittenFiles();
  console.log(`\nDRY RUN — rolled back, and swept ${swept} attachment files it had written.`);
  console.log('Pass --commit to keep the graph.');
}
