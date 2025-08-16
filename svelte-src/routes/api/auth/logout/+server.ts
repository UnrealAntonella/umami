import redis from '@/lib/redis';
import { json } from '@sveltejs/kit';

export async function POST({ request }) {
  if (redis.enabled) {
    const token = request.headers.get('authorization')?.split(' ')?.[1];

    if (token) {
      await redis.client.del(token);
    }
  }

  return json({ ok: true });
}
