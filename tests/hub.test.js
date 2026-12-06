const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const b = require('../tools/build.js');
const root = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');

test('README, page and helper are built from tools.json', () => {
  assert.equal(read('README.md'), b.readme(), 'run npm run build');
  assert.equal(read('docs/index.html'), b.html());
  assert.equal(read('ai/claude/hoagie-tools/SKILL.md'), b.skill());
  const ai = require('../tools/build_ai.js');
  assert.equal(read('ai/chatgpt/instructions.md'), ai.gptInstructions());
  assert.ok(ai.gptInstructions().length < 8000, 'ChatGPT limit');
});

test('every tool is listed everywhere, with the fields the pages need', () => {
  for (const t of b.TOOLS) {
    for (const k of ['repo', 'name', 'for', 'does', 'kind', 'service']) assert.ok(t[k], t.repo + ' ' + k);
    assert.match(t.repo, /^(hwf|HWFGoogle)-[a-z-]+$/);
    if (t.copy) assert.match(t.copy, /^https:\/\/docs\.google\.com\/spreadsheets\/d\/[\w-]+\/copy$/);
    assert.ok(read('README.md').includes('https://github.com/Hoaggie78/' + t.repo));
    assert.ok(read('docs/index.html').includes('https://github.com/Hoaggie78/' + t.repo));
    assert.ok(read('ai/claude/hoagie-tools/SKILL.md').includes(t.name));
  }
});

test('every listed repo exists next to this one (local check)', { skip: !fs.existsSync(path.join(root, '..', '_template')) && 'only on the builder\'s machine' }, () => {
  for (const t of b.TOOLS) {
    const dir = t.repo.startsWith('HWFGoogle-') ? path.join(root, '..', '..', 'HWFGoogle', t.repo) : path.join(root, '..', t.repo === 'hwf-daily-numbers' ? 'daily-numbers' : t.repo);
    assert.ok(fs.existsSync(path.join(dir, 'README.md')), 'missing local repo ' + t.repo);
  }
});
