const test = require('node:test');
const assert = require('node:assert');
const createServer = require('../src/server');

const server = createServer();
const send = (method, url, payload) => server.inject({ method, url, payload });
const note = { title: 'Belajar', tags: ['node'], body: 'Hapi' };

test('membuat, membaca, mengubah, dan menghapus catatan', async () => {
  const created = await send('POST', '/notes', note);
  assert.strictEqual(created.statusCode, 201);
  const url = `/notes/${created.result.data.noteId}`;

  assert.strictEqual((await send('GET', url)).result.data.note.title, 'Belajar');
  assert.strictEqual((await send('GET', '/notes')).result.data.notes.length, 1);
  assert.strictEqual((await send('PUT', url, { ...note, title: 'Baru' })).statusCode, 200);
  assert.strictEqual((await send('GET', url)).result.data.note.title, 'Baru');
  assert.strictEqual((await send('DELETE', url)).statusCode, 200);
  assert.strictEqual((await send('GET', url)).statusCode, 404);
});

test('menolak catatan yang tidak lengkap', async () => {
  assert.strictEqual((await send('POST', '/notes')).statusCode, 400);
  assert.strictEqual((await send('POST', '/notes', { ...note, title: ' ' })).statusCode, 400);
  assert.strictEqual((await send('PUT', '/notes/x', { title: 'a' })).statusCode, 400);
});

test('id yang tidak ada menghasilkan 404', async () => {
  assert.strictEqual((await send('PUT', '/notes/x', note)).statusCode, 404);
  assert.strictEqual((await send('DELETE', '/notes/x')).statusCode, 404);
});
