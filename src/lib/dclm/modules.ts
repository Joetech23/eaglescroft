import list from '../../../public/dclmpresents/modules.json';

/**
 * The modules on /dclmpresents/modules, newest first. The app looks codes up in public/dclmpresents/modules.json,
 * so name, code and link come from there. To publish one: put the file in public/dclmpresents/modules, add it to
 * modules.json, and describe it here.
 */
const ABOUT = [
  {
    id: 'covenant-sundays-2027', dates: 'Sundays 3, 10, 17, 24 and 31 January 2027', until: '2027-01-31', published: '2 January 2027', version: '1.2', size: '11 MB',
    text: 'The screens for the Covenant Sunday Services, in the gold of the official flyer. For Adult and for Campus, each with its own logo and colours.',
    title: 'covenant-title', alt: 'The title screen: Covenant Sunday Services 2027, with the dates 3, 10, 17, 24 and 31 January',
    screens: [['covenant-countdown', 'A countdown to the service on a gold medallion'], ['covenant-hymn', 'A verse of GHS 124 in the Campus colours'], ['covenant-verse', '2 Timothy 3:1 in large letters']],
    inside: ['Moving title and a countdown to 8:00 am', 'The order of service for 3 January, which you can change for the other Sundays', 'GHS 124, 125 and 215', 'Bible reading: 2 Timothy 3 and 4', 'Tithe and offering, with a place for the account details of your church', 'Screens for verses, hymns, points and lower thirds'],
  },
  {
    id: 'watch-night-2026', dates: 'Thursday 31 December 2026', until: '2027-01-01', published: '31 December 2026', version: '1.0', size: '4 MB',
    text: 'The screens for the last night of 2026, from the opening prayer to the New Year. For Adult and for Campus.',
    title: 'watch-night-title', alt: 'The title screen: Watch Night Service 2026 in front of a bright blue moon',
    screens: [['watch-night-programme', 'The programme of activities with its times'], ['watch-night-countdown', 'A countdown to the New Year'], ['watch-night-newyear', 'Happy New Year 2027']],
    inside: ['Moving title and a countdown to 9:00 pm', 'The whole programme with its times', 'Three songs', 'The countdown to midnight and Happy New Year 2027'],
  },
];

const find = (id: string) => {
  const m = list.modules.find((x) => x.id === id);
  if (!m) throw new Error(`${id} is not in modules.json`);
  return m;
};
export const MODULES = ABOUT.map((a) => ({ ...a, ...find(a.id) }));
export type Module = (typeof MODULES)[number];
export const modulePicture = (name: string) => `/dclmpresents/modules/pictures/${name}.webp`;
