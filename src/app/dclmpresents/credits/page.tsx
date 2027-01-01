import type { Metadata } from 'next';
import { Paper } from '@/components/dclm/Paper';
import { CREDITS } from '@/lib/dclm/legal';

export const metadata: Metadata = { title: CREDITS.title, description: CREDITS.lead };

export default function Page() {
  return <Paper page={CREDITS} />;
}
