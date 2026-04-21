export type Gender = 'masculine' | 'feminine' | 'neuter' | 'plural';

export interface VocabItem {
  id: string;
  german: string;
  bulgarian: string;
  article?: 'der' | 'die' | 'das';
  gender?: Gender;
  plural?: string;
  pluralGender?: Gender;
}

export interface DialogLine {
  speaker: string;
  german: string;
  bulgarian?: string;
}

export interface GameQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  audioText?: string;
}

export interface PlaceVocab {
  id: string;
  german: string;
  bulgarian: string;
}

export interface DirectionVocab {
  id: string;
  german: string;
  bulgarian: string;
  icon: string;
}

export interface IllnessVocab {
  id: string;
  german: string;
  bulgarian: string;
  icon: string;
}

// Medical Places
export const MEDICAL_PLACES: PlaceVocab[] = [
  { id: 'arzt', german: 'beim Arzt', bulgarian: 'при лекаря' },
  { id: 'zahnarzt', german: 'beim Zahnarzt', bulgarian: 'при зъболекаря' },
  { id: 'tierarzt', german: 'beim Tierarzt', bulgarian: 'при ветеринаря' },
  { id: 'krankenschwester', german: 'bei einer Krankenschwester', bulgarian: 'при медицинска сестра' },
  { id: 'krankenhaus', german: 'im Krankenhaus', bulgarian: 'в болницата' },
];

// Body Parts
export const BODY_PARTS: VocabItem[] = [
  { id: 'nase', german: 'Nase', bulgarian: 'нос', article: 'die', gender: 'feminine', plural: 'Nasen', pluralGender: 'plural' },
  { id: 'mund', german: 'Mund', bulgarian: 'уста', article: 'der', gender: 'masculine', plural: 'Münder', pluralGender: 'plural' },
  { id: 'hand', german: 'Hand', bulgarian: 'ръка', article: 'die', gender: 'feminine', plural: 'Hände', pluralGender: 'plural' },
  { id: 'finger', german: 'Finger', bulgarian: 'пръст', article: 'der', gender: 'masculine', plural: 'Finger', pluralGender: 'plural' },
  { id: 'arm', german: 'Arm', bulgarian: 'ръка (горна)', article: 'der', gender: 'masculine', plural: 'Arme', pluralGender: 'plural' },
  { id: 'haar', german: 'Haar', bulgarian: 'коса', article: 'das', gender: 'neuter', plural: 'Haare', pluralGender: 'plural' },
  { id: 'ohr', german: 'Ohr', bulgarian: 'ухо', article: 'das', gender: 'neuter', plural: 'Ohren', pluralGender: 'plural' },
  { id: 'auge', german: 'Auge', bulgarian: 'око', article: 'das', gender: 'neuter', plural: 'Augen', pluralGender: 'plural' },
  { id: 'bein', german: 'Bein', bulgarian: 'крак', article: 'das', gender: 'neuter', plural: 'Beine', pluralGender: 'plural' },
  { id: 'fuss', german: 'Fuß', bulgarian: 'стъпало', article: 'der', gender: 'masculine', plural: 'Füße', pluralGender: 'plural' },
  { id: 'kopf', german: 'Kopf', bulgarian: 'глава', article: 'der', gender: 'masculine', plural: 'Köpfe', pluralGender: 'plural' },
  { id: 'bauch', german: 'Bauch', bulgarian: 'корем', article: 'der', gender: 'masculine', plural: 'Bäuche', pluralGender: 'plural' },
  { id: 'ruecken', german: 'Rücken', bulgarian: 'гръб', article: 'der', gender: 'masculine', plural: 'Rücken', pluralGender: 'plural' },
  { id: 'hals', german: 'Hals', bulgarian: 'гърло/врат', article: 'der', gender: 'masculine', plural: 'Hälse', pluralGender: 'plural' },
  { id: 'zahn', german: 'Zahn', bulgarian: 'зъб', article: 'der', gender: 'masculine', plural: 'Zähne', pluralGender: 'plural' },
];

// Illnesses
export const ILLNESSES: IllnessVocab[] = [
  { id: 'kopfschmerzen', german: 'Kopfschmerzen', bulgarian: 'главоболие', icon: 'sentiment_very_dissatisfied' },
  { id: 'zahnschmerzen', german: 'Zahnschmerzen', bulgarian: 'зъбобол', icon: 'sick' },
  { id: 'bauchschmerzen', german: 'Bauchschmerzen', bulgarian: 'болки в корема', icon: 'sick' },
  { id: 'fieber', german: 'Fieber', bulgarian: 'температура', icon: 'thermostat' },
  { id: 'husten', german: 'Husten', bulgarian: 'кашлица', icon: 'masks' },
  { id: 'erkaeltet', german: 'erkältet', bulgarian: 'настинал', icon: 'ac_unit' },
];

// Directions
export const DIRECTIONS: DirectionVocab[] = [
  { id: 'geradeaus', german: 'Geh geradeaus!', bulgarian: 'Върви направо!', icon: 'arrow_upward' },
  { id: 'links', german: 'Geh nach links!', bulgarian: 'Върви наляво!', icon: 'arrow_back' },
  { id: 'rechts', german: 'Geh nach rechts!', bulgarian: 'Върви надясно!', icon: 'arrow_forward' },
  { id: 'strasse', german: 'Überquere die Straße!', bulgarian: 'Пресечи улицата!', icon: 'directions_walk' },
  { id: 'ampel', german: 'An der Ampel', bulgarian: 'На светофара', icon: 'traffic' },
  { id: 'gegenueber', german: 'Gegenüber dem...', bulgarian: 'Срещу...', icon: 'compare_arrows' },
];

// Places for directions
export const DIRECTION_PLACES: PlaceVocab[] = [
  { id: 'kirche', german: 'die Kirche', bulgarian: 'църквата' },
  { id: 'ampel', german: 'die Ampel', bulgarian: 'светофарът' },
  { id: 'strasse', german: 'die Straße', bulgarian: 'улицата' },
  { id: 'schwimmbad', german: 'das Schwimmbad', bulgarian: 'басейнът' },
  { id: 'krankenhaus', german: 'das Krankenhaus', bulgarian: 'болницата' },
  { id: 'bahnhof', german: 'der Bahnhof', bulgarian: 'гарата' },
];

// Wollen conjugation
export const WOLLEN_CONJUGATION = [
  { pronoun: 'ich', form: 'will', bulgarian: 'аз искам' },
  { pronoun: 'du', form: 'willst', bulgarian: 'ти искаш' },
  { pronoun: 'er/sie/es', form: 'will', bulgarian: 'той/тя/то иска' },
  { pronoun: 'wir', form: 'wollen', bulgarian: 'ние искаме' },
  { pronoun: 'ihr', form: 'wollt', bulgarian: 'вие искате' },
  { pronoun: 'sie/Sie', form: 'wollen', bulgarian: 'те искат / Вие искате' },
];
