import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import { Footer, Header } from '@/components/dclm/Chrome';
import { NoticePopup } from '@/components/dclm/NoticePopup';
import { NoticeStrip } from '@/components/dclm/NoticeStrip';
import './dclm.css';

/**
 * DCLM Present lives on the Eaglescroft site at /dclmpresents. It sits outside the (site) group, so it
 * has none of the Eaglescroft header or footer, and its styles are scoped under .dp (see dclm.css).
 */
const archivo = localFont({ src: './fonts/Archivo.woff2', variable: '--archivo', weight: '100 900', declarations: [{ prop: 'font-stretch', value: '62% 125%' }], display: 'swap' });
const montserrat = localFont({ src: './fonts/Montserrat.woff2', variable: '--montserrat', weight: '100 900', display: 'swap', preload: false });

const description = 'A free Windows app for Deeper Life media units: Bible verses, hymns, message points, lower thirds, countdowns, cameras, recording and voice control.';

export const metadata: Metadata = {
  title: { absolute: 'DCLM Present: free church presentation app', template: '%s | DCLM Present' },
  description,
  applicationName: 'DCLM Present',
  keywords: ['DCLM Present', 'Deeper Life', 'church presentation software', 'church projector software', 'media unit', 'free Windows app'],
  openGraph: { type: 'website', siteName: 'DCLM Present', title: 'DCLM Present: free church presentation app', description, url: '/dclmpresents', images: [{ url: '/dclmpresents/shots/og.jpg', width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image', title: 'DCLM Present: free church presentation app', description, images: ['/dclmpresents/shots/og.jpg'] },
};
export const viewport: Viewport = { themeColor: '#8F0214' };

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className={`dp ${archivo.variable} ${montserrat.variable}`}>
      <a href="#main" className="skip">Skip to content</a>
      <NoticeStrip />
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <NoticePopup />
    </div>
  );
}
