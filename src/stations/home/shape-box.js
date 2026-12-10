// The shape box (14c; plans/hauptaufgabe-stufen-konzept.md, home), in the player's bedroom: every block goes into
// its hole. Which block fits this hole, will it fit if we turn it? A block that does not fit stays on top and the
// guest says so; the child tries another, then Piko says what the hole looks like and turns a turned block once.
// From 5 the block with four corners is lost, and two halves lie under the bed: do two triangles fill its hole?
// The room and its scenes are those of tidying up (src/stations/home/tidy-room.js).
import tidyRoom, { ROOM_EVENTS } from './tidy-room.js';

const SQUARE = 'shape-box.square';

export default {
  ...tidyRoom,
  activity: 'shape-box',
  // The halves only when the block with four corners is lost (from 5), and then they come next.
  leaveOut: (ctx, event) => event === SQUARE && !ctx.v.blocks[2].lost,
  prefer: (ctx, options) => (ctx.v.blocks[2].lost ? options.filter((o) => o.event === SQUARE) : options),
  events: { 'shape-box.shapes': ROOM_EVENTS['shape-box.shapes'], [SQUARE]: ROOM_EVENTS[SQUARE] },
};
