import type { Metadata } from 'next';
import { Paper } from '@/components/dclm/Paper';
import { TERMS } from '@/lib/dclm/legal';

export const metadata: Metadata = { title: TERMS.title, description: TERMS.lead };

export default function Page() {
  return <Paper page={TERMS} />;
}
