// Demo stickers. c: what the picture shows, t: mood and tags, x: text in the picture, a: animated, bad: WhatsApp refuses it in a pack.
window.STICKERS = [
  {"id":1,"c":"A donkey stares up into the camera with a wide-angle face.","t":["awkward","donkey","animal","stare","confused"],"bad":"too small"},
  {"id":2,"c":"A yellow 3D emoji closes its eyes and rests a fist on its chin. It holds back a comment.","t":["smug","emoji","smug","thinking","holding back"],"a":1},
  {"id":3,"c":"A dark purple hedgehog creature claps slowly in the dark.","t":["sinister","evil","plotting","clap","villain"],"a":1},
  {"id":4,"c":"A blue mouse puppet with big ears stands still and looks innocent.","t":["innocent","mouse","awkward","innocent","standing"]},
  {"id":5,"c":"A baby in a red beanie gives a side-eye smirk.","t":["smug","baby","side-eye","smirk","judging"]},
  {"id":6,"c":"A man with headphones closes his eyes in disappointment.","t":["disappointed","disappointed","sigh","tired","headphones"],"a":1,"bad":"too big"},
  {"id":7,"c":"A grey and white cat leans into the camera.","t":["curious","cat","curious","close","hello"],"a":1},
  {"id":8,"c":"A hamster with pink bows and long eyelashes stares into the camera.","t":["sad-cute","hamster","cute","bows","sad","stare"]},
  {"id":9,"c":"A young man in a cap laughs and covers his mouth.","t":["amused","laughing","giggle","funny"]},
  {"id":10,"c":"A person makes a shaka hand sign at a webcam.","t":["relaxed","shaka","greeting","hang loose","hello"]},
  {"id":11,"c":"A person makes a rock hand sign in a selfie.","t":["cool","rock","cool","selfie"]},
  {"id":12,"c":"A cat has a pink heart on its nose and looks in love.","t":["loving","cat","love","heart","cute","aww"]},
  {"id":13,"c":"A yellow emoji sticks out a long tongue and throws both hands up.","t":["silly","emoji","silly","crazy","tongue"]},
  {"id":14,"c":"A black puppy gives a startled side glance with wide eyes.","t":["startled","dog","puppy","shocked","side-eye","caught"]},
  {"id":15,"c":"A cobra with drawn stick arms puts its hands on its hips.","t":["sassy","snake","sassy","waiting","well?"]},
  {"id":16,"c":"A blushing cat with two pointing-finger emojis looks shy.","t":["shy","cat","shy","asking","please","fingers"]},
  {"id":17,"c":"A red 3D emoji clenches its fists and grits its teeth.","t":["angry","emoji","angry","rage","mad"],"a":1},
  {"id":18,"c":"A man squints at the camera in a close-up. He does not believe it.","t":["skeptical","skeptical","doubt","really","squint"],"a":1},
  {"id":19,"c":"Patrick Star stares with a wide open mouth.","t":["shocked","patrick","spongebob","shocked","speechless"]},
  {"id":20,"c":"A stick figure holds up two glasses of Aperol Spritz.","t":["happy","flork","aperol","drinks","cheers","party","weekend"]},
  {"id":21,"c":"A blurry cat stands upright behind a door and peeks out.","t":["sneaky","cat","lurking","peek","hiding"],"a":1},
  {"id":22,"c":"A dog pushes its nose into a fisheye lens with wide eyes.","t":["curious","dog","nose","close-up","curious","what"]},
  {"id":23,"c":"A white cat folds human hands on a sofa. The mood is serious.","x":"Wir müssen reden...","t":["serious","cat","serious","talk","german","uh-oh"]},
  {"id":24,"c":"A cat gives a thumbs up with a human hand.","t":["approving","cat","thumbs up","ok","approve","nice"]},
  {"id":25,"c":"A yellow emoji looks to the side with one large eye.","t":["suspicious","emoji","side-eye","suspicious","hmm"],"a":1},
  {"id":26,"c":"A cat with round glasses raises one finger to correct you.","t":["pedantic","cat","nerd","actually","glasses","correction"]},
  {"id":27,"c":"A green radar screen sweeps in a circle.","t":["alert","radar","scanning","searching","detect"],"a":1,"bad":"too small"},
  {"id":28,"c":"A yellow 3D emoji walks away with an unimpressed hand gesture.","t":["unimpressed","emoji","whatever","leaving","unimpressed"],"a":1},
  {"id":29,"c":"A nerd emoji with glasses and buck teeth holds up its hands.","t":["nerdy","emoji","nerd","glasses","actually"],"a":1},
  {"id":30,"c":"Three small cats dance on their back legs.","t":["joyful","cat","dance","party","celebrate"],"a":1},
  {"id":31,"c":"A man in a suit spreads his arms in a wide welcome.","t":["showy","suit","ta-da","welcome","shrug"],"a":1},
  {"id":32,"c":"Two men in black and white squeeze their eyes shut and press their hands together.","t":["pleading","praying","please","hoping","laughing"],"a":1},
  {"id":33,"c":"A gauge labelled cortisol points to high.","x":"CORTISOL","t":["stressed","cortisol","stress","high","panic","deadline"]},
  {"id":34,"c":"A yellow candy character types on an old grey computer.","t":["busy","typing","working","computer","coding","busy"],"a":1,"bad":"too big"},
  {"id":35,"c":"A blurry cat gasps with a wide open mouth.","t":["shocked","cat","gasp","shocked","omg"]},
  {"id":36,"c":"A gauge labelled cortisol points to low.","x":"CORTISOL","t":["calm","cortisol","calm","relaxed","low","chill"]},
  {"id":37,"c":"The White Rabbit holds up a pocket watch.","t":["rushed","rabbit","late","time","hurry","alice"]},
  {"id":38,"c":"A single cat dances on its back legs.","t":["joyful","cat","dance","happy","celebrate"],"a":1},
  {"id":39,"c":"A stick figure pats a sad stick figure on the head.","x":"PAT PAT","t":["comforting","flork","comfort","pat","there there","sorry"]},
  {"id":40,"c":"A yellow 3D emoji carries a folding chair and gets ready to swing it.","t":["threatening","emoji","chair","fight","threat","joke"]},
];

// Drawn stand-ins with the same ids. They show when mockup/stickers/ is not there (it is ignored by Git), or when
// "Drawn stickers" is on. Only these may appear in a screenshot that leaves this Mac.
// Each row: shape, colour, ears, eyes, mouth, extra.
const DRAWN = {
  1: ['tall', '#9b9ba6', 'long', 'wide', 'flat'], 2: ['ball', '#ffcb2e', '', 'shut', 'flat', 'hand'], 3: ['ball', '#5d4b91', 'cat', 'mad', 'grin'],
  4: ['ball', '#5aa7d6', 'round', 'wide', 'small'], 5: ['ball', '#c98d5f', '', 'side', 'smirk', 'beanie'], 6: ['ball', '#b57b52', '', 'shut', 'sad', 'phones'],
  7: ['ball', '#a7a9ae', 'cat', 'wide', 'small', 'whisk'], 8: ['ball', '#b8a99a', 'round', 'wide', 'small', 'bows'], 9: ['ball', '#e0ac7e', '', 'happy', 'open', 'cap'],
  10: ['ball', '#e6b88a', '', 'happy', 'smile', 'hand'], 11: ['ball', '#d99c73', '', 'shades', 'smile', 'hand'], 12: ['ball', '#b98d62', 'cat', 'happy', 'small', 'heart'],
  13: ['ball', '#ffcb2e', '', 'wide', 'tongue', 'hands'], 14: ['ball', '#3c3d42', 'dog', 'side', 'small'], 15: ['tall', '#d8b06a', '', 'mad', 'smirk', 'arms'],
  16: ['ball', '#8f979f', 'cat', 'happy', 'small', 'blush'], 17: ['ball', '#e0453a', '', 'mad', 'teeth', 'hands'], 18: ['ball', '#8a5a3c', '', 'half', 'flat'],
  19: ['star', '#f08a8c', '', 'wide', 'open'], 20: ['tall', '#ffffff', '', 'happy', 'smile', 'drinks'], 21: ['ball', '#a78868', 'cat', 'side', 'small', 'door'],
  22: ['ball', '#f1ece4', 'dog', 'wide', 'nose'], 23: ['ball', '#f6f3ee', 'cat', 'half', 'flat', 'talk'], 24: ['ball', '#b9a48c', 'cat', 'happy', 'smile', 'thumb'],
  25: ['ball', '#ffcb2e', '', 'side', 'flat'], 26: ['ball', '#d9c3a3', 'cat', 'glasses', 'flat', 'finger'], 27: ['radar'],
  28: ['ball', '#ffcb2e', '', 'half', 'flat', 'arms'], 29: ['ball', '#ffcb2e', '', 'glasses', 'teeth', 'hands'], 30: ['cats'],
  31: ['ball', '#7a5236', '', 'happy', 'smile', 'suit'], 32: ['ball', '#4a4a4f', '', 'shut', 'flat', 'hands'], 33: ['gauge', 58],
  34: ['ball', '#ffcb2e', '', 'half', 'flat', 'pc'], 35: ['ball', '#b0987c', 'cat', 'wide', 'open'], 36: ['gauge', -58],
  37: ['ball', '#eceae6', 'rabbit', 'wide', 'small', 'watch'], 38: ['ball', '#9c948b', 'cat', 'happy', 'smile', 'arms'], 39: ['pat'], 40: ['ball', '#ffcb2e', '', 'mad', 'flat', 'chair'],
};
const INK = '#26262a';
function drawHead([shape, col, ears, eyes, mouth, extra]) {
  const line = 'fill="none" stroke="' + INK + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"';
  const both = f => f(74) + f(126);
  const E = { cat: '<path d="M46 74 L48 22 L88 48 Z M154 74 L152 22 L112 48 Z"/>', round: '<circle cx="44" cy="54" r="26"/><circle cx="156" cy="54" r="26"/>', dog: '<path d="M52 52 C18 48 12 98 32 122 C48 116 54 90 60 72 Z M148 52 C182 48 188 98 168 122 C152 116 146 90 140 72 Z"/>', long: '<path d="M66 60 C48 34 46 14 54 6 C72 12 82 32 86 52 Z M134 60 C152 34 154 14 146 6 C128 12 118 32 114 52 Z"/>', rabbit: '<path d="M66 60 C50 20 58 0 70 0 C84 2 88 30 88 54 Z M134 60 C150 20 142 0 130 0 C116 2 112 30 112 54 Z"/>' }[ears] || '';
  const B = shape === 'tall' ? '<path d="M100 34 C148 34 156 74 152 116 C150 154 158 178 158 186 H42 C42 178 50 154 48 116 C44 74 52 34 100 34 Z"/>' : shape === 'star' ? '<path d="M100 16 C120 16 126 60 140 92 C156 122 178 160 176 176 C150 188 50 188 24 176 C22 160 44 122 60 92 C74 60 80 16 100 16 Z"/>' : '<circle cx="100" cy="106" r="70"/>';
  const Y = 98;
  const eye = { wide: both(x => '<circle cx="' + x + '" cy="' + Y + '" r="15" fill="#fff"/><circle cx="' + x + '" cy="' + (Y + 2) + '" r="8" fill="' + INK + '"/><circle cx="' + (x + 3) + '" cy="' + (Y - 2) + '" r="2.6" fill="#fff"/>'),
    side: both(x => '<circle cx="' + x + '" cy="' + Y + '" r="14" fill="#fff"/><circle cx="' + (x + 7) + '" cy="' + Y + '" r="7" fill="' + INK + '"/>'),
    shut: both(x => '<path d="M' + (x - 13) + ' ' + Y + ' q13 9 26 0" ' + line + '/>'), happy: both(x => '<path d="M' + (x - 13) + ' ' + (Y + 5) + ' q13 -17 26 0" ' + line + '/>'),
    half: both(x => '<path d="M' + (x - 14) + ' ' + Y + ' h28 a14 14 0 0 1 -28 0" fill="#fff"/><path d="M' + (x - 7) + ' ' + Y + ' h14 a7 7 0 0 1 -14 0" fill="' + INK + '"/><path d="M' + (x - 16) + ' ' + Y + ' h32" ' + line + '/>'),
    mad: both(x => '<circle cx="' + x + '" cy="' + (Y + 3) + '" r="11" fill="#fff"/><circle cx="' + x + '" cy="' + (Y + 4) + '" r="6" fill="' + INK + '"/>') + '<path d="M56 80 L88 92 M144 80 L112 92" ' + line + '/>',
    shades: '<path d="M52 88 h42 v8 a19 19 0 0 1 -40 0 Z M106 88 h42 l-2 8 a19 19 0 0 1 -40 0 Z M92 90 h16" fill="' + INK + '" stroke="' + INK + '" stroke-width="4"/>',
    glasses: both(x => '<circle cx="' + x + '" cy="' + Y + '" r="19" fill="#fff" stroke="' + INK + '" stroke-width="5"/><circle cx="' + x + '" cy="' + Y + '" r="7" fill="' + INK + '"/>') + '<path d="M93 96 h14" ' + line + '/>' }[eyes];
  const m = { flat: '<path d="M84 136 h32" ' + line + '/>', small: '<path d="M88 128 q6 8 12 0 q6 8 12 0" ' + line + '/>', smile: '<path d="M76 126 q24 26 48 0" ' + line + '/>', smirk: '<path d="M80 134 q22 8 40 -8" ' + line + '/>', sad: '<path d="M82 142 q18 -16 36 0" ' + line + '/>',
    open: '<ellipse cx="100" cy="138" rx="17" ry="20" fill="' + INK + '"/><path d="M90 149 q10 -9 20 0 q-4 8 -10 8 t-10 -8" fill="#ef6a6a"/>', grin: '<path d="M70 126 q30 34 60 0 Z" fill="#fff" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>',
    teeth: '<rect x="78" y="126" width="44" height="18" rx="6" fill="#fff" stroke="' + INK + '" stroke-width="5"/><path d="M93 128 v14 M107 128 v14" stroke="' + INK + '" stroke-width="3"/>',
    tongue: '<path d="M76 126 h48 q0 14 -10 16 v24 a14 14 0 0 1 -28 0 v-24 q-10 -2 -10 -16" fill="#ef6a6a" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>', nose: '<ellipse cx="100" cy="132" rx="24" ry="17" fill="' + INK + '"/><ellipse cx="93" cy="126" rx="6" ry="4" fill="#fff" opacity=".6"/>' }[mouth];
  const glove = (x, y) => '<circle cx="' + x + '" cy="' + y + '" r="17" fill="#fff" stroke="' + INK + '" stroke-width="5"/>';
  const x = { hand: glove(156, 158), hands: glove(36, 150) + glove(164, 150), arms: '<path d="M34 118 L14 146 L40 164 M166 118 L186 146 L160 164" ' + line + '/>',
    thumb: '<path d="M142 150 v-26 a9 9 0 0 1 18 0 v16 h18 a8 8 0 0 1 8 9 l-3 24 a9 9 0 0 1 -9 8 h-26 q-10 -4 -6 -31" fill="#ffd9b0" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>', finger: '<path d="M150 184 v-52 a9 9 0 0 1 18 0 v52 Z" fill="#ffd9b0" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>',
    beanie: '<path d="M38 84 C38 22 162 22 162 84 Z" fill="#a5303a"/><rect x="32" y="72" width="136" height="18" rx="9" fill="#c23c46"/>', cap: '<path d="M40 78 C42 24 158 24 160 78 Z" fill="' + INK + '"/><rect x="30" y="70" width="92" height="13" rx="6" fill="' + INK + '"/>',
    phones: '<path d="M32 104 C28 22 172 22 168 104" fill="none" stroke="' + INK + '" stroke-width="10"/><rect x="18" y="90" width="24" height="42" rx="11" fill="' + INK + '"/><rect x="158" y="90" width="24" height="42" rx="11" fill="' + INK + '"/>',
    bows: both(z => { const a = z < 100 ? 46 : 154; return '<path d="M' + a + ' 46 l-20 -13 v26 Z M' + a + ' 46 l20 -13 v26 Z" fill="#f58ab5"/><circle cx="' + a + '" cy="46" r="6" fill="#e0609a"/>'; }), heart: '<path d="M100 126 C82 112 88 100 96 104 Q100 106 100 110 Q100 106 104 104 C112 100 118 112 100 126 Z" fill="#f0609a"/>',
    blush: '<ellipse cx="54" cy="122" rx="12" ry="7" fill="#f58ab5"/><ellipse cx="146" cy="122" rx="12" ry="7" fill="#f58ab5"/>' + glove(78, 172) + glove(122, 172), whisk: '<path d="M22 118 l26 4 M22 134 l26 -2 M178 118 l-26 4 M178 134 l-26 -2" ' + line + '/>',
    drinks: both(z => { const a = z < 100 ? 26 : 174; return '<path d="M' + (a - 16) + ' 62 h32 l-5 30 q-11 10 -22 0 Z" fill="#ff8a3c" stroke="' + INK + '" stroke-width="4"/><path d="M' + a + ' 98 v26 M' + (a - 11) + ' 126 h22" ' + line + '/>'; }), door: '<rect x="0" y="0" width="66" height="200" fill="#8b6a4a"/><circle cx="54" cy="112" r="5" fill="#f0c64a"/>',
    talk: '', suit: '<path d="M40 200 C44 170 74 168 100 186 C126 168 156 170 160 200 Z" fill="' + INK + '"/><path d="M92 180 h16 l-8 20 Z" fill="#c23c46"/>', pc: '<rect x="112" y="118" width="80" height="62" rx="7" fill="#c9cbd0" stroke="' + INK + '" stroke-width="5"/><rect x="122" y="128" width="60" height="38" rx="3" fill="#4a6b8a"/><rect x="104" y="182" width="96" height="12" rx="5" fill="#a5a8ae"/>',
    watch: '<circle cx="154" cy="158" r="25" fill="#f0c64a" stroke="' + INK + '" stroke-width="5"/><circle cx="154" cy="158" r="17" fill="#fff"/><path d="M154 146 v12 l9 5" ' + line + '/>', chair: '<path d="M146 60 l34 -8 l10 54 l-34 8 Z M156 114 l-14 62 M190 106 l-4 66" fill="#9ea2aa" stroke="' + INK + '" stroke-width="6" stroke-linejoin="round"/>' }[extra] || '';
  return '<g fill="' + col + '">' + E + B + '</g>' + eye + m + x + (extra === 'talk' ? '<text x="100" y="22" text-anchor="middle" font-family="-apple-system,Helvetica" font-weight="700" font-size="21" fill="' + INK + '">Wir müssen reden</text>' : '');
}
function drawSticker(id) {
  const d = DRAWN[id] || DRAWN[1]; let g = '';
  if (d[0] === 'radar') g = '<circle cx="100" cy="100" r="86" fill="#0f5a34"/><path d="M100 100 L18 74 A86 86 0 0 1 68 20 Z" fill="#3fdc7e" opacity=".55"/><g fill="none" stroke="#5fe79a" stroke-width="3"><circle cx="100" cy="100" r="84"/><circle cx="100" cy="100" r="56"/><circle cx="100" cy="100" r="28"/><path d="M14 100 H186 M100 14 V186"/></g>';
  else if (d[0] === 'gauge') g = ['#3fae5a', '#a8cc3f', '#f3cd3c', '#f28b3a', '#e0453a'].map((c, i) => { const p = a => [100 + 78 * Math.cos(a), 118 + 78 * Math.sin(a)], a = Math.PI * (1 + i / 5), [x1, y1] = p(a), [x2, y2] = p(a + Math.PI / 5 - .03); return '<path d="M' + x1 + ' ' + y1 + ' A78 78 0 0 1 ' + x2 + ' ' + y2 + '" fill="none" stroke="' + c + '" stroke-width="28"/>'; }).join('') + '<g transform="rotate(' + d[1] + ' 100 118)"><path d="M95 118 L100 56 L105 118 Z" fill="' + INK + '"/></g><circle cx="100" cy="118" r="10" fill="' + INK + '"/><text x="100" y="168" text-anchor="middle" font-family="-apple-system,Helvetica" font-weight="800" font-size="28" fill="' + INK + '">CORTISOL</text>';
  else if (d[0] === 'cats') g = [[8, 60, .46], [102, 14, .46], [96, 104, .46]].map(([x, y, k], i) => '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + drawHead(['ball', ['#9c948b', '#c9a57c', '#6f6a66'][i], 'cat', 'happy', 'smile', 'arms']) + '</g>').join('');
  else if (d[0] === 'pat') g = '<g transform="translate(-6 0) scale(.62)">' + drawHead(['tall', '#fff', '', 'happy', 'smile']) + '</g><g transform="translate(88 82) scale(.56)">' + drawHead(['tall', '#fff', '', 'shut', 'sad']) + '</g><path d="M92 72 Q124 60 138 92" fill="none" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/><text x="150" y="58" text-anchor="middle" font-family="-apple-system,Helvetica" font-weight="700" font-size="20" fill="' + INK + '">pat pat</text>';
  else g = drawHead(d);
  // White die-cut edge, like a real sticker.
  const cut = '<filter id="c" x="-12%" y="-12%" width="124%" height="124%"><feMorphology in="SourceAlpha" operator="dilate" radius="6"/><feGaussianBlur stdDeviation=".8"/><feComponentTransfer result="o"><feFuncA type="linear" slope="6" intercept="-2"/></feComponentTransfer><feFlood flood-color="#fff"/><feComposite in2="o" operator="in" result="w"/><feDropShadow in="w" dx="0" dy="1" stdDeviation="1.4" flood-opacity=".28" result="s"/><feMerge><feMergeNode in="s"/><feMergeNode in="SourceGraphic"/></feMerge></filter>';
  return 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="-14 -14 228 228">' + cut + '<g filter="url(#c)">' + g + '</g></svg>');
}
const drawnCache = {};
window.INVENTED = id => drawnCache[id] || (drawnCache[id] = drawSticker(id));
