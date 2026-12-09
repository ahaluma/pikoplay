// The world's memory: the few, deliberately chosen things the world remembers across days.
// It sets the direction of growth and keeps the setup believable. See docs/model.md#memory.
//
//   id       key in the stored state (state.world.<id>)
//   what     what is remembered
//   purpose  direction (where to go next) | believable (knobs do not jump) | pattern (noticed slowly over days)
//            | variety (not the same twice)
//   forget   { keep: n } only the last n, { days: n } after n days, 'never' for lasting changes
// Memory of later features (bridge, baby frog) is added with them.
export default [
  { id: 'visits', what: 'how often each station was visited', purpose: 'direction', forget: 'never' },
  { id: 'today', what: 'stations visited today', purpose: 'variety', forget: { days: 1 } },
  { id: 'last', what: 'the activity last played at each station', purpose: 'variety', forget: { keep: 1 } },
  { id: 'waiting', what: 'how many play days an open skill has been waiting', purpose: 'direction', forget: 'never' },
  { id: 'knobs', what: 'the last value of every knob with memory: true', purpose: 'believable', forget: { days: 7 } },
  { id: 'anchors', what: 'the state of each anchor ladder (lower and upper bound)', purpose: 'direction', forget: 'never' },
  { id: 'greetings', what: 'each character\'s greeting pattern, how far it has got, and how often a borrowed word or a pattern struck the friends', purpose: 'pattern', forget: 'never' },
  { id: 'brought', what: 'who brought what lately, so that bringing things rotates', purpose: 'variety', forget: { keep: 6 } },
  { id: 'claims', what: 'whether the guest\'s latest claims were right, so that they come out about half and half', purpose: 'variety', forget: { keep: 10 } },
];
