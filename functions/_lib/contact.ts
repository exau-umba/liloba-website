// Envoi du formulaire de contact par e-mail (service Resend). Aucune donnée n'est gardée côté site :
// le message est transmis à la boîte de Liloba, puis oublié.
import { contactLimits, contactTopics } from '../../src/content/contactTopics.ts'

export type ContactEnv = {
  /** Clé de l'API Resend : secret de Cloudflare Pages, jamais dans le dépôt. */
  RESEND_API_KEY?: string
  /** Boîte qui reçoit les messages. */
  CONTACT_TO?: string
  /** Expéditeur (adresse de test de Resend tant qu'aucun domaine n'est vérifié). */
  CONTACT_FROM?: string
}

type Send = (input: string, init: RequestInit) => Promise<Response>

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MAX_BODY_BYTES = 20_000

function json(status: number, data: Record<string, unknown>) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  })
}

/** Une seule ligne, sans caractères de contrôle (objet de l'e-mail). */
function oneLine(value: string) {
  const cleaned = Array.from(value, (c) => {
    const code = c.charCodeAt(0)
    return code < 32 || code === 127 ? ' ' : c
  }).join('')
  return cleaned.replace(/ {2,}/g, ' ').trim()
}

export async function handleContact(request: Request, env: ContactEnv, send: Send = fetch): Promise<Response> {
  if (request.method !== 'POST') return json(405, { error: 'method' })

  // Seul le site lui-même peut envoyer (pas un autre site qui posterait ici).
  const origin = request.headers.get('Origin')
  if (origin && new URL(origin).host !== new URL(request.url).host) return json(403, { error: 'origin' })

  const raw = await request.text()
  if (raw.length > MAX_BODY_BYTES) return json(413, { error: 'size' })

  let data: Record<string, unknown>
  try {
    data = JSON.parse(raw) as Record<string, unknown>
  } catch {
    return json(400, { error: 'json' })
  }

  const str = (key: string) => (typeof data[key] === 'string' ? (data[key] as string).trim() : '')
  const topic = contactTopics.find((t) => t.id === str('topic'))
  const name = oneLine(str('name'))
  const email = oneLine(str('email'))
  const message = str('message')
  const honeypot = str('website')
  const elapsed = typeof data.elapsed === 'number' ? data.elapsed : 0

  // Robots : champ caché rempli ou formulaire rempli trop vite. On répond « ok » sans rien envoyer.
  if (honeypot || elapsed < contactLimits.minFillMs) return json(200, { ok: true })

  if (
    !topic ||
    name.length > contactLimits.name ||
    email.length > contactLimits.email ||
    !EMAIL_RE.test(email) ||
    message.length < contactLimits.messageMin ||
    message.length > contactLimits.messageMax
  ) {
    return json(422, { error: 'invalid' })
  }

  if (!env.RESEND_API_KEY) return json(503, { error: 'unavailable' })

  const response = await send('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: env.CONTACT_FROM || 'Liloba <onboarding@resend.dev>',
      to: [env.CONTACT_TO || 'liloba.bible@gmail.com'],
      reply_to: email,
      subject: `[Liloba] ${topic.label} · ${name || 'Sans prénom'}`,
      text: [
        `Rubrique : ${topic.label}`,
        `Prénom : ${name || '(non donné)'}`,
        `E-mail : ${email}`,
        '',
        message,
        '',
        '—',
        'Envoyé depuis le formulaire de contact du site Liloba. Réponds directement à cet e-mail.',
      ].join('\n'),
    }),
  })

  if (!response.ok) return json(502, { error: 'send' })
  return json(200, { ok: true })
}
