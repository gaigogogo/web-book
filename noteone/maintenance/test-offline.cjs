const fs = require('fs');
const vm = require('vm');
const assert = require('assert/strict');

const handlers = {};
const stored = new Map([['book-offline-v1', true]]);
let unregistered = false;
let navigated = 0;

const c = {
  caches: {
    keys: async () => [...stored.keys()],
    delete: async (k) => stored.delete(k),
  },
  self: {
    skipWaiting: async () => {},
    registration: { unregister: async () => { unregistered = true; } },
    clients: { matchAll: async () => [{ url: 'https://book.test/', navigate: async () => { navigated++; } }] },
    addEventListener: (n, cb) => { handlers[n] = cb; },
  },
};

vm.runInNewContext(fs.readFileSync('public/sw.js', 'utf8'), c);

(async () => {
  await new Promise((resolve) => handlers.activate({ waitUntil: (p) => p.then(resolve) }));
  assert.equal(stored.size, 0);
  assert.equal(unregistered, true);
  assert.equal(navigated, 1);
  console.log('PASS: offline cache removed, legacy Service Worker self-unregisters and clears caches');
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
