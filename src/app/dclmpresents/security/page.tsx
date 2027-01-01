import type { Metadata } from 'next';
import { Paper } from '@/components/dclm/Paper';
import { SECURITY } from '@/lib/dclm/legal';
import { latestRelease } from '@/lib/dclm/release';

export const metadata: Metadata = { title: SECURITY.title, description: SECURITY.lead };
/** Rebuilt at most every 5 minutes, so the fingerprint is the one of the newest release. */
export const revalidate = 300;

export default async function Page() {
  const { version, sha256 } = await latestRelease();
  const file = `DCLM-Present-Setup-${version}.exe`;
  return (
    <Paper
      page={SECURITY}
      extra={{
        check: (
          <>
            <p>Every file has a fingerprint, called SHA-256. If one letter of the file is changed, the fingerprint is different. To check yours:</p>
            <ol className="steps">
              <li>Open the folder where the file is. Click its address bar, type <code>powershell</code> and press <kbd>Enter</kbd>.</li>
              <li>Type this and press <kbd>Enter</kbd>:<pre><code>{`Get-FileHash .\\${file}`}</code></pre></li>
              <li>{sha256 ? <>Compare the long line with this one. Small or large letters do not matter.<pre><code>{sha256}</code></pre></> : <>Compare the long line with the one beside the file on our <a href="https://github.com/Joetech23/eaglescroft/releases" target="_blank" rel="noopener noreferrer">releases page on GitHub</a>.</>}</li>
            </ol>
            <p>If they are not the same, delete the file, get it again from our page, and tell us.</p>
          </>
        ),
      }}
    />
  );
}
