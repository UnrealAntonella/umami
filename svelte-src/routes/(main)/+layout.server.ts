import { redirect } from '@sveltejs/kit';
import { getConfig } from '@/lib/actions/getConfig';

export async function load({ locals, url }) {
  const { user } = locals;
  const { pathname } = url;
  const config = await getConfig();

  if (!user && pathname !== '/login' && !pathname.startsWith('/share/')) {
    throw redirect(307, '/login');
  }

  return {
    user,
    config,
  };
}
