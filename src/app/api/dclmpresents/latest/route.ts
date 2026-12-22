import { latestRelease } from '@/lib/dclm/release';

/**
 * The newest DCLM Present version, for the app to check and say "A new version is ready".
 * GET /api/dclmpresents/latest  ->  { version, size, url, published, page }
 */
export const revalidate = 300;

export async function GET() {
  const r = await latestRelease();
  return Response.json(
    { ...r, page: 'https://www.eaglescroft.com.ng/dclmpresents/download' },
    { headers: { 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'public, max-age=60, s-maxage=300' } },
  );
}
