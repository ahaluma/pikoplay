# The stage

How PikoPlay shows a station: one scene that fills the screen, with the characters, the things, speech and the child's input. The code is in `src/stage/`; it was taken over from Eulentour (`js/quer/`) and translated. The stage knows nothing about skills, questions or the child's knowledge: a station tells it what to show and gets back what the child did.

## Files

| File | Content | From Eulentour |
| --- | --- | --- |
| `content/characters.js` | Piko, and the Smiley and thirteen animals a child can pick: name, height, nature, voice | `js/besetzung.js`, `js/stimmen.js` |
| `src/stage/figures.js` | the drawings, from the front and from behind, head and body sizes, scale | `js/quer/figuren.js` |
| `src/stage/voices.js` | a voice per character, the one device voice, speech pace by age group | `js/stimmen.js` |
| `src/stage/speech.js` | the speaker: speaks a sentence in a character's voice | `js/quer/sprechen.js` |
| `src/stage/things.js` | ducks, bread, the bread board, the bag; dot pictures, cards, round buttons | `js/quer/dinge.js`, `teichdinge.js` |
| `src/stage/input.js` | cards, picture cards, thumbs, next, tap, drag, and the tap help | `js/quer/eingabe.js` |
| `src/stage/stage.js` | the stage: layers, seats, places, movement, gaze, speech, bubbles | `js/quer/buehne.js`, `blasen.js`, `tiere.js` |
| `src/stage/script-stage.js` | the narrow API station scripts use, mapped onto the stage | new |
| `src/stage/pointer.js` | the pointer: a colour per character, the arc and the ring | new |
| `src/stage/tools.js` | SVG, the beat, movement, address switches, seeded chance | `js/quer/werkzeug.js` |
| `src/stage/backdrops/` | the grid and the pond | `js/quer/kulissen/` |
| `css/stage.css` | the look of scene, bar, cards, buttons, rings and characters | `css/quer.css` |

Left out on purpose: the nine other smileys (queen, cook, wizard, …), plates, cups, trays and the cookie tin (they come with the picnic), the greeting row and the picture puzzle (they come with their stations).

## Characters and seats

Characters are addressed by their key in the scene, the same keys the cast uses (`src/core/cast.js`): `piko`, `player`, `guest`. Which drawing and voice stand behind a key is set once:

```js
stage.addCharacter('guest', 'fox', { outside: 'right' });
await stage.walkTo('guest', 'seat:guest');
await stage.say('guest', 'Look, the ducks are swimming over.');
```

Nobody leads: Piko, the guest and the player's character all speak through the same `say`. Only an owl flies.

A backdrop's layout has one seat per key. Asking for a seat that does not exist, or for the seat of somebody who is not in the scene, is an error that names the key and who is there. Eulentour showed "Kein Sitz: undefined" at this point: a scene looked up the seat of a character that was not seated. In PikoPlay `seatOf` and `namedPlace` (`src/stage/stage.js`) check this, and `test/stage.test.mjs` covers it.

## Speech

Everything the game says is spoken; children do not read. Every character has its own pitch and rate on top of the one device voice in the child's language ([languages](languages.md)), and any two characters sound different (tested). All voices speak slower than a device voice's normal pace (`SPEECH_SPEED` 0.8, about 3.5 to 4 syllables a second, never below `MIN_RATE`), because young children understand slow speech better. The child's age group sets the pace on top: the little ones hear everybody a bit slower, with a pause after each sentence. Without sound, the sentence shows in a small caption at the bottom (`speaker.captions`): with `?mute`, and by itself where the child would hear nothing: the browser has no speech output (an app's built-in browser on Android), the device lists voices but none in the language, or the engine reported an error other than being stopped.

**Waiting for the end of a sentence.** The stage goes on when the engine reports that the sentence has ended. An end reported before the sentence started and long before it could be over is not believed (some engines do that when a sentence follows a cancel), the sentence is kept while it speaks (Chrome otherwise may never report its end), and only a sentence still speaking is cancelled before the next one. Where an engine never reports the end, the stage goes on after a generous time counted from the first word.

**Voices that come late.** Android Chrome often lists no voices when the page opens and loads them a moment later. A voice chosen from an empty list is not kept: the next sentence chooses again, so the game moves to the right device voice as soon as it is there.

**The child's voice.** When the child's profile gives a sex, the player's character speaks like a girl or a boy (`new Speaker({ player, sex })`, `playerVoice` in `src/stage/voices.js`): with a female or male device voice in that language where the device has one (found by its name), otherwise with the one device voice at a high pitch for a girl (`PLAYER_PITCH`) or a low one for a boy. Android names its voices by language and code (for example `de-de-x-deb-local`), not by a person's name, so there the pitch almost always makes the difference. The rate stays the character's own. Without a sex it keeps its character's voice. The pond's guest is always far enough in pitch from the child's voice (`soundsUnlikeChild`).

A bubble next to a head shows a picture only when a character answers a maths question (`say(key, text, { answer })`): the number or the thumb it chose. Otherwise there is no bubble.

## Input and tap help

Handling is shown, never said. What the child may tap or move glows: a thing pulses with a golden glow, a place gets a golden ring, the buttons in the bar pulse. If the child does nothing, the glow grows stronger after 35 % of the waiting time, and after 60 % a pointing hand shows the movement. The hand never gives away an answer: with several targets it moves over all of them. Doing nothing is never a mistake; after the waiting time the input returns `null`.

| Input | Returns |
| --- | --- |
| `cards(numbers)` | the number |
| `pictures(options)` | the chosen option; each option `{ value, picture, label }`, the picture an `<svg>`. No card ever shows a word: the children cannot read yet (the label is for screen readers only) |
| `thumbs()` | `true` (fits) or `false` (does not fit) |
| `next()` | `true` |
| `tap(targets)` | the target's value |
| `drag(things, targets)` | `{ thing, target, at }` |

**Moving things** (`drag`) always allows both ways from the concept: tap the thing and then the destination, or drag it there with a finger. Destinations are magnetic (`MAGNET_PX`, 110 screen pixels beyond a target's edge, `magnet()`): while dragging, the nearest destination in reach pulls the thing toward its middle with a small jump and its ring lights up (`pulled()`); a free area (`free: true`, like a bay) only keeps the thing inside its edge. Letting go in reach lands the thing; a tap in reach, once a thing is chosen, counts as a tap on the destination.

Every input can also return `{ figure: key }` when the child taps a character, and `{ miss: true }` for a tap or a drop beside the goal.

## The pointer

Decided 10 December 2026 (the user): every character has a pointer, so the child sees what "this one" and "that one" mean, and who says it. Many lines only make sense with it ("This one is long, and this one is short.").

- **The look** (`src/stage/pointer.js`): a dotted arc from the speaker's head to the thing, a small tip just above it, and a ring with a light fill around the thing; the thing hops once. Each character points in its own colour (`POINTER_COLOUR`), with a white seam so it shows on grass, water and wood. The Smiley points in black like its sunglasses, because yellow would look like the tap help.
- **Never golden, never a hand.** Gold (glow, ring) and the pointing hand stay the sign for "you may tap or move this"; the pointer only says "I mean this". Tested: no pointer colour comes close to the tap help's gold, and any two characters point in clearly different colours.
- **The stage:** `pointAt(key, goal)` draws the pointer of a character and turns its head there; each character has one pointer, so pointing again moves it. `unpoint(key)` takes it away, `unpoint()` everybody's; `hush()` takes all pointers away. Station scripts use `pointWith(c, at)` and `unpointWith(c)` on the script stage, with a thing's id, a character or a place. The older `point(id)` still flashes a golden ring; it goes when the stations move to the pointer.
- **In time with the words.** A line marks where it points: `{@name}` before the words that mean the thing, as in `{@long}This one is long, and {@short}this one is short.` The mark is never spoken or shown (`plain`). The script says what each name means: `ctx.say(role, text, { at: { long: id, short: id } })`. The stage then speaks the line piece by piece (`pieces`): before each piece the speaker points at its thing, and after the line the pointer goes. Piece by piece, because the word boundaries the device voice reports are unreliable on iPhone and iPad. A line without marks, or without `at`, is spoken as before.
- **No place forgotten.** Each language's grammar names the words that point (`pointing` in `content/lang/<code>/grammar.js`: "this one", "that one"; "das hier", "die da"). `npm run check` lists every line that has one of them and no mark, as a note (`npm run check -- --all` shows them).
- **Who points where, in every station** (`src/play/visit.js`). The player's character points at what the child chose while it says the answer (`pointAt` of the question), and a friend answering a group question the same way. The guest points at what a claim is about (`claimAt`: "This one is wrong."). Whoever counts points at each thing with its number word, so the pointer hops from thing to thing, also while the child counts by hand. `ctx.say(role, text, { at: id })` with one id points for the whole line (from `{@it}` if the line has it). These replace the golden flash of `point(id)` there.
- **The brook** (10 December 2026) has its marks: the two boards are introduced only with "Here are two boards.", the speaker pointing at both alike in a random order, so which one is long enough stays for the child to find out (the user's choice; "This one is long, and this one is short." would give it away with the pointer). The slat that is wrong, swapped, taken out or laid along, the board that is this wide and the hole still open are pointed at; the colours said together hop from slat to slat. Left: "These come out." for two slats at once.
- **Several things at once** ("Those ones haven't got anything yet!", the ducks under the water): `at` may be a list of ids; one ring lies around all of them.
- **"One for this one, one for that one"** (`eachTogether` in every station that hands out one each, `src/stations/one-each.js`): `{@a}` and `{@b}` point at the first two that wait. The guest's "noticeWaiting" points at those who wait.
- **The pond** (10 December 2026) has its marks: feeding, the ducks that wait, the two ducks sharing (who has more, who gives one to whom, who has none), the ones under the water, the boards at the ditch and the two meadows. Two question phrasings at the ditch said "that one" for the answer ("Which board is longer? That one we take."); they now say "We take the longer one.", so a pointer could not give the answer away.
- **Home** (10 December 2026) has its marks: the stairs (the crooked step, the one too high, the smaller one, "the step before has 2, this one needs 3"), the spoons, the toys and blocks and where they go, the two hiding places. A question may point too (`askAt`): "This step has 3 blocks. The next one has one more." points at the step that is there, never at an answer.
- **The rest** (10 December 2026): the treehouse ball machine (each ball as it is said), the picnic (the piece handed over, the pieces that go back), the brook's "These come out.", and the German question phrasings that say "die da" or "das hier" (a check question points at `claimAt`; the tidying question at the toy held up). Left without a pointer: the crossroads' "That one goes back in the bag" (the shared one-each scene does not know which pretzel is left), and the German "die Reihe geht mit der da weiter", whose script names a colour, not a thing.
- **Still left:** golden flashes that go with no line (a duck surfacing, a place shown before a question). They do not stand for "tap here" but look like it; they can move to the pointer later.

## The camera

Each backdrop has views of the scene (`views` in `src/stage/backdrops/grid.js`). A view is a focus, `[left, top, right, bottom]` in fields: the place of action that must show. The stage shows it as big as the screen allows and fills the rest of the screen around it (`frame`). `wide` is the place of action of the whole scene (by default the whole content, 20 × 9 fields); a backdrop can name closer views, and a script rides there with `view(name)` (`STAGE_API`), in 1.2 seconds, and back with `view('wide')`. The bar keeps its size in every view, so the cards and buttons do not grow or shrink. Closer views so far, where small things are moved or counted:

| Backdrop | View | Shows | Used by |
| --- | --- | --- | --- |
| home, kids' room | `floor` | the rug with the toys, the boxes, the blocks, the shape box, and the friends | tidying up, while the toys and the blocks are put away |
| playground, seesaw | `sandpit` | the sandpit, the buckets, the mould, the cakes, the friends at it, the measuring stick | the seesaw and the sandpit, once everybody is in the sandpit |

## The preview

`preview.html` shows the pond with Piko, the player's character (Smiley) and a guest. The round button starts it. Everybody comes, the ducks swim over, whoever has spoken least says the next line (`pickSpeaker`), the bread comes from whoever's turn it is (`whoBrings`), and the child can tap the ducks. It has no maths: the game itself, with the pond station and its questions, is `play.html` ([the frame](frame.md)).

Serve the folder with any static server and open `preview.html`. Switches in the address:

| Switch | Effect |
| --- | --- |
| `?guest=fox`, `?guest=none` | the guest, or no guest |
| `?mute` | captions instead of speech |
| `?fast` | everything at 3 % of the time |
| `?seed=7` | fixed chance |
| `?patient` | in a fast run, waiting for the child is not shortened |

## The crossroads

`src/stage/backdrops/crossroads.js` is Eulentour's crossroads: the path across the picture, the bench, and the signpost with four signs (home and the pond to the left, the meadow and the playground to the right; the meadow sign leads to the picnic and the pasture). A sign is grey while its place cannot be played yet. Seats: Piko, the player's character, the guest and a visitor stand in a row on the path. Scripts can turn a character round (`turn` in `STAGE_API`), so that it looks the way the child looks and its left is the child's left, and `point` rings a character as well as a thing. When the next place is chosen, everybody stands in front of the signpost (places `post:piko`, `post:player`, `post:guest`), turned round, looking up at the signs as the child sees them.

The meadow (`src/stage/backdrops/meadow.js`) is the other activity of the crossroads: the friends stand on the path at the back (`stand:*`), the fence runs in front of them, and the meadow with the animals lies in front, towards the child, with the shed on the left and the tree on the right. The signpost stands at the left end of the path; the friends turn round in front of it (`post:*`).

## The picnic

`src/stage/backdrops/picnic.js` is Eulentour's picnic meadow on the shared grid: a tree on the left, flowers that never grow where the blanket lies. Eulentour had a near view with the friends sitting; PikoPlay keeps one view, and the friends stand in a row behind the blanket (Piko, the guest, the player's character), each with a plate in front of them, the tray between the guest's plate and the player's. The blanket, the plates, the tray, the box, the napkins and the bin are things (`src/stage/things.js`), so the script can spread the blanket and clear it away again. At the picnic every character wears a backpack in a colour of its own (`src/stage/packs.js`, `wear()` on the script stage); the kangaroo has its pouch instead. `takeOut(id, character, at)` lets a thing come out of the backpack, from behind the character, or out of the pouch, in front of it, small at first and growing on the way; `putIn(id, character)` puts it back. The snacks are Eulentour's seven: biscuit, grape, strawberry, cherry, blueberry, and pieces of apple and mandarin. The `mole-hill` lies in front of the blanket (variant 1 with the mole looking out): what is left after sharing goes next to it, and at the end the mole takes it. For plates for everybody (station 4a) the plates come out of the basket. Plates and the tray are fields with places like the bread board at the pond, so the child sees the same kind of field everywhere. For the juice there are see-through cups, tall and wide, a bottle and a basket: a cup is drawn with the juice in sips (`thingPicture('cup', sips)`), and a wide cup is twice as wide, so the same sips stand half as high in it. A rubber band can sit round a cup at a height in sips (`cupWithBand`), where the child said the juice will stand. Pouring changes the pictures sip by sip while the cup or bottle poured from stands above the other.

## The brook

`src/stage/backdrops/brook.js` is Eulentour's brook with the raised bridge on the shared grid: the friends stand
up on the bank on the left, the bridge box on the grass in front of them, the brook runs down through the
picture, and the bridge crosses it with steps up and down. The railing stands at the back of the bridge, so the
friends walking across do not hide it. The slats (`slat`, small `slat-small`, grey `slat-grey` on the plan, the
dashed `slat-gap`, and `slat-part` for a part of a pattern), the bridge box (closed and open, the plan in its
lid) and the cloths for sorting are things (`src/stage/things.js`), taken over from Eulentour's bachdinge.
The floor's boards (`board`, the too short `board-short`) and the water seen through a hole (`deck-hole`) are things too, eight boards one field wide (places `board:i` and `on:i`).
Eulentour's staircase of posts is not a part to mend here; the steps are part of the picture.

## The playground

`src/stage/backdrops/playground.js` is the playground on the shared grid, in four parts. The slide part has a ladder up to
a platform and a red chute down to the sand on the right. Whoever waits stands in a line on the path, from the
ladder to the left (places `line:i`, or `wide:i` when they stand far apart), so the first is the one at the
ladder. The children of the playground are side characters with seats of their own (`kid0` to `kid5`): animals
that are neither the player's character nor the guest. Whoever slides walks to `ladder`, up to `top`, down to
`bottom` and runs off to `away`. `playgroundBackdrop(part)` paints one part of the playground: `'slide'`, `'van'`,
`'pond'` or `'seesaw'`. The van part has the ice-cream van with the seller (seat `seller`) in its window; the lower body is in
front of the seller. Places: the queue on the path (`queue:i`, the first at the van), the cone holders on the
counter (`holder:0` to `holder:3`), scoops on the counter (`counter:0` to `counter:8`), the chain of rings under
the roof (`chain:0` to `chain:6`, with `hook:0` and `hook:1`), spare rings (`loose:0` to `loose:2`), the bench
(`bench:i`, with the cones at `treat:i`) and the `bin`. The things `ring`, `ring-gap`, `hook`, `cone` (the
flavour times ten plus the scoops) and `scoop` are in `src/stage/things.js`. The pond part has the frog pond
behind the path; its lily pads are things (`lily-pad`, with the number as variant) at `pad:0` to `pad:10`, or
at `pad5:0` to `pad5:5` when they go only to 5, further apart. Flies come from `buzz`, a leaf blows from
`wind:0` to `wind:1`. The things `frog` (1 with the mouth open), `frog-mum`, `fly` and `leaf` are in
`src/stage/things.js`. The seesaw part has the seesaw's frame (the board is the thing `seesaw`, 0 level, 1 the
left end down, 2 the right end down; riders at `ride:0:down`, `ride:1:up`, `ride:1:in:up` for a second rider,
and beside it `by:0` and `by:1`), the big slide with the measuring stick (`stick`; its red line is the thing
`stick-line`, drawn from the ground up at a height in character units) and the sandpit (`sand:0` to `sand:2`
to stand at, `heap`, `mould`, `bucket:0` and `bucket:1`, `over:mould` and `over:bucket` for pouring, `cake:0`
to `cake:5` on the rim and `share:r:j` in front of whoever stands at `sand:r`). The things `bucket` (capacity
times ten plus the parts it holds), `mould` (parts times ten plus the full ones) and `sand-cake` are in
`src/stage/things.js`.


## Home

`src/stage/backdrops/home.js` is the house of the player's character on the shared grid. `homeBackdrop(room)`
paints one room: `'kitchen'`, `'dining'`, `'bedroom'` or `'jumping'`. The kitchen
has a wall with a window, a shelf and a clock, the fridge on the left (`fridge`, and `by:fridge` to stand at), the
counter with the sink and the oven on the right (`oven`, `in:oven` for the tin while it bakes, `by:oven`). In
front stands the kitchen table, painted in the front layer, so the friends behind it show only their upper half.
Things lie on it in two rows: at the back `recipe`, `carton:0`, `carton:1`, `bowl` and `tin`; in front the eggs
taken out (`egg:0` to `egg:9`), or two heaps in front of the cartons (`pile:0:j`, `pile:1:j`, j up to 6). The
things `egg`, `carton` (places times a hundred plus the eggs in it, 99 for the closed lid; `cartonPlace` says
where each place lies), `bowl` (the yolks on the dough, 99 when stirred), `recipe` (the eggs it needs, plus 100
for a numeral) and `tin` (0 empty, 1 with dough, 2 baked) are in `src/stage/things.js`.

The dining room (laying the table) has the same wall, the door on the left (`door`, `by:door`) where the friends
wait (`wait:piko`, `wait:player`, `wait:guest`) and the visitors come in, and the dresser on the right with the
plates (`dishes`), the spoon box (`spoons`) and the cake (`cake`), with `by:dresser` to stand at. The dining table
in front has five places, filled from the middle out: `seat:i` (sitting behind the table), `dish:i`, `napkin:i`
(left of the plate), `spoon:i:r` and `spoon:i:l` (right and left of it, as the child sees it) and `chair:i` (its
back shows above the table; the chairs lie behind the figures). Spare chairs stand against the wall
(`spare:0` to `spare:2`, `by:wall`); `sandwiches` lie at the end of the table and `table` is the whole table top.
Visitors use the seats `visitor0` to `visitor2`. The things `dish` (1 with soup), `dishes` (the stack), `spoon`,
`spoons` (the box), `chair`, `sandwiches`, `cake` (pieces it was cut into times a hundred plus the pieces still on
it, 0 whole) and `piece` are in `src/stage/things.js`; the napkin is the picnic's.

The bedroom (tidying up) is Eulentour's kids' room, taken over 1:1 (`src/stage/backdrops/kids-room.js`): the loft
bed with its ladder and the curtain under it on the left, the world map, the shelf with the kangaroo, the window
with its long curtain, the door to the kitchen, the round rug, the tent and the chest. It comes as the girl's room
(castle, dressing table, dollhouse, pool) or the boy's room (knight's castle, police station, airport, car park):
`homeBackdrop('bedroom', { boy })`, from the child's sex in the profile, the girl's room when none is given. A
character hiding stands at `hide:curtain`, `hide:chest`, `hide:tent` or `hide:bed` (and cannot be seen there:
`ScriptStage.put(c, at, { hidden: true })`); `hideout:*` is the hiding place to tap and `seek:*` where somebody
looking there stands. The friends stand at `room:piko`,
`room:player` and `room:guest`. On the floor in front: the toy boxes `box:0` to `box:2`, the toys `toy:0` to
`toy:8`, the shape box `shapes` with its blocks `block:0` to `block:3`, the ball (`ball`) and the teddy (`teddy`).
The ball can lie `ball:under`, `ball:on` or `ball:next` (to the loft bed); the teddy can sit `teddy:between`,
`teddy:front` (of the pillows) or `teddy:end` (of the bed). The things `toy` (kind times ten plus a colour; the
kinds in `TOY_KINDS`), `toybox` (the kind on its front), `shapebox` (holes at `HOLE_AT`), `block` (0 round,
1 three corners, 2 four corners, plus 10 when turned), `ball`, `teddy` and `wiggle` (something moves where
somebody hides) are in `src/stage/things.js`. `ScriptStage.put(c, at)` puts a character somewhere at once, without
walking (hiding while the others look away).

The jumping room (`'jumping'`, painted in `src/stage/backdrops/jumping-room.js`) has a soft floor of bright mats,
a heap of soft blocks in the left corner (cube, cuboid, sphere, cylinder, cone, roof), and on the right the high
soft platform (`PLATFORM`) on soft pillars with a dark gap under it; the big jumping mat (`MAT`) lies in front of
it. Everything is painted behind the friends, since they climb, sit and land on it. The friends are drawn smaller
there (scale 0.5), so they stay in the picture up on the platform. They wait at `play:piko`, `play:player` and
`play:guest`; the fallen steps lie at `lie:0` to `lie:4`, blocks roll to `under:platform` (`by:platform` to stand
in front of it), up on the platform the friends sit at `sit:*`, and they land on the mat at `mat:*`. Where the
steps stand comes from `STAIRS` (the floor, the top of the platform and its left edge): `stairsFor(n)` in
`src/stations/home/scene.js` gives the places of n steps, each one block higher than the one before, the top one
reaching the top of the platform. The thing `stair` (colour times ten plus the blocks, plus 100 when it lies on
its side; `STAIR_COLOURS`, `stairSize`) is in `src/stage/things.js`. For the shapes the baskets stand at `basket:0` to
`basket:3`, the soft blocks lie at `solid:0` to `solid:7` or stand in a row at `row:0` to `row:4`, and the soft slope
is at `slope` (a block on top `slope:top`, at its foot `slope:end`, rolled on `slope:away`). The things
`soft-solid` (`SOLIDS`: sphere, cube, cylinder, cuboid, cone; kind times ten plus a colour, plus 100 for a lying
cylinder), `soft-basket` (the kind on its label) and `soft-slope` are in `src/stage/things.js`. For the snakes of soft blocks
the snake lies at `snake:0` to `snake:8` and the snake to copy behind it at `plan:0` to `plan:8`.

## The ditch

`src/stage/backdrops/ditch.js` is the ditch past the pond (Eulentour T2), its own backdrop: a sandy path comes
from the left and ends at a ditch with water that runs across the meadow from the back to the front (`DITCH`,
`ditchAt(y)` says where its banks are at height y); over there the path goes on. The friends stand at `here:piko`,
`here:player`, `here:guest` and, over there, at `there:…`; `edge:here` and `edge:there` are the ends of the board.
The boards lie on the pile (`pile:0` to `pile:3`), on the meadow (`jumble:0` to `jumble:3`) or in rows at the stick
(`row:0` to `row:3`, their left ends at `LINE`); `stick` is the stick, `across` a board over the ditch and `water`
in the ditch. `flowers:here` (a few, at the edge of the ditch) and `flowers:there` (many, on the meadow) are the
areas the child taps. The things `plank` (its length in tenths of a field; `plankSize`), `print` (a wet
footprint), `flower` and `stick` are in `src/stage/things.js`; `src/stations/pond/ditch-scene.js` gives the places
in script units (here the stage's own units), `GAP` (how wide the ditch is at the path) and the footprints of n
steps (`printAt`, `stepAt`).

## The treehouse

`src/stage/backdrops/treehouse.js` is Piko's room in the treehouse (Eulentour B1 and B2), in the look of the
evening picture: wooden walls, a round window with the evening sky, a shelf, three chalkboards and Piko's nest on a
low wooden stand. The rope ladder comes up through a hatch in the floor (`hatch`; `below` is under the picture,
where climbing starts). Piko and the player's character stand at `stand:piko` and `stand:player`; there is no
guest. The things lie on the rug (`spot:0` to `spot:8`), the three game boxes stand on the floor (`box:0` to
`box:2`) until they go onto the shelf (`slot:0` to `slot:2`); a box can also stand at `shelf:front`,
`shelf:beside`, `nest:under`, `nest:on` or `nest:next`. `track` is the ball track on the rug (`hollowAt(j, n)`:
where hollow j of a track of n lies), and `board:0` to `board:2` are the chalkboards. The pictures are in the
backdrop's own file (`TREEHOUSE_PICTURES`, `TREEHOUSE_SIZE`): `ball` (blue, red or yellow), `card` (dice dots),
`bead` (with a hole), `box` (the picture of what goes inside on its front) and `track` (n hollows).
For the ball machine there are `machine`, `machine:out` (where a ball comes out), `tray:me` and `tray:piko` (the
trays, `trayAt(side, j, n)`: hollow j of a tray of n) and `track:high` (the track where the machine stood); the
pictures `machine` (how often the knob turned), `tray` (n hollows, a blue or red rim) and `stars` (the stars on a
chalkboard: Piko's column with a red dot, the child's with a blue one). For memory, `cardAt(i, n)` is card i of n on
the rug (two rows), `pile:me` and `pile:piko` the pairs found, `pairAt(side, j)` pair j in its row afterwards, and
`row:me`, `row:piko` the rows to tap; `card(0)` is the back of a card. For hiding beads, `string` is the string
across the rug (`beadAt(j, n)`: bead j of n on it), `bag:me` and `bag:piko` the bags at its ends, and
`starAt(side, k)` star k beside a bag; the pictures `string` (n light marks, so a gap shows), `bag` (a blue or red
ribbon), `cloth` (covers a string of n) and `star`. For guessing the colour, `guess:0` to `guess:2` are the colour
buttons (picture `button`), `choice:0` and `choice:1` the two pictures to choose the game at the machine (picture
`choice('race' | 'colours')`), `board:3` the fourth chalkboard, and `machine(turn, inside)` draws the counted balls
inside.
`src/stations/treehouse/scene.js` gives the places in script units (here the stage's own units).
