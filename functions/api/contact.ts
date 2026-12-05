// Cloudflare Pages Function : POST /api/contact
import { handleContact, type ContactEnv } from '../_lib/contact.ts'

type Context = { request: Request; env: ContactEnv }

export const onRequest = ({ request, env }: Context) => handleContact(request, env)
