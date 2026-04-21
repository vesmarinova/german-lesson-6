import { GameQuestion } from './vocabulary';
import { BODY_PARTS, MEDICAL_PLACES, WOLLEN_CONJUGATION, ILLNESSES } from './vocabulary';

// Vocabulary Match Game - pairs German with Bulgarian
export const VOCAB_MATCH_PAIRS = [
  ...MEDICAL_PLACES.map(p => ({ german: p.german, bulgarian: p.bulgarian })),
  ...BODY_PARTS.slice(0, 10).map(b => ({
    german: `${b.article} ${b.german}`,
    bulgarian: b.bulgarian
  })),
];

// Body Parts Quiz Questions
export const BODY_QUIZ_QUESTIONS: GameQuestion[] = [
  {
    id: 1,
    question: 'Как се казва "нос" на немски?',
    options: ['der Mund', 'die Nase', 'das Ohr', 'der Fuß'],
    correctIndex: 1,
    audioText: 'die Nase',
  },
  {
    id: 2,
    question: 'Как се казва "ръка" на немски?',
    options: ['die Hand', 'der Arm', 'das Bein', 'der Finger'],
    correctIndex: 0,
    audioText: 'die Hand',
  },
  {
    id: 3,
    question: 'Как се казва "око" на немски?',
    options: ['das Ohr', 'die Nase', 'das Auge', 'der Mund'],
    correctIndex: 2,
    audioText: 'das Auge',
  },
  {
    id: 4,
    question: 'Как се казва "крак" на немски?',
    options: ['der Fuß', 'das Bein', 'der Arm', 'die Hand'],
    correctIndex: 1,
    audioText: 'das Bein',
  },
  {
    id: 5,
    question: 'Как се казва "ухо" на немски?',
    options: ['das Auge', 'die Nase', 'das Ohr', 'der Mund'],
    correctIndex: 2,
    audioText: 'das Ohr',
  },
  {
    id: 6,
    question: 'Как се казва "уста" на немски?',
    options: ['die Nase', 'das Ohr', 'das Auge', 'der Mund'],
    correctIndex: 3,
    audioText: 'der Mund',
  },
  {
    id: 7,
    question: 'Как се казва "коса" на немски?',
    options: ['das Haar', 'der Kopf', 'das Ohr', 'die Nase'],
    correctIndex: 0,
    audioText: 'das Haar',
  },
  {
    id: 8,
    question: 'Как се казва "пръст" на немски?',
    options: ['die Hand', 'der Arm', 'der Finger', 'der Fuß'],
    correctIndex: 2,
    audioText: 'der Finger',
  },
  {
    id: 9,
    question: 'Как се казва "стъпало" на немски?',
    options: ['das Bein', 'der Fuß', 'die Hand', 'der Arm'],
    correctIndex: 1,
    audioText: 'der Fuß',
  },
  {
    id: 10,
    question: 'Как се казва "глава" на немски?',
    options: ['das Haar', 'das Ohr', 'der Kopf', 'der Hals'],
    correctIndex: 2,
    audioText: 'der Kopf',
  },
];

// Wollen Fill-in Questions
export const WOLLEN_FILL_QUESTIONS: GameQuestion[] = [
  {
    id: 1,
    question: 'Ich ___ nach Berlin fahren.',
    options: ['will', 'willst', 'wollen', 'wollt'],
    correctIndex: 0,
  },
  {
    id: 2,
    question: 'Du ___ ins Kino gehen.',
    options: ['will', 'willst', 'wollen', 'wollt'],
    correctIndex: 1,
  },
  {
    id: 3,
    question: 'Er ___ Fußball spielen.',
    options: ['will', 'willst', 'wollen', 'wollt'],
    correctIndex: 0,
  },
  {
    id: 4,
    question: 'Wir ___ Deutsch lernen.',
    options: ['will', 'willst', 'wollen', 'wollt'],
    correctIndex: 2,
  },
  {
    id: 5,
    question: 'Ihr ___ Pizza essen.',
    options: ['will', 'willst', 'wollen', 'wollt'],
    correctIndex: 3,
  },
  {
    id: 6,
    question: 'Sie ___ ins Krankenhaus gehen.',
    options: ['will', 'willst', 'wollen', 'wollt'],
    correctIndex: 2,
  },
  {
    id: 7,
    question: 'Marion ___ ihren Onkel besuchen.',
    options: ['will', 'willst', 'wollen', 'wollt'],
    correctIndex: 0,
  },
  {
    id: 8,
    question: '___ du mir helfen?',
    options: ['Will', 'Willst', 'Wollen', 'Wollt'],
    correctIndex: 1,
  },
  {
    id: 9,
    question: 'Die Kinder ___ spielen.',
    options: ['will', 'willst', 'wollen', 'wollt'],
    correctIndex: 2,
  },
  {
    id: 10,
    question: 'Was ___ ihr machen?',
    options: ['will', 'willst', 'wollen', 'wollt'],
    correctIndex: 3,
  },
];

// Listening Challenge Questions
export const LISTEN_QUESTIONS: GameQuestion[] = [
  {
    id: 1,
    question: 'Какво чу?',
    options: ['при лекаря', 'при зъболекаря', 'в болницата', 'при ветеринаря'],
    correctIndex: 0,
    audioText: 'beim Arzt',
  },
  {
    id: 2,
    question: 'Какво чу?',
    options: ['Имам главоболие', 'Имам зъбобол', 'Имам температура', 'Настинал съм'],
    correctIndex: 1,
    audioText: 'Ich habe Zahnschmerzen',
  },
  {
    id: 3,
    question: 'Какво чу?',
    options: ['Върви наляво', 'Върви направо', 'Върви надясно', 'Пресечи улицата'],
    correctIndex: 1,
    audioText: 'Geh geradeaus',
  },
  {
    id: 4,
    question: 'Какво чу?',
    options: ['Как си?', 'Какво става?', 'Къде отиваш?', 'Кой си ти?'],
    correctIndex: 0,
    audioText: 'Wie geht\'s dir?',
  },
  {
    id: 5,
    question: 'Какво чу?',
    options: ['Страх ме е', 'Не се страхувай', 'Боли ме', 'Добре съм'],
    correctIndex: 1,
    audioText: 'Keine Angst!',
  },
  {
    id: 6,
    question: 'Какво чу?',
    options: ['ръка', 'крак', 'глава', 'ухо'],
    correctIndex: 2,
    audioText: 'der Kopf',
  },
  {
    id: 7,
    question: 'Какво чу?',
    options: ['Искам да отида', 'Трябва да отида', 'Мога да отида', 'Отивам'],
    correctIndex: 0,
    audioText: 'Ich will gehen',
  },
  {
    id: 8,
    question: 'Какво чу?',
    options: ['църквата', 'болницата', 'гарата', 'басейнът'],
    correctIndex: 3,
    audioText: 'das Schwimmbad',
  },
  {
    id: 9,
    question: 'Какво чу?',
    options: ['Зъбът ми боли', 'Главата ми боли', 'Коремът ми боли', 'Гърлото ми боли'],
    correctIndex: 0,
    audioText: 'Mein Zahn tut weh',
  },
  {
    id: 10,
    question: 'Какво чу?',
    options: ['На светофара', 'На ъгъла', 'На площада', 'На моста'],
    correctIndex: 0,
    audioText: 'An der Ampel',
  },
];

// Direction Navigator Steps
export const DIRECTION_STEPS = [
  { instruction: 'Geh geradeaus bis zur Kirche.', correct: 'straight' },
  { instruction: 'An der Ampel überquere die Straße.', correct: 'cross' },
  { instruction: 'Geh nach rechts.', correct: 'right' },
  { instruction: 'Geh geradeaus bis zum Schwimmbad.', correct: 'straight' },
  { instruction: 'Das Krankenhaus ist gegenüber dem Schwimmbad.', correct: 'arrive' },
];
