import type { Block } from './rich';

/**
 * Privacy, terms, credits and security of DCLM Present. Plain words, and only what is true of the app and the site.
 * When the app or the site changes what it sends or keeps, change it here and change UPDATED.
 */
export const UPDATED = '2 January 2027';
export type Section = { id: string; title: string; body: Block[] };
export type Page = { title: string; lead: string; short: string[]; sections: Section[] };

const MAIL = '[hello@eaglescroft.com.ng](mailto:hello@eaglescroft.com.ng)';

export const PRIVACY: Page = {
  title: 'Privacy',
  lead: 'What the DCLM Present website and app know about you, where it goes, and how to have it deleted.',
  short: [
    'The app has no account. It does not send us your services, songs, recordings or messages.',
    'We keep your email address if you ask for the download link, and what you write if you send feedback.',
    'If you use Voice in **Online** mode, the sound goes to a speech company while the app listens. In **Offline** mode it stays on your computer.',
    'We do not sell your information, and there is no advertising or tracking on these pages.',
  ],
  sections: [
    { id: 'who', title: 'Who we are', body: [
      'Eaglescroft Limited, Lagos, Nigeria, runs this website and provides DCLM Present. Under the Nigeria Data Protection Act 2023 we are the data controller for the information on this page.',
      `Questions, or a request about your information: ${MAIL} or +234 814 484 8470.`,
    ] },
    { id: 'website', title: 'What this website collects', body: [
      { head: ['When', 'What we keep'], rows: [
        ['You ask for the download link', 'Your email address, whether you want news of updates, the time, and a scrambled code made from your internet address. The code only helps us stop abuse.'],
        ['You send feedback, here or in the app', 'Your message and its kind. Your name, church, contact and app version only if you type them. The time and the same kind of scrambled code.'],
        ['You write to us by email or WhatsApp', 'Your message and your address or number.'],
        ['You open a page', 'The company that hosts the website sees your internet address and type of browser, as with every website.'],
      ] },
      'These pages set no cookies. Your browser remembers only that you closed the notice, so that it does not come back.',
    ] },
    { id: 'app', title: 'What the app sends over the internet', body: [
      'Most of the app works without internet. These parts use it:',
      { head: ['When', 'What goes out, and to whom'], rows: [
        ['It looks for a new version', 'The app asks our website, then downloads from GitHub. Both see your internet address. Nothing about your services is sent.'],
        ['Voice, Online', 'The sound of the chosen microphone, while it listens, to Deepgram or ElevenLabs. See the next part.'],
        ['Voice, Offline', 'Nothing while it listens. The listening pack is downloaded once from Hugging Face.'],
        ['Find excerpts in a message', 'The words of the message, to Anthropic. Only if you put in your own key for it.'],
        ['YouTube livestream', 'YouTube sees your internet address and follows its own [privacy policy](https://policies.google.com/privacy).'],
        ['You open a module by its link', 'The app downloads the file from that address.'],
        ['You send feedback from the app', 'The same as the feedback form of this website.'],
      ] },
      'The phone remote, Stream Deck and NDI® stay on your own network. The phone remote is off until you switch it on.',
    ] },
    { id: 'listening', title: 'Online listening: please read this', body: [
      'The app listens only after somebody presses **Start listening**, or switches on **Follow the reader**. On a new computer without the offline pack, Voice begins in **Online** mode with a free key that many churches share. The sound then goes to **Deepgram**, a company in the United States, which turns it into words.',
      'Deepgram says that it may keep sound and words to improve its service unless a customer asks it not to. Version 0.21.4 does not ask for that. If your church does not want its sound to leave the building, press **Offline** in Voice before you start.',
      'If you put in your own Deepgram or ElevenLabs key, your own agreement with that company applies. Your key is kept encrypted on your computer and is not sent to us.',
    ] },
    { id: 'computer', title: 'What stays on your computer', body: [
      'Your services, songs, pictures, recordings, settings and keys stay on the computer. The words heard by Voice and the Message map also stay there, and are deleted after 90 days. Removing the app keeps these files in case you install it again. [How to delete them](/dclmpresents/questions#remove).',
      'Anyone who can use that computer can open them, so protect it with a Windows password.',
    ] },
    { id: 'why', title: 'Why we use your information', body: [
      [
        '**To send the link you asked for**, and to answer your message: because you asked us to.',
        '**To send news of updates**: only with your consent, when you tick the box. You can take it back at any time.',
        '**To stop abuse and correct problems**: because we have a fair interest in keeping the service working.',
      ],
      'We make no automatic decisions about you.',
    ] },
    { id: 'others', title: 'Who else handles it', body: [
      'We use companies that work for us: **Vercel** (website), **Supabase** (database), **Resend** (email) and **GitHub** (the download file). Their computers are outside Nigeria, for example in Europe and the United States, and they protect the information under their own data protection terms. We give information to nobody else, unless the law requires it.',
    ] },
    { id: 'keep', title: 'How long we keep it', body: [
      'We keep download requests and feedback for as long as we need them to help you, and for 24 months at most. If you ask us to delete yours, we do it sooner.',
    ] },
    { id: 'rights', title: 'Your rights', body: [
      `You may ask us for a copy of your information, to correct it, to delete it, or to stop using it. Write to ${MAIL} from the same address. We answer within 30 days, and it is free.`,
      'To stop news of updates, reply “Stop DCLM Present updates” to any of our emails.',
      'If you are not satisfied with our answer, you may complain to the [Nigeria Data Protection Commission](https://ndpc.gov.ng).',
    ] },
    { id: 'children', title: 'Children', body: [
      'The forms on this website are for media workers, not for children. If you are under 18, ask a parent, guardian or church leader to write to us.',
    ] },
    { id: 'churches', title: 'For churches: people you film and record', body: [
      'The app lets you show cameras, record messages and save the words that were said. Your church decides what to record and who sees it, so your church is responsible for it. Three simple things help:',
      [
        'Tell people before the service that it is recorded or streamed, and leave some seats out of the picture.',
        'Ask before you show one person closely. For a child, ask a parent.',
        'Do not record or save private prayer, counselling or testimonies about health without permission.',
      ],
      'Words you can use: “This service is being recorded and may be shown online. If you do not want to be seen, please sit at the back or speak to an usher.”',
    ] },
    { id: 'breach', title: 'If something goes wrong', body: [
      'If information you gave us is lost or stolen, we tell the Commission within 72 hours and tell the people affected, as the law requires.',
    ] },
    { id: 'changes', title: 'Changes', body: ['If we change this page in an important way, we show a notice on the website. The date at the top tells you when it last changed.'] },
  ],
};

export const TERMS: Page = {
  title: 'Terms of use',
  lead: 'The agreement between you and us when you use DCLM Present or this website.',
  short: [
    'The app is free for churches. Use it on as many computers as you need.',
    'Your songs, pictures and recordings are yours. You make sure that you may show them.',
    'Test it before a service. We do our best, but we cannot promise that it never fails.',
    'Do not sell it, and do not take it apart to use its keys.',
  ],
  sections: [
    { id: 'about', title: 'What this is', body: [
      'DCLM Present is a Windows app that shows Bible verses, songs, messages, pictures and cameras in a church service. **Eaglescroft Limited**, Lagos, Nigeria (“we”) provides it. By installing the app or using this website you accept these terms.',
      'It is made for Deeper Life media units. It is not an official publication of Deeper Christian Life Ministry, and we do not speak for the ministry.',
    ] },
    { id: 'may', title: 'What you may do', body: [[
      'Use it free of charge in services, programmes, rehearsals and training.',
      'Install it on as many computers as your church needs.',
      'Show, record and stream what it puts on the screen, as far as you have the right to the songs, pictures and videos in it.',
      'Share the link of this website, and the modules you make yourself.',
    ]] },
    { id: 'may-not', title: 'What you may not do', body: [[
      'Sell it, rent it, or charge people for a copy.',
      'Change it and give it out as your own, or remove the notices in it.',
      'Take out the shared speech key, or use it for anything but this app.',
      'Use the name or logo of Deeper Christian Life Ministry for something that is not the ministry’s.',
      'Use it to break the law, to deceive people, or to show what you have no right to show.',
    ], 'These terms do not take away any right that the law or an open source licence gives you.'] },
    { id: 'yours', title: 'Your songs, pictures and recordings', body: [
      'What you put into the app stays yours. We do not receive it and we claim no right to it.',
      'You are responsible for having permission. This covers newer songs, pictures and videos from the internet, livestreams of other people, and the people you record. Having a songbook or a video does not always mean that you may show or stream it.',
    ] },
    { id: 'modules', title: 'Modules from other people', body: [
      'Anybody can make a module and share it. We check only the ones that we publish ourselves. Open a module only if you trust the person who made it. Do not put private information or other people’s work in a module that you share.',
    ] },
    { id: 'voice', title: 'Voice and other automatic help', body: [
      'Voice listens with a computer, not with a person. It can miss a verse or find the wrong one. Check what it finds before you put it on the screen, and read a saved message through before you share it.',
    ] },
    { id: 'others', title: 'Other companies', body: [
      'Some parts use services of others, such as YouTube, Deepgram, ElevenLabs, vMix and NDI®. Their own terms apply, and some may charge you. They may change or stop without asking us. The shared speech key is a free help: it may run out or stop at any time.',
    ] },
    { id: 'updates', title: 'Updates', body: [
      'The app looks for new versions and downloads them by itself. You can switch this off, and you can go back to the version before, in **Settings**, **Version and updates**. We may change or end a part of the app or the website.',
    ] },
    { id: 'promise', title: 'No guarantee', body: [
      'The app is free and is provided as it is. We test it, but we do not promise that it will always work, that it suits your computer, or that every verse, hymn or word is free of mistakes. Try it with your own projector and sound before a service, and have another way ready.',
      'As far as the law allows, we are not responsible for loss that comes from using the app or not being able to use it, such as a service that was interrupted or a file that was lost. Nothing here removes a responsibility that the law does not let us remove.',
    ] },
    { id: 'end', title: 'Ending', body: ['You may stop at any time by removing the app. If somebody breaks these terms in a serious way, their permission to use the app ends.'] },
    { id: 'law', title: 'Law', body: [
      `The law of the Federal Republic of Nigeria applies. If there is a problem, please write to ${MAIL} first, so that we can try to settle it together.`,
      'Older copies of the installer show a shorter notice. Where it says something different, this page applies.',
    ] },
  ],
};

export const CREDITS: Page = {
  title: 'Rights and credits',
  lead: 'Who owns what in DCLM Present, and the work of others that it is built on.',
  short: [
    'The name and logo of the ministry belong to Deeper Christian Life Ministry.',
    'The app and its designs belong to Eaglescroft Limited and the people who made them.',
    'If something of yours is here without permission, tell us. We will look at it and take it out if it is yours.',
  ],
  sections: [
    { id: 'name', title: 'Name and logo of the ministry', body: [
      '“Deeper Life”, “DCLM”, “Deeper Christian Life Ministry” and the logos of the ministry and its groups belong to **Deeper Christian Life Ministry**. They are in the app so that the ministry’s own media units can show them in their own services. We claim no right to them. Please do not use them for anything else.',
    ] },
    { id: 'app', title: 'The app, its designs and this website', body: [
      '© 2026–2027 Eaglescroft Limited and the contributors to DCLM Present. This covers the program, the themes, the moving screens, the tutorial, the films and these pages. You may use them as the [terms](/dclmpresents/terms) say.',
    ] },
    { id: 'bible', title: 'Bible', body: [
      'The King James Version, in its 1769 text. It is free to use in most countries. In the United Kingdom, the right to print it belongs to the Crown.',
    ] },
    { id: 'hymns', title: 'Gospel Hymns and Songs', body: [
      'Gospel Hymns and Songs is the hymn book of Deeper Christian Life Ministry. The words are in the app so that media units can show the hymns that the church sings. The rights stay with the ministry and with the writers and publishers of the hymns. Please do not copy the collection out of the app to sell it or to put it in another product.',
    ] },
    { id: 'ndi', title: 'NDI®', body: [
      'NDI® is a registered trademark of Vizrt NDI AB. The app uses the NDI that is installed on your computer by NDI Tools or vMix. Learn more at [ndi.video](https://ndi.video).',
    ] },
    { id: 'names', title: 'Other names', body: [
      'Windows and PowerPoint (Microsoft), YouTube (Google), WhatsApp (Meta), Zoom, vMix, OBS, Stream Deck (Elgato), Bitfocus Companion, Deepgram, ElevenLabs, DroidCam, Iriun, HandBrake and CapCut belong to their owners. We name them only to explain how the app works with them. They do not sponsor or approve DCLM Present.',
    ] },
    { id: 'pictures', title: 'People, voice and music in our pictures and films', body: [
      'The preacher and the people in our film and in the camera picture were made with AI. They are not real people, and it is not a real church. The voice of the film is an AI voice from ElevenLabs. The music is “Training” by Ahjay Stelino, from [Mixkit](https://mixkit.co/license/).',
    ] },
    { id: 'parts', title: 'Open source parts', body: [
      'DCLM Present is built with the work of many people who share theirs freely. Thank you.',
      { head: ['Part', 'Licence'], rows: [
        ['[Electron](https://github.com/electron/electron), with Chromium and Node.js', 'MIT. The notices of Chromium come with the app, in the file LICENSES.chromium.html.'],
        ['[FFmpeg](https://ffmpeg.org), as it comes with Electron', 'LGPL 2.1 or later'],
        ['[React](https://github.com/facebook/react)', 'MIT'],
        ['[Koffi](https://koffi.dev)', 'MIT'],
        ['[ONNX Runtime](https://github.com/microsoft/onnxruntime)', 'MIT'],
        ['[Transformers.js](https://github.com/huggingface/transformers.js)', 'Apache 2.0'],
        ['[electron-updater](https://github.com/electron-userland/electron-builder)', 'MIT'],
        ['[Anthropic SDK](https://github.com/anthropics/anthropic-sdk-typescript)', 'Apache 2.0'],
        ['[MCP TypeScript SDK](https://github.com/modelcontextprotocol/typescript-sdk)', 'Apache 2.0'],
        ['[Zod](https://github.com/colinhacks/zod), [node-qrcode](https://github.com/soldair/node-qrcode)', 'MIT'],
        ['[PDF.js](https://github.com/mozilla/pdf.js)', 'Apache 2.0'],
        ['[Moonshine](https://huggingface.co/onnx-community/moonshine-base-ONNX), for offline listening', 'MIT'],
        ['[all-MiniLM-L6-v2](https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2), to find quoted verses', 'Apache 2.0'],
        ['Inter, Archivo, Montserrat and Lato (typefaces)', 'SIL Open Font License 1.1'],
      ] },
    ] },
    { id: 'claim', title: 'Is something here yours?', body: [
      `Write to ${MAIL} with the subject “Rights”. Tell us:`,
      ['what it is, and where you saw it', 'that it belongs to you, or that you speak for the owner', 'what you want us to do', 'how we can reach you'],
      'We answer within 7 days. If it is yours, we take it out of the website at once and out of the app in the next version, or we agree with you how it may stay.',
    ] },
  ],
};

export const SECURITY: Page = {
  title: 'Security',
  lead: 'How to be sure that you have the real app, how it protects your computer, and how to tell us about a weak point.',
  short: [
    'Get the app only from this website or from the link we email you.',
    'The app asks for no password and no payment. If something in our name does, it is not us.',
    'If you find a weak point, tell us privately first.',
  ],
  sections: [
    { id: 'real', title: 'Get the real app', body: [
      'The only places are our [download page](/dclmpresents/download), the link in our email, and our [releases on GitHub](https://github.com/Joetech23/eaglescroft/releases). The file is named **DCLM-Present-Setup** with the version number. Do not install a copy that somebody forwards on WhatsApp: send them the link instead.',
    ] },
    { id: 'check', title: 'Check the file', body: [] },
    { id: 'blue', title: 'Why Windows shows a warning', body: [
      'A company can pay for a certificate that tells Windows who made a program. DCLM Present does not have one yet, so Windows says that it does not know the publisher. That is why the check above is useful.',
    ] },
    { id: 'protect', title: 'How the app protects you', body: [[
      'It installs for your own Windows user and does not need an administrator.',
      'Only your own computer can open its control screen.',
      'The phone remote is off until you allow it. It needs the PIN, and it locks for a minute after five wrong tries.',
      'Your own speech keys are kept encrypted by Windows.',
      'Updates come over a secure connection, and each file is checked before it is installed.',
      'A module is checked before it opens. One that was changed after the media team signed it does not open.',
    ]] },
    { id: 'you', title: 'What you can do', body: [[
      'Keep Windows up to date and use a password on the church computer.',
      'Switch the phone remote off when you do not need it, most of all on a Wi-Fi that visitors use.',
      'Use your own speech key, and never send it to anybody.',
      'Keep a copy of your services on a second drive: **File**, **Take it with you**.',
      'Install new versions after the service, not just before it.',
    ]] },
    { id: 'tell', title: 'Tell us about a weak point', body: [
      `Write to ${MAIL} with the subject “Security”. Tell us what you found, the version, and how to see it again. Please do not send other people’s information.`,
      'We answer within 3 working days and tell you when it is corrected. Please give us time to correct it before you speak about it in public, and do not try things out on a church’s live service. We will not take action against anybody who reports in good faith and follows this page.',
    ] },
  ],
};
