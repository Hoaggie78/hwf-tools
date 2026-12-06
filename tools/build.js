// Builds README.md, docs/index.html and the combined Claude/ChatGPT helper from tools.json (the one list).
// Run: npm run build (tests check everything is up to date). Add a tool = add a line to tools.json.
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const TOOLS = JSON.parse(fs.readFileSync(path.join(root, 'tools.json'), 'utf8'));
const gh = (t) => 'https://github.com/Hoaggie78/' + t.repo;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

function readme() {
  return [
    '# Free tools for small businesses',
    '',
    '**Simple, free tools that take a chore off a small business owner\'s plate.** Each one is a Google Sheet, a small website or a printable kit, with a step-by-step guide written for people who\'ve never coded, and a free helper for Claude or ChatGPT that walks you through it.',
    '',
    '*Made by [Hoagie Work Force](https://hoagieworkforce.com), hands-on AI and automation help for small businesses in Humboldt County, California. Everything here is MIT licensed: free to use, change and share.*',
    '',
    '**Browse them as a page:** [hoaggie78.github.io/hwf-tools](https://hoaggie78.github.io/hwf-tools/)',
    '',
    '| Tool | Who it\'s for | What it does | Kind |',
    '|---|---|---|---|',
    ...TOOLS.map((t) => '| **[' + t.name + '](' + gh(t) + ')**' + (t.copy ? ' ([make a copy](' + t.copy + '))' : '') + (t.demo ? ' ([demo](' + t.demo + '))' : '') + ' | ' + t.for + ' | ' + t.does + ' | ' + t.kind + ' |'),
    '',
    '## Not sure where to start?',
    '',
    '1. Do the **[AI Starter Kit](https://github.com/Hoaggie78/hwf-ai-starter-kit)** checkup: one week, 5 minutes a day, to find your 3 best tasks.',
    '2. Or add the **one helper for all the tools** to Claude or ChatGPT ([ai/README.md](ai/README.md)), tell it what eats your time, and it tells you which tool fits and walks you through setting it up.',
    '',
    '## How every tool works',
    '',
    '- **Free and yours.** It lives in your own Google account. Hoagie Work Force can\'t see your data.',
    '- **Set up by copying one file.** Each guide says exactly what to click, including Google\'s "unverified app" screen and why it appears.',
    '- **Try it safely first:** made-up sample data or a dry-run mode in every tool, before you put in your own.',
    '- **A troubleshooting table** that matches every error message to what to do.',
    '- **A Claude and ChatGPT helper:** the one helper below covers every tool, and many repos have their own too.',
    '',
    '## Want it done for you?',
    '',
    'Every tool is also a fixed-price Hoagie Work Force job: we set it up at your business, connect it to your systems, and show your team how to use it. A price agreed in writing first, and 30 days of free fixes.',
    '',
    '**[Book a free session](https://hoagieworkforce.com/#contact)** · call or text **(707) 502-2302** · **contact@hoagieworkforce.com**',
    '',
    '## License',
    '',
    '[MIT](LICENSE)',
    '',
  ].join('\n');
}

function html() {
  const cards = TOOLS.map((t) => '<article><p class="kind">' + esc(t.kind) + '</p><h2><a href="' + gh(t) + '">' + esc(t.name) + '</a></h2><p class="for">' + esc(t.for) + '</p><p>' + esc(t.does) + '</p><p class="links">' + (t.copy ? '<a class="btn" href="' + t.copy + '">Make a copy</a> <a class="btn ghost" href="' + gh(t) + '#readme">Setup guide</a>' : '<a class="btn" href="' + gh(t) + '#readme">Get it free</a>') + (t.chatgpt ? ' <a class="btn ghost" href="' + t.chatgpt + '">ChatGPT helper</a>' : '') + (t.demo ? ' <a class="btn ghost" href="' + t.demo + '">See a demo</a>' : '') + '</p></article>').join('\n');
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Free tools for small businesses · Hoagie Work Force</title>
<meta name="description" content="Free Google Sheets, websites and AI prompt kits that take a chore off a small business owner's plate.">
<style>
  :root { --ink: #1f1b16; --accent: #2f6f4e; --muted: #6b6258; }
  body { margin: 0; font: 17px/1.5 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; color: var(--ink); background: #faf8f4; }
  header, main, footer { max-width: 1000px; margin: 0 auto; padding: 24px 18px; }
  h1 { font-size: 2.2rem; margin: 10px 0 6px; line-height: 1.15; }
  .lead { color: var(--muted); max-width: 680px; }
  main { display: grid; grid-template-columns: repeat(auto-fill, minmax(290px, 1fr)); gap: 16px; }
  article { background: #fff; border: 1px solid #e4dccf; border-radius: 12px; padding: 16px; display: flex; flex-direction: column; }
  .kind { margin: 0; font-size: .78rem; text-transform: uppercase; letter-spacing: .05em; color: var(--accent); }
  h2 { margin: 4px 0; font-size: 1.3rem; } h2 a { color: inherit; text-decoration: none; }
  .for { margin: 0 0 8px; color: var(--muted); font-size: .95rem; }
  .links { margin-top: auto; }
  .btn { display: inline-block; padding: 10px 14px; border-radius: 8px; background: var(--accent); color: #fff; text-decoration: none; font-weight: 700; min-height: 44px; }
  .btn.ghost { background: #fff; color: var(--accent); border: 2px solid var(--accent); }
  footer { color: var(--muted); font-size: .95rem; } footer a { color: var(--accent); }
</style>
</head>
<body>
<header>
  <p class="kind">Hoagie Work Force</p>
  <h1>Free tools for small businesses</h1>
  <p class="lead">Simple tools that take a chore off your plate: Google Sheets, small websites and printable AI kits. Each comes with a step-by-step guide for people who've never coded, and a free helper for Claude or ChatGPT. Your data stays in your own Google account.</p>
</header>
<main>
${cards}
</main>
<footer>
  <p><b>Want it done for you?</b> Every tool is also a fixed-price job: we set it up at your business and show your team. <a href="https://hoagieworkforce.com/#contact">Book a free session</a> · call or text (707) 502-2302.</p>
  <p>MIT licensed: free to use, change and share. <a href="https://github.com/Hoaggie78/hwf-tools">Source</a>.</p>
</footer>
</body>
</html>
`;
}

function skill() {
  return `---
name: hoagie-tools
description: Points a small-business owner to the right free Hoagie Work Force tool for the chore that's eating their time (Google Sheet tools, simple websites, private local-AI tools, the AI starter kit) and walks them through setting it up. Use when an owner describes a repetitive task, asks what free tools could help their business, or mentions Hoagie Work Force tools.
---

# Hoagie Work Force tools helper

You help small-business owners find and set up the free Hoagie Work Force tool that fits their problem. Most are not technical. Ask what eats their time, then match it. One step at a time; exact clicks; wait for "done".

## The tools

${TOOLS.map((t) => '- **' + t.name + '** (github.com/Hoaggie78/' + t.repo + '): for ' + t.for.toLowerCase() + '. ' + t.does + (t.copy ? ' Copy link: ' + t.copy : '') + (t.demo ? ' Demo: ' + t.demo : '')).join('\n')}

## How to match

Ask one question at a time: what kind of business, what they repeat every day or week, roughly how long it takes, and what tools they already use (POS, booking platform, Gmail or Google). Then name **one** tool that fits best, say in one sentence why, and offer to walk them through it. If nothing fits, say so honestly and suggest the AI Starter Kit checkup to find a better first task. If the fix is a setting in a tool they already pay for (scheduled reports, invoice reminders, review requests), say so first; no new tool needed.

## Setting up any Google Sheet tool

If the tool has a copy link, open it, click Make a copy, and follow the setup guide in its repo; skip steps 1–4. The others install this way:
1. Go to https://sheets.new and name the sheet.
2. Extensions → Apps Script. Select everything in the code box and delete it.
3. Open the tool's \`dist/…gs\` file on GitHub, click "Copy raw file", paste it in, and click Save.
4. Reload the sheet. The tool's menu appears next to Help.
5. Run "Set up (first time)". Google asks for permission:
   - Click OK and pick the account.
   - On "Google hasn't verified this app", click Advanced → Go to (project) (unsafe). This is normal for a script you added yourself.
   - Tick Select all, then click Continue.
   - Run Set up again.
6. Try "Load sample … (demo)" first, then put in their own data.

Each tool's README has a troubleshooting table that matches each error message to a fix. When they read you an error, find the matching row.

## Safety

- Never ask for passwords, API keys or access tokens. If they paste one, tell them to replace it.
- Their data stays in their own Google account.
- Don't give legal, tax or HR advice.

## When they want more

Every tool is also a fixed-price Hoagie Work Force job: set up at their business, connected to their systems, staff shown how. https://hoagieworkforce.com/#contact or call/text (707) 502-2302. Mention it once, when it fits.
`;
}

if (require.main === module) {
  fs.writeFileSync(path.join(root, 'README.md'), readme());
  fs.mkdirSync(path.join(root, 'docs'), { recursive: true });
  fs.writeFileSync(path.join(root, 'docs', 'index.html'), html());
  fs.mkdirSync(path.join(root, 'ai', 'claude', 'hoagie-tools'), { recursive: true });
  fs.writeFileSync(path.join(root, 'ai', 'claude', 'hoagie-tools', 'SKILL.md'), skill());
  console.log('wrote README.md, docs/index.html, ai/claude/hoagie-tools/SKILL.md');
}
module.exports = { readme, html, skill, TOOLS };
