# MK | Introduction to 3D Printing

Open `index.html` to preview the guide. Keep all folders beside it. This is a static website with no build step, server code, API keys or package installation. The retailer links and software downloads require internet access.

## Publish on GitHub Pages

1. Extract the ZIP. Create an empty repository such as `mk-3d-printing`. GitHub Free supports Pages for public repositories.
2. Upload the extracted contents to the root of the `main` branch. Keep `index.html` at the top level. Do not upload the ZIP itself.
   - **GitHub Desktop** — Clone your repository, copy the extracted files into it, then commit and push to GitHub.
   - **GitHub website** — Use a desktop browser and drag the entire `creality` folder into the upload area. Commit, then use **Add file → Upload files** to upload everything else in a second commit. Each batch is below the 100-file limit. Include `.nojekyll` if visible.
3. In **Settings → Pages**, under **Build and deployment**, choose **Deploy from a branch**. Select **main** and **/ (root)**, then save.
4. When the deployment finishes, follow the link under Pages. The usual address is `https://YOUR-NAME.github.io/mk-3d-printing/`.
5. Test the original Ender-3 photo, a slicer screenshot and the RM142.30 example. If assets are missing, check folder names and letter case. If the page returns 404, check that `index.html` is in the selected publishing root.

## Editing the guide

| Location | Contents |
| --- | --- |
| `index.html` | Page sections, navigation and support illustrations |
| `styles/` | Colours, typography, responsive layout and print rules |
| `images/` | MK logo, cover photo and printer photos |
| `scripts/deck.js` | Lessons, base printer data, MYR prices and retailer links |
| `scripts/app.js` | Slicers, presets and interactive illustrations |
| `scripts/guide.js` | Filaments, featured printers, bundles, Cura example and calculator |
| `scripts/compare.js` | Comparison presets and printer specifications |
| `bambu/`, `creality/` | Catalogue records and model images |
| `care/`, `spools/`, `ui/` | Maintenance guide, filament photos and slicer screenshots |
| `cura/` | Searchable definitions, source and licences |

Keep the order of models, sources and feeds aligned in `scripts/deck.js`. Update bundle amounts in `scripts/guide.js` when changing prices. Print / Save PDF includes current selections and expands loaded text guides.

The download link on the private preview is omitted from the GitHub copy.

## Sources and reuse

Retail prices are examples from Malaysian retailer listings linked in the comparison. Confirm stock, variant, warranty and delivery before ordering. Archived prices are marked. Illustrations demonstrate concepts and do not generate toolpaths.

The logo is a vector approximation of the supplied MK artwork. The vase and spool photographs are AI-generated illustrations. Numeric JPG files are product images from https://productimages.microcenter.com/ using the corresponding filename stem followed by _01_front_zoom.jpg. The Hi product photo is from https://www.smith3d.com/shop/3d-printers/end-of-life/creality-hi-combo/. Third-party images and marks remain with their owners. Check permission or substitute your own product images before public reuse.

## Photo guide and quote calculator

Keep every folder in this version. guide.js contains the filament comparison, multicolour gallery, model filters, Cura walkthrough and order formula. guide.css styles those additions. To change the quote inputs, edit quoteFields. The four fixed rates are defined in fixedRates in guide.js. The quote is calculated in the browser, so verify any binding price independently. The initial sheet example gives RM142.30. The design value is a flat amount in the source formula. Material cost is zero unless you enter a cost per gram. This static copy does not retrieve the sheet or send customer inputs anywhere.

The printer catalogue uses creality/data.js, bambu/data.js and the original models in deck.js. Rows contain names, local images, source URLs and notes. Some bundles use the same base printer. Add new models there and copy the associated photos. Prices are a snapshot of Malaysia listings, not a live store feed. Check Smith3D, Jumitech and STEM Academy for current packages. The Creality Hi banner is from https://www.creality.com/products/creality-hi-combo . See spools/sources.txt and ui/sources.txt for the Polymaker photo and software screenshot credits. Confirm third-party reuse rights before public hosting.

Cura definitions and descriptions are derived from UltiMaker Cura's main branch at https://github.com/Ultimaker/Cura/blob/main/resources/definitions/fdmprinter.def.json . The unmodified definition is included in cura/fdmprinter.def.json. The reformatted settings.js contains labelled settings with descriptions, recursively extracted from each category and its children, with units, internal IDs and choices. These Cura data files retain their upstream LGPL v3 licence. See cura/LICENSE.txt and cura/GPL.txt. The worked examples are distinct from Cura defaults. Confirm machine-specific values before printing.

## Maintenance

care/workshop.js contains the repair instructions and interactive checklist. Photo credits and article URLs are in care/credits.txt and care/sources.js. The brush product photo is from West3D. The hotend, drive gears and cold pull photos are from Prusa Research. The levelling diagram is from the original Creality Ender-3 manual. Print defect photos are from Simplify3D. Review reuse permissions before redistributing third-party media. Procedures differ across printers and nozzle coatings.
