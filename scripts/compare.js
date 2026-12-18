// The gallery owns the order, image, link and price of each entry.
const makers = ['Creality', 'Bambu Lab']
const comparisonList = catalogues.flatMap((rows, b) => rows.map((row) => ({ b, row })))
const sizes = {
  '165 × 165 × 180': 'Ender-2 Pro',
  '220 × 220 × 250':
    'Ender-3|Ender-3 E|Ender-3 Neo|Ender-3 Pro|Ender-3 V2|Ender-3 V2 Neo|Ender-3 V3|K1|K1 SE|K1C|K1C (FC Bayern Edition)',
  '220 × 220 × 240': 'Ender-3 V3 KE',
  '220 × 220 × 270': 'Ender-3 S1|Ender-3 S1 Pro',
  '300 × 300 × 340': 'Ender-3 Max',
  '300 × 300 × 320': 'Ender-3 Max Neo',
  '300 × 300 × 300': 'Ender-3 S1 Plus|K1 Max|K2 Pro',
  '300 × 300 × 330': 'Ender-3 V3 Plus',
  '350 × 350 × 400': 'Ender-5 Plus',
  '220 × 220 × 300': 'Ender-5 Pro',
  '220 × 220 × 280': 'Ender-5 S1',
  '250 × 250 × 400': 'Ender-6',
  '250 × 250 × 300': 'Ender-7',
  '260 × 260 × 260': 'K2',
  '350 × 350 × 350': 'K2 Plus',
  '300 × 300 × 400': 'CR-10 Smart|CR-10 Smart Pro|CR-10S Pro V2',
  '200 × 200 × 200': 'CR-200B|CP-01',
  '200 × 200 × 220': 'CR-200B Pro',
  '300 × 225 × 380': 'CR-5 Pro|CR-5 Pro H',
  '400 × 400 × 400': 'CR-6 MAX',
  '235 × 235 × 250': 'CR-6 SE',
  '450 × 450 × 470': 'CR-M4',
  '280 × 260 × 310': 'Sermoon D1',
  '300 × 250 × 300': 'Sermoon D3|Sermoon D3 Pro',
  '510 × 510 × 610': 'Sermoon M500',
  '175 × 175 × 165': 'Sermoon V1 & V1 Pro',
  '228 × 128 × 230': 'HALOT-MAGE|HALOT-MAGE PRO|HALOT-MAGE S',
  '172 × 102 × 160': 'HALOT-ONE PLUS',
  '198 × 123 × 210': 'HALOT-RAY',
  '192 × 120 × 250': 'LD-006',
  '180 × 180 × 180': 'A1 mini Combo',
  '256 × 256 × 256': 'A1 Combo|P1P|P1S Combo|P2S Combo|X1 Carbon|X1 Carbon Combo|X1E',
  '340 × 320 × 340': 'H2S|H2S Combo',
}
const dimensions = new Map(
  Object.entries(sizes).flatMap(([size, names]) => names.split('|').map((n) => [n, size])),
)
const enderNotes = {
  'Ender-3 V2': [
    'Open frame · Bowden feed · manual levelling',
    'PLA projects and learning manual calibration',
    'Level the four corners on the glass bed before judging first-layer consistency.',
    'Check V2 hotend and fan-shroud fit. The stock machine has no CR Touch probe.',
  ],
  'Ender-3 V2 Neo': [
    'Open frame · Bowden feed · CR Touch',
    'PLA projects with assisted bed levelling',
    'Set the Z offset after levelling. The flexible PC-coated plate helps release prints.',
    'Check Neo-specific fan housing and probe mounting before fitting V2 parts.',
  ],
  'Ender-3': [
    'Open frame · manual levelling',
    'Hands-on setup and basic PLA projects',
    'Check bed tramming and belt tension before increasing speed.',
    'Confirm the installed mainboard and hotend revision on older units.',
  ],
}
const highlights = {
  'Ender-3 E': 'CR Touch assisted levelling',
  'Ender-3 Max': 'Wide glass bed for larger PLA parts',
  'Ender-3 Max Neo': 'Dual Z screws and CR Touch bed probing',
  'Ender-3 Neo': 'Bowden extruder and CR Touch probe',
  'Ender-3 Pro': 'Removable magnetic build surface',
  'Ender-3 S1': 'Sprite direct drive for flexible filament',
  'Ender-3 S1 Plus': 'Larger S1 bed with Sprite direct drive',
  'Ender-3 S1 Pro': 'All-metal hotend and PEI spring steel plate',
  'Ender-3 V3 KE': 'Linear X rail and direct-drive extruder',
  'Ender-5 Plus': 'Large stationary XY footprint with a vertically moving bed',
  'Ender-5 Pro': 'Cube frame and Bowden feed',
  'Ender-5 S1': 'Cube frame with direct drive',
  'Ender-6': 'CoreXY motion with side panels',
  'Ender-7': 'CoreXY motion and linear rails',
  K1: 'Enclosed CoreXY with direct drive',
  'CR-10 Smart': 'Large bed with automatic levelling',
  'CR-10 Smart Pro': 'Large format with Sprite direct drive',
  'CR-10S Pro V2': 'BLTouch probing and dual Z screws',
  'CR-200B': 'Compact enclosed build chamber',
  'CR-200B Pro': 'Enclosed printer with direct drive',
  'CR-5 Pro': 'Enclosed frame with rectangular build area',
  'CR-5 Pro H': 'High-temperature CR-5 configuration',
  'CR-6 SE': 'Strain-gauge bed levelling',
  'CR-5060 Pro': 'Large enclosed production printer',
  'CR-X Pro': 'Two filament feeds sharing a nozzle',
  'Sermoon D1': 'Direct drive in a panelled frame',
  'Sermoon D3': 'Enclosed printer for functional parts',
  'Sermoon D3 Pro': 'Dual extrusion for support material',
  'Sermoon M500': 'Large production parts',
  'Sermoon V1 & V1 Pro': 'Compact enclosed desktop models',
}
const indexFor = (name) => comparisonList.findIndex((x) => x.row[0] === name)
const presetsByName = {
  'Ender-3': ['Ender-3', 'Ender-3 V2', 'Ender-3 V3 SE'],
  'V2 and Neo': ['Ender-3 V2', 'Ender-3 V2 Neo', 'Ender-3 V3 SE'],
  'Under RM1,300': ['Ender-3 V3 SE', 'A1 mini', 'A1'],
  Creality: ['Ender-3 V2', 'Hi', 'Hi Combo'],
  'Bambu Lab': ['A1 mini', 'A1', 'P1S'],
  'CFS bundles': ['Hi Combo', 'K2 Combo', 'K2 Pro Combo'],
  'Larger builds': ['K2 Pro Combo', 'K2 Plus', 'Ender-5 Max'],
  Resin: ['HALOT R6', 'HALOT-MAGE', 'HALOT-MAGE PRO'],
}
let selected
function menus(n) {
  let offset = 0
  return catalogues
    .map(
      (list, b) =>
        '<optgroup label="' +
        makers[b] +
        '">' +
        list
          .map(([name]) => {
            const j = offset++
            return '<option value="' + j + '" ' + (j === n ? 'selected' : '') + '>' + safe(name) + '</option>'
          })
          .join('') +
        '</optgroup>',
    )
    .join('')
}
function card(n, k) {
  const {
    b,
    row: [name, img, source, note, price, retailer],
  } = comparisonList[n]
  const idx = models.findIndex((m) => m[0] === makers[b] && m[1] === name)
  const original = models[idx] || []
  const resin = /^(HALOT|LD-)/.test(name)
  const series = family(name, b)
  const size = original[4] || dimensions.get(name)
  const volume = size
    ? (typeof size === 'number' ? Array(3).fill(size).join(' × ') : size) + ' mm'
    : 'Check model specifications'
  const [type, use, quality, parts] = enderNotes[name] || [
    original[5] || (resin ? 'Resin · LCD' : 'Filament · FDM'),
    original[8],
    original[6],
    original[7],
  ]
  const ref = source.includes('productimages.microcenter.com')
    ? 'https://www.microcenter.com/product/' + source.split('/').pop().split('_')[0] + '/'
    : source
  const priceLink = price
    ? '<a class="price" target="_blank" rel="noopener" href="' +
      safe(retailer || sources[idx] || ref) +
      '">' +
      money(price) +
      ' ↗</a>'
    : '<b class="noPrice">Price unavailable</b>'
  const info = (label, value) => '<div class="spec"><h4>' + label + '</h4>' + safe(value) + '</div>'
  const rows = [
    '<small>' +
    makers[b] +
    ' · ' +
    safe(series) +
    '</small>',
    '<select aria-label="Printer ' +
    (k + 1) +
    '">' +
    menus(n) +
    '</select>',
    zoom(img, makers[b] + ' ' + name),
    priceLink,
    '<p>' +
    safe(feeds[idx] || highlights[name] || note) +
    '</p>',
    info('Printing process', type),
    info('Build volume', volume),
    info(
      use ? 'Best for' : 'Key feature',
      use ||
        highlights[name] ||
        (resin
          ? 'Detailed miniatures and fine surface features'
          : note === 'Filament printer'
            ? 'Filament prints'
            : note.split(' · ').pop()),
    ),
    info(
      'Print quality',
      quality ||
        (resin
          ? 'Compare pixel size and run a resin exposure test before evaluating detail.'
          : size
            ? 'Check wall finish and dimensional fit with a sample at the same layer height.'
            : 'Check the exact nozzle and supported layer heights.'),
    ),
    info(
      'Spare parts',
      parts ||
        (resin
          ? 'Match the vat film and LCD to the ' + name + '.'
          : 'Verify ' + name + ' hotend, heater and plate compatibility by part number.'),
    ),
    '<p><a target="_blank" rel="noopener" href="' +
    safe(ref) +
    '">Model source ↗</a></p>',
  ]
  return '<article style="--card-rows:' + rows.length + '">' + rows.join('') + '</article>'
}
function compare() {
  $('cards').innerHTML = selected.map(card).join('')
  $('cards')
    .querySelectorAll('select')
    .forEach((el, k) => (el.onchange = () => changePrinter(k, Number(el.value))))
}
function changePrinter(k, n) {
  const other = selected.indexOf(n)
  if (other >= 0) selected[other] = selected[k]
  selected[k] = n
  $('presets')
    .querySelectorAll('button')
    .forEach((el) => el.setAttribute('aria-pressed', 'false'))
  compare()
  $('cards').querySelectorAll('select')[k].focus({ preventScroll: true })
}
tabs('presets', Object.keys(presetsByName), (i) => {
  selected = Object.values(presetsByName)[i].map(indexFor)
  compare()
})
$('gallery').onclick = (e) => {
  const btn = e.target.closest('.pick')
  if (!btn) return
  const n = indexFor(btn.dataset.model)
  const existing = selected.indexOf(n)
  if (existing < 0) {
    selected = [n, ...selected.slice(0, 2)]
    changePrinter(0, n)
  }
  $('compare').scrollIntoView()
  $('cards').scrollLeft =
    existing > 0 ? $('cards').children[existing].offsetLeft - $('cards').children[0].offsetLeft : 0
}
