import assert from 'node:assert/strict';
import { cp, mkdtemp, readFile, readdir, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const skill = join(root, 'skills/jacky-saas-layout');
async function files(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const nested = await Promise.all(entries.map(e => e.isDirectory() ? files(join(dir, e.name)) : [join(dir, e.name)]));
  return nested.flat();
}
const packageFiles = await files(skill);
const main = await readFile(join(skill, 'SKILL.md'), 'utf8');
assert.match(main, /^---\r?\nname: jacky-saas-layout\r?\ndescription: "[^\r\n]+"\r?\n---/);
assert(main.length < 16000, 'Keep the entry point focused');
for (const path of [join(root, 'README.md'), ...packageFiles.filter(p => /\.(md|ya?ml)$/.test(p))]) {
  const content = await readFile(path, 'utf8');
  assert(!content.includes('\uFFFD'), `Invalid UTF-8 in ${path}`);
  assert(!/\p{Script=Cyrillic}/u.test(content), `Untranslated text in ${path}`);
  for (const [, target] of content.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)) {
    if (/^https?:/.test(target)) continue;
    const [file, fragment] = target.split('#');
    const destination = file ? resolve(dirname(path), file) : path;
    assert(destination.startsWith(root), `Nonportable link: ${target}`);
    const linked = await readFile(destination, 'utf8');
    if (fragment) {
      const anchors = [...linked.matchAll(/^#{1,6}\s+(.+)$/gm)].map(([, heading]) =>
        heading.trim().toLowerCase().replace(/[^\p{L}\p{N}_\s-]/gu, '').replace(/\s/g, '-'));
      assert(anchors.includes(decodeURIComponent(fragment)), `Missing heading anchor: ${target}`);
    }
  }
  if (path.startsWith(skill + sep)) {
    assert(!/\b[a-z]:[\\/]|\.cache[\\/]worktrees/i.test(content), `Nonportable workspace path in ${path}`);
  }
}
const metadata = await readFile(join(skill, 'agents/openai.yaml'), 'utf8');
assert.match(metadata, /default_prompt: .*\$jacky-saas-layout/);
const scratch = await mkdtemp(join(tmpdir(), 'jacky-skill-check-'));
try {
  const installed = join(scratch, '.agents/skills/jacky-saas-layout');
  await cp(skill, installed, { recursive: true, errorOnExist: true, force: false });
  assert.equal((await files(installed)).length, packageFiles.length);
  for (const source of packageFiles) {
    const copy = join(installed, relative(skill, source));
    assert.deepEqual(await readFile(copy), await readFile(source), `Install mismatch: ${copy}`);
  }
} finally {
  assert(resolve(scratch).startsWith(resolve(tmpdir()) + sep + 'jacky-skill-check-'), 'Unexpected cleanup target');
  await rm(scratch, { recursive: true, force: true });
}
console.log(`PASS: metadata, English text, local links/anchors, portability, UTF-8 and isolated install (${packageFiles.length} files)`);
