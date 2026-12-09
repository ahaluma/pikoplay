// The characters in German (content/characters.js has them in English). German names change with the case:
// "der Bär holt Brot", "gib dem Bären ein Stück", "zähl den Bären mit". Piko and Smiley are names and keep
// no article.
//
//   name     how the parents' area and the landing page write it, without article ('Bär')
//   nom      who does something ('der Bär')
//   acc      whom something is done to ('den Bären')
//   dat      to whom ('dem Bären')
//   pronoun  er, sie or es
export default {
  piko: { name: 'Piko', nom: 'Piko', acc: 'Piko', dat: 'Piko', pronoun: 'sie' },
  bear: { name: 'Bär', nom: 'der Bär', acc: 'den Bären', dat: 'dem Bären', pronoun: 'er' },
  polarbear: { name: 'Eisbär', nom: 'der Eisbär', acc: 'den Eisbären', dat: 'dem Eisbären', pronoun: 'er' },
  kangaroo: { name: 'Känguru', nom: 'das Känguru', acc: 'das Känguru', dat: 'dem Känguru', pronoun: 'es' },
  dino: { name: 'Dino', nom: 'der Dino', acc: 'den Dino', dat: 'dem Dino', pronoun: 'er' },
  unicorn: { name: 'Einhorn', nom: 'das Einhorn', acc: 'das Einhorn', dat: 'dem Einhorn', pronoun: 'es' },
  fox: { name: 'Fuchs', nom: 'der Fuchs', acc: 'den Fuchs', dat: 'dem Fuchs', pronoun: 'er' },
  hare: { name: 'Hase', nom: 'der Hase', acc: 'den Hasen', dat: 'dem Hasen', pronoun: 'er' },
  cat: { name: 'Katze', nom: 'die Katze', acc: 'die Katze', dat: 'der Katze', pronoun: 'sie' },
  squirrel: { name: 'Eichhörnchen', nom: 'das Eichhörnchen', acc: 'das Eichhörnchen', dat: 'dem Eichhörnchen', pronoun: 'es' },
  hedgehog: { name: 'Igel', nom: 'der Igel', acc: 'den Igel', dat: 'dem Igel', pronoun: 'er' },
  penguin: { name: 'Pinguin', nom: 'der Pinguin', acc: 'den Pinguin', dat: 'dem Pinguin', pronoun: 'er' },
  frog: { name: 'Frosch', nom: 'der Frosch', acc: 'den Frosch', dat: 'dem Frosch', pronoun: 'er' },
  mouse: { name: 'Maus', nom: 'die Maus', acc: 'die Maus', dat: 'der Maus', pronoun: 'sie' },
  smiley: { name: 'Smiley', nom: 'Smiley', acc: 'Smiley', dat: 'Smiley', pronoun: 'er' },
};
