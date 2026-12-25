import { https } from '@/lib/dclm/site'

/**
 * The DCLM Present milestone, as the marketing site announces it: the pop-up every visitor sees
 * once, the thank-you notice on the home page, and the community card on the contact page.
 * To announce something new later, change the text here and bump `id` so everyone sees it again.
 */
export const milestone = {
  /** Stored in the visitor's browser once they close the pop-up. A new id shows it again. */
  id: 'dclm-present-100-churches',
  eyebrow: 'Thank you',
  title: '100+ churches in just days',
  body:
    'Within days of its release, more than 100 churches, fellowships and media teams asked for DCLM Present, from district and regional churches to DLCF campus fellowships across Nigeria. Thank you for trusting us with your service screens.',
  product: 'DCLM Present',
  productLine: 'The free Windows presentation app for Deeper Life media teams, built by Eaglescroft.',
  href: '/dclmpresents',
  downloadHref: '/dclmpresents/download',
  stats: [
    { value: '100+', label: 'churches and media teams' },
    { value: 'Free', label: 'for every DCLM media unit' },
    { value: 'Offline', label: 'Bible, hymns and screens' },
  ],
}

/** The DCLM Present WhatsApp community. NEXT_PUBLIC_DCLM_WHATSAPP_GROUP_URL in Vercel overrides it. */
export const communityUrl =
  https(process.env.NEXT_PUBLIC_DCLM_WHATSAPP_GROUP_URL, 'chat.whatsapp.com') ||
  'https://chat.whatsapp.com/GvvrngjuMiR7wAB2hufcQ0'
