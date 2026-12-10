// Tidying up's own wording of its questions, in English: the toy boxes, the shape box, the teddy, hide and seek.
// Eulentour's questions (saetze.en.js: a.raeumst, a.welcheKiste, a.welcherKlotz, a.drehen, a.teddy, v.wo) where
// they fit the rules.
export default {
  'S1:do': {
    little: ['Put the ball {place}.', 'Can you put the ball {place}?'],
    middle: ['Can you put the ball {place}, please?', 'Put the ball {place}, please.'],
    big: ['The ball belongs {place}. Can you put it there?', 'Can you put the ball {place} for us?'],
    school: ['The ball belongs {place}. Can you put it exactly there?', 'Can you put the ball exactly {place}?'],
  },
  'P1:do': {
    little: ['Every toy has its own box. Can you put them away?', 'Put each toy in its box, please.'],
    middle: ['Every toy has its box. Can you put them away?', 'Can you put each toy in its box?'],
    big: ['Every toy has its own box. Can you put the toys away?', 'Can you put each toy into the box where it belongs?'],
    school: ['Every toy has its own box. Can you put all the toys away?', 'Can you put each toy into the box with its kind?'],
  },
  'P1:recognize': {
    little: ['Which box is for this toy?', 'Where does this toy go?'],
    middle: ['Which box is for this toy?', 'Look at the boxes. Where does this toy go?'],
    big: ['Look at the pictures on the boxes. Where does this toy go?', 'Which box does this toy belong in?'],
    school: ['Look at the pictures on the boxes. Which box does this belong in?', 'Which of the boxes does this toy belong in?'],
  },
  'S4:recognize': {
    little: ['Which block fits in here?', 'Which block fits this hole?'],
    middle: ['Which block fits into this hole?', 'Look at the hole. Which block fits?'],
    big: ['Look at the shape of the hole. Which block fits?', 'Which of the blocks fits into this hole?'],
    school: ['Look at the shape of the hole. Which block fits into it?', 'Which of the blocks has the same shape as this hole?'],
  },
  'S6:predict': {
    little: ['If we turn it, will it fit?', 'We turn the block. Will it fit then?'],
    middle: ['Will the block fit if we turn it?', 'What if we turn the block? Will it fit then?'],
    big: ['Look at the block. Will it fit if we turn it?', 'If we turn the block round, will it fit then?'],
    school: ['Look at the shape of the block. Will it fit once we turn it?', 'If we turn the block, will it fit into the hole?'],
  },
  'S2:do': {
    little: ['Sit the teddy {place}.', 'Put the teddy {place}, please.'],
    middle: ['Can you sit the teddy {place}?', 'The teddy sits {place}. Can you put it there?'],
    big: ['The teddy belongs {place}. Can you sit it there?', 'Can you sit the teddy {place} for us?'],
    school: ['The teddy belongs {place}. Can you sit it exactly there?', 'Can you sit the teddy exactly {place}?'],
  },
  'S2:recognize': {
    little: ['Where is {figure}?', 'Can you find {figure}?'],
    middle: ['Where is {figure} hiding?', 'Do you know where {figure} is? Show me.'],
    big: ['Where could {figure} be hiding? Show me.', 'Do you know where {figure} is hiding?'],
    school: ['Look closely. Where is {figure} hiding?', 'Where could {figure} have hidden? Show me.'],
  },
  'S2:check': {
    little: ['{who} thinks {figure} is there. Is that right?', 'Is {figure} where {who} says?'],
    middle: ['{who} thinks {figure} is there. Is that right?', 'Is {who} right about where {figure} is?'],
    big: ['{who} is sure where {figure} is hiding. Is that right?', 'Is {who} right about the hiding place?'],
    school: ['{who} is sure about the hiding place. Is that right?', 'Is {who} right about where {figure} is hiding?'],
  },
  'S5:do': {
    little: ['Will you put the two triangles in the hole?', 'Put the two triangles in the hole.'],
    middle: ['Will you put the two triangles in the hole together?', 'Do the two triangles fit in the hole? Put them in.'],
    big: ['Will you put the two triangles in so the hole is full?', 'Put the two triangles together into the hole with four corners.'],
    school: ['Will you put the two triangles in so the hole is filled up?', 'Can you fill the hole with four corners with the two triangles?'],
  },
  'S5:check': {
    little: ['{who} says so about the triangles. Is that right?', 'Is {who} right?'],
    middle: ['{who} says how the triangles fit. Is that right?', 'Is {who} right about the triangles?'],
    big: ['{who} is sure about the triangles. Is that right?', 'Look at the hole. Is {who} right?'],
    school: ['{who} is sure how the triangles fit. Is that right?', 'Look at the hole closely. Is {who} right?'],
  },
};
