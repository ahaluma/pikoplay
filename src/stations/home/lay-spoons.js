// The spoon on the right (13b; plans/hauptaufgabe-stufen-konzept.md, home): its own short station in the dining
// room, from Eulentour's meal (t.loeffelRechts, t.legstLoeffel, t.dieserLinks, t.jetztRechts). The visitors ring,
// the plates are on the table already, and the spoons go to the right of each plate: the child lays them (or the
// guest does and says all lie on the right). A spoon on the left stays there until it is seen; then the guest asks
// where the spoon goes and Piko shows the right side, and if one is still on the left Piko moves one first and the
// child the next. Then everybody eats the soup. The room, the story around it and the scene are those of eating at
// home (src/stations/home/lay-table.js).
import layTable, { spoonsScene } from './lay-table.js';

export default {
  ...layTable,
  activity: 'lay-spoons',
  leaveOut: undefined,
  events: { 'lay-spoons.right': spoonsScene },
};
