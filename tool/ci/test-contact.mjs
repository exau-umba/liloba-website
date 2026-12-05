// Tests de la fonction de contact (functions/_lib/contact.ts), sans envoi réel : l'appel à Resend est simulé.
// Lancer : npm run test:functions
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { handleContact } from '../../functions/_lib/contact.ts'

const URL_ = 'https://liloba-website.pages.dev/api/contact'
const env = { RESEND_API_KEY: 'cle-de-test' }
const valid = {
  topic: 'suggestion',
  name: 'Grâce',
  email: 'grace@example.com',
  message: 'Ajouter le thème de la paix.',
  website: '',
  elapsed: 8000,
}

function post(body, headers = {}) {
  return new Request(URL_, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Origin: 'https://liloba-website.pages.dev', ...headers },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  })
}

function fakeSend(status = 200) {
  const calls = []
  const send = async (url, init) => {
    calls.push({ url, init, payload: JSON.parse(init.body) })
    return new Response('{}', { status })
  }
  return { send, calls }
}

test('un message valide part chez Resend, avec réponse possible à la personne', async () => {
  const { send, calls } = fakeSend()
  const res = await handleContact(post(valid), env, send)
  assert.equal(res.status, 200)
  assert.equal(calls.length, 1)
  assert.equal(calls[0].url, 'https://api.resend.com/emails')
  assert.equal(calls[0].init.headers.Authorization, 'Bearer cle-de-test')
  assert.deepEqual(calls[0].payload.to, ['liloba.bible@gmail.com'])
  assert.equal(calls[0].payload.reply_to, 'grace@example.com')
  assert.equal(calls[0].payload.subject, '[Liloba] Faire une suggestion · Grâce')
  assert.match(calls[0].payload.text, /Ajouter le thème de la paix\./)
  assert.equal(res.headers.get('Cache-Control'), 'no-store')
})

test('robots : champ caché rempli ou envoi trop rapide → « ok » mais rien n’est envoyé', async () => {
  for (const body of [
    { ...valid, website: 'spam.example' },
    { ...valid, elapsed: 500 },
  ]) {
    const { send, calls } = fakeSend()
    const res = await handleContact(post(body), env, send)
    assert.equal(res.status, 200)
    assert.equal(calls.length, 0)
  }
})

test('données invalides refusées', async () => {
  const cases = [
    { ...valid, topic: 'inconnue' },
    { ...valid, email: 'pas-un-email' },
    { ...valid, message: 'abc' },
    { ...valid, message: 'x'.repeat(5001) },
    { ...valid, name: 'x'.repeat(81) },
  ]
  for (const body of cases) {
    const { send, calls } = fakeSend()
    const res = await handleContact(post(body), env, send)
    assert.equal(res.status, 422, JSON.stringify(body).slice(0, 60))
    assert.equal(calls.length, 0)
  }
})

test('autre site, mauvaise méthode, JSON cassé, trop gros', async () => {
  const { send, calls } = fakeSend()
  assert.equal((await handleContact(post(valid, { Origin: 'https://autre.example' }), env, send)).status, 403)
  assert.equal((await handleContact(new Request(URL_), env, send)).status, 405)
  assert.equal((await handleContact(post('{pas du json'), env, send)).status, 400)
  assert.equal((await handleContact(post('x'.repeat(20_001)), env, send)).status, 413)
  assert.equal(calls.length, 0)
})

test('sans clé : service indisponible ; Resend en erreur : 502', async () => {
  assert.equal((await handleContact(post(valid), {}, fakeSend().send)).status, 503)
  assert.equal((await handleContact(post(valid), env, fakeSend(500).send)).status, 502)
})

test('retours à la ligne retirés de l’objet de l’e-mail', async () => {
  const { send, calls } = fakeSend()
  await handleContact(post({ ...valid, name: 'Grâce\r\nBcc: x@example.com' }), env, send)
  assert.equal(calls[0].payload.subject.includes('\n'), false)
})
