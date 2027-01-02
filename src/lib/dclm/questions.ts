/**
 * The questions and answers of DCLM Present, for /dclmpresents/questions.
 * Each answer may have a first line, steps, and a last line. The marks are in rich.tsx: **bold**, [[Key]], `typed`, [words](/address).
 * `id` is the address of the answer (…/questions#projector-empty), so keep it when the words change.
 * `also` holds other words people use, for the search box only.
 */
export type Answer = { id: string; q: string; say?: string; steps?: string[]; then?: string; also?: string };
export type Group = { id: string; title: string; lesson?: string; items: Answer[] };

const OUT = '**Screens**, then **Projector, stage screen and NDI**';

export const QUESTIONS: Group[] = [
  {
    id: 'now', title: 'In the middle of a service',
    items: [
      { id: 'cover', q: 'Something went wrong on the projector. What do I press?', say: 'Press [[Ctrl]] + [[E]]. The church logo and a few calm words cover the projector while you correct it. Press it again to come back.', then: 'You can also press [[Esc]] to clear the words, or [[B]] to make the screen black.', also: 'mistake emergency calm error wrong panic' },
      { id: 'wrong-verse', q: 'The wrong verse is showing', say: 'Press [[←]] to go back one step, or [[Esc]] to clear the words. Then type the right verse and press [[Enter]].', also: 'incorrect scripture' },
      { id: 'frozen', q: 'The picture on the projector stands still', steps: [`Open ${OUT}.`, 'Press **Refresh outputs**. The screens open again with what is on air. It takes about a second.'], then: 'If the whole app stops moving, wait about ten seconds. It notices and starts the picture again by itself.', also: 'freeze frozen hang hung stuck lag not responding' },
      { id: 'closed', q: 'The app closed. Is my service lost?', say: 'No. The app keeps your work as you go. Open it again and your order of service is there. Then check that the projector is on.', also: 'crash crashed shut down power light nepa' },
      { id: 'undo', q: 'I changed or deleted something by mistake', say: 'Press [[Ctrl]] + [[Z]]. It works for the service, songs, themes and text style.', also: 'undo recover bring back' },
      { id: 'hide-lower', q: 'How do I hide only the lower third?', say: 'Press [[Shift]] + [[Esc]]. The rest of the picture stays.', also: 'remove name strap' },
      { id: 'keys-nothing', q: 'The keys do nothing', say: 'You are probably still typing in a box. Click an empty part of the app, then press the key again. Press [[?]] to see every key.', also: 'keyboard shortcut not working' },
    ],
  },
  {
    id: 'install', title: 'Install and update', lesson: 'install',
    items: [
      { id: 'computer', q: 'What computer do I need?', say: 'A computer with Windows 10 or 11, 64-bit. It does not run on a Mac, a phone or a tablet. A phone can be used as a [remote control](#phone).', also: 'requirements laptop android iphone macbook ram windows 7' },
      { id: 'free', q: 'Is it really free?', say: 'Yes. There is no payment and no account. Some online extras use other companies, such as your own Deepgram key for Voice. Those companies may charge you if you use more than their free amount.', also: 'cost price pay money subscription licence' },
      { id: 'get', q: 'How do I get it?', steps: ['Open the [download page](/dclmpresents/download) and type your email, or ask on WhatsApp.', 'Open the link we send you on your Windows computer.', 'Double-click the file and follow the steps.'], also: 'download link install' },
      { id: 'no-email', q: 'The email with the link did not come', say: 'Look in Spam and in Promotions. If it is not there after a few minutes, press **Get the link on WhatsApp** on the [download page](/dclmpresents/download).', also: 'not received' },
      { id: 'blue-warning', q: 'Windows shows a blue warning: “Windows protected your PC”', say: 'Windows shows this for new apps without a paid certificate. DCLM Present does not have one yet.', steps: ['Make sure that the file came from the link we sent you.', 'Press **More info**.', 'Press **Run anyway**.'], then: 'You can also [check that the file is the real one](/dclmpresents/security#check).', also: 'smartscreen unknown publisher virus antivirus unsafe blocked' },
      { id: 'update', q: 'How do I update the app?', say: 'It updates by itself. Open it with the internet on. When it says that the new version is ready, press **Restart to update**. It never does this while something is on air.', also: 'new version upgrade 0.21.4' },
      { id: 'no-update', q: 'The update does not come', steps: ['Open **Settings**, then **Version and updates**, and press **Check for updates**.', 'If your version is older than 0.20, it cannot update by itself. Get the newest one from the [download page](/dclmpresents/download).', 'Install it over the old one.'], then: 'Your songs, services and settings stay.', also: 'old version not updating' },
      { id: 'keep-songs', q: 'Will I lose my songs when I update?', say: 'No. Songs, services, pictures and settings stay as they are.', also: 'data deleted' },
      { id: 'go-back', q: 'The new version gives me trouble. Can I go back?', say: 'Yes. Open **Settings**, then **Version and updates**, and press **Go back to** the version before. Your songs and services stay. Then please [tell us what happened](/dclmpresents/feedback#problem).', also: 'previous downgrade old version' },
      { id: 'two-copies', q: 'An old version keeps opening', say: 'Two copies are on your computer. The new one offers to remove the old one: say yes. Or open Windows **Settings**, **Apps**, and uninstall the older DCLM Present. Your songs stay.', also: 'double duplicate installed twice' },
      { id: 'other-pc', q: 'How do I take a service to another computer?', steps: ['Click **File**, then **Take it with you**. You get one file with the words, songs, pictures and videos.', 'Copy it to the other computer, for example with a flash drive.', 'There, click **File**, then **Open**.'], then: 'To share songs or a design without a service, use **Tools**, **Modules**, **Make a module**.', also: 'transfer move flash drive usb backup share' },
      { id: 'remove', q: 'How do I remove the app?', say: 'Open Windows **Settings**, **Apps**, find DCLM Present and press **Uninstall**. Your songs and services are kept in case you install it again. To delete them too, type `%APPDATA%` in the address bar of a Windows folder and delete the folder **DCLM Present**.', also: 'uninstall delete data' },
    ],
  },
  {
    id: 'screens', title: 'Projector, stage screen, vMix and Zoom', lesson: 'outputs',
    items: [
      { id: 'projector-empty', q: 'Nothing shows on the projector', steps: ['Check the cable, then press [[Windows]] + [[P]] and choose **Extend**.', `Open ${OUT} and choose the screen beside **Projector**.`, 'Check that **Black** and **Calm** are off.'], also: 'no signal blank display hdmi tv not showing no projector found' },
      { id: 'covers-me', q: 'The output covers my own screen', say: `Click it and press [[Esc]]. Then open ${OUT} and choose the other screen. In the same place you can choose what [[Esc]] does.`, also: 'wrong monitor full screen laptop' },
      { id: 'cut-edges', q: 'The words are cut at the edges of the TV', say: 'Most often the TV makes the picture larger by itself. In the menu of the TV, find the picture size and choose **Screen fit**, **Just scan** or **1:1**. The name is different on each TV.', also: 'overscan border crop zoomed' },
      { id: 'stage', q: 'How do I give the minister their own screen?', steps: ['Connect one more screen. The projector and the stage each need their own.', `Open ${OUT} and choose that screen beside **Stage screen**.`, 'Press [[F7]] to choose what the stage sees, start the timer or send a message.'], also: 'confidence monitor preacher choir stage display next verse timer' },
      { id: 'vmix', q: 'How do I send it to vMix?', steps: ['Install NDI Tools, or use the NDI that comes with vMix.', `Open ${OUT} and tick **Send “DCLM Present - Overlay”**.`, 'In vMix, press **Add Input**, choose **NDI**, and pick DCLM Present.'], then: 'The words arrive see-through, so they sit over your camera. [NDI®](https://ndi.video) is a registered trademark of Vizrt NDI AB.', also: 'ndi overlay input streaming' },
      { id: 'vmix-missing', q: 'vMix or OBS cannot see the app', say: 'Check that the NDI box is ticked in the app. If vMix is on another computer, both must be on the same network. OBS also needs its own NDI plug-in, which is a separate download.', also: 'not found source ndi firewall distroav' },
      { id: 'ndi-sound', q: 'The video has no sound in vMix', say: 'The app sends only the picture to vMix. Take the sound from the computer into your mixer, or play the video inside vMix.', also: 'audio silent ndi' },
      { id: 'zoom', q: 'How do I show it on Zoom?', say: `In Zoom, press **Share** and choose the projector screen. No projector? Open ${OUT}, choose **In a window** beside Projector, and share that window.`, also: 'online meeting share screen google meet teams' },
      { id: 'video-sound', q: 'Where does the sound of a video come from?', say: 'From the computer, through the projector output. Connect the headphone socket or HDMI sound of the computer to your mixer, and check the volume of Windows.', also: 'no sound audio speaker' },
    ],
  },
  {
    id: 'bible', title: 'Bible', lesson: 'bible',
    items: [
      { id: 'verse', q: 'How do I show a Bible verse?', steps: ['Press [[F2]].', 'Type it the short way: `jn 3 16` or `rom 5:1-11`.', 'Press [[Enter]]. It is on the screen.', 'Press [[→]] for the next verse.'], also: 'scripture reference passage' },
      { id: 'forgot-reference', q: 'I only remember some words of the verse', say: 'Press [[Ctrl]] + [[F]] and type the words, for example `the lord is my shepherd`. Choose the verse from the list.', also: 'search find scripture' },
      { id: 'long-verse', q: 'The verse is too long for the screen', say: 'The app divides it into parts by itself. Press [[→]] for the next part. Use **A−** and **A+** to change the size of the words.', also: 'split small text size fit' },
      { id: 'translation', q: 'Can I use another translation?', say: 'No. Only the King James Version is inside. Most newer translations need permission from their publishers.', also: 'niv nkjv esv yoruba igbo hausa language version' },
      { id: 'verse-lower', q: 'Can the verse be at the bottom, over my camera?', say: 'Yes. In the Bible page, choose **Lower third** or **Band** in place of **Full screen**. GHS and songs have the same choice.', also: 'strap overlay' },
    ],
  },
  {
    id: 'songs', title: 'GHS and songs', lesson: 'hymns',
    items: [
      { id: 'hymn', q: 'How do I open a hymn?', say: 'Press [[F3]] and type the number or some of its words, then press [[Enter]]. Press [[→]] to go through the verses. The chorus comes back after each verse.', also: 'ghs gospel hymns and songs number' },
      { id: 'hymn-wrong', q: 'A hymn is missing, or its words are not right', say: 'If you have the PDF of the book, open GHS ([[F3]]) and press **Update the GHS from a PDF**. And please [tell us the number](/dclmpresents/feedback#problem), so that we correct it for everybody.', also: 'error ghs update correct edit' },
      { id: 'new-song', q: 'How do I add a choir song?', steps: ['Press [[F4]], then **+ New song**.', 'Put the title on the first line.', 'Begin each part with its name: `Verse 1`, `Chorus`, `Bridge`, `Coda`, `Ending`.', 'Save it. It stays in your library for every service.'], also: 'chorus create lyrics words' },
      { id: 'song-order', q: 'How do I change the order of a song?', say: 'In Songs ([[F4]]), choose the song and press **Edit words and order**. Move the parts, or sing one of them again. The words are kept even when you leave a part out.', also: 'bridge coda repeat arrangement chorus 2' },
      { id: 'many-songs', q: 'Can I bring in many songs at once?', say: 'Yes. Put them in one text file with `---` between the songs. In Songs, press **Import .txt**.', also: 'bulk import easyworship' },
      { id: 'song-rights', q: 'May we show any song we like?', say: 'Old hymns are often free to use. Newer songs usually belong to somebody, and your church may need permission or a licence to show, record or stream them. The app does not give you that right.', also: 'copyright licence ccli permission' },
    ],
  },
  {
    id: 'message', title: 'Message points and lower thirds', lesson: 'message',
    items: [
      { id: 'outline', q: 'How do I put in the outline of the message?', steps: ['Press [[F8]] and paste the outline.', 'Choose how it looks: full screen, card, band or lower third.', 'Press **Add to the service**.', 'During the message, press **Take**, then **Next** for each point.'], also: 'sermon points topic' },
      { id: 'outline-form', q: 'How should I type the points?', say: 'One line for each point, like this: `POINT 1: The Shepherd who gives His life | John 10:11`. The app also understands `1.`, `(i)` and `point 1`.', also: 'format type' },
      { id: 'outline-change', q: 'The outline changed after I added it', say: 'Click the message in the order of service and press [[F1]]. Correct the words there.', also: 'edit correct' },
      { id: 'name', q: 'How do I show a name or a short notice?', say: 'Press [[F10]], type the name and press **Take**. Press [[Shift]] + [[Esc]] to hide it.', also: 'lower third title announcement' },
      { id: 'too-long', q: 'The lower third goes off the screen', say: 'This was corrected in version 0.21.4. Long words now stay inside the screen. Update the app.', also: 'cut long text' },
    ],
  },
  {
    id: 'media', title: 'Countdowns, pictures and videos', lesson: 'loops',
    items: [
      { id: 'countdown', q: 'How do I show a countdown?', steps: ['Press [[F5]] and click **Countdown**.', 'Click **Edit** to set the time and the words.', 'Press **Take**.'], then: 'While it runs, a yellow bar lets you stop it or add minutes.', also: 'timer clock loop before service' },
      { id: 'pictures', q: 'How do I show pictures?', say: 'Press [[F6]], then **Add files**, or drop the pictures there. Click one and press **Show**, or choose a few and press **Slideshow**.', also: 'photos images slideshow' },
      { id: 'powerpoint', q: 'The PowerPoint file does not open', say: 'PowerPoint must be installed on the same computer. If it is not, save the slides as a PDF on another computer and use **Import PDF**.', also: 'ppt pptx slides import' },
      { id: 'video-not-playing', q: 'A video does not play', say: 'Use MP4. Some MOV files do not play. To change a video to MP4, use a free program such as HandBrake, or export it again from CapCut.', also: 'mov webm format black video' },
    ],
  },
  {
    id: 'looks', title: 'Themes, logo and modules', lesson: 'look',
    items: [
      { id: 'theme', q: 'How do I change the look of the screens?', say: 'Press [[D]]. Choose **Adult** or **Campus**, then one of the five themes. It changes Bible verses, hymns, songs, points, countdowns and lower thirds together. You can change the colours, letters and pictures.', also: 'design background template colour font' },
      { id: 'text-size', q: 'How do I make the words bigger?', say: 'Press **A+** for what is on now. To change it for always, press [[T]] and choose the size there.', also: 'font size small letters style' },
      { id: 'logo', q: 'How do I use the logo of our own programme?', say: 'Click the small arrow beside **Logo** at the bottom of the app and choose a picture. A PNG with no background looks best. Press [[L]] to show or hide it.', also: 'corner logo watermark change' },
      { id: 'module', q: 'What is a module?', say: 'A whole programme in one file: its look, its order of service, its songs and pictures. Open **Tools**, then **Modules** ([[F9]]), paste the link or type the code, and press **Open**. The codes are on the page [Modules](/dclmpresents/modules).', also: 'code link import programme' },
      { id: 'module-off', q: 'The screens still have the design of an old programme', say: 'Open **Modules** ([[F9]]) and press **Turn it off** beside that programme. Your normal look and your own order of service come back.', also: 'remove stop module design past event' },
      { id: 'module-trust', q: 'Is it safe to open a module from someone else?', say: 'Open it only if you know who made it. The app checks the file and shows you what is inside before you use it, but the words and pictures are the work of the person who made it.', also: 'virus security' },
    ],
  },
  {
    id: 'cameras', title: 'Cameras and livestream', lesson: 'cameras',
    items: [
      { id: 'camera', q: 'How do I show a camera?', steps: ['Press [[F12]] and click the camera. Only the one you choose starts.', 'Choose how it mixes with the words: full, beside them, or in a corner.', 'Click the camera again to show it.'], also: 'webcam video' },
      { id: 'which-camera', q: 'Which cameras work?', say: 'A webcam, or a church camera through an HDMI capture card. A phone also works with an app such as DroidCam or Iriun, and so does the virtual camera of OBS or vMix.', also: 'dslr camcorder hdmi capture card phone' },
      { id: 'camera-black', q: 'The camera has no picture', steps: ['Close other programs that may be using it, such as Zoom or OBS.', 'In Windows, open **Settings**, **Privacy & security**, **Camera**, and let desktop apps use the camera.', 'Take the cable out and put it back, then choose the camera again.'], also: 'black not working privacy' },
      { id: 'camera-slow', q: 'The camera is not smooth', say: 'Choose the resolution marked **recommended** under the camera, or a smaller one. A phone is smoother with a cable than over Wi-Fi.', also: 'lag lagging delay slow' },
      { id: 'youtube', q: 'How do I show a YouTube livestream?', say: 'Press [[F12]] and go to **Live video feed**. Choose the livestream of the central church, or paste a YouTube link. You can pause, change the volume, and press **Go to live**.', also: 'live stream webcast monday bible study' },
      { id: 'youtube-stops', q: 'The livestream stops or is not clear', say: 'The internet is too slow for it. Choose **Save data** in its settings and close other programs that use the internet. YouTube decides the quality by itself from your speed.', also: 'buffering blurry network data' },
      { id: 'zoom-window', q: 'The Zoom picture stopped after I opened Zoom again', say: 'Windows sees it as a new window. Click the item, press [[F1]] and choose the window again.', also: 'live capture' },
    ],
  },
  {
    id: 'recordings', title: 'Recording', lesson: 'recording',
    items: [
      { id: 'record', q: 'How do I record the message?', steps: ['Open **Tools**, then **Sound and recording**.', 'Choose where the sound comes from. Watch the level move.', 'Choose **Picture and sound** or **Sound only**.', 'Press **Record**. Press **Stop and save** at the end.'], also: 'audio video save sermon' },
      { id: 'record-where', q: 'Where are the recordings?', say: 'The page shows the folder under **Recordings are saved in**. At first it is the Videos folder of Windows. You can choose another one.', also: 'find file location' },
      { id: 'record-silent', q: 'The recording has no sound', say: 'Check that **Sound is off** is not pressed, that the right input is chosen, and that the mixer sends sound. Make a short test before the service and play it.', also: 'audio mute' },
      { id: 'record-power', q: 'What if the power goes off while it records?', say: 'It saves as it goes, so what was recorded before is kept.', also: 'nepa light crash lost' },
      { id: 'record-lips', q: 'The lips and the words do not match', say: 'In **Sound and recording**, open **More settings** and change the delay a little. Make a short test each time.', also: 'sync audio delay' },
      { id: 'clip', q: 'How do I make a short clip for WhatsApp?', steps: ['Open **Sound and recording**, then **Message map**.', 'Find a verse, a point or some words, and click it.', 'Set where it begins and ends, then press **Save this clip**.'], also: 'cut trim share status highlight' },
      { id: 'record-permission', q: 'Do we need permission to record people?', say: 'Tell people that the service is recorded, and ask before you show someone closely. For children, ask a parent. We have [words you can use](/dclmpresents/privacy#churches).', also: 'consent law children privacy' },
    ],
  },
  {
    id: 'voice', title: 'Voice: the app listens', lesson: 'listen',
    items: [
      { id: 'voice-start', q: 'How do I let the app find the verses?', steps: ['Press [[F11]] and choose your microphone.', 'Press **Start listening**.', 'When the preacher names or quotes a verse, it waits in Preview. Check it, then press **Take**.'], also: 'voice control automatic scripture ai' },
      { id: 'online-offline', q: 'Should I choose Online or Offline?', say: '**Offline** runs on your computer. Download it once (63 MB); after that it needs no internet, and the sound stays with you. **Online** hears better, but it needs good internet and sends the sound to a speech company while it listens. [Read what that means](/dclmpresents/privacy#listening).', also: 'deepgram elevenlabs internet best' },
      { id: 'shared-key', q: 'It says “You are using the free shared key”', say: 'Online listening works at once with a key that many churches share. It can run out, even in the middle of a service. For a service, use your own key or choose Offline.', steps: ['Make a free account at [deepgram.com](https://deepgram.com) and create an API key.', 'In Voice, paste it under **Online service**.'], then: 'Your key is kept encrypted on your computer. Do not send it to anybody.', also: 'api key limit credit deepgram' },
      { id: 'voice-deaf', q: 'It hears nothing', steps: ['Check that the right microphone is chosen and the level moves.', 'Take the sound from the mixer, with only the preacher’s microphone.', 'With Online, check the internet, or choose Offline.'], also: 'not listening microphone not detecting' },
      { id: 'voice-wrong', q: 'It finds the wrong verse', say: 'Keep **I press Take** on, so nothing goes to the projector before you check it. Noise, music and an interpreter make it harder to hear. It helps to put the outline of the message in the service.', also: 'mistake accuracy incorrect' },
      { id: 'voice-stops', q: 'It stops by itself', say: 'It stops after 5 minutes with no clear words, or 10 minutes with no verse, to save your computer and your credit. Change this in Voice, beside **Stop by itself**.', also: 'turns off' },
      { id: 'follow', q: 'Can the verses change by themselves as they are read?', say: 'Yes. In Voice, tick **Follow the reader**. Press [[Backspace]] if it went too far.', also: 'auto next verse reading' },
      { id: 'voice-language', q: 'Does it understand Yoruba, Igbo, Hausa or French?', say: 'No. It listens for English only.', also: 'language pidgin interpreter' },
      { id: 'voice-save', q: 'Can I keep the words of the message?', say: 'Yes. Press **Save the words** in Voice and choose Word or text. Read it through before you share it, because some words will be wrong.', also: 'transcript transcribe' },
    ],
  },
  {
    id: 'phone', title: 'Phone remote and Stream Deck', lesson: 'outputs',
    items: [
      { id: 'remote', q: 'How do I control it from my phone?', steps: ['Open **Tools**, then **Phone remote, Stream Deck and AI**, and allow the phone remote.', 'Scan the code with your phone.', 'Type the PIN that the app shows.'], also: 'android iphone wireless' },
      { id: 'remote-fails', q: 'The remote does not open on my phone', say: 'The phone and the computer must be on the same Wi-Fi. If Windows asks about the firewall, allow **Private networks**. Some guest Wi-Fi does not let devices see each other: use the hotspot of a phone instead.', also: 'not connecting firewall hotspot' },
      { id: 'remote-pin', q: 'It does not take my PIN', say: 'After five wrong tries, wait one minute. Then type the PIN that the app shows now.', also: 'wrong code password' },
      { id: 'stream-deck', q: 'Does it work with a Stream Deck?', say: 'Yes, through Bitfocus Companion. The addresses are on the same page as the phone remote.', also: 'companion buttons controller' },
    ],
  },
  {
    id: 'slow', title: 'Slow or older computer',
    items: [
      { id: 'light', q: 'The app is slow on my computer', steps: [`Open ${OUT} and switch on **Light mode**.`, 'In the same window, untick **Send “DCLM Present - Program”** if you do not use it. It is the heaviest one.', 'Close programs you do not need, most of all browsers with many tabs.', 'Use a smaller camera resolution, and record **Sound only**.'], also: 'lag lagging hang heavy cpu old laptop performance' },
      { id: 'uses', q: 'How do I see what the app is using?', say: 'Open **Settings**, then **Version and updates**. The line **What the app uses now** shows it.', also: 'cpu memory ram' },
      { id: 'with-vmix', q: 'Can vMix or OBS run on the same computer?', say: 'On a strong computer, yes. On an older one, use two computers on the same network and send the picture with NDI.', also: 'streaming performance two pc' },
    ],
  },
  {
    id: 'rights', title: 'Privacy, rights and help',
    items: [
      { id: 'official', q: 'Is this an official app of the church?', say: 'It is made by a Deeper Life media worker with Eaglescroft Limited, for Deeper Life media units. It is not an official publication of Deeper Christian Life Ministry. The name and logo of the ministry belong to the ministry. [More about rights](/dclmpresents/credits).', also: 'dclm approved who made owner' },
      { id: 'sees', q: 'Can you see our services or hear our message?', say: 'No. Your services, songs and recordings stay on your computer. With Online listening, the sound goes to a speech company, not to us. [Read the privacy page](/dclmpresents/privacy).', also: 'data spy privacy' },
      { id: 'my-email', q: 'What do you do with my email address?', say: 'We send you the link. We send news only if you ticked the box. To stop it, or to have your address deleted, write to [hello@eaglescroft.com.ng](mailto:hello@eaglescroft.com.ng).', also: 'unsubscribe delete stop' },
      { id: 'report', q: 'How do I report a problem?', say: 'In the app, open **Help**, then **Send feedback**, or use the [feedback page](/dclmpresents/feedback#problem). Tell us your version, what you pressed, and what happened. Leave a number or email if you want an answer.', also: 'bug error contact support' },
      { id: 'idea', q: 'Can you add something we need?', say: 'Tell us on the [feedback page](/dclmpresents/feedback). The stage screen, the song parts and Light mode came from messages like yours.', also: 'feature request suggestion' },
    ],
  },
];

/** The ones people ask most, for the top of the page. */
export const MOST_ASKED = ['projector-empty', 'blue-warning', 'update', 'shared-key', 'vmix', 'light'];
