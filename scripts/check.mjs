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
for (const path of [join(root, 'README.md'), ...packageFiles.filter(p => p.endsWith('.md'))]) {
  const content = await readFile(path, 'utf8');
  assert(!content.includes('\uFFFD'), `Invalid UTF-8 in ${path}`);
  for (const [, target] of content.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)) {
    if (/^(https?:|#)/.test(target)) continue;
    const destination = resolve(dirname(path), target.split('#')[0]);
    assert(destination.startsWith(root), `Nonportable link: ${target}`);
    await readFile(destination);
  }
  if (path.startsWith(skill + sep)) {
    assert(!/LTCE-|paca\.jacky09|C:\\|\.cache\/worktrees/.test(content), `Project coupling in ${path}`);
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
console.log(`PASS: metadata, local links, portability, UTF-8 and isolated install (${packageFiles.length} files)`);
