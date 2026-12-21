import type { FormKey, Lang } from './data'

export interface Noun {
  id: string
  he: string
  translit: Record<Lang, string>
  translation: Record<Lang, string>
  /** Gender and number the colour must agree with */
  form: FormKey
  /** Why this noun is a trap (e.g. plural ending does not match its gender) */
  note?: Record<Lang, string>
}

type N = [id: string, he: string, ru: string, en: string, trRu: string, trEn: string]

const group = (form: FormKey, rows: N[]): Noun[] =>
  rows.map(([id, he, ru, en, trRu, trEn]) => ({
    id,
    he,
    form,
    translit: { ru, en },
    translation: { ru: trRu, en: trEn },
  }))

export const NOUNS: Noun[] = [
  ...group('ms', [
    ['tapuach', 'תפוח', 'тапуах', 'tapuach', 'яблоко', 'apple'],
    ['yam', 'ים', 'ям', 'yam', 'море', 'sea'],
    ['ets', 'עץ', 'эц', 'ets', 'дерево', 'tree'],
    ['limon', 'לימון', 'лимон', 'limon', 'лимон', 'lemon'],
    ['chalav', 'חלב', 'халав', 'chalav', 'молоко', 'milk'],
    ['chatul', 'חתול', 'хатуль', 'chatul', 'кот', 'cat'],
    ['anan', 'ענן', 'анан', 'anan', 'облако', 'cloud'],
    ['kelev', 'כלב', 'келев', 'kelev', 'собака', 'dog'],
    ['tapuz', 'תפוז', 'тапуз', 'tapuz', 'апельсин', 'orange'],
    ['kova', 'כובע', 'кова', 'kova', 'шапка', 'hat'],
    ['balon', 'בלון', 'балон', 'balon', 'воздушный шар', 'balloon'],
  ]),
  ...group('fs', [
    ['agvaniya', 'עגבנייה', 'агвания', 'agvaniya', 'помидор', 'tomato'],
    ['smala', 'שמלה', 'смала', 'smala', 'платье', 'dress'],
    ['delet', 'דלת', 'делет', 'delet', 'дверь', 'door'],
    ['gvina', 'גבינה', 'гвина', 'gvina', 'сыр', 'cheese'],
    ['chultsa', 'חולצה', 'хульца', 'chultsa', 'рубашка', 'shirt'],
    ['mechonit', 'מכונית', 'мехонит', 'mechonit', 'машина', 'car'],
    ['tsipor', 'ציפור', 'ципор', 'tsipor', 'птица', 'bird'],
    ['uga', 'עוגה', 'уга', 'uga', 'торт', 'cake'],
    ['mitriya', 'מטרייה', 'митрия', 'mitriya', 'зонт', 'umbrella'],
    ['magevet', 'מגבת', 'магевет', 'magevet', 'полотенце', 'towel'],
  ]),
  ...group('mp', [
    ['efronot', 'עפרונות', 'эфронот', 'efronot', 'карандаши', 'pencils'],
    ['michnasayim', 'מכנסיים', 'михнасаим', 'michnasayim', 'брюки', 'trousers'],
    ['alim', 'עלים', 'алим', 'alim', 'листья', 'leaves'],
    ['balonim', 'בלונים', 'балоним', 'balonim', 'воздушные шары', 'balloons'],
    ['ananim', 'עננים', 'ананим', 'ananim', 'облака', 'clouds'],
    ['garbayim', 'גרביים', 'гарбаим', 'garbayim', 'носки', 'socks'],
    ['chatulim', 'חתולים', 'хатулим', 'chatulim', 'коты', 'cats'],
    ['dubim', 'דובים', 'дубим', 'dubim', 'медведи', 'bears'],
    ['kadurim', 'כדורים', 'кадурим', 'kadurim', 'мячи', 'balls'],
    ['anavim', 'ענבים', 'анавим', 'anavim', 'виноград', 'grapes'],
    ['prachim', 'פרחים', 'прахим', 'prachim', 'цветы', 'flowers'],
    ['shamayim', 'שמיים', 'шамаим', 'shamayim', 'небо', 'sky'],
  ]),
  ...group('fp', [
    ['naalayim', 'נעליים', 'наалаим', 'naalayim', 'туфли', 'shoes'],
    ['eynayim', 'עיניים', 'эйнаим', 'eynayim', 'глаза', 'eyes'],
    ['agvaniyot', 'עגבניות', 'агваниот', 'agvaniyot', 'помидоры', 'tomatoes'],
    ['bananot', 'בננות', 'бананот', 'bananot', 'бананы', 'bananas'],
    ['shinayim', 'שיניים', 'шинаим', 'shinayim', 'зубы', 'teeth'],
    ['tsiporim', 'ציפורים', 'ципорим', 'tsiporim', 'птицы', 'birds'],
    ['mechoniyot', 'מכוניות', 'мехониёт', 'mechoniyot', 'машины', 'cars'],
    ['chultsot', 'חולצות', 'хульцот', 'chultsot', 'рубашки', 'shirts'],
    ['kosot', 'כוסות', 'косот', 'kosot', 'чашки', 'cups'],
    ['smalot', 'שמלות', 'смалот', 'smalot', 'платья', 'dresses'],
  ]),
]

const NOTES: Record<string, Record<Lang, string>> = {
  efronot: {
    ru: 'Окончание ‎-ות‎, но слово мужского рода',
    en: 'Ends in ‎-ות‎ but is masculine',
  },
  shamayim: {
    ru: 'В иврите «небо» — слово мужского рода во множественном числе',
    en: 'In Hebrew “sky” is a masculine plural word',
  },
  tsiporim: {
    ru: 'Окончание ‎-ים‎, но слово женского рода',
    en: 'Ends in ‎-ים‎ but is feminine',
  },
}
for (const noun of NOUNS) noun.note = NOTES[noun.id]

export const NOUN_BY_ID = Object.fromEntries(NOUNS.map((n) => [n.id, n])) as Record<string, Noun>

export interface Phrase {
  colorId: string
  nounId: string
  /** true: «ה+noun colour» = "the X is <colour>"; false: «noun colour» = "a <colour> X" */
  definite: boolean
  translation: Record<Lang, string>
}

type P = [nounId: string, definite: boolean, ru: string, en: string]

const phrases = (colorId: string, rows: P[]): Phrase[] =>
  rows.map(([nounId, definite, ru, en]) => ({ colorId, nounId, definite, translation: { ru, en } }))

/** Four phrases per colour: one for each gender/number form. */
export const PHRASES: Phrase[] = [
  ...phrases('red', [
    ['tapuach', true, 'Яблоко красное.', 'The apple is red.'],
    ['agvaniya', false, 'Красный помидор', 'A red tomato'],
    ['efronot', false, 'Красные карандаши', 'Red pencils'],
    ['naalayim', false, 'Красные туфли', 'Red shoes'],
  ]),
  ...phrases('blue', [
    ['yam', true, 'Море синее.', 'The sea is blue.'],
    ['smala', false, 'Синее платье', 'A blue dress'],
    ['michnasayim', false, 'Синие брюки', 'Blue trousers'],
    ['eynayim', false, 'Голубые глаза', 'Blue eyes'],
  ]),
  ...phrases('lightblue', [
    ['kova', false, 'Голубая шапка', 'A light blue hat'],
    ['chultsa', false, 'Голубая рубашка', 'A light blue shirt'],
    ['shamayim', true, 'Небо голубое.', 'The sky is light blue.'],
    ['smalot', false, 'Голубые платья', 'Light blue dresses'],
  ]),
  ...phrases('green', [
    ['ets', false, 'Зелёное дерево', 'A green tree'],
    ['delet', true, 'Дверь зелёная.', 'The door is green.'],
    ['alim', false, 'Зелёные листья', 'Green leaves'],
    ['agvaniyot', false, 'Зелёные помидоры', 'Green tomatoes'],
  ]),
  ...phrases('yellow', [
    ['limon', true, 'Лимон жёлтый.', 'The lemon is yellow.'],
    ['gvina', false, 'Жёлтый сыр', 'Yellow cheese'],
    ['balonim', false, 'Жёлтые шары', 'Yellow balloons'],
    ['bananot', true, 'Бананы жёлтые.', 'The bananas are yellow.'],
  ]),
  ...phrases('white', [
    ['chalav', true, 'Молоко белое.', 'The milk is white.'],
    ['chultsa', false, 'Белая рубашка', 'A white shirt'],
    ['ananim', false, 'Белые облака', 'White clouds'],
    ['shinayim', true, 'Зубы белые.', 'The teeth are white.'],
  ]),
  ...phrases('black', [
    ['chatul', false, 'Чёрный кот', 'A black cat'],
    ['mechonit', false, 'Чёрная машина', 'A black car'],
    ['garbayim', false, 'Чёрные носки', 'Black socks'],
    ['naalayim', true, 'Туфли чёрные.', 'The shoes are black.'],
  ]),
  ...phrases('gray', [
    ['anan', false, 'Серое облако', 'A gray cloud'],
    ['tsipor', false, 'Серая птица', 'A gray bird'],
    ['chatulim', false, 'Серые коты', 'Gray cats'],
    ['tsiporim', false, 'Серые птицы', 'Gray birds'],
  ]),
  ...phrases('brown', [
    ['kelev', true, 'Собака коричневая.', 'The dog is brown.'],
    ['uga', false, 'Коричневый торт', 'A brown cake'],
    ['dubim', false, 'Бурые медведи', 'Brown bears'],
    ['eynayim', false, 'Карие глаза', 'Brown eyes'],
  ]),
  ...phrases('orange', [
    ['tapuz', true, 'Апельсин оранжевый.', 'The orange is orange.'],
    ['chultsa', false, 'Оранжевая рубашка', 'An orange shirt'],
    ['kadurim', false, 'Оранжевые мячи', 'Orange balls'],
    ['mechoniyot', false, 'Оранжевые машины', 'Orange cars'],
  ]),
  ...phrases('purple', [
    ['kova', false, 'Фиолетовая шапка', 'A purple hat'],
    ['mitriya', false, 'Фиолетовый зонт', 'A purple umbrella'],
    ['anavim', true, 'Виноград фиолетовый.', 'The grapes are purple.'],
    ['chultsot', false, 'Фиолетовые рубашки', 'Purple shirts'],
  ]),
  ...phrases('pink', [
    ['balon', false, 'Розовый шар', 'A pink balloon'],
    ['magevet', false, 'Розовое полотенце', 'A pink towel'],
    ['prachim', false, 'Розовые цветы', 'Pink flowers'],
    ['kosot', false, 'Розовые чашки', 'Pink cups'],
  ]),
]

/** Noun as it appears in the phrase: with the article ה- when definite. */
export function nounInPhrase(noun: Noun, definite: boolean) {
  if (!definite) return { he: noun.he, translit: noun.translit }
  return {
    he: `ה${noun.he}`,
    translit: { ru: `ха-${noun.translit.ru}`, en: `ha-${noun.translit.en}` },
  }
}
