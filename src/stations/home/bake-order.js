// What comes first when baking (12a; plans/hauptaufgabe-stufen-konzept.md, home): its own short station in the
// kitchen, from Eulentour H3 (vorschule-saetze.js: vs.h3.*). The dough is started, the egg carton, the bowl and the
// oven are there: what do we do first, what comes next? An order that does not fit is tried, and the guest says what
// it sees („Kann das schon in den Ofen?“); then Piko does the first step, and the child says the next one. Then the
// cake is baked in that order (the eggs by the recipe come quietly), and everybody gets a piece. The kitchen, the
// story around it and the scene are those of the eggs for the cake (src/stations/home/bake-cake.js).
import bakeCake, { orderScene } from './bake-cake.js';
import PHRASINGS from './order-phrasings.js';

export default {
  ...bakeCake,
  activity: 'bake-order',
  phrasings: PHRASINGS,
  leaveOut: undefined,
  events: { 'bake-order.steps': orderScene },
};
