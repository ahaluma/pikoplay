// The stations the game can play (docs/frame.md#stations). The data model (content/model/stations.js) says
// what a station is; this list says which ones have a playable script in the browser. The frame only lets
// the controller choose among these, so a station that is in the model but not built yet is never planned.
//
// Adding a station: build src/stations/<id>/index.js and add one line here. Nothing else in the frame changes.
//
// A station module exports
//   async play(ctx) -> { state }
//   ctx: { root, child, model, plan, speed, mute, timeLeft }
//     root      an empty element that fills the screen, landscape (id="stage")
//     child     { id, name, state, memory } (src/frame/children.js); state.profile: { age, character, countsTo }
//     model     the data model (content/model/index.js)
//     plan      the controller's plan for this visit (plan() in src/core/controller.js)
//     speed     1, or 0.03 in a fast run (?fast)
//     mute      true: captions instead of speech (?mute)
//     timeLeft  () => milliseconds of play time left today; at 0 or below the group gets tired
//   state: the child's state after the visit (recordAnswer for every scored answer)
// The frame remembers the visit (rememberVisit), adds the play time and saves.
export const STATIONS = [
  { id: 'pond', load: () => import('./pond/index.js') },
];

export const STATION_IDS = STATIONS.map((s) => s.id);

export const stationEntry = (id) => STATIONS.find((s) => s.id === id) ?? null;

// Loads a station's module. null when it is not there yet or broken, so the frame can say so calmly.
export async function loadStation(id) {
  const entry = stationEntry(id);
  if (!entry) return null;
  try {
    const mod = await entry.load();
    return typeof mod?.play === 'function' ? mod : null;
  } catch {
    return null;
  }
}
