/**
 * Noms des jours et des mois, et façon d'écrire une semaine, dans chaque langue.
 * Le navigateur ne les connaît pas toutes : Chrome ignore l'irlandais, l'islandais et le maltais.
 */
import type { Lang } from './i18n'

interface Names {
  /** Du lundi au dimanche. */
  days: string
  /** Quatre lettres au plus. */
  shortDays: string
  initials: string
  /** De janvier à décembre, comme titre de calendrier. */
  months: string
  /** Dans une date, si la forme change : « ledna » plutôt que « leden ». */
  monthsInDate?: string
  shortMonths: string
  /** Numéro de semaine abrégé. */
  week: string
  /**
   * Écriture d'une semaine : dans un seul mois, à cheval sur deux mois, à cheval sur deux années.
   * {a} et {b} : premier et dernier jour, {aa} et {bb} sur deux chiffres. {m} : mois en toutes lettres,
   * {ma} et {mb} : mois abrégés. {ya} et {y} : années.
   */
  ranges?: [string, string, string]
}

const DAY_MONTH_YEAR: Names['ranges'] = ['{a} – {b} {m} {y}', '{a} {ma} – {b} {mb} {y}', '{a} {ma} {ya} – {b} {mb} {y}']
const ORDINAL: Names['ranges'] = ['{a}.–{b}. {m} {y}', '{a}. {ma} – {b}. {mb} {y}', '{a}. {ma} {ya} – {b}. {mb} {y}']
const ORDINAL_NUMERIC: Names['ranges'] = ['{a}.–{b}. {m} {y}', '{a}. {ma}. – {b}. {mb}. {y}', '{a}. {ma}. {ya} – {b}. {mb}. {y}']
const NUMBERS = '1 2 3 4 5 6 7 8 9 10 11 12'
const TWO_DIGITS = '01 02 03 04 05 06 07 08 09 10 11 12'

const NAMES: Record<Lang, Names> = {
  bg: {
    days: 'Понеделник Вторник Сряда Четвъртък Петък Събота Неделя',
    shortDays: 'Пон Вто Сря Чет Пет Съб Нед',
    initials: 'П В С Ч П С Н',
    months: 'януари февруари март април май юни юли август септември октомври ноември декември',
    shortMonths: TWO_DIGITS,
    week: 'С{n}',
    ranges: ['{a} – {b} {m} {y} г.', '{a}.{ma} – {b}.{mb}.{y} г.', '{a}.{ma}.{ya} – {b}.{mb}.{y} г.'],
  },
  cs: {
    days: 'Pondělí Úterý Středa Čtvrtek Pátek Sobota Neděle',
    shortDays: 'Po Út St Čt Pá So Ne',
    initials: 'P Ú S Č P S N',
    months: 'leden únor březen duben květen červen červenec srpen září říjen listopad prosinec',
    monthsInDate: 'ledna února března dubna května června července srpna září října listopadu prosince',
    shortMonths: NUMBERS,
    week: 'T{n}',
    ranges: ORDINAL_NUMERIC,
  },
  da: {
    days: 'Mandag Tirsdag Onsdag Torsdag Fredag Lørdag Søndag',
    shortDays: 'Man Tir Ons Tor Fre Lør Søn',
    initials: 'M T O T F L S',
    months: 'januar februar marts april maj juni juli august september oktober november december',
    shortMonths: 'jan. feb. mar. apr. maj jun. jul. aug. sep. okt. nov. dec.',
    week: 'U{n}',
    ranges: ORDINAL,
  },
  de: {
    days: 'Montag Dienstag Mittwoch Donnerstag Freitag Samstag Sonntag',
    shortDays: 'Mo Di Mi Do Fr Sa So',
    initials: 'M D M D F S S',
    months: 'Januar Februar März April Mai Juni Juli August September Oktober November Dezember',
    shortMonths: 'Jan. Feb. März Apr. Mai Juni Juli Aug. Sept. Okt. Nov. Dez.',
    week: 'KW{n}',
    ranges: ORDINAL,
  },
  el: {
    days: 'Δευτέρα Τρίτη Τετάρτη Πέμπτη Παρασκευή Σάββατο Κυριακή',
    shortDays: 'Δευ Τρί Τετ Πέμ Παρ Σάβ Κυρ',
    initials: 'Δ Τ Τ Π Π Σ Κ',
    months: 'Ιανουάριος Φεβρουάριος Μάρτιος Απρίλιος Μάιος Ιούνιος Ιούλιος Αύγουστος Σεπτέμβριος Οκτώβριος Νοέμβριος Δεκέμβριος',
    monthsInDate: 'Ιανουαρίου Φεβρουαρίου Μαρτίου Απριλίου Μαΐου Ιουνίου Ιουλίου Αυγούστου Σεπτεμβρίου Οκτωβρίου Νοεμβρίου Δεκεμβρίου',
    shortMonths: 'Ιαν Φεβ Μαρ Απρ Μαΐ Ιουν Ιουλ Αυγ Σεπ Οκτ Νοε Δεκ',
    week: 'Ε{n}',
  },
  en: {
    days: 'Monday Tuesday Wednesday Thursday Friday Saturday Sunday',
    shortDays: 'Mon Tue Wed Thu Fri Sat Sun',
    initials: 'M T W T F S S',
    months: 'January February March April May June July August September October November December',
    shortMonths: 'Jan Feb Mar Apr May Jun Jul Aug Sept Oct Nov Dec',
    week: 'W{n}',
  },
  es: {
    days: 'Lunes Martes Miércoles Jueves Viernes Sábado Domingo',
    shortDays: 'Lun Mar Mié Jue Vie Sáb Dom',
    initials: 'L M X J V S D',
    months: 'enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre',
    shortMonths: 'ene feb mar abr may jun jul ago sept oct nov dic',
    week: 'S{n}',
    ranges: ['{a} – {b} de {m} de {y}', '{a} {ma} – {b} {mb} {y}', '{a} {ma} {ya} – {b} {mb} {y}'],
  },
  et: {
    days: 'Esmaspäev Teisipäev Kolmapäev Neljapäev Reede Laupäev Pühapäev',
    shortDays: 'E T K N R L P',
    initials: 'E T K N R L P',
    months: 'jaanuar veebruar märts aprill mai juuni juuli august september oktoober november detsember',
    shortMonths: 'jaan veebr märts apr mai juuni juuli aug sept okt nov dets',
    week: 'N{n}',
    ranges: ORDINAL,
  },
  fi: {
    days: 'Maanantai Tiistai Keskiviikko Torstai Perjantai Lauantai Sunnuntai',
    shortDays: 'Ma Ti Ke To Pe La Su',
    initials: 'M T K T P L S',
    months: 'tammikuu helmikuu maaliskuu huhtikuu toukokuu kesäkuu heinäkuu elokuu syyskuu lokakuu marraskuu joulukuu',
    monthsInDate: 'tammikuuta helmikuuta maaliskuuta huhtikuuta toukokuuta kesäkuuta heinäkuuta elokuuta syyskuuta lokakuuta marraskuuta joulukuuta',
    shortMonths: NUMBERS,
    week: 'Vk{n}',
    ranges: ['{a}.–{b}. {m} {y}', '{a}.{ma}. – {b}.{mb}.{y}', '{a}.{ma}.{ya} – {b}.{mb}.{y}'],
  },
  fr: {
    days: 'Lundi Mardi Mercredi Jeudi Vendredi Samedi Dimanche',
    shortDays: 'Lun Mar Mer Jeu Ven Sam Dim',
    initials: 'L M M J V S D',
    months: 'janvier février mars avril mai juin juillet août septembre octobre novembre décembre',
    shortMonths: 'janv. févr. mars avr. mai juin juil. août sept. oct. nov. déc.',
    week: 'S{n}',
  },
  ga: {
    days: 'Dé Luain|Dé Máirt|Dé Céadaoin|Déardaoin|Dé hAoine|Dé Sathairn|Dé Domhnaigh',
    shortDays: 'Lua Mái Céa Déa Aoi Sat Dom',
    initials: 'L M C D A S D',
    months: 'Eanáir|Feabhra|Márta|Aibreán|Bealtaine|Meitheamh|Iúil|Lúnasa|Meán Fómhair|Deireadh Fómhair|Samhain|Nollaig',
    shortMonths: 'Ean Feabh Márta Aib Beal Meith Iúil Lún MFómh DFómh Samh Noll',
    week: 'S{n}',
  },
  hr: {
    days: 'Ponedjeljak Utorak Srijeda Četvrtak Petak Subota Nedjelja',
    shortDays: 'Pon Uto Sri Čet Pet Sub Ned',
    initials: 'P U S Č P S N',
    months: 'siječanj veljača ožujak travanj svibanj lipanj srpanj kolovoz rujan listopad studeni prosinac',
    monthsInDate: 'siječnja veljače ožujka travnja svibnja lipnja srpnja kolovoza rujna listopada studenoga prosinca',
    shortMonths: 'sij velj ožu tra svi lip srp kol ruj lis stu pro',
    week: 'T{n}',
    ranges: ['{a}. – {b}. {m} {y}.', '{a}. {ma} – {b}. {mb} {y}.', '{a}. {ma} {ya}. – {b}. {mb} {y}.'],
  },
  hu: {
    days: 'Hétfő Kedd Szerda Csütörtök Péntek Szombat Vasárnap',
    shortDays: 'H K Sze Cs P Szo V',
    initials: 'H K Sz Cs P Sz V',
    months: 'január február március április május június július augusztus szeptember október november december',
    shortMonths: 'jan. febr. márc. ápr. máj. jún. júl. aug. szept. okt. nov. dec.',
    week: '{n}. hét',
    ranges: ['{y}. {m} {a}–{b}.', '{y}. {ma} {a}. – {mb} {b}.', '{ya}. {ma} {a}. – {y}. {mb} {b}.'],
  },
  is: {
    days: 'Mánudagur Þriðjudagur Miðvikudagur Fimmtudagur Föstudagur Laugardagur Sunnudagur',
    shortDays: 'Mán Þri Mið Fim Fös Lau Sun',
    initials: 'M Þ M F F L S',
    months: 'janúar febrúar mars apríl maí júní júlí ágúst september október nóvember desember',
    shortMonths: 'jan. feb. mar. apr. maí jún. júl. ágú. sep. okt. nóv. des.',
    week: 'V{n}',
    ranges: ORDINAL,
  },
  it: {
    days: 'Lunedì Martedì Mercoledì Giovedì Venerdì Sabato Domenica',
    shortDays: 'Lun Mar Mer Gio Ven Sab Dom',
    initials: 'L M M G V S D',
    months: 'gennaio febbraio marzo aprile maggio giugno luglio agosto settembre ottobre novembre dicembre',
    shortMonths: 'gen feb mar apr mag giu lug ago set ott nov dic',
    week: 'S{n}',
  },
  lt: {
    days: 'Pirmadienis Antradienis Trečiadienis Ketvirtadienis Penktadienis Šeštadienis Sekmadienis',
    shortDays: 'Pr An Tr Kt Pn Št Sk',
    initials: 'P A T K P Š S',
    months: 'sausis vasaris kovas balandis gegužė birželis liepa rugpjūtis rugsėjis spalis lapkritis gruodis',
    monthsInDate: 'sausio vasario kovo balandžio gegužės birželio liepos rugpjūčio rugsėjo spalio lapkričio gruodžio',
    shortMonths: TWO_DIGITS,
    week: 'S{n}',
    ranges: ['{y} m. {m} {a}–{b} d.', '{y}-{ma}-{aa} – {y}-{mb}-{bb}', '{ya}-{ma}-{aa} – {y}-{mb}-{bb}'],
  },
  lv: {
    days: 'Pirmdiena Otrdiena Trešdiena Ceturtdiena Piektdiena Sestdiena Svētdiena',
    shortDays: 'Pr Ot Tr Ce Pk Se Sv',
    initials: 'P O T C P S S',
    months: 'janvāris februāris marts aprīlis maijs jūnijs jūlijs augusts septembris oktobris novembris decembris',
    shortMonths: 'janv. febr. marts apr. maijs jūn. jūl. aug. sept. okt. nov. dec.',
    week: 'N{n}',
    ranges: ['{y}. gada {a}.–{b}. {m}', '{y}. gada {a}. {ma} – {b}. {mb}', '{ya}. gada {a}. {ma} – {y}. gada {b}. {mb}'],
  },
  mt: {
    days: 'It-Tnejn It-Tlieta L-Erbgħa Il-Ħamis Il-Ġimgħa Is-Sibt Il-Ħadd',
    shortDays: 'Tne Tli Erb Ħam Ġim Sib Ħad',
    initials: 'T T E Ħ Ġ S Ħ',
    months: 'Jannar Frar Marzu April Mejju Ġunju Lulju Awwissu Settembru Ottubru Novembru Diċembru',
    shortMonths: 'Jan Fra Mar Apr Mej Ġun Lul Aww Set Ott Nov Diċ',
    week: 'Ġ{n}',
  },
  nb: {
    days: 'Mandag Tirsdag Onsdag Torsdag Fredag Lørdag Søndag',
    shortDays: 'Man Tir Ons Tor Fre Lør Søn',
    initials: 'M T O T F L S',
    months: 'januar februar mars april mai juni juli august september oktober november desember',
    shortMonths: 'jan. feb. mars apr. mai juni juli aug. sep. okt. nov. des.',
    week: 'U{n}',
    ranges: ORDINAL,
  },
  nl: {
    days: 'Maandag Dinsdag Woensdag Donderdag Vrijdag Zaterdag Zondag',
    shortDays: 'Ma Di Wo Do Vr Za Zo',
    initials: 'M D W D V Z Z',
    months: 'januari februari maart april mei juni juli augustus september oktober november december',
    shortMonths: 'jan feb mrt apr mei jun jul aug sep okt nov dec',
    week: 'W{n}',
  },
  pl: {
    days: 'Poniedziałek Wtorek Środa Czwartek Piątek Sobota Niedziela',
    shortDays: 'Pon Wt Śr Czw Pt Sob Nd',
    initials: 'P W Ś C P S N',
    months: 'styczeń luty marzec kwiecień maj czerwiec lipiec sierpień wrzesień październik listopad grudzień',
    monthsInDate: 'stycznia lutego marca kwietnia maja czerwca lipca sierpnia września października listopada grudnia',
    shortMonths: 'sty lut mar kwi maj cze lip sie wrz paź lis gru',
    week: 'T{n}',
  },
  pt: {
    days: 'Segunda-feira Terça-feira Quarta-feira Quinta-feira Sexta-feira Sábado Domingo',
    shortDays: 'Seg Ter Qua Qui Sex Sáb Dom',
    initials: 'S T Q Q S S D',
    months: 'janeiro fevereiro março abril maio junho julho agosto setembro outubro novembro dezembro',
    shortMonths: 'jan. fev. mar. abr. mai. jun. jul. ago. set. out. nov. dez.',
    week: 'S{n}',
    ranges: ['{a} – {b} de {m} de {y}', '{a} {ma} – {b} {mb} {y}', '{a} {ma} {ya} – {b} {mb} {y}'],
  },
  'pt-BR': {
    days: 'Segunda-feira Terça-feira Quarta-feira Quinta-feira Sexta-feira Sábado Domingo',
    shortDays: 'Seg Ter Qua Qui Sex Sáb Dom',
    initials: 'S T Q Q S S D',
    months: 'janeiro fevereiro março abril maio junho julho agosto setembro outubro novembro dezembro',
    shortMonths: 'jan. fev. mar. abr. mai. jun. jul. ago. set. out. nov. dez.',
    week: 'S{n}',
    ranges: ['{a} – {b} de {m} de {y}', '{a} {ma} – {b} {mb} {y}', '{a} {ma} {ya} – {b} {mb} {y}'],
  },
  ro: {
    days: 'Luni Marți Miercuri Joi Vineri Sâmbătă Duminică',
    shortDays: 'Lun Mar Mie Joi Vin Sâm Dum',
    initials: 'L M M J V S D',
    months: 'ianuarie februarie martie aprilie mai iunie iulie august septembrie octombrie noiembrie decembrie',
    shortMonths: 'ian. feb. mar. apr. mai iun. iul. aug. sept. oct. nov. dec.',
    week: 'S{n}',
  },
  sk: {
    days: 'Pondelok Utorok Streda Štvrtok Piatok Sobota Nedeľa',
    shortDays: 'Po Ut St Št Pi So Ne',
    initials: 'P U S Š P S N',
    months: 'január február marec apríl máj jún júl august september október november december',
    monthsInDate: 'januára februára marca apríla mája júna júla augusta septembra októbra novembra decembra',
    shortMonths: NUMBERS,
    week: 'T{n}',
    ranges: ORDINAL_NUMERIC,
  },
  sl: {
    days: 'Ponedeljek Torek Sreda Četrtek Petek Sobota Nedelja',
    shortDays: 'Pon Tor Sre Čet Pet Sob Ned',
    initials: 'P T S Č P S N',
    months: 'januar februar marec april maj junij julij avgust september oktober november december',
    shortMonths: 'jan. feb. mar. apr. maj jun. jul. avg. sep. okt. nov. dec.',
    week: 'T{n}',
    ranges: ORDINAL,
  },
  sv: {
    days: 'Måndag Tisdag Onsdag Torsdag Fredag Lördag Söndag',
    shortDays: 'Mån Tis Ons Tor Fre Lör Sön',
    initials: 'M T O T F L S',
    months: 'januari februari mars april maj juni juli augusti september oktober november december',
    shortMonths: 'jan. feb. mars apr. maj juni juli aug. sep. okt. nov. dec.',
    week: 'V{n}',
  },
  uk: {
    days: 'Понеділок Вівторок Середа Четвер П’ятниця Субота Неділя',
    shortDays: 'Пн Вт Ср Чт Пт Сб Нд',
    initials: 'П В С Ч П С Н',
    months: 'січень лютий березень квітень травень червень липень серпень вересень жовтень листопад грудень',
    monthsInDate: 'січня лютого березня квітня травня червня липня серпня вересня жовтня листопада грудня',
    shortMonths: 'січ. лют. бер. квіт. трав. черв. лип. серп. вер. жовт. лист. груд.',
    week: 'Т{n}',
    ranges: ['{a} – {b} {m} {y} р.', '{a} {ma} – {b} {mb} {y} р.', '{a} {ma} {ya} – {b} {mb} {y} р.'],
  },
}

/** Les noms sont séparés par des espaces, ou par des barres si l'un d'eux contient une espace. */
const split = (list: string) => list.split(list.includes('|') ? '|' : ' ')

const lists = new Map<string, string[]>()
function pick(list: string, index: number): string {
  if (!lists.has(list)) lists.set(list, split(list))
  return lists.get(list)![index]
}

const capitalize = (text: string, lang: Lang) => text.charAt(0).toLocaleUpperCase(lang) + text.slice(1)

/** `day` : 0 pour lundi. */
export const dayNames = (lang: Lang, day: number) => ({
  full: pick(NAMES[lang].days, day),
  short: pick(NAMES[lang].shortDays, day),
  initial: pick(NAMES[lang].initials, day),
})

/** `month` : 0 pour janvier. */
export const monthTitle = (lang: Lang, month: number) => capitalize(pick(NAMES[lang].months, month), lang)

export const weekLabel = (lang: Lang, week: number) => NAMES[lang].week.replace('{n}', String(week))

/** Écrit la période du jour `a` au jour `b`. */
export function dateRange(lang: Lang, a: Date, b: Date): string {
  const names = NAMES[lang]
  const [sameMonth, sameYear, full] = names.ranges ?? DAY_MONTH_YEAR!
  const day = (d: Date) => (lang === 'fr' && d.getUTCDate() === 1 ? '1er' : String(d.getUTCDate()))
  const month = (d: Date) => pick(names.shortMonths, d.getUTCMonth())
  const values: Record<string, string> = {
    a: day(a),
    b: day(b),
    aa: day(a).padStart(2, '0'),
    bb: day(b).padStart(2, '0'),
    m: pick(names.monthsInDate ?? names.months, b.getUTCMonth()),
    ma: month(a),
    mb: month(b),
    ya: String(a.getUTCFullYear()),
    y: String(b.getUTCFullYear()),
  }
  const pattern = values.ya !== values.y ? full : a.getUTCMonth() !== b.getUTCMonth() ? sameYear : sameMonth
  return pattern.replace(/\{(\w+)\}/g, (_, key: string) => values[key])
}
