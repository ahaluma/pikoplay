// Hide and seek (14b; plans/hauptaufgabe-stufen-konzept.md, home), in the player's bedroom: the ball goes under
// the bed and the teddy between the pillows, then the floor is free and somebody hides. We count to ten together,
// and the child says where they are. A look in the wrong place finds nobody; then only two places are left to
// choose from. The room and its scenes are those of tidying up (src/stations/home/tidy-room.js).
import tidyRoom, { ROOM_EVENTS } from './tidy-room.js';

export default {
  ...tidyRoom,
  activity: 'hide-seek',
  events: {
    'hide-seek.ball': ROOM_EVENTS['hide-seek.ball'],
    'hide-seek.teddy': ROOM_EVENTS['hide-seek.teddy'],
    'hide-seek.hide': ROOM_EVENTS['hide-seek.hide'],
  },
};
