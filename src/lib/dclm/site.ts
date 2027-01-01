/** DCLM Present, hosted by Eaglescroft at eaglescroft.com.ng/dclmpresents. */
/** Used only when GitHub cannot be read. lib/dclm/release.ts finds the newest version by itself. */
export const VERSION = '0.21.4';
export const SIZE = '225 MB';
/** Every page, asset and API path of this site starts with this. */
export const BASE = '/dclmpresents';
export const asset = (p: string) => `${BASE}${p}`;
/** The installer, hosted on GitHub Releases (free, no download limit). DCLM_DOWNLOAD_URL in Vercel overrides it. */
export const DOWNLOAD_URL = 'https://github.com/Joetech23/eaglescroft/releases/download/dclm-present-v0.21.4/DCLM-Present-Setup-0.21.4.exe';

/** Only a real https link is ever shown. */
const https = (v: string | undefined, host?: string) => {
  try {
    const u = new URL(v ?? '');
    return u.protocol === 'https:' && (!host || u.hostname === host) ? u.href : '';
  } catch {
    return '';
  }
};

/** The DCLM Present WhatsApp community. NEXT_PUBLIC_DCLM_WHATSAPP_GROUP_URL in Vercel overrides it. */
export const GROUP_URL =
  https(process.env.NEXT_PUBLIC_DCLM_WHATSAPP_GROUP_URL, 'chat.whatsapp.com') || 'https://chat.whatsapp.com/GvvrngjuMiR7wAB2hufcQ0';
/** Digits with country code. A Nigerian number written 0814... becomes 234814... */
let number = (process.env.NEXT_PUBLIC_DCLM_WHATSAPP_NUMBER || '2348144848470').replace(/\D/g, '');
if (number.length === 11 && number.startsWith('0')) number = `234${number.slice(1)}`;
export const WHATSAPP_URL =
  number.length >= 10 ? `https://wa.me/${number}?text=${encodeURIComponent('Hello, please send me the DCLM Present download link.')}` : '';
/** Official contact for DCLM Present: WhatsApp and email. */
export const CONTACT_EMAIL = 'hello@eaglescroft.com.ng';
export const CONTACT_PHONE = '+234 814 484 8470';
export const CONTACT_WHATSAPP_URL =
  number.length >= 10 ? `https://wa.me/${number}?text=${encodeURIComponent('Hello, I have a question about DCLM Present.')}` : '';
export { https };
