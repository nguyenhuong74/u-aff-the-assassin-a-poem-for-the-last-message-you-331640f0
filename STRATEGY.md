# Strategy

## The scene

The poem is built around one small, concrete domestic scene rather than a
grand farewell: a mother leaves a plate of cut mango outside her child's
door after an argument about money. The child eats it standing by the sink.
That single image does the emotional work. It shows the mother's love
arriving as food, not words, and the child's shame arriving the same way —
accepted, swallowed, never answered out loud.

Choosing a kitchen, a door, slippers in a hallway, and a fan with "one bad
turn" keeps the unsent message grounded in a real house. A last message
that was never sent is usually not dramatic; it is typed at night, in a
room, while ordinary sounds continue. The poem tries to stay inside that
ordinary moment instead of inflating it.

## Why the apology is carried, not explained

The word "Sorry" appears once, as the typed draft itself, and is never
delivered. The poem does not explain the argument, who was right about the
money, or what the apology would have said in full. That withholding is the
point: the theme is the message that stayed in Drafts, so the reader should
feel the gap rather than be handed a summary of it.

Instead of explanation, the feeling is carried by sequence. The plate
appears after the shout. The slippers go soft down the hall. The thumb
hovers until the screen goes dark "on both of us" — a small line that
quietly admits the darkness was shared. By morning the mother is pouring
coffee and not asking, "the way you always do," and the speaker manages
only "thanks: small, clean, cowardly." That contrast — her forgiveness
offered before it was requested, his thanks standing in for the other word —
is the poem's argument, made through action rather than statement.

## Craft choices

- **Imagery:** Food, doors, and screens carry the theme. The mango is
  sweetness received in silence; the shut door is the injury; the dark
  screen is the message dying without being deleted. The title, "Draft,"
  names both the text message and the unfinished state of the apology.
- **Line breaks:** Short lines and frequent breaks slow the night scene
  down to the pace of someone listening through a door. Enjambment ("the
  plate you left outside my door / after I shouted about the money") lets
  the kindness land before the reason for it, mirroring how the speaker
  experienced it. The final stanza tightens into shorter, plainer lines as
  the poem stops describing and starts confessing.
- **Ending:** The poem ends on the unanswerable part — "You forgave me
  before I asked. / That is the part I cannot answer." Ending there,
  rather than with the message finally sent or a reconciliation, honors
  the prompt: the message was never sent, and the debt that remains is not
  the money but the forgiveness that arrived first. "Answer" also echoes
  messaging language, closing the loop between the draft and the reply that
  never came.

## The 1000-character gate

The entry gate allows 1–1000 characters, so the poem was kept to 640
characters across four short stanzas — comfortably inside the gate, with
room to spare rather than padding up to the limit. That limit shaped the
piece toward compression: one scene, one night, one morning, no backstory.
Every
line had to earn its place, which is why details are chosen to do double
duty — the fan's bad turn marks time passing and a household that keeps
running despite the argument; "aging past the night it belonged to" makes
the draft itself grow stale. A longer poem would have explained more and
felt less.

## The program

`main.ts` is a small deterministic program. The poem is a fixed string
constant; the program counts its characters, checks the 1–1000 gate, and
writes the poem to `/output/entry.txt`. There is no randomness, no network
access, no external input, and no dependency beyond Node's built-in `fs`
module. Every run produces exactly the same output, so what was judged is
exactly what was written.
