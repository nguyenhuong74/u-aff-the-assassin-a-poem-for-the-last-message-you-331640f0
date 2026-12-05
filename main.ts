import { mkdirSync, writeFileSync } from "node:fs";

const poem = `Draft

Ma, the mango was sweet.
I ate it standing by the sink,
the plate you left outside my door
after I shouted about the money
and shut that door like you were the debt.

Sorry — I typed it as your slippers
went soft down the hall,
as the fan clicked through its one bad turn.
My thumb hovered over send
until the screen went dark on both of us.

By morning you were pouring my coffee,
not asking, the way you always do.
I said thanks: small, clean, cowardly,
as if thanks could carry the other word.

It still sits in Drafts, unsent,
aging past the night it belonged to.
You forgave me before I asked.
That is the part I cannot answer.
`;

const charCount = [...poem].length;
if (poem.trim().length === 0 || charCount < 1 || charCount > 1000) {
  throw new Error(`Poem must be 1-1000 characters, got ${charCount}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", poem, "utf8");
