// The shape box (14c; plans/hauptaufgabe-stufen-konzept.md, home), in the player's bedroom: the blocks go into the
// shape box. Which block fits this hole, will it fit if we turn it? The room and its scene are those of tidying up
// (src/stations/home/tidy-room.js).
import tidyRoom, { ROOM_EVENTS } from './tidy-room.js';

export default {
  ...tidyRoom,
  activity: 'shape-box',
  events: { 'shape-box.shapes': ROOM_EVENTS['shape-box.shapes'] },
};
