export type Lang = 'ru' | 'en'
export type FormKey = 'ms' | 'fs' | 'mp' | 'fp'

export interface ColorForm {
  he: string
  translit: Record<Lang, string>
}

export interface Color {
  id: string
  /** CSS colour used to paint the word */
  css: string
  translation: Record<Lang, string>
  forms: Record<FormKey, ColorForm>
  /** Same word for every gender and number (e.g. תכלת) */
  invariable?: boolean
  /** Wrong "agreed" forms learners tend to invent; used as distractors for invariable colours */
  decoys?: ColorForm[]
}

/** Order of forms in tables: masculine singular, feminine singular, masculine plural, feminine plural */
export const FORM_KEYS: FormKey[] = ['ms', 'fs', 'mp', 'fp']

type Row = [he: string, ru: string, en: string]

const make = (
  id: string,
  css: string,
  translation: Record<Lang, string>,
  ms: Row,
  fs: Row,
  mp: Row,
  fp: Row,
): Color => {
  const f = ([he, ru, en]: Row): ColorForm => ({ he, translit: { ru, en } })
  return { id, css, translation, forms: { ms: f(ms), fs: f(fs), mp: f(mp), fp: f(fp) } }
}

/** A colour that never changes: the same form for all four slots. */
const invariableColor = (
  id: string,
  css: string,
  translation: Record<Lang, string>,
  base: Row,
  decoys: Row[],
): Color => {
  const f = ([he, ru, en]: Row): ColorForm => ({ he, translit: { ru, en } })
  return {
    ...make(id, css, translation, base, base, base, base),
    invariable: true,
    decoys: decoys.map(f),
  }
}

export const COLORS: Color[] = [
  make('red', '#dc2626', { ru: 'красный', en: 'red' },
    ['אדום', 'адом', 'adom'], ['אדומה', 'адума', 'aduma'], ['אדומים', 'адумим', 'adumim'], ['אדומות', 'адумот', 'adumot']),
  make('blue', '#2563eb', { ru: 'синий', en: 'blue' },
    ['כחול', 'кахоль', 'kachol'], ['כחולה', 'кхула', 'kchula'], ['כחולים', 'кхулим', 'kchulim'], ['כחולות', 'кхулот', 'kchulot']),
  invariableColor('lightblue', '#38bdf8', { ru: 'голубой', en: 'light blue' },
    ['תכלת', 'тхелет', 'tchelet'],
    [['תכלתה', 'тхелета', 'tcheleta'], ['תכלתים', 'тхелетим', 'tcheletim'], ['תכלתות', 'тхелетот', 'tcheletot']]),
  make('green', '#16a34a', { ru: 'зелёный', en: 'green' },
    ['ירוק', 'ярок', 'yarok'], ['ירוקה', 'йерука', 'yeruka'], ['ירוקים', 'йеруким', 'yerukim'], ['ירוקות', 'йерукот', 'yerukot']),
  make('yellow', '#eab308', { ru: 'жёлтый', en: 'yellow' },
    ['צהוב', 'цахов', 'tsahov'], ['צהובה', 'цэхуба', 'tsehuba'], ['צהובים', 'цэхубим', 'tsehubim'], ['צהובות', 'цэхубот', 'tsehubot']),
  make('white', '#ffffff', { ru: 'белый', en: 'white' },
    ['לבן', 'лаван', 'lavan'], ['לבנה', 'левана', 'levana'], ['לבנים', 'леваним', 'levanim'], ['לבנות', 'леванот', 'levanot']),
  make('black', '#111827', { ru: 'чёрный', en: 'black' },
    ['שחור', 'шахор', 'shachor'], ['שחורה', 'шхора', 'shchora'], ['שחורים', 'шхорим', 'shchorim'], ['שחורות', 'шхорот', 'shchorot']),
  make('gray', '#6b7280', { ru: 'серый', en: 'gray' },
    ['אפור', 'афор', 'afor'], ['אפורה', 'афора', 'afora'], ['אפורים', 'афорим', 'aforim'], ['אפורות', 'афорот', 'aforot']),
  make('brown', '#92400e', { ru: 'коричневый', en: 'brown' },
    ['חום', 'хум', 'chum'], ['חומה', 'хума', 'chuma'], ['חומים', 'хумим', 'chumim'], ['חומות', 'хумот', 'chumot']),
  make('orange', '#f97316', { ru: 'оранжевый', en: 'orange' },
    ['כתום', 'катом', 'katom'], ['כתומה', 'ктума', 'ktuma'], ['כתומים', 'ктумим', 'ktumim'], ['כתומות', 'ктумот', 'ktumot']),
  make('purple', '#9333ea', { ru: 'фиолетовый', en: 'purple' },
    ['סגול', 'сагол', 'sagol'], ['סגולה', 'сгула', 'sgula'], ['סגולים', 'сгулим', 'sgulim'], ['סגולות', 'сгулот', 'sgulot']),
  make('pink', '#ec4899', { ru: 'розовый', en: 'pink' },
    ['ורוד', 'варод', 'varod'], ['ורודה', 'вруда', 'vruda'], ['ורודים', 'врудим', 'vrudim'], ['ורודות', 'врудот', 'vrudot']),
]
