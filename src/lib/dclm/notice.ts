/**
 * The short notice in the pop-up and in the strip at the top of the DCLM Present pages. Each visitor sees the pop-up once.
 * To announce something new, change the text here and change `id`, and everyone sees the pop-up again.
 * After the day in `until` both stop by themselves.
 */
export const NOTICE = {
  id: 'covenant-sundays-2027',
  until: '2027-01-31',
  tag: 'New module',
  title: 'Covenant Sunday Services',
  body: 'The screens for every Sunday in January are ready: the moving title, countdown, hymns and order of service.',
  code: 'COVENANT27',
  how: 'In DCLM Present 0.21.4, open Modules and type this code.',
  picture: '/dclmpresents/modules/pictures/covenant-title.webp',
  link: '/dclmpresents/modules',
  strip: 'The Covenant Sunday Services screens are ready.',
};

/** True until the end of the last day, by the clock of the visitor. */
export const noticeIsOn = () => Date.now() < new Date(`${NOTICE.until}T23:59:59`).getTime();
