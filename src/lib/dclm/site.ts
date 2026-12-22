/** DCLM Present, hosted by Eaglescroft at eaglescroft.com.ng/dclmpresents. */
export const VERSION = '0.18.0';
export const SIZE = '218 MB';
/** Every page, asset and API path of this site starts with this. */
export const BASE = '/dclmpresents';
export const asset = (p: string) => `${BASE}${p}`;
/** The installer, hosted on GitHub Releases (free, no download limit). DCLM_DOWNLOAD_URL in Vercel overrides it. */
export const DOWNLOAD_URL = 'https://github.com/Joetech23/eaglescroft/releases/download/dclm-present-v0.17.0/DCLM-Present-Setup-0.18.0.exe';

/** Only a real https link is ever shown. */
const https = (v: string | undefined, host?: string) => {
  try {
    const u = new URL(v ?? '');
    return u.protocol === 'https:' && (!host || u.hostname === host) ? u.href : '';
  } catch {
    return '';
  }
};

export const GROUP_URL = https(process.env.NEXT_PUBLIC_DCLM_WHATSAPP_GROUP_URL, 'chat.whatsapp.com');
/** Digits with country code. A Nigerian number written 0814... becomes 234814... */
let number = (process.env.NEXT_PUBLIC_DCLM_WHATSAPP_NUMBER || '2348144848470').replace(/\D/g, '');
if (number.length === 11 && number.startsWith('0')) number = `234${number.slice(1)}`;
export const WHATSAPP_URL =
  number.length >= 10 ? `https://wa.me/${number}?text=${encodeURIComponent('Hello, please send me the DCLM Present download link.')}` : '';
export { https };
