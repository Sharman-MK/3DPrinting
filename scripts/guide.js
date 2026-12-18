const safe = (t) =>
  String(t).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
const zoom = (src, alt) =>
  '<button type="button" class="zoom"><img loading="lazy" src="' +
  safe(src) +
  '" alt="' +
  safe(alt) +
  '"></button>'
document.addEventListener('click', (e) => {
  const img = e.target.closest('.zoom')?.querySelector('img')
  if (!img) return
  $('large').src = img.src
  $('large').alt = img.alt
  $('caption').textContent = img.alt
  $('viewer').showModal()
})
$('dismiss').onclick = () => $('viewer').close()
$('viewer').onclick = (e) => {
  if (e.target === $('viewer')) $('viewer').close()
}
const quoteFields = [
  ['Weight per unit (g)', 129],
  ['Hours per unit', 20.5],
  ['Quantity', 2],
  ['Post-processing (h)', 0],
  ['Discount (%)', 0],
  ['Material (RM/g)', 0],
  ['Design fee (RM)', 0],
]
$('calc').innerHTML = quoteFields
  .map(
    ([name, value], i) =>
      '<label>' +
      name +
      '<input type="number" required step="' +
      (i === 2 ? '1' : 'any') +
      '" min="' +
      (i === 2 ? 1 : 0) +
      '" ' +
      (i === 4 ? 'max="100"' : '') +
      ' value="' +
      value +
      '"></label>',
  )
  .join('')
const fixedRates = Object.freeze({ t1: 6, t2: 3, power: 0.3, machine: 2 })
$('calc').insertAdjacentHTML(
  'beforeend',
  '<div class="rates"><small>Fixed rates</small><dl>' +
    Object.entries({ t1: 'Labour tier 1', t2: 'Labour tier 2', power: 'Electricity', machine: 'Printer' })
      .map(
        ([key, label]) =>
          '<div><dt>' +
          label +
          '</dt><dd>RM' +
          fixedRates[key].toFixed(2) +
          (key === 'machine' ? ' / unit' : ' / h') +
          '</dd></div>',
      )
      .join('') +
    '</dl></div>',
)
function calculate([g, h, q, post, discount, rate, design]) {
  const { t1, t2, power, machine } = fixedRates
  const subtotal =
    (g * rate + t1 + power + machine + (h - 1) * (t2 + power)) * q - (q - 1) * (t1 - t2) + post * t1 + design
  const total = subtotal * (1 - discount / 100)
  return {
    subtotal,
    total,
    rows: [
      ['Filament', g * rate * q],
      ['Print labour', t1 * q + (h - 1) * t2 * q - (q - 1) * (t1 - t2)],
      ['Electricity', power * h * q],
      ['Printer', machine * q],
      ['Post-processing', post * t1],
      ['Design', design],
      ['Subtotal', subtotal],
      ['Discount', total - subtotal],
      ['Per unit after discount', total / q],
    ],
  }
}
const rm = (v) =>
  (Math.abs(v) < 0.005 ? 0 : v).toLocaleString('en-MY', {
    style: 'currency',
    currency: 'MYR',
    minimumFractionDigits: 2,
  })
function updateQuote() {
  const data = Array.from($('calc').elements, (e) => e.valueAsNumber)
  const { total, rows } = calculate(data)
  const ok = $('calc').checkValidity() && Number.isFinite(total)
  $('total').textContent = ok ? rm(total) : '—'
  $('bill').innerHTML = ok
    ? rows.map(([k, v]) => '<div>' + k + '<b>' + rm(v) + '</b></div>').join('')
    : 'Fill each field with a non-negative amount. Use whole units and a discount from 0 to 100%.'
}
$('calc').oninput = updateQuote
$('calc').onsubmit = (e) => e.preventDefault()
$('reset').onclick = () => {
  $('calc').reset()
  updateQuote()
}
updateQuote()
const systems = [
  [
    'CFS',
    'Creality Hi Combo',
    'bambu/hi.webp',
    'RM1,999 · archived bundle',
    'The CFS sits beside the printer. Load the four lanes and confirm the slot colours in Creality Print. Leave space behind the bed for travel and route tubes without tight bends. A stock Ender-3 V3 SE cannot connect directly to CFS.',
  ],
  [
    'AMS lite',
    'A1 mini Combo',
    'bambu/674680.webp',
    'RM1,499 · A1 Combo RM1,899',
    'Four exposed spool holders feed separate tubes. Place the stand beside the A1 or A1 mini and check that each spool rotates freely. Keep moisture-sensitive material dry between jobs.',
  ],
  [
    'AMS',
    'P1S Combo',
    'bambu/710612.webp',
    'RM2,699 · original AMS',
    'The enclosed four-slot feeder can sit on top of the P1S. Verify spool width, secure loose filament ends and refresh the desiccant. The original AMS uses desiccant for storage and has no active heater.',
  ],
  [
    'AMS 2 Pro',
    'P2S Combo',
    'bambu/701917.webp',
    'RM3,699 · AMS 2 Pro',
    'The feeder adds active drying. Check the required power supply and supported drying modes for your printer. Choose a drying temperature safe for both spool and filament. Confirm slot mapping in Bambu Studio before sending.',
  ],
  [
    'K2 Combo',
    'Creality K2 Combo',
    'images/700147_915280.jpg',
    'RM2,799 · CFS included',
    'The enclosed printer keeps the bed inside its frame. Confirm each CFS lane in Creality Print. Check the estimated purge mass and avoid flexible materials unless the feeder explicitly supports the grade.',
  ],
]
tabs(
  'systems',
  systems.map((a) => a[0]),
  (i) => {
    const [, title, src, price, body] = systems[i]
    $('systemInfo').innerHTML = '<h3>' + title + '</h3><b>' + price + '</b><p>' + body + '</p>'
    $('systemPic').innerHTML =
      zoom(src, title) + '<p class="note">' + title + ' · Select image to enlarge</p>'
  },
)

const baseEntry = (i) => [
  models[i][1],
  'images/' + models[i][2] + '.jpg',
  sources[i],
  models[i][5] + ' · ' + models[i][8],
  models[i][3],
]
const catalogues = [
  [
    ...crealityPhotos.map((row) => {
      const found = extraPhotos.find((a) => a[0] === row[0])
      const index = models.findIndex((m) => m[0] === 'Creality' && m[1] === row[0])
      return [...row, found?.[4] || models[index]?.[3] || 0, found?.[2] || sources[index]]
    }),
    baseEntry(8),
    baseEntry(5),
    baseEntry(1),
  ],
  [...[4, 0, 2, 6].map(baseEntry), ...bambuPhotos].sort((a, b) => a[0].localeCompare(b[0])),
]
const featured = [
  [
    'Ender-3',
    'Ender-3 V2',
    'Ender-3 V3 SE',
    'Hi Combo',
    'K2 Combo',
    'K2 Pro Combo',
    'Ender-3 V3 Neo',
    'SPARKX i7',
    'Ender-5 Max',
    'HALOT-MAGE',
  ],
  ['A1 mini', 'A1 mini Combo', 'A1', 'A1 Combo', 'P1S Combo', 'P2S Combo', 'H2D Combo', 'H2S Combo'],
]
catalogues.forEach((list, i) => {
  const rank = ([n]) => (featured[i].includes(n) ? featured[i].indexOf(n) : 100)
  list.sort((a, b) => rank(a) - rank(b))
})
const family = (name, brand) =>
  brand ? name[0] + ' series' : name.match(/^(Ender|CR|K[123]|SPARKX|HALOT|Sermoon|Hi|LD)/i)?.[0] || 'Other'
let brand, limit
function catalogue(reset = true) {
  if (reset) limit = 8
  const q = $('printerSearch')
    .value.trim()
    .toLowerCase()
    .replace(/[ -]/g, '')
    .replace(/^(creality|bambulab)/, '')
  const list = catalogues[brand].filter(
    ([n]) =>
      n.toLowerCase().replace(/[ -]/g, '').includes(q) &&
      (!$('series').value || family(n, brand) === $('series').value),
  )
  $('found').textContent = list.length + ' results'
  $('gallery').innerHTML =
    list
      .slice(0, limit)
      .map(
        ([name, url, source, note, price, retailer]) =>
          '<div>' +
          zoom(url, name) +
          '<h4>' +
          safe(name) +
          '</h4><p>' +
          safe(note) +
          '</p><a href="' +
          safe(source) +
          '" target="_blank" rel="noopener">Source ↗</a>' +
          (price
            ? ' <a href="' +
              safe(retailer || source) +
              '" target="_blank" rel="noopener">' +
              money(price) +
              (name.startsWith('Hi') ? ' archived' : '') +
              '</a>'
            : '') +
          '<button class="pick" data-model="' +
          safe(name) +
          '">Compare ↘</button></div>',
      )
      .join('') || '<p>No matches. Try another series or clear your search.</p>'
  $('more').hidden = limit >= list.length
}
tabs('brands', ['Creality', 'Bambu Lab'], (i) => {
  brand = i
  $('printerSearch').value = ''
  $('series').innerHTML =
    '<option value="">All families</option>' +
    [...new Set(catalogues[i].map((r) => family(r[0], i)))]
      .sort()
      .map((t) => '<option>' + t + '</option>')
      .join('')
  catalogue()
})
$('printerSearch').oninput = () => catalogue()
$('series').onchange = () => catalogue()
$('more').onclick = () => {
  limit += 16
  catalogue(false)
}
const stock = [
  [
    'PLA',
    '190–220',
    '45–60',
    'Easy',
    'Models and organisers',
    'Crisp details and little warping. Avoid hot cars and parts that must bend repeatedly. Start with standard cooling after the first layers.',
    'panchroma-pla',
  ],
  [
    'PETG',
    '230–250',
    '70–85',
    'Moderate',
    'Clips and housings',
    'Tougher and more flexible than standard PLA. Dry it if strings appear. Use the plate manufacturer’s release recommendation to prevent surface damage.',
    'petg',
  ],
  [
    'TPU',
    '210–240',
    '30–55',
    'Moderate',
    'Feet, grips and bumpers',
    'Flexible filament can buckle in the extruder. Feed slowly with a short constrained path. Use an external spool unless your exact grade is feeder-approved.',
    'polyflex-tpu95',
  ],
  [
    'ABS',
    '240–260',
    '90–110',
    'Advanced',
    'Heat-resistant housings',
    'A warm enclosure limits corner lift. Control fumes with source extraction. Avoid drafts and excessive part cooling.',
    'polylite-abs',
  ],
  [
    'ASA',
    '240–265',
    '90–110',
    'Advanced',
    'Outdoor covers',
    'Better UV resistance than standard ABS. Use an enclosure and source extraction. A brim helps anchor long corners.',
    'asa',
  ],
  [
    'Nylon',
    '250–290',
    '50–100',
    'Advanced',
    'Hinges and wear parts',
    'Absorbs moisture rapidly. Dry to the maker’s specification and print from dry storage. Some blends require an enclosure or a special plate.',
    'polymide-copa',
  ],
  [
    'PC',
    '250–310',
    '90–120',
    'Advanced',
    'Rigid heat-resistant parts',
    'Check the hotend and bed ratings first. Dry the spool and use a suitable enclosed printer. Large flat parts can warp.',
    'polylite-pc',
  ],
  [
    'PVA',
    '190–220',
    '45–60',
    'Advanced',
    'Dissolvable interfaces',
    'Pair with a compatible model material and keep very dry. Use a second tool or approved material changer. Follow local disposal guidance for wash water.',
    'polydissolve-s1',
  ],
  [
    'PLA-CF',
    '200–230',
    '45–60',
    'Moderate',
    'Stiff matte fixtures',
    'Short fibres give a matte surface but wear brass nozzles. Use an abrasion-resistant nozzle of the recommended diameter. Added stiffness does not guarantee stronger layer bonds.',
    'polylite-pla-cf',
  ],
]
const spool = (a) => 'spools/' + a[0].toLowerCase() + '.webp'
stock.forEach((a, i) => {
  const b = document.createElement('button')
  b.innerHTML = '<img src="' + spool(a) + '" alt="">' + a[0]
  b.onclick = () => {
    Array.from($('spools').children).forEach((x) => x.setAttribute('aria-pressed', x === b))
    $('materialInfo').innerHTML =
      zoom(spool(a), a[0] + ' spool') +
      '<div><small>' +
      a[3] +
      ' · ' +
      a[0] +
      '</small><h3>' +
      a[4] +
      '</h3><p>' +
      a[5] +
      '</p><b>Nozzle ' +
      a[1] +
      ' °C &nbsp; / &nbsp; Bed ' +
      a[2] +
      ' °C</b><p><a href="https://us.polymaker.com/products/' +
      a[6] +
      '" target="_blank" rel="noopener">Check example spool specifications ↗</a></p></div>'
  }
  $('spools').append(b)
  if (!i) b.click()
})
$('materialTable').innerHTML =
  '<thead><tr><th>Material</th><th>Nozzle °C</th><th>Bed °C</th><th>Difficulty</th><th>Typical use</th></tr></thead><tbody>' +
  stock
    .map(
      (a) =>
        '<tr>' +
        a
          .slice(0, 5)
          .map((x) => '<td>' + x + '</td>')
          .join('') +
        '</tr>',
    )
    .join('') +
  '</tbody>'
const recipe = [
  [
    'Quality',
    'Layer Height · 0.20 mm',
    'A balanced starting point with a 0.4 mm nozzle. At 0.12 mm rounded edges show smaller steps but a 24 mm part grows from 120 to 200 layers.',
  ],
  [
    'Quality',
    'Initial Layer Height · 0.20 mm',
    'Use the profile’s calibrated first layer. Check for touching lines with no ridges. Correct the bed mesh or Z offset before changing flow.',
  ],
  [
    'Quality',
    'Line Width · 0.40 mm',
    'Matching the nozzle gives predictable wall spacing. Inspect narrow text in Preview before changing width. A smaller nozzle can resolve finer details.',
  ],
  [
    'Walls',
    'Wall Line Count · 3',
    'Three nominal 0.4 mm paths give about 1.2 mm of shell. A fourth wall reinforces clips more directly than filling the whole interior.',
  ],
  [
    'Walls',
    'Z Seam Alignment · User Specified, back',
    'Place the start and stop marks on the hidden side. Try Sharpest Corner on angular designs. Random placement spreads small marks across the face.',
  ],
  [
    'Top/Bottom',
    'Top Layers · 5 / Bottom Layers · 4',
    'At 0.20 mm this gives a 1 mm roof and 0.8 mm base. Add top layers or reduce infill spacing if the roof sags. Recheck thickness when changing layer height.',
  ],
  [
    'Top/Bottom',
    'Enable Ironing · Off',
    'A second hot pass can smooth a show surface, but it adds time and can produce ridges. Test it on a flat coupon after tuning flow.',
  ],
  [
    'Infill',
    'Infill Density · 15% / Gyroid',
    'A light internal structure supports the roof. Use Lines for a quick size test. Orient the part for its load before increasing density.',
  ],
  [
    'Material',
    'Printing Temperature · 205 °C if supported',
    'Start within your PLA range. Check a temperature tower in 5 °C steps. Lowering temperature may reduce strings but can weaken bonding.',
  ],
  [
    'Material',
    'Build Plate Temperature · 55 °C if supported',
    'Warmth helps the base adhere. Excess heat can flare the first layers. Follow the specific surface and spool guidance.',
  ],
  [
    'Material',
    'Flow · 100%',
    'Use the verified profile as a baseline. Check filament, nozzle and calibration before changing flow. Extra flow can make holes undersized.',
  ],
  [
    'Speed',
    'Print Speed · 50 mm/s',
    'A conservative reference for a basic bed-slinger. At 0.4 × 0.2 mm this asks for about 4 mm³/s. Excess flow demand can leave gaps.',
  ],
  [
    'Speed',
    'Outer Wall Speed · 25 mm/s',
    'Slower visible perimeters help reduce ringing. Keep the inner walls faster to save time.',
  ],
  [
    'Speed',
    'Initial Layer Speed · 20 mm/s',
    'A slow first layer helps small islands grip the plate. Stop if a corner comes loose before the next pass.',
  ],
  [
    'Travel',
    'Enable Retraction · On',
    'Use the machine profile for distance and speed. Long Bowden values can clog a direct-drive hotend. Dry the spool before testing a retraction tower.',
  ],
  [
    'Travel',
    'Z Hop When Retracted · Off initially',
    'Enable a small lift only if travel clips the model after checking warping and flow. Extra lifts can leave strings and slow the print.',
  ],
  [
    'Cooling',
    'Fan Speed · 0% first layer, up to 100% by layer 4',
    'Typical PLA benefits from cooling on small features. Keep the first layer warm. Do not carry this fan setting over to ABS or ASA.',
  ],
  [
    'Cooling',
    'Minimum Layer Time · 8 seconds',
    'A narrow post needs cooling before the next pass. Print two copies spaced apart if the tip still softens.',
  ],
  [
    'Support',
    'Generate Support · Off for an upright open tray',
    'Rotate the open side upwards. If a shelf begins in mid-air, enable Normal for flat spans or Tree for scattered features.',
  ],
  [
    'Support',
    'Support Overhang Angle · 50° starting test',
    'In Cura, zero degrees requests support for almost every overhang. Higher values request less. Check a small test and inspect the generated preview.',
  ],
  [
    'Support',
    'Support Top Distance · 0.20 mm',
    'A one-layer gap helps PLA peel away. Enable a support interface under wide roofs. Too much clearance leaves drooping lines.',
  ],
  [
    'Build Plate Adhesion',
    'Skirt · 2 lines',
    'A skirt primes the nozzle without touching the model. Change to a 5 mm brim for narrow feet or corners that lift.',
  ],
  [
    'Special Modes',
    'Spiralize Outer Contour · Off',
    'Enable only for a suitable continuous single-wall vase. A divided organiser needs separate walls and horizontal surfaces.',
  ],
]
for (const group of new Set(recipe.map((a) => a[0])))
  detail(
    'recipe',
    group,
    recipe
      .filter((a) => a[0] === group)
      .map((a) => '<p><b>' + a[1] + '</b><br>' + a[2] + '</p>')
      .join(''),
  )
$('recipe').firstElementChild.open = true
$('curaGroup').innerHTML =
  '<option value="">All categories</option>' +
  [...new Set(curaFields.map((a) => a[0]))].map((t) => '<option>' + safe(t) + '</option>').join('')
let pageSize = 8
function definitions(reset = true) {
  if (reset) pageSize = 8
  const q = $('findCura').value.trim().toLowerCase(),
    cat = $('curaGroup').value
  const rows = curaFields.filter((a) => (!cat || a[0] === cat) && a.join(' ').toLowerCase().includes(q))
  $('matches').textContent = rows.length + ' settings'
  $('definitions').innerHTML = rows.length
    ? ''
    : '<p>No matches. Clear the category or try a shorter phrase.</p>'
  rows
    .slice(0, pageSize)
    .forEach(([group, title, desc, key, unit, choices]) =>
      detail(
        'definitions',
        safe(title),
        '<small>' +
          safe(group) +
          '</small><p>' +
          safe(desc) +
          '</p>' +
          (choices.length ? '<p>Options · ' + safe(choices.join(' / ')) + '</p>' : '') +
          '<p><code>' +
          safe(key) +
          '</code> ' +
          safe(unit) +
          '</p>',
      ),
    )
  $('continue').hidden = rows.length <= pageSize
}
$('findCura').oninput = () => definitions()
$('curaGroup').onchange = () => definitions()
$('continue').onclick = () => {
  pageSize += 24
  definitions(false)
}
definitions()
