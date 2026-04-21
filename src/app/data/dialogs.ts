import { DialogLine } from './vocabulary';

// Zahnarzt Dialog (Pages 50-51)
export const ZAHNARZT_DIALOG: DialogLine[] = [
  { speaker: 'Erik', german: 'Hallo! Wie geht\'s dir?', bulgarian: 'Здравей! Как си?' },
  { speaker: 'Junge', german: 'Mein Zahn tut weh!', bulgarian: 'Зъбът ми боли!' },
  { speaker: 'Erik', german: 'Dann geh zum Zahnarzt!', bulgarian: 'Тогава иди при зъболекаря!' },
  { speaker: 'Junge', german: 'Ich habe Angst vor dem Zahnarzt.', bulgarian: 'Страх ме е от зъболекаря.' },
  { speaker: 'Erik', german: 'Keine Angst, ich komme mit dir.', bulgarian: 'Не се страхувай, идвам с теб.' },
  { speaker: 'Junge', german: 'Komm, Erik, los!', bulgarian: 'Хайде, Ерик!' },
  { speaker: 'Erik', german: 'Ok. Gehen wir!', bulgarian: 'Добре. Да вървим!' },
  { speaker: 'Junge', german: 'Kuck mal, Erik, das ist Tobias Jung, der Basketballspieler. Er geht auch zum Zahnarzt.', bulgarian: 'Виж, Ерик, това е Тобиас Юнг, баскетболистът. Той също отива при зъболекаря.' },
  { speaker: 'Erik', german: 'Wow, Tobias Jung!', bulgarian: 'Уау, Тобиас Юнг!' },
  { speaker: 'Junge', german: 'Hallo, Tobias! Du bist mein Held. Oh... was ist los?', bulgarian: 'Здравей, Тобиас! Ти си моят герой. О... какво става?' },
  { speaker: 'Tobias', german: 'Ich habe Zahnschmerzen.', bulgarian: 'Имам зъбобол.' },
  { speaker: 'Junge', german: 'Ich habe auch Angst vor dem Zahnarzt.', bulgarian: 'И аз се страхувам от зъболекаря.' },
  { speaker: 'Erik', german: 'Keine Angst, komm mit mir!', bulgarian: 'Не се страхувай, ела с мен!' },
  { speaker: 'Junge', german: 'Danke, Erik, du bist mein Held.', bulgarian: 'Благодаря, Ерик, ти си моят герой.' },
];

// Marion & Erik Dialog (Page 53)
export const WOLLEN_DIALOG: DialogLine[] = [
  { speaker: 'Marion', german: 'Hallo, Erik!', bulgarian: 'Здравей, Ерик!' },
  { speaker: 'Erik', german: 'Hallo, Marion, wie geht\'s?', bulgarian: 'Здравей, Марион, как си?' },
  { speaker: 'Marion', german: 'Es geht. Ich muss morgen nach Berlin fahren. Ich will meinen Onkel besuchen.', bulgarian: 'Горе-долу. Утре трябва да пътувам до Берлин. Искам да посетя чичо си.' },
  { speaker: 'Erik', german: 'Das ist doch schön!', bulgarian: 'Това е хубаво!' },
  { speaker: 'Marion', german: 'Naja, aber ich habe ein bisschen Angst.', bulgarian: 'Да, но малко се страхувам.' },
  { speaker: 'Erik', german: 'Warum?', bulgarian: 'Защо?' },
  { speaker: 'Marion', german: 'Mein Onkel ist krank. Er ist im Krankenhaus und kann mich also nicht am Bahnhof abholen. Ich muss allein den Weg zum Krankenhaus finden.', bulgarian: 'Чичо ми е болен. Той е в болницата и не може да ме вземе от гарата. Трябва сама да намеря пътя до болницата.' },
];

// Zauberstadtplan Dialog (Page 54)
export const ZAUBERPLAN_DIALOG: DialogLine[] = [
  { speaker: 'Erik', german: 'Hast du einen Stadtplan?', bulgarian: 'Имаш ли градски план?' },
  { speaker: 'Marion', german: 'Nein, ich habe keinen.', bulgarian: 'Не, нямам.' },
  { speaker: 'Erik', german: 'Ich kann dir meinen leihen. Bert hat ihn mir geschenkt. Es ist ein Zauberstadtplan.', bulgarian: 'Мога да ти заема моя. Берт ми го подари. Това е вълшебен градски план.' },
  { speaker: 'Marion', german: 'Echt? Und wie funktioniert er?', bulgarian: 'Наистина ли? И как работи?' },
  { speaker: 'Erik', german: 'Dieser Stadtplan kann sprechen, genau wie ein Navigationsgerät. Er sagt dir, wohin du gehen musst.', bulgarian: 'Този градски план може да говори, точно като навигация. Казва ти накъде да вървиш.' },
  { speaker: 'Marion', german: 'Danke, Erik.', bulgarian: 'Благодаря, Ерик.' },
];

// Directions to Hospital (Page 54)
export const WEG_KRANKENHAUS_DIALOG: DialogLine[] = [
  { speaker: 'Marion', german: 'Also, jetzt brauche ich Eriks Zauberstadtplan. Mal sehen, ob er funktioniert. "Zauberstadtplan, wie komme ich zum Krankenhaus?"', bulgarian: 'И така, сега ми трябва вълшебният план на Ерик. Да видим дали работи. "Вълшебен план, как да стигна до болницата?"' },
  { speaker: 'Zauberplan', german: 'Geh immer geradeaus bis zur Kirche. An der Ampel musst du die Straße überqueren und nach rechts gehen. Geh dann wieder geradeaus bis zum Schwimmbad. Gegenüber dem Schwimmbad ist das Krankenhaus.', bulgarian: 'Върви все направо до църквата. На светофара трябва да пресечеш улицата и да завиеш надясно. После пак направо до басейна. Срещу басейна е болницата.' },
  { speaker: 'Marion', german: 'Super! Danke, Stadtplan.', bulgarian: 'Супер! Благодаря, план.' },
];

// Song Lyrics
export const WEHWEH_LIED = {
  verse1: [
    { german: 'Mein Bauch tut weh,', bulgarian: 'Коремът ми боли,' },
    { german: 'mein Rücken tut weh,', bulgarian: 'гърбът ми боли,' },
    { german: 'mein Kopf tut weh,', bulgarian: 'главата ми боли,' },
    { german: 'meine Ohren tun weh', bulgarian: 'ушите ми болят' },
    { german: 'und auch mein Zahn tut weh.', bulgarian: 'и зъбът ми боли.' },
  ],
  refrain: [
    { german: 'Alles tut mir weh!', bulgarian: 'Всичко ме боли!' },
    { german: 'Mir geht\'s nicht gut!', bulgarian: 'Не съм добре!' },
  ],
  verse2: [
    { german: 'Ich bin erkältet,', bulgarian: 'Настинал/а съм,' },
    { german: 'mein Hals tut weh,', bulgarian: 'гърлото ми боли,' },
    { german: 'ich habe Husten,', bulgarian: 'имам кашлица,' },
    { german: 'und ich habe Fieber.', bulgarian: 'и имам температура.' },
  ],
  finale: [
    { german: 'Dann geh doch zum Arzt', bulgarian: 'Тогава иди при лекаря' },
    { german: 'und auch zum Zahnarzt!', bulgarian: 'и при зъболекаря!' },
  ],
};

// Key Phrases
export const KEY_PHRASES = [
  { german: 'Wie geht\'s dir?', bulgarian: 'Как си?', note: 'неформално' },
  { german: '... tut weh', bulgarian: '... боли', note: 'за болка' },
  { german: 'Ich habe Angst vor...', bulgarian: 'Страх ме е от...', note: 'за страх' },
  { german: 'Keine Angst!', bulgarian: 'Не се страхувай!', note: 'успокояване' },
  { german: 'Gehen wir!', bulgarian: 'Да вървим!', note: 'предложение' },
  { german: 'Du bist mein Held.', bulgarian: 'Ти си моят герой.', note: 'благодарност' },
];
