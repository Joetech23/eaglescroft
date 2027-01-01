import { DOWNLOAD_URL, SIZE, VERSION } from './site';

/** The newest DCLM Present installer, as the site shows and emails it. */
export interface Release { version: string; size: string; url: string; published: string | null; /** SHA-256 of the installer, from GitHub. */ sha256?: string }

export const RELEASES_REPO = 'Joetech23/eaglescroft';
const FALLBACK: Release = { version: VERSION, size: SIZE, url: DOWNLOAD_URL, published: null };

interface GhAsset { name: string; size: number; state: string; browser_download_url: string; digest?: string | null }
interface GhRelease { tag_name: string; draft: boolean; prerelease: boolean; published_at: string | null; assets?: GhAsset[] }

/**
 * Finds the newest published GitHub release whose tag starts with "dclm-present" and holds a
 * DCLM-Present-Setup-<version>.exe. Publishing a new release is all it takes to update the site and
 * the emails: the answer is cached for 5 minutes, and the built-in link is used if GitHub is unreachable.
 */
export async function latestRelease(): Promise<Release> {
  try {
    const r = await fetch(`https://api.github.com/repos/${RELEASES_REPO}/releases?per_page=30`, {
      headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'eaglescroft-dclmpresents' },
      next: { revalidate: 300, tags: ['dclm-release'] },
      signal: AbortSignal.timeout(6000),
    });
    if (!r.ok) throw new Error(`GitHub answered ${r.status}`);
    const list = (await r.json()) as GhRelease[];
    const found = list
      .filter((rel) => !rel.draft && !rel.prerelease && rel.tag_name.startsWith('dclm-present'))
      .flatMap((rel) =>
        (rel.assets ?? [])
          .filter((a) => a.state === 'uploaded' && /^DCLM-Present-Setup-[\d.]+\.exe$/i.test(a.name))
          .map((a) => ({ rel, a, version: a.name.replace(/^DCLM-Present-Setup-|\.exe$/gi, '') })),
      )
      .sort((x, y) => compare(y.version, x.version))[0];
    if (!found) return FALLBACK;
    return {
      version: found.version,
      size: `${Math.round(found.a.size / 1_000_000)} MB`,
      url: found.a.browser_download_url,
      published: found.rel.published_at,
      sha256: /^sha256:([0-9a-f]{64})$/.exec(found.a.digest ?? '')?.[1],
    };
  } catch (e) {
    console.error('DCLM Present: could not read GitHub releases, using the built-in link.', (e as Error).message);
    return FALLBACK;
  }
}

/** Compares 0.18.0 and 0.9.2 as version numbers, not as text. */
function compare(a: string, b: string) {
  const pa = a.split('.').map(Number), pb = b.split('.').map(Number);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const d = (pa[i] ?? 0) - (pb[i] ?? 0);
    if (d) return d;
  }
  return 0;
}
