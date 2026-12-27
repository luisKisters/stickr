# Stickr v1 decisions
Mockup: `design/mockup-v1/index.html`. The picker shows the same state. Base (the app as it is today): `design/current/index.html`, which loads the real files from `Resources/Web`.

This replaces `mockup/walkthrough.html` and `mockup/prototype.html`. Luis: "rn the version honestly is trash i want it to be better and nicer and cleaner".
## What is wrong today
| | Problem | Answer in the mockup |
| --- | --- | --- |
| 1 | From key press to sent sticker you need six steps: shortcut, type, Return, Esc, ⌘V, Return. It arrives as a photo. The window says "↑↓ choose", but the arrow keys do nothing. | Decisions 1 and 3 |
| 2 | The search window covers the chat you answer. | Decision 1 |
| 3 | The matches are a list of sentences. The stickers are small. Each row also has a place, a mood, tags and three emojis. | Decision 2 |
| 4 | It looks broken: grey bevelled boxes of different widths, centred text, and "Back" lies under the window buttons. | Decision 8 |
| 5 | Before you type, the window is empty. Often a search gives one or two matches or none. | Decision 4. The panel now always shows the nearest stickers. |
| 6 | Results, packs, updates and settings are four screens without a way between them. No place shows all stickers. | Decision 5 |
| 7 | Each sticker is a form with five fields. | Decision 6 |
| 8 | A pack needs a name dialog, a rule and "Rebuild". A click pins, an Option-click removes for good, and nothing shows that. | Decision 7 |
| 9 | Unclear words: Rebuild, Routing, Base URL, Needs a look, "Add 3 still to WhatsApp". | New words, see below |
| 10 | The first start has four screens. | One window, see below |
## Open in round 1
| Element | Recommendation | Other options |
| --- | --- | --- |
| Where you ask for a sticker | Small panel above the message field | No field, write in WhatsApp · Middle of the screen |
| How the matches look | The best one large, six to choose from | One row of five · Ten, same size · List with descriptions |
| What Return does | Put it in the chat, Return again sends it | Send it at once · Only copy it |
| Before you type | Your last stickers | Feelings to click · Nothing, only the field |
| The library window | Packs at the side | Packs as pictures at the top · One long page |
| A click on a sticker | Small card next to the sticker | Column on the right · Large, with left and right |
| How you make a pack | Write what belongs in it | Stickr suggests packs · Click the stickers yourself |
| Colour and surface | Mac glass, one green | Plain and solid · Finder always dark |
## Changed without a decision
- **First start:** one window with three lines. It stays where it is and becomes the library. Luis: "the open setting also hid the winodw meaning i had to find the window which was pita".
- **Pack to WhatsApp:** one button. If a pack has still and animated stickers, one small sheet shows both parts. A tick appears only after WhatsApp's own window is confirmed.
- **Updates:** no own screen. The pack shows "2 new" and its button says "Update in WhatsApp".
- **Settings:** five lines. Model names and the server are behind "Models and server". The cost counter is gone.
- **Words:** "animated" instead of "Animated variant", "Describe again" instead of "Read again", "Take out" instead of a hidden Option-click. Each removal has Undo.
- **Mood, tags and emojis:** Stickr still uses them, but it no longer shows them.
## To test before the build
- Whether WhatsApp takes a pasted sticker as a real sticker. An earlier test showed that a pasted sticker **file** becomes a photo. WhatsApp for Mac contains code for Apple's own sticker type on the clipboard (`com.apple.sticker`), and this was never tried. Test it once in the chat "Notizen", after Luis says yes. If it fails, Return puts a photo in the chat, as today.
- Putting a sticker into the chat needs the macOS permission Accessibility. "Only copy it" does not.
## HTML or SwiftUI
Build the new interface in SwiftUI with an AppKit panel. Keep `StickrCore` as it is.
- The finder must open at once and must not take the focus from WhatsApp for long. A native panel does this. A web view starts slower and keeps its own process in memory.
- Glass, the text field, drag and drop, VoiceOver and light and dark come with the system. In HTML each one is copied by hand, and today's bevelled boxes come from exactly that.
- The interface is small, about 33 KB of HTML, CSS and JavaScript, and all of it changes anyway.
## Where the rule sets disagreed
- Product rules ask for web fonts, icon sets and component kits. The mockup uses the system font, SF Symbols and Mac controls, because it is a Mac app.
- Product rules limit a redesign to two screens. The two main ones are the finder and the library. The other scenes are states of them, because Luis rejected the whole version.
## Alignment check
G in all 14 scenes and with each option: no red box.
