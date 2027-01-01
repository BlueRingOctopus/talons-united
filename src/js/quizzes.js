// The quizzes. To add one, copy the block between { and }, give it a new id, and change the words.
//   book:   the book a fan must finish first. Until then the quiz stays covered. 0 means it spoils nothing.
//   answers: two to four. right: which answer is right, counting from 0, so 0 is the first one.
//   note:   optional, shown after they answer.
const QUIZZES = [
  {
    id: 'first-arc-easy', title: 'Easy quiz on first arc', topic: 'Story arcs', book: 5,
    questions: [
      { text: 'Who was queen of the rainwings when glory challenged?', answers: ['Grandeur', 'Magnificent', 'Tamarin', 'Oasis'], right: 1 },
      { text: 'What was the title of the fourth book?', answers: ['The Dark Secret', 'The Hidden Kingdom', 'Starflight', 'The Brightest Night'], right: 0 },
      { text: "What was Queen Coral's eldest daughter's name?", answers: ['Anemone', 'Tsunami', 'Orca', 'Auklet'], right: 2 },
      { text: "What did Clay's mom sell his egg for?", answers: ['Pigs', 'Cows', 'A Cow', 'Chickens'], right: 1 },
      { text: "How many of the dragonets' guardians are still alive?", answers: ['5', '2', '3', '1'], right: 3 },
    ],
  },
];
