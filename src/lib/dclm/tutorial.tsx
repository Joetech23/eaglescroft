import type { ReactNode } from 'react';

type Shot = { src: string; alt: string; w: number; h: number; cap?: string };
export type Guide = { id: string; at: number; title: string; intro: string; steps: ReactNode[]; shots?: Shot[]; tips?: ReactNode[] };

const K = ({ children }: { children: ReactNode }) => <kbd>{children}</kbd>;
const crop = (src: string, alt: string, cap?: string): Shot => ({ src, alt, cap, w: 1520, h: 854 });

export const GUIDES: Guide[] = [
  {
    id: 'install', at: 26, title: 'Install the app',
    intro: 'You need a computer with Windows 10 or 11. After the download, the Bible and hymns work without internet.',
    steps: [
      <>Download the app from the <a href="/dclmpresents/download">download page</a> and open the file.</>,
      <>Windows may say it protected your PC, because the app is new. Check that the file came from our page, then click <b>More info</b> and <b>Run anyway</b>.</>,
      <>The first time it opens, the app offers a one-minute tour. Press <b>Next</b> to take it, or <b>Skip tour</b>.</>,
    ],
    shots: [{ src: 'tour', w: 1240, h: 698, alt: 'The welcome box of the tour, with Skip tour and Next buttons' }],
    tips: [<>To see the tour again, press <K>?</K> and click <b>Take the tour again</b>.</>],
  },
  {
    id: 'screen', at: 68, title: 'Know your screen',
    intro: 'Learn this one rule and the rest is easy: click something to prepare it in Preview, then press Take to show it to the church.',
    steps: [
      <><b>Order of service.</b> Everything that will happen, from top to bottom.</>,
      <><b>Preview.</b> What is coming next. Only you can see it.</>,
      <><b>Program.</b> What the whole church is seeing now.</>,
      <><b>Steps.</b> The verses, hymn lines or message points of the item you clicked.</>,
      <><b>Library.</b> Bible, GHS, Songs, Message, Lower third, Loops, Media, Stage, Modules and Voice.</>,
      <><b>Take bar.</b> Take, Next, Clear, the background, Style, Logo and Black.</>,
    ],
  },
  {
    id: 'service', at: 119, title: 'Prepare the order of service',
    intro: 'Do this before the day. On the day you only go down the list.',
    steps: [
      <>Click <b>File</b> and choose a template: Sunday Worship Service, Monday Bible Study or Thursday Revival Hour. You can also start blank.</>,
      <>Click <b>+ Add</b> and choose what you need: a hymn, a Bible passage, a message sheet, slides, pictures or a video.</>,
      <>Click <b>Edit</b> on the right to change its name and words.</>,
      <>Drag an item up or down to change the order. The small buttons beside it copy it or remove it.</>,
      <>To take the service to another computer, click <b>File</b>, then <b>Save as</b>. Double-click that file on the other computer to open it.</>,
    ],
    shots: [{ src: 'service', w: 1240, h: 698, alt: 'The Add menu open, listing loop, message sheet, Bible passage, hymn, slides, pictures, video, live capture and section' }],
    tips: [<>The app keeps your work as you go, even before you save a file.</>, <>Zoom or a webcast can also be an item: choose <b>Live capture</b>.</>],
  },
  {
    id: 'bible', at: 164, title: 'Show a Bible verse',
    intro: 'This is the part you will use most. The whole King James Bible is inside.',
    steps: [
      <>Click <b>Bible</b>, or press <K>F2</K>.</>,
      <>Type the reference the short way, like <code>jn 3 16</code>, <code>rom 5:1-11</code> or <code>ps 23</code>.</>,
      <>Press <K>Enter</K>. The verse is on the screen.</>,
      <>Press <K>→</K> for the next verse and <K>←</K> to go back.</>,
      <>Press <K>Esc</K> to clear the screen.</>,
    ],
    shots: [crop('bible', 'jn 3 16 typed in the Bible tab, with John 3:16 in Preview and on air in Program')],
    tips: [
      <>Forgot the reference? Type words you remember, like <code>the lord is my shepherd</code>.</>,
      <><b>A+</b> makes the words bigger and <b>A−</b> makes them smaller.</>,
      <><b>Lower third</b> shows the verse at the bottom, over your camera. <b>Just this verse</b> shows it alone on the full screen.</>,
    ],
  },
  {
    id: 'hymns', at: 217, title: 'Hymns and choir songs',
    intro: 'The GHS hymn book is inside. Choir songs and choruses are yours to add.',
    steps: [
      <>Click <b>GHS</b>, or press <K>F3</K>. Type the hymn number, or some of its words.</>,
      <>Press <K>Enter</K>. The hymn opens with its title. Press <K>→</K> to move through the lines.</>,
      <>To keep the hymn in the order of service, click <b>+ Add</b> beside it.</>,
      <>For a choir song, open <b>Songs</b> and click <b>New song</b>. Put the title on the first line. Start each verse with its number and the chorus with <code>Chorus:</code>, then save.</>,
    ],
    shots: [crop('hymns', 'Hymn 6, Yield Not to Temptation, opened from the GHS tab with its title on air')],
    tips: [<>The chorus comes back by itself after every verse of a hymn.</>, <>You type a song once. It stays in your library for every service.</>],
  },
  {
    id: 'message', at: 253, title: 'Message points and lower thirds',
    intro: 'When you receive the outline, type it once. Then bring the points up as the preacher moves.',
    steps: [
      <>Open <b>Message</b>. Type one line for each point: the label, the words, then the Bible reference.</>,
      <>Choose the look. <b>Lower third</b> is for the live stream. <b>Full screen</b> is for the projector. There is also a card and a band.</>,
      <>Click <b>+ Add</b>. Every point becomes a step in the service.</>,
      <>During the message, press <b>Take</b>, then <b>Next</b> for each point.</>,
      <>For a quick name or notice, open <b>Lower third</b>, type it and press <b>Take</b>. You can change the style and colours of every lower third here too.</>,
    ],
    shots: [crop('message', 'A message outline typed in the Message tab, with lower third, full screen, card and band styles below it')],
    tips: [<>Write each line like this: <code>POINT 1: The Shepherd who gives His life | John 10:11</code></>, <>To hide only the lower third, press <K>Shift</K> + <K>Esc</K>.</>],
  },
  {
    id: 'loops', at: 301, title: 'Loops, pictures and videos',
    intro: 'A loop is a moving screen that plays until you take something else. Use one before the service and between programmes.',
    steps: [
      <>Open <b>Loops</b> and click any style to see it in Preview. There is a countdown, programme list, Bible reading, standby, thank you and more.</>,
      <>Click <b>Edit</b> to add it to the service, then change the words and the time.</>,
      <>For pictures and videos, open <b>Media</b> and click <b>+ Folder</b> to add a folder from your computer.</>,
      <>Choose the pictures, then click <b>Show</b> or <b>Slideshow</b>. A slideshow changes by itself every 6 seconds.</>,
      <>To bring in slides, click <b>Import PDF</b> or <b>Import PowerPoint</b>. Each page becomes a picture you can step through.</>,
    ],
    shots: [crop('loops', 'The Loops tab with a Bible reading loop in Preview'), crop('media', 'The Media tab with a folder of sample pictures and the import buttons')],
    tips: [<>PowerPoint must be installed on the computer to import PowerPoint files. PDF works without it.</>, <>MP4 videos are the safest. Some .mov files will not play.</>],
  },
  {
    id: 'look', at: 339, title: 'Change the look',
    intro: 'Changes show on the screen as you make them, so try them before the service.',
    steps: [
      <>Between Preview and Program are the transitions: cut, fade, wipe and the brand transition. Click one to put the next item on air with that effect.</>,
      <>Choose the background from the list at the bottom.</>,
      <>Click <b>Aa Style</b> to change the font, size, colour and shadow. Bible text and songs each have their own style.</>,
      <>Click <b>Logo</b> to show or hide the corner logo. The small arrow beside it changes the picture, size and position.</>,
      <>Click <b>Black</b> to hide everything at once. Click it again to come back.</>,
    ],
    shots: [
      { src: 'style', w: 1600, h: 900, alt: 'The text style window, with a preview of 2 Corinthians 10:5 and controls for font, size, colour, shadow and outline' },
      { src: 'logo', w: 1600, h: 900, alt: 'The logo window, with corner logo and lower third logo controls' },
    ],
    tips: [<>For your own logo, a PNG picture with no background looks best.</>],
  },
  {
    id: 'outputs', at: 384, title: 'Projector, vMix and phone',
    intro: 'Click Outputs at the top to choose where the picture goes. Everything is off until you turn it on.',
    steps: [
      <><b>Projector.</b> Connect it to the computer. Under Projector, choose full screen on display 2.</>,
      <><b>Stage display.</b> A screen for the preacher and choir. It shows the clock, the sermon timer, what is on now and what comes next. You can send it a message from the <b>Stage</b> tab.</>,
      <><b>vMix.</b> Install NDI Tools, then tick <b>DCLM Present - Overlay</b>. In vMix, add it as an NDI input. The words sit over your camera.</>,
      <><b>Phone.</b> Click <b>Control &amp; AI</b> and allow the phone remote. Scan the code with your phone and type the PIN. The phone must be on the same Wi-Fi.</>,
    ],
    shots: [
      { src: 'outputs', w: 1240, h: 698, alt: 'The Outputs window with Projector, Stage display, NDI overlay and NDI program' },
    ],
    tips: [
      <>Windows may ask to allow DCLM Present through the firewall. Choose <b>Private networks</b>.</>,
      <>Video sound comes out of the projector output, through the computer’s sound. The NDI feeds have no sound.</>,
    ],
  },
  {
    id: 'listen', at: 429, title: 'Let the app listen',
    intro: 'The app can hear the preacher call a verse and get it ready. You still decide what goes on the screen.',
    steps: [
      <>Open the <b>Voice</b> tab and choose your microphone.</>,
      <>Choose <b>Offline</b> to run it on your computer. It downloads once, about 63 MB, then needs no internet. <b>Online</b> is the most accurate, but it needs internet and a key from a paid service.</>,
      <>Open <b>Live Sermon</b> at the top and click <b>Start listening</b>.</>,
      <>When the preacher calls a verse, it appears in Preview. Check it, then press <b>Take</b>.</>,
    ],
    shots: [{ src: 'listen', w: 1920, h: 1080, alt: 'Live Sermon: the words “john chapter 3 verse 16” heard on the left, and John 3:16 waiting in Preview on the right' }],
    tips: [
      <>Use a clear sound from the mixer, with only the preacher’s microphone.</>,
      <>It also understands “verse 8” in the same chapter, “hymn number 45”, and “my first point” when the message is in the service.</>,
      <>No listening tool hears every word correctly. Always check before you take.</>,
    ],
  },
  {
    id: 'retreat', at: 480, title: 'December Retreat: turn it on',
    intro: 'Every session from 24 to 28 December is already inside, for Adult and for Campus.',
    steps: [
      <>Click <b>Retreat</b> at the top and choose <b>Adult</b> or <b>Campus</b>.</>,
      <>Choose a design. Adult has Gold lens and Window light. Campus has Torn paper and The race.</>,
      <>Choose the day and the session. The topic and time come in by themselves.</>,
      <>Your verses, songs, message points and lower thirds now take the retreat design.</>,
      <>To make some words of a verse stand out, type them in the box under the sessions. You can also change the light, make the words bigger, or turn the logos off.</>,
    ],
    shots: [crop('retreat-adult', 'The retreat panel set to Adult, with Gold lens and Window light designs and the days below'), crop('retreat-campus', 'The retreat panel set to Campus, with Torn paper and The race designs')],
    tips: [<>Window light and The race need version 0.19.0 or newer. Your version is shown at the top right of the app.</>],
  },
  {
    id: 'retreat-day', at: 532, title: 'December Retreat: run each day',
    intro: 'Load the day once, then go down the list and press Take.',
    steps: [
      <>In the retreat panel, click the red button, for example <b>Load Friday’s order of service</b>. The sessions, loops and retreat songs are prepared.</>,
      <>When the message points arrive, click the message in the list and type them in.</>,
      <>Open <b>Loops</b> and choose Day 1 to Day 5. Every session has <b>Coming up</b>, <b>Ongoing</b> and <b>Countdown</b>. There is also the theme, the day’s programme and a thank you screen.</>,
      <>For the prayer session, click <b>Edit</b>. Type your prayer points, one on each line, up to 10. Then set the time the prayer ends.</>,
      <>For photo ministration, choose your picture folder at the top of Loops, then use <b>Day in pictures</b>.</>,
      <>When the retreat is over, set it back to <b>Off</b>. Your normal design returns.</>,
    ],
    shots: [
      crop('retreat-loops', 'Retreat loops for Day 2, with Coming up, Ongoing and Countdown for the Faith Clinic'),
      crop('prayer-edit', 'Editing the prayer session, with three prayer points typed one per line'),
      { src: 'prayer', w: 1600, h: 900, alt: 'The prayer session on screen: Prayer point 1 of 3, Thank God for His mercy, with the time left', cap: 'What the church sees during the prayer session' },
    ],
    tips: [<>The prayer session needs version 0.19.0 or newer.</>],
  },
  {
    id: 'live', at: 596, title: 'Before you go live',
    intro: 'A few minutes of practice saves you during the service.',
    steps: [
      <>Practise four keys: <K>Enter</K> to take, <K>→</K> for next, <K>Esc</K> to clear and <K>B</K> for black.</>,
      <>Come early. Turn on the projector and check the picture from the back of the hall.</>,
      <>Go through the whole order of service once.</>,
      <>If you use voice, test the microphone with someone reading a verse.</>,
    ],
  },
];

export const KEYS: [string, [string, string][]][] = [
  ['On air', [
    ['Enter', 'Take what is in Preview'], ['Shift + Enter', 'Take with a cut'], ['→ or Space', 'Next step'], ['←', 'Previous step'],
    ['↓ ↑', 'Move in Preview only'], ['Esc', 'Clear the slide and lower third'], ['Shift + Esc', 'Hide the lower third only'],
    ['B', 'Black on or off'], ['L', 'Corner logo on or off'], ['Ctrl + 1 to 4', 'Take with transition 1 to 4'],
  ]],
  ['Find', [
    ['/ or Ctrl + F', 'Type a Bible reference'], ['Ctrl + G', 'Find a hymn'], ['F1 to F7', 'Edit, Bible, GHS, Songs, Loops, Media, Stage'],
    ['K', 'Play or pause a video'], ['T', 'Text style'], ['?', 'Show all keys'],
  ]],
  ['Service', [['Page Down / Up', 'Next or previous item'], ['Ctrl + S', 'Save the service'], ['Ctrl + O', 'Open a service']]],
];

export const PROBLEMS: [string, ReactNode][] = [
  ['Nothing shows on the projector', <>Click <b>Outputs</b> and check that Projector is set to display 2. In Windows, press <K>Win</K> + <K>P</K> and choose <b>Extend</b>. Also check that Black is off.</>],
  ['The output covers my own screen', <>Click the output and press <K>Esc</K>. Then open <b>Outputs</b> and choose the other display.</>],
  ['vMix cannot see the app', <>Install NDI Tools, then check that <b>DCLM Present - Overlay</b> is ticked in Outputs. If vMix is on another computer, both must be on the same network.</>],
  ['The phone remote does not open', <>Put the phone on the same Wi-Fi as the computer. If Windows asks about the firewall, allow <b>Private networks</b>.</>],
  ['The app is not hearing the preacher', <>In the <b>Voice</b> tab, check the microphone and watch the level move. With Online, check the internet or switch to Offline.</>],
  ['The Zoom picture stopped after I reopened Zoom', <>Windows sees it as a new window. Click the item, open <b>Edit</b> and choose the window again.</>],
  ['The video has no sound in vMix', <>This is normal. NDI from the app is silent, so take the sound from the computer into your mixer.</>],
];
