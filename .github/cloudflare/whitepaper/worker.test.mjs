import test from 'node:test';
import assert from 'node:assert/strict';
import worker from './worker.js';

test('serve only the fixed whitepaper and preserve PDF reader requests', async t => {
  const url = 'https://lgcx.org/LGCX-Whitepaper.pdf?v=test';
  const get = () => worker.fetch(new Request(url));
  let upstream;
  const mock = t.mock.method(globalThis, 'fetch', async (target, options) => {
    assert.equal(target, 'https://lgcx.pages.dev/LGCX-Whitepaper.pdf');
    assert.equal(options.redirect, 'manual');
    assert.equal(options.cache, 'no-store');
    assert.equal(options.headers.has('Cookie'), false);
    assert.equal(options.headers.has('Authorization'), false);
    return upstream;
  });
  assert.equal((await worker.fetch(new Request(url, {method:'POST'}))).status, 405);
  assert.equal(mock.mock.callCount(), 0);
  for (const status of [200, 206, 304, 412, 416]) {
    upstream = new Response(status === 304 ? null : 'body', {
      status, headers: {'Content-Type':'application/pdf', 'Content-Range':'bytes */4'},
    });
    const result = await worker.fetch(new Request(url, {
      headers: {Range:'bytes=0-3', Cookie:'test', Authorization:'test'},
    }));
    assert.equal(result.status, status);
    assert.equal(mock.mock.calls.at(-1).arguments[1].headers.get('Range'), 'bytes=0-3');
    assert.equal(await result.text(), status < 300 ? 'body' : '');
    if (status === 416) assert.equal(result.headers.get('Content-Range'), 'bytes */4');
  }
  upstream = new Response(null, {headers:{'Content-Type':'application/pdf'}});
  assert.equal((await worker.fetch(new Request(url, {method:'HEAD'}))).status, 200);
  assert.equal(mock.mock.calls.at(-1).arguments[1].method, 'HEAD');
  for (const status of [200, 206, 302, 404, 500]) {
    upstream = new Response('error', {status, headers:{'Content-Type':'text/html'}});
    const result = await get();
    assert.equal(result.status, 502);
    assert.equal(result.headers.get('Cache-Control'), 'no-store');
    assert.equal(result.body, null);
  }
  mock.mock.mockImplementation(async () => { throw new Error('offline'); });
  assert.equal((await get()).status, 502);
});
