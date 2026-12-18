function carePhoto(key, caption) {
  const author =
    key === 'level'
      ? 'Creality manual'
      : key === 'brush'
        ? 'West3D'
        : key.startsWith('s')
          ? 'Simplify3D'
          : 'Prusa Research'
  return (
    '<figure>' +
    zoom('care/' + key + '.webp', caption) +
    '<figcaption>' +
    caption +
    ' <a href="' +
    repairSources[key] +
    '" target="_blank" rel="noopener">' +
    author +
    ' ↗</a></figcaption></figure>'
  )
}
$('brushPics').innerHTML =
  carePhoto('mk0', 'Prusa shows a brass brush on an MK4-series hotend.') +
  carePhoto(
    'brush',
    'Copper wire nozzle brush. Use only if your manual allows copper. It conducts electricity, just like brass.',
  )
$('clogPic').innerHTML =
  carePhoto('s10', 'Extrusion failure during a print. Check the feed path before replacing parts.') +
  carePhoto('mk3', 'Open extruder on a Prusa. Check the drive teeth for packed filament dust.')
$('pulls').innerHTML =
  carePhoto('cold7', 'Dirty pull · Old plastic and dark debris remain on the end.') +
  carePhoto('cold8', 'Clean pull · The extracted tip is free of visible debris.')
const repairs = [
  [
    's05',
    'Stringing and oozing',
    'Fine hairs connect separate features.',
    'Flow',
    'Dry the spool according to its label, then print two spaced towers. Popping or bubbles suggest moisture.',
    'If hairs persist, lower nozzle temperature by 5 °C within the spool range. Retest before tuning retraction. Start from your exact extruder profile. Excessive retraction can cause jams.',
    'Compare the same towers. Aim for fewer hairs without gaps where each new line begins.',
  ],
  [
    'level',
    'Bed springs and uneven corners',
    'One corner scrapes while another barely sticks.',
    'Bed',
    'Only use this method on a manually adjustable bed. With the bed cool, inspect loose wheels, missing springs or spacers and plate seating. Never fit springs to a fixed bed as a first fix.',
    'On a knob-equipped Ender-3, follow the manual’s homing and four-corner procedure. Make small adjustments for equal paper drag. Repeat the circuit, then rebuild the mesh if fitted. For automatic systems follow the model calibration routine.',
    'Print five single-layer squares. If one corner drifts again, check its mount and replace damaged hardware with the correct part.',
  ],
  [
    's09',
    'Filament grinding',
    'Drive teeth carve a notch in the filament.',
    'Flow',
    'Stop repeated loading. Check the spool and nozzle clearance. Unload with the correct profile and inspect the damaged section.',
    'Once cool and unplugged, remove loose dust with a dry soft brush. Keep oil off drive teeth. Cut away the damaged section and reload. Change idler tension only as specified.',
    'A fresh length feeds steadily without fresh dust, deep gouges or clicks.',
  ],
  [
    's11',
    'Stops halfway through',
    'The head keeps moving but plastic stops.',
    'Flow',
    'Check the spool for a snag and look for a broken filament end. Note how long the print ran before failing.',
    'If a cold restart helps briefly, check the hotend fan during its expected running cycle without touching it. With power disconnected, clear lint from vents. Use the maker’s enclosure advice for PLA.',
    'Repeat past the earlier failure time. If the fan stalls or a thermal error appears, stop and service the machine.',
  ],
  [
    's02',
    'Under-extrusion',
    'Thin lines leave gaps in the wall.',
    'Flow',
    'Verify nozzle diameter, filament size and material profile. Check for a partial clog and spool drag.',
    'Return flow to the known profile. Reduce print speed for one sample. If that helps, check maximum volumetric speed before increasing flow.',
    'Inspect a wall against a light. Lines should join without thin patches.',
  ],
  [
    's01',
    'Poor first-layer grip',
    'Loose lines drag behind the nozzle.',
    'Bed',
    'Remove debris from both sides of the cooled plate. Wash or wipe only as directed for its coating. Avoid touching the print area.',
    'Confirm plate type and bed temperature. Run leveling. If the nozzle gap is adjustable, calibrate in small steps. Slow the first layer before adding adhesive.',
    'A test patch lifts as a joined sheet after cooling, with no gaps or raised ridges.',
  ],
  [
    's23',
    'Warping',
    'The base curls away from the plate.',
    'Bed',
    'Look for drafts and check whether the corners lifted after the first few layers. Confirm the bed profile.',
    'Try a small brim and round sharp corners. Use a suitable ventilated enclosure for warp-prone materials. Avoid overheating PLA in a closed chamber.',
    'Check the cooled base on a flat surface for rocking.',
  ],
  [
    's07',
    'Layer shift',
    'The entire upper section jumps sideways.',
    'Motion',
    'Stop the job. Look for curled edges, loose prints or cables obstructing travel. Identify the axis that shifted.',
    'With power off, check pulley security and belt condition using your machine guide. Restore standard acceleration. Never tighten a belt by guesswork.',
    'Print a straight tower. Its corners should stay aligned throughout.',
  ],
  [
    's19',
    'Ringing or ghosting',
    'Repeating ripples follow sharp corners.',
    'Motion',
    'Check that the printer stands firmly and the toolhead and bed do not wobble. Inspect fasteners while cold and unplugged.',
    'Restore the recommended belt tension. Run vibration calibration if fitted. Reduce outer-wall acceleration for a comparison.',
    'Print the same corner under side lighting and compare the ripple length.',
  ],
  [
    's06',
    'Soft or melted tips',
    'Narrow features slump near the top.',
    'Finish',
    'Check the part-cooling fan and duct. Small layers may stay soft when the nozzle returns too soon.',
    'Increase minimum layer time or print two copies apart. Follow material cooling limits. PLA and ABS need different cooling.',
    'Look for a distinct tip with straight edges.',
  ],
  [
    's08',
    'Layer splitting',
    'Cracks follow the layer lines.',
    'Finish',
    'Inspect for missing extrusion and check for drafts. Discard cracked load-bearing parts.',
    'Within the approved range, raise temperature by 5 °C or reduce excessive cooling in separate tests. Rotate the model so the main load runs along layers.',
    'Check a small sample for cracks. A visual check alone cannot certify strength.',
  ],
  [
    's04',
    'Gaps in the roof',
    'Infill shows through the top surface.',
    'Finish',
    'Check Preview for enough solid top layers and look for under-extrusion.',
    'Try five top layers at 0.20 mm for a 1 mm roof. If spans remain too wide, move the infill lines closer together.',
    'The top should close without pinholes or exposed lattice.',
  ],
  [
    's13',
    'Blobs and seam marks',
    'Small bumps appear on the wall.',
    'Finish',
    'Compare bump positions with seam markers in Preview. Random bubbles can indicate damp filament.',
    'Dry if needed. Put the seam on a rear edge. Calibrate flow before adjusting pressure advance on supported machines.',
    'The wall should be smooth away from the planned seam.',
  ],
  [
    's24',
    'Rough support contact',
    'The underside is scarred or droops.',
    'Finish',
    'Look at the contact layer in Preview. Fused support and sagging need opposite adjustments.',
    'For same-material PLA, start at one layer of top gap. Increase separation if fused. For sagging, add a denser interface or reduce an excessive gap.',
    'Test a small shelf. Supports should release without tearing the underside.',
  ],
  [
    's26',
    'Drooping bridges',
    'Horizontal strands sag across a gap.',
    'Finish',
    'Confirm both ends of the bridge start on solid material. Check the fan duct for a blockage.',
    'Use the material’s bridge profile. Try stronger PLA cooling, then tune bridge speed separately. Rotate to shorten the span or add supports.',
    'Print a bridge test and compare the underside over the same gap.',
  ],
]
function drawRepairs(group) {
  $('faultCards').innerHTML = repairs
    .filter((r) => group === 'All' || r[3] === group)
    .map(
      ([key, title, caption, type, check, fix, test]) =>
        '<div class="repair">' +
        carePhoto(key, caption) +
        '<h4>' +
        title +
        '</h4><details><summary>Repair steps</summary><p><b>Check</b> ' +
        check +
        '</p><p><b>Fix</b> ' +
        fix +
        '</p><p><b>Verify</b> ' +
        test +
        '</p></details></div>',
    )
    .join('')
}
const filters = ['All', 'Flow', 'Bed', 'Motion', 'Finish']
tabs('repairFilters', filters, (i) => drawRepairs(filters[i]))
const tasks = [
  [
    'Before printing',
    'Check the cool plate for debris and confirm it sits flat.',
    'Inspect nozzle residue, spool routing and cables. Stop for damaged insulation.',
    'Watch the first layer and listen for unexpected clicks.',
  ],
  [
    'Between jobs',
    'Let the bed cool before removing the part. Clear purge scraps and filament tails.',
    'Store dry filament sealed with fresh desiccant. Check feeder tubes for sharp bends.',
    'Record any recurring fault with a photo, material and profile.',
  ],
  [
    'At service intervals',
    'Cool and unplug. Inspect belt edges, wheels, fans and the drive gears.',
    'Use only the specified lubricant on approved points. Keep belts and carbon rods free of grease unless explicitly instructed otherwise.',
    'Inspect the nozzle, cutter and wiper for wear. Recalibrate after service and print a small test.',
  ],
]
$('checklist').innerHTML = tasks
  .map(
    ([title, ...items]) =>
      '<div><h4>' +
      title +
      '</h4>' +
      items.map((t) => '<label><input type="checkbox"><span>' + t + '</span></label>').join('') +
      '</div>',
  )
  .join('')
$('clearChecks').onclick = () =>
  $('checklist')
    .querySelectorAll('input')
    .forEach((el) => (el.checked = false))
