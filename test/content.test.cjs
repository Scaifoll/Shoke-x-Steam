const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync('content.js', 'utf8');

for (const path of ['/profiles/76561198000000000', '/id/example', '/profiles/abc']) {
  test('initial render for ' + path, async () => {
    let count = 0;
    const block = { parentNode: { insertBefore() { count++; } } };
    const document = {
      querySelector: () => block,
      getElementById: () => null,
      getElementsByTagName: () => [{ textContent: 'g_rgProfileData = {"steamid":"76561198000000000"};' }],
      createElement: () => ({ style: {}, appendChild() {}, addEventListener() {} })
    };
    class MutationObserver { observe() {} disconnect() {} }
    await vm.runInNewContext(source, { window: { location: { pathname: path } }, document, MutationObserver });
    assert.equal(count, path.endsWith('abc') ? 0 : 1);
  });
}
