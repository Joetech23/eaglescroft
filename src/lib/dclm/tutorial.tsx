import type { ReactNode } from 'react';

type Shot = { src: string; alt: string; w: number; h: number; cap?: string };
/** `at` is the second of the video where this part begins. Parts that came after the video have none. */
export type Guide = { id: string; at?: number; title: string; intro: string; steps: ReactNode[]; shots?: Shot[]; tips?: ReactNode[] };

const K = ({ children }: { children: ReactNode }) => <kbd>{children}</kbd>;
const shot = (src: string, alt: string, cap?: string, h = 900): Shot => ({ src, alt, cap, w: 1600, h });

export const GUIDES: Guide[] = [
  {
    id: 'install', at: 20, title: 'Install the app',
    intro: 'You need a computer with Windows 10 or 11. After the download, the Bible and hymns work without internet.',
    steps: [
      <>Get the app from the <a href="/dclmpresents/download">download page</a> and open the file.</>,
      <>Windows may say that it protected your PC, because the app is new. Check that the file came from our link, then click <b>More info</b> and <b>Run anyway</b>.</>,
      <>The first time it opens, the app offers to show you around. Take it: it is short.</>,
    ],
    tips: [<>To see it again, click <b>Help</b>, then <b>Show me around the app</b>.</>, <>After that, the app updates by itself when the internet is on.</>],
  },
  {
    id: 'screen', at: 62, title: 'Know your screen',
    intro: 'Learn this one rule and the rest is easy: click something to prepare it in Preview, then press Take to show it to the church.',
    steps: [
      <><b>Order of service.</b> Everything that will happen, from top to bottom.</>,
      <><b>Preview.</b> What is coming next. Only you can see it.</>,
      <><b>Program.</b> What the whole church is seeing now.</>,
      <><b>Steps.</b> The verses, hymn lines or message points of the item you clicked.</>,
      <><b>Tools.</b> Bible, GHS, Songs, Message, Loops, Media, Cameras, and <b>More</b> for the rest.</>,
      <><b>The bar at the bottom.</b> Take, Clear words, the background, Themes, Style, Logo and Black.</>,
    ],
    shots: [shot('simple', 'The Simple screen: large pictures of the slides, the order of service at the left and a red Next button', 'New to this? Click Simple at the top. It has large pictures and one Next button.')],
    tips: [<><b>Simple</b> and <b>Full</b> are at the top of the app. Your service is the same in both.</>, <>Press <K>Ctrl</K> + <K>F</K> to find anything: a verse, a hymn, some words of a song, a picture or a button.</>],
  },
  {
    id: 'service', at: 113, title: 'Prepare the order of service',
    intro: 'Do this before the day. On the day you only go down the list.',
    steps: [
      <>Open the app and choose a service: Sunday Worship Service, Monday Bible Study or Thursday Revival Hour. You can also start blank.</>,
      <>Click <b>+ Add</b> and choose what you need: a hymn, a Bible passage, a message, slides, pictures or a video.</>,
      <>Click an item and press <K>F1</K> to change its name and words.</>,
      <>Drag an item up or down to change the order.</>,
      <>In the same place, <b>When this starts</b> lets an item also change the theme, the background, the stage screen or the camera. One press then does it all.</>,
      <>Click <b>File</b>, then <b>Check this service</b>. The app tells you if a picture or a song is missing, or if words are too long.</>,
    ],
    shots: [shot('full', 'The Full screen: the order of service at the left, Preview and Program in the middle, the Bible page at the right')],
    tips: [<>The app keeps your work as you go, even before you save a file.</>, <>Going to another computer? Click <b>File</b>, then <b>Take it with you</b>. Words, songs, pictures and videos go in one file.</>],
  },
  {
    id: 'bible', at: 158, title: 'Show a Bible verse',
    intro: 'This is the part you will use most. The whole King James Bible is inside.',
    steps: [
      <>Click <b>Bible</b>, or press <K>F2</K>.</>,
      <>Type the reference the short way, like <code>jn 3 16</code>, <code>rom 5:1-11</code> or <code>ps 23</code>.</>,
      <>Press <K>Enter</K>. The verse is on the screen.</>,
      <>Press <K>→</K> for the next verse and <K>←</K> to go back. After the last verse, the next chapter comes.</>,
      <>Press <K>Esc</K> to clear the screen.</>,
    ],
    shots: [shot('bible', 'The Bible page with John 3 open and a verse ready in Preview')],
    tips: [
      <>Forgot the reference? Type words you remember, like <code>the lord is my shepherd</code>.</>,
      <><b>A+</b> makes the words bigger and <b>A−</b> makes them smaller.</>,
      <>Choose <b>Full screen</b>, <b>Band</b> or <b>Lower third</b>. A lower third sits at the bottom, over your camera.</>,
    ],
  },
  {
    id: 'hymns', at: 211, title: 'Hymns and choir songs',
    intro: 'The GHS hymn book is inside. Choir songs and choruses are yours to add.',
    steps: [
      <>Click <b>GHS</b>, or press <K>F3</K>. Type the hymn number, or some of its words, and press <K>Enter</K>.</>,
      <>Press <K>→</K> to move through the verses. The chorus comes back by itself.</>,
      <>To keep the hymn in the order of service, click <b>+</b> beside it.</>,
      <>For a choir song, press <K>F4</K> and click <b>+ New song</b>. Put the title on the first line. Begin each part with its name: <code>Verse 1</code>, <code>Chorus</code>, <code>Bridge</code>, <code>Coda</code>, <code>Ending</code>.</>,
      <>To change the order, choose the song and click <b>Edit words and order</b>.</>,
    ],
    shots: [shot('song-editor', 'The song editor: the words at the left and the order in which the parts are sung at the right')],
    tips: [<>You type a song once. It stays in your library for every service.</>, <>Have a newer hymn book as a PDF? Click <b>Update the GHS from a PDF</b>.</>],
  },
  {
    id: 'message', at: 247, title: 'Message points and lower thirds',
    intro: 'When you receive the outline, paste it once. Then bring the points up as the preacher moves.',
    steps: [
      <>Press <K>F8</K> and paste the outline, one line for each point: the label, the words, then the Bible reference.</>,
      <>Choose the look: full screen, card, band or lower third.</>,
      <>Click <b>Add to the service</b>. Every point becomes a step.</>,
      <>During the message, press <b>Take</b>, then <b>Next</b> for each point.</>,
      <>For a quick name or notice, press <K>F10</K>, type it and press <b>Take</b>.</>,
    ],
    shots: [shot('message', 'The Message page with an outline typed in, and the choices for how it looks'), shot('lowerthird', 'The Lower thirds page, with a name and the styles to choose from')],
    tips: [<>Write each line like this: <code>POINT 1: The Shepherd who gives His life | John 10:11</code></>, <>To hide only the lower third, press <K>Shift</K> + <K>Esc</K>.</>],
  },
  {
    id: 'loops', at: 295, title: 'Countdowns, pictures and videos',
    intro: 'A loop is a moving screen that plays until you take something else. Use one before the service and between programmes.',
    steps: [
      <>Press <K>F5</K> and click any loop to see it in Preview. There is a countdown, a programme list, Bible reading, standby, thank you and more.</>,
      <>Click <b>Edit</b> to change the words and the time.</>,
      <>For pictures and videos, press <K>F6</K> and click <b>+ Add files</b>, or drop them there.</>,
      <>Click one and press <b>Show</b>, or choose a few and press <b>Slideshow</b>.</>,
      <>To bring in slides, click <b>Import PDF</b> or <b>Import PowerPoint</b>. Each page becomes a picture you can step through.</>,
    ],
    shots: [shot('loops', 'The Loops page with a countdown and other moving screens')],
    tips: [<>PowerPoint must be installed on the computer to import PowerPoint files. PDF works without it.</>, <>MP4 videos are the safest. Some .mov files will not play.</>],
  },
  {
    id: 'look', at: 333, title: 'Change the look',
    intro: 'A theme dresses every screen together: verses, hymns, songs, points, countdowns and lower thirds.',
    steps: [
      <>Press <K>D</K> to open <b>Themes</b>. Choose <b>Adult</b> or <b>Campus</b>, then click one of the five themes.</>,
      <>Change its colours, letters or pictures in the same window.</>,
      <>Press <K>T</K> for the size, font and shadow of the words.</>,
      <>Click the small arrow beside <b>Logo</b> to change the corner logo. Press <K>L</K> to show or hide it.</>,
      <>Between Preview and Program are the changes: cut, fade, wipe and the brand sweep.</>,
    ],
    shots: [shot('themes', 'The Themes window with the five themes for Adult and the parts they change')],
    tips: [<>Try it before the service. What you change shows on the screen at once.</>, <>For your own logo, a PNG picture with no background looks best.</>],
  },
  {
    id: 'outputs', at: 378, title: 'Projector, stage screen, vMix and phone',
    intro: 'Click Screens at the top, then “Projector, stage screen and NDI”. Here you choose where each picture goes.',
    steps: [
      <><b>Projector.</b> Connect it, press <K>Windows</K> + <K>P</K> and choose <b>Extend</b>. Then choose that screen beside Projector.</>,
      <><b>Stage screen.</b> For the minister and the choir. They see the words, the next verse, the time and your message. Press <K>F7</K> to choose what it shows, start the timer or send a message.</>,
      <><b>vMix.</b> Tick <b>Send “DCLM Present - Overlay”</b>. In vMix, add it as an NDI input. The words sit over your camera. vMix or NDI Tools must be installed.</>,
      <><b>Phone.</b> Click <b>Tools</b>, then <b>Phone remote, Stream Deck and AI</b>, and allow the phone remote. Scan the code and type the PIN. The phone must be on the same Wi-Fi.</>,
    ],
    shots: [shot('outputs', 'The window for the projector, stage screen and NDI'), shot('stage', 'The Stage screen page: the verse in large words, the next verse, the timer and the message box')],
    tips: [
      <>Windows may ask to allow DCLM Present through the firewall. Choose <b>Private networks</b>.</>,
      <>The sound of a video comes from the computer. NDI® carries only the picture. NDI is a registered trademark of Vizrt NDI AB: <a href="https://ndi.video" target="_blank" rel="noopener noreferrer">ndi.video</a>.</>,
      <>Older computer? Switch on <b>Light mode</b> in the same window.</>,
    ],
  },
  {
    id: 'cameras', title: 'Cameras and YouTube livestream',
    intro: 'Bring a camera or a livestream into the service and mix it with the words.',
    steps: [
      <>Press <K>F12</K> and click a camera. Only the one you choose starts.</>,
      <>Choose the resolution marked <b>recommended</b>.</>,
      <>Choose the mix: camera with a lower third, camera beside the words, or small in a corner.</>,
      <>Click the camera again to show it to the church.</>,
      <>For a livestream, go to <b>Live video feed</b> on the same page and paste the YouTube link. Use <b>Go to live</b>, pause and volume while it plays.</>,
    ],
    shots: [shot('cameras', 'The Cameras page: a camera at the left and the ways to mix it with the words at the right', undefined, 680)],
    tips: [<>A webcam, an HDMI capture card and phone apps such as DroidCam or Iriun all work.</>, <>No picture? Close Zoom or OBS first: another program may be using the camera.</>],
  },
  {
    id: 'recording', title: 'Record the message and make clips',
    intro: 'Record the service, then find any verse or point again and share that part.',
    steps: [
      <>Click <b>Tools</b>, then <b>Sound and recording</b>. Choose where the sound comes from and watch the level move.</>,
      <>Choose <b>Picture and sound</b> or <b>Sound only</b>, and press <b>Record</b>.</>,
      <>At the end, press <b>Stop and save</b>.</>,
      <>Open the <b>Message map</b>. Find a verse, a point or some words, click it and play it.</>,
      <>Set where the part begins and ends, and press <b>Save this clip</b>.</>,
    ],
    shots: [shot('message-map', 'The Message map: a list of verses, points and songs with their times, and the buttons to save a clip')],
    tips: [<>Record a short test before the service and listen to it.</>, <>Tell people that the service is recorded. <a href="/dclmpresents/privacy#churches">Words you can use</a>.</>],
  },
  {
    id: 'listen', at: 423, title: 'Let the app listen',
    intro: 'The app can hear the preacher call a verse and get it ready. You still decide what goes on the screen.',
    steps: [
      <>Press <K>F11</K> and choose your microphone.</>,
      <>Choose <b>Offline</b> to keep the sound on your computer. It downloads once, about 63 MB. <b>Online</b> hears better, but it needs internet and sends the sound to a speech company. <a href="/dclmpresents/privacy#listening">Read what that means</a>.</>,
      <>Press <b>Start listening</b>.</>,
      <>When the preacher calls a verse, it appears in Preview. Check it, then press <b>Take</b>.</>,
      <>For a long reading, tick <b>Follow the reader</b>. The verses change as they are read.</>,
    ],
    shots: [shot('a-sermon', 'Live Sermon: what the app hears at the left, the verses it found in the middle, Preview and Program at the right')],
    tips: [
      <>Use a clear sound from the mixer, with only the preacher’s microphone.</>,
      <>It also understands “verse 8” in the same chapter, “hymn number 45”, “my first point” and “back to our text”.</>,
      <>No listening tool hears every word correctly. Always check before you take.</>,
    ],
  },
  {
    id: 'live', at: 474, title: 'Before you go live',
    intro: 'A few minutes of practice saves you during the service.',
    steps: [
      <>Practise five keys: <K>Enter</K> to take, <K>→</K> for next, <K>Esc</K> to clear, <K>B</K> for black, and <K>Ctrl</K> + <K>E</K> for the calm screen when something goes wrong.</>,
      <>Come early. Turn on the projector and check the picture from the back of the hall.</>,
      <>Go through the whole order of service once.</>,
      <>If you use voice, test the microphone with someone reading a verse.</>,
    ],
  },
];

export const KEYS: [string, [string, string][]][] = [
  ['On air', [
    ['Enter', 'Take what is in Preview'], ['Shift + Enter', 'Take with a cut'], ['→ or Space', 'Next step'], ['←', 'Previous step'],
    ['↓ ↑', 'Move in Preview only'], ['Esc', 'Clear the words'], ['Shift + Esc', 'Hide the lower third only'],
    ['Ctrl + E', 'Calm screen on or off'], ['B', 'Black on or off'], ['L', 'Corner logo on or off'], ['Ctrl + 1 to 4', 'Take with transition 1 to 4'],
  ]],
  ['Open', [
    ['F1 to F6', 'Edit, Bible, GHS, Songs, Loops, Media'], ['F7 to F12', 'Stage, Message, Modules, Lower thirds, Voice, Cameras'],
    ['Ctrl + F', 'Find anything'], ['/', 'Type a Bible reference'], ['Ctrl + G', 'Find a hymn'],
    ['D', 'Themes'], ['T', 'Text style'], ['Ctrl + M', 'Live Sermon'], ['?', 'Show all keys'],
  ]],
  ['Service', [['Page Down / Up', 'Next or previous item'], ['K', 'Play or pause a video'], ['Ctrl + Z', 'Undo'], ['Ctrl + S', 'Save the service'], ['Ctrl + O', 'Open a service']]],
];
