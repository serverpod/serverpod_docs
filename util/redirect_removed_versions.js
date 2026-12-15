#!/usr/bin/env node
// Redirects every URL of a removed docs version to the kept version of its
// major. Run after `npm run build`:
//
//   node util/redirect_removed_versions.js
//
// Rewrites removed-version-redirects.json and prints the versions to delete.
// See "Versions" in README.md.

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'removed-version-redirects.json');
const globalData = require(path.join(ROOT, '.docusaurus', 'globalData.json'));
const moves = require(path.join(ROOT, 'redirects.js'));

const strip = (p) => (p !== '/' && p.endsWith('/') ? p.slice(0, -1) : p);
const majorOf = (name) => name.split('.')[0];

const versions = globalData['docusaurus-plugin-content-docs'].default.versions.filter(
  (v) => v.name !== 'current'
);

const kept = new Map();
for (const v of versions) {
  if (!kept.has(majorOf(v.name))) {
    const prefix = strip(v.path) === '/' ? '' : strip(v.path);
    kept.set(majorOf(v.name), {
      name: v.name,
      prefix,
      routes: new Set(v.docs.map((d) => strip(d.path))),
      intro: strip(v.docs.find((d) => d.id === v.mainDocId).path),
    });
  }
}
const latestMajor = majorOf(versions[0].name);
const removing = versions.filter(
  (v) => majorOf(v.name) !== latestMajor && kept.get(majorOf(v.name)).name !== v.name
);
const keptNames = new Set(versions.filter((v) => !removing.includes(v)).map((v) => v.name));

const moved = new Map();
for (const rule of moves) {
  for (const from of [].concat(rule.from)) moved.set(strip(from), strip(rule.to));
}

const froms = new Set();
if (fs.existsSync(OUT)) {
  for (const rule of JSON.parse(fs.readFileSync(OUT, 'utf8'))) {
    for (const from of [].concat(rule.from)) {
      if (!keptNames.has(from.split('/')[1])) froms.add(from);
    }
  }
}
const before = froms.size;
for (const v of removing) {
  froms.add(`/${v.name}`);
  for (const d of v.docs) froms.add(strip(d.path));
}

const grouped = new Map();
const fallbacks = [];
for (const from of froms) {
  const [, version, ...rest] = from.split('/');
  const dst = kept.get(majorOf(version));
  const tail = rest.length ? `/${rest.join('/')}` : '';
  let to = dst.intro;
  if (tail && dst.routes.has(dst.prefix + tail)) {
    to = dst.prefix + tail;
  } else if (tail && moved.has(tail) && dst.routes.has(dst.prefix + moved.get(tail))) {
    to = dst.prefix + moved.get(tail);
  } else if (tail) {
    fallbacks.push(from);
  }
  if (!grouped.has(to)) grouped.set(to, []);
  grouped.get(to).push(from);
}

const rules = [...grouped]
  .map(([to, from]) => ({ from: from.sort(), to }))
  .sort((a, b) => a.to.localeCompare(b.to));
fs.writeFileSync(OUT, JSON.stringify(rules, null, 2) + '\n');

console.log(`${froms.size} redirects (${froms.size - before} new), ${fallbacks.length} to an introduction.`);
for (const from of fallbacks.sort()) console.log(`  introduction: ${from}`);
console.log(`Delete: ${removing.map((v) => v.name).join(', ') || 'nothing'}`);
