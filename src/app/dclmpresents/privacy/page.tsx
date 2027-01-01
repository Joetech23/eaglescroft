import type { Metadata } from 'next';
import { Paper } from '@/components/dclm/Paper';
import { PRIVACY } from '@/lib/dclm/legal';

export const metadata: Metadata = { title: PRIVACY.title, description: PRIVACY.lead };

export default function Page() {
  return <Paper page={PRIVACY} />;
}
