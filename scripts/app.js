const $ = (id) => document.getElementById(id)
const money = (n) => 'RM' + n.toLocaleString('en-MY')
function tabs(id, labels, action) {
  const buttons = labels.map((label, i) => {
    const b = document.createElement('button')
    b.textContent = label
    b.onclick = () => {
      buttons.forEach((t) => t.setAttribute('aria-pressed', t === b))
      action(i)
    }
    $(id).append(b)
    return b
  })
  buttons[0].click()
}
function detail(id, title, body) {
  $(id).insertAdjacentHTML('beforeend', '<details><summary>' + title + '</summary>' + body + '</details>')
}
function lesson(id, n) {
  const [title, intro, ...items] = slides[n]
  detail(
    id,
    title,
    '<p>' + intro + '</p>' + items.map((t) => '<p><b>' + t.replace('|', '.</b> ') + '</p>').join(''),
  )
}
;[2, 3, 4].forEach((n) => lesson('basics', n))
;[5, 7, 8].forEach((n) => lesson('buy', n))
;[9, 10, 11, 13, 15, 16, 17, 18].forEach((n) => lesson('manual', n))
const apps = [
  [
    'UltiMaker Cura',
    'https://ultimaker.com/software/ultimaker-cura/',
    'A flexible starting point for many Ender printers. Check that your exact model is listed.',
    'Choose Add Printer and the matching nozzle. Open an STL, orient the flat face down and switch to Custom.',
    'Set Quality, Walls and Infill. Enable Generate Support if needed and choose Tree or Normal. Slice, inspect Preview and save the approved file to removable storage.',
  ],
  [
    'Bambu Studio',
    'https://bambulab.com/en/download/studio',
    'Start here for an A1, P1 or P2 printer and its compatible AMS.',
    'In Prepare, choose printer, nozzle, plate and filament. Select a process preset. Use the colour painting tool for a multicolour part.',
    'Select Slice plate. In Preview, inspect line types, layer changes and flushing amounts. Confirm the AMS mapping before Print plate.',
  ],
  [
    'Creality Print',
    'https://www.creality.com/download',
    'A natural fit for Creality Hi and K2 machines with CFS.',
    'Add your printer, set the plate and load a model. Add a filament for each colour, then paint regions or assign separate parts.',
    'Slice and review the layer slider. Check that virtual colours match the physical CFS slots before sending or exporting.',
  ],
  [
    'OrcaSlicer',
    'https://github.com/OrcaSlicer/OrcaSlicer/releases',
    'Useful for comparing profiles and running calibration tests.',
    'Select a supported printer and filament. Save a copy of the preset. Run a temperature test within the spool range before tuning flow.',
    'Follow the calibration instructions for each test. Record one change at a time, save the result with the filament name and preview the final job.',
  ],
  [
    'PrusaSlicer',
    'https://www.prusa3d.com/page/prusaslicer_424/',
    'Useful for painted supports and variable layer height.',
    'Run the Configuration Wizard. Choose the correct printer and material, import a model and select a layer height.',
    'Try Organic supports for a curved model. Slice now, inspect each layer and export the machine-specific file.',
  ],
]
tabs(
  'apps',
  apps.map((a) => a[0]),
  (i) => {
    const [name, url, desc, a, b] = apps[i]
    const view = [
      'Preview and recommended settings',
      'Multiple build plates and filament slots',
      'Preparing a multicolour job',
      'Toolpaths and print time',
      'Rotating a part on the bed',
    ][i]
    $('screenshot').innerHTML =
      '<button class="zoom"><img src="ui/' +
      i +
      '.webp" alt="' +
      name +
      ' · ' +
      view +
      '"></button><p class="note">' +
      view +
      ' · Select image to enlarge</p>'
    $('appinfo').innerHTML =
      '<h3>' +
      name +
      '</h3><p>' +
      desc +
      '</p><p>' +
      a +
      '</p><p>' +
      b +
      '</p><a href="' +
      url +
      '" target="_blank" rel="noopener">Get ' +
      name +
      ' ↗</a>'
  },
)
function layer() {
  const c = $('layers').getContext('2d'),
    n = +$('layer').value
  c.clearRect(0, 0, 720, 500)
  for (let j = 1; j <= n; j++) {
    let t = j / 250,
      r = 108 + 95 * Math.sin(t * Math.PI * 1.24) + 55 * t,
      y = 429 - 1.42 * j
    c.beginPath()
    for (let k = 0; k <= 360; k++) {
      let a = (k * Math.PI) / 180,
        d = r + 12 * Math.sin(a * 12 - t * 9)
      c.lineTo(360 + d * Math.cos(a), y + d * 0.3 * Math.sin(a))
    }
    c.closePath()
    c.fillStyle = '#0a2430'
    c.fill()
    c.strokeStyle = j === n ? '#ffc274' : 'hsl(187 85% ' + (35 + 15 * t) + '%)'
    c.lineWidth = j === n ? 4 : 1.1
    c.stroke()
  }
  $('layerNo').value = n + ' / 250'
}
$('layer').oninput = layer
layer()
const presets = [
  [
    'Everyday',
    '0.20 mm',
    '2 walls',
    '15% gyroid',
    'Use for a desk organiser. Start with the standard speed preset and inspect the first layer.',
  ],
  [
    'Fine detail',
    '0.12 mm',
    '3 walls',
    '12% lines',
    'Thinner layers smooth sloped surfaces. For tiny text, use a supported smaller nozzle and its matching profile.',
  ],
  [
    'Functional',
    '0.20 mm',
    '4 walls',
    '30% cubic',
    'Orient the main pull along the layers. Print a sample and test its fit and strength before use.',
  ],
  [
    'Fast draft',
    '0.24 mm',
    '2 walls',
    '10% lines',
    'Check dimensions with a small section first. Raise speed only if the hotend can keep up.',
  ],
]
tabs(
  'profiles',
  presets.map((p) => p[0]),
  (i) => {
    $('values').innerHTML = ['Layer height', 'Shell', 'Infill']
      .map((v, j) => '<div><small>' + v + '</small><h3>' + presets[i][j + 1] + '</h3></div>')
      .join('')
    $('tip').textContent = presets[i][4]
  },
)
for (const [t, p] of [
  [
    'Temperature and cooling',
    'Use the spool’s recommended PLA range and the correct plate profile. If strands do not bond, check for a clog and try a 5 °C increase within that range. For sagging bridges, try slower bridge speed or more PLA cooling.',
  ],
  [
    'First layer and adhesion',
    'Clean the cool plate as directed, level it and watch for joined lines. Use a 4–6 mm brim for narrow feet. Do not compensate for a dirty bed by crushing the first layer.',
  ],
  [
    'Seams, walls and top surfaces',
    'Hide the seam on a rear edge. Try 0.8–1.0 mm of top thickness for a smoother roof. At 0.20 mm that is four or five solid layers. If gaps persist, check flow and infill spacing.',
  ],
  [
    'Stringing and speed',
    'Dry damp filament according to its maker’s instructions. Check temperature before changing retraction. For ripples, slow external walls or reduce acceleration. Keep the printer-specific motion limits.',
  ],
])
  detail('tuning', t, '<p>' + p + '</p>')
const infill = [
  [
    'Gyroid',
    'Curved paths spread support in several directions without same-layer crossings. Try 15–25% for cases or handles. The curves can take longer to print.',
  ],
  [
    'Lines',
    'Straight passes change direction between layers. Try 10–15% for quick fit checks. Wide gaps can leave the roof sagging.',
  ],
  [
    'Grid',
    'Two directions cross on the same layer. A simple choice for flat models at 15–20%. If the nozzle taps intersections, try lines or gyroid.',
  ],
  [
    'Cubic',
    'Offset diagonal paths build a three-dimensional lattice. Try 20–30% for housings loaded from several directions.',
  ],
  [
    'Honeycomb',
    'Hexagonal cells provide broad support under top layers. Try 15–20% for decorative panels. Extra turns may add print time.',
  ],
]
let mode
function draw() {
  const c = $('pattern').getContext('2d'),
    d = +$('density').value,
    s = 460 / d + 8
  $('pct').value = d + '%'
  c.clearRect(0, 0, 640, 410)
  c.strokeStyle = '#56e2ee'
  c.lineWidth = 3
  c.beginPath()
  const line = (a, b, x, y) => {
    c.moveTo(a, b)
    c.lineTo(x, y)
  }
  for (let x = -480; x < 1120; x += s) {
    if (mode === 0) {
      for (let y = 0; y <= 410; y += 3) {
        let a = x + s * 0.33 * Math.sin((y * 3) / s)
        if (y) c.lineTo(a, y)
        else c.moveTo(a, y)
      }
    }
    if (mode === 1 || mode === 2) line(x, 0, x + 410, 410)
    if (mode === 2) line(x, 0, x - 410, 410)
    if (mode === 3) {
      line(x, 0, x + 235, 410)
      line(x, 0, x - 235, 410)
      line(0, x, 640, x)
    }
  }
  if (mode === 4)
    for (let k = -1; k < 640 / s + 1; k++)
      for (let y = -2 * s; y < 410 + 2 * s; y += Math.sqrt(3) * s) {
        for (let j = 0; j <= 6; j++) {
          let a = (j * Math.PI) / 3,
            x = 1.5 * s * k + s * Math.cos(a),
            v = y + s * (Math.sin(a) + ((k % 2) * Math.sqrt(3)) / 2)
          if (j) c.lineTo(x, v)
          else c.moveTo(x, v)
        }
      }
  c.stroke()
}
tabs(
  'patterns',
  infill.map((a) => a[0]),
  (i) => {
    mode = i
    $('why').textContent = infill[i][1]
    draw()
  },
)
$('density').oninput = draw
detail(
  'supportTips',
  'Where should supports start?',
  '<p>Try build plate only to keep marks off finished faces. If an island is still floating, allow supports everywhere or paint a local support. Block inaccessible cavities. The angle convention differs between slicers, so check the highlighted faces in Preview.</p>',
)
detail(
  'supportTips',
  'How can I make removal easier?',
  '<p>For same-material PLA at 0.20 mm layers, try a top Z gap of one layer and two or three interface layers. If fused, increase the gap by a supported step. If the underside sags, reduce the gap or tighten the interface spacing. Test a small section first.</p>',
)
$('menu').onclick = () => $('menu').setAttribute('aria-expanded', $('links').classList.toggle('open'))
function closeNavigation() {
  $('links').classList.remove('open')
  $('menu').setAttribute('aria-expanded', 'false')
}
document.addEventListener('click', (e) => {
  if (!e.target.closest('#menu')) closeNavigation()
})
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && $('links').classList.contains('open')) {
    closeNavigation()
    $('menu').focus()
  }
})
$('print').onclick = () => window.print()
let collapsed = []
window.onbeforeprint = () => {
  collapsed = [...document.querySelectorAll('details:not([open])')]
  collapsed.forEach((d) => (d.open = true))
}
window.onafterprint = () => collapsed.forEach((d) => (d.open = false))
