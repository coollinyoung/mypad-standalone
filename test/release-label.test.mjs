import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import test from 'node:test';

test('desktop version shown on screen matches the installed version and package lock', () => {
  const metadata = file => JSON.parse(readFileSync(new URL('../' + file, import.meta.url), 'utf8'));
  const { version, releaseLabel } = metadata('package.json');
  const lock = metadata('package-lock.json');
  assert.equal(releaseLabel, version);
  assert.equal(lock.version, version);
  assert.equal(lock.packages[''].version, version);
});

test('New Taipei shortcuts keep the installed identity and match the teacher guides', () => {
  const read = name => readFileSync(new URL('../' + name, import.meta.url), 'utf8');
  const { build } = JSON.parse(read('package.json'));
  assert.equal(build.appId, 'tw.mypad.standalone');
  assert.equal(build.nsis.shortcutName, 'MyPad新北專用版');
  assert.equal(build.nsis.createDesktopShortcut, true);
  assert.equal(build.nsis.createStartMenuShortcut, true);
  for (const file of ['src/desktop/help.html', 'docs/installation/content.js']) {
    assert.ok(read(file).includes(build.nsis.shortcutName), file);
    assert.doesNotMatch(read(file), /MyPad 一鍵開啟看板/);
  }
});
