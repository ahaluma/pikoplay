// The reaction to an answer (docs/concept.md, "Every answer counts"), as the tests look for it: Piko takes the
// answer up without a verdict, and nobody agrees or says "Let's check.".
import EN from '../../content/lang/en/talk.js';
import DE from '../../content/lang/de/talk.js';

const pattern = (line) => new RegExp(`^${line.replace(/[.?*+()[\]\\]/g, '\\$&').replace('{n}', '[\\p{L}-]+')}$`, 'u');
const TAKE_UP = [EN, DE].flatMap((t) => [...t.takeUp.number, ...t.takeUp.other, ...t.takeUp.doubt]).map(pattern);

// Piko takes up an answer ("Good, then four.", "Okay, let's try it.").
export const isTakeUp = (text) => TAKE_UP.some((r) => r.test(text ?? ''));
// Piko invites the child to look again together, after the world showed that something does not fit.
export const isLookTogether = (text) => [...EN.lookTogether, ...DE.lookTogether].includes(text);
// What begins showing how it is after the child's answer.
export const startsCheck = (text) => isTakeUp(text) || isLookTogether(text);
// A verdict on an answer: agreeing, or "Let's check.". Never said any more (decided 9 December 2026).
export const VERDICT = /^(Let's check|I think so too|That's right|I see it that way too|That's what I think too|Yes, I agree|Das prüfen wir|Das glaube ich auch|Das stimmt|Das sehe ich auch so|Das denke ich auch|Ja, finde ich auch)\.$/;

// Checks the reactions in a stage log: no verdict anywhere, and after every answer the player's character
// says aloud, the next sentence takes it up: Piko's, or the guest's where a script still has Piko make the
// claim. Returns how many answers were taken up.
export function takenUp(log, { player = 'fox', seed = '' } = {}) {
  const said = log.filter((l) => l.text || l.answer);
  let n = 0;
  said.forEach((l, i) => {
    if (l.text && VERDICT.test(l.text)) throw new Error(`seed ${seed}: "${l.text}" said by ${l.character}`);
    if (!l.answer || said[i + 1]?.character !== player || !said[i + 1].text || /\?$/.test(said[i + 1].text)) return;
    const next = said[i + 2];
    if (!next?.text || next.character === player || !isTakeUp(next.text)) throw new Error(`seed ${seed}: after "${said[i + 1].text}" came ${next?.character}: "${next?.text}"`);
    n += 1;
  });
  return n;
}
