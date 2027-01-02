'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { NOTICE, noticeIsOn } from '@/lib/dclm/notice';

/** One line above the header that stays until the last day of the notice. Not on the page it leads to. */
export function NoticeStrip() {
  const [on, setOn] = useState(true);
  const path = usePathname();
  useEffect(() => setOn(noticeIsOn()), []);
  if (!on || path === NOTICE.link) return null;
  return <Link href={NOTICE.link} className="strip"><span>{NOTICE.strip}</span> <b>Code {NOTICE.code}</b></Link>;
}
