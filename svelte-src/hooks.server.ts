import { checkAuth } from '@/lib/auth';

export async function handle({ event, resolve }) {
  const auth = await checkAuth(event.request);

  if (auth) {
    event.locals.auth = auth;
    event.locals.user = auth.user;
  }

  return resolve(event);
}
