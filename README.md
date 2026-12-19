# Archaeopteryx.js
Archaeopteryx.js is a software tool for the visualization and analysis of highly annotated phylogenetic trees.


### npm
https://www.npmjs.com/package/archaeopteryx

### GitHub
https://github.com/cmzmasek/archaeopteryx-js


### Live demos

Self-contained demos, served from this repository (no external dependencies) —
they run entirely in your browser:

**https://cmzmasek.github.io/archaeopteryx-js/**

**Try your own tree:**
[**cmzmasek.github.io/archaeopteryx-js/open.html**](https://cmzmasek.github.io/archaeopteryx-js/open.html)
— paste or open a Newick / NHX / Nexus / phyloXML / Auspice JSON file and
Archaeopteryx.js will visualize it. The tree is read locally in your browser;
nothing is uploaded. Its **Expert options** panel exercises every launch
config key live and shows the exact config JSON to copy into your own
`launch()` call.

* [Auspice / Nextstrain JSON (Time | Div, Clock plot)](https://cmzmasek.github.io/archaeopteryx-js/demo.html?tree=auspice)
* [Swine H1 HA1 + alignment (Nexus; Clock plot from the years in the names)](https://cmzmasek.github.io/archaeopteryx-js/demo.html?tree=swh1)
* [BEAST annotations (Nexus)](https://cmzmasek.github.io/archaeopteryx-js/demo.html?tree=beast)
* [Flavivirus mature peptides (10 trees)](https://cmzmasek.github.io/archaeopteryx-js/demo.html?tree=flavivirus)
* [SARS-CoV-2 time tree (calendar)](https://cmzmasek.github.io/archaeopteryx-js/demo.html?tree=sarscov2)
* [Herpesviridae DNA polymerase (201 tips)](https://cmzmasek.github.io/archaeopteryx-js/demo.html?tree=herpes_dnapol)
* [Caliciviridae (186 strains)](https://cmzmasek.github.io/archaeopteryx-js/demo.html?tree=caliciviridae_500)
* [Adenoviridae (321 strains)](https://cmzmasek.github.io/archaeopteryx-js/demo.html?tree=adenoviridae)
* [Apaf-1 gene family (domain architectures)](https://cmzmasek.github.io/archaeopteryx-js/demo.html?tree=apaf)
* [Genome regions (gene arrows, anchored)](https://cmzmasek.github.io/archaeopteryx-js/demo.html?tree=genome_regions)
* [Clustergram (heat map + column clustering)](https://cmzmasek.github.io/archaeopteryx-js/demo.html?tree=clustergram)
* [Nucleotide alignment (600 columns)](https://cmzmasek.github.io/archaeopteryx-js/demo.html?tree=alignment_nt)
* [Genome alignment (150 × 30,000 columns)](https://cmzmasek.github.io/archaeopteryx-js/demo.html?tree=genome_alignment)
* [Sequence alignment](https://cmzmasek.github.io/archaeopteryx-js/demo.html?tree=alignment)
* [Sequence logo (the motif changes by clade)](https://cmzmasek.github.io/archaeopteryx-js/demo.html?tree=sequence_logo)
* [Influenza HA (annotated)](https://cmzmasek.github.io/archaeopteryx-js/demo.html?tree=influenza)
* [Dinosaur time tree](https://cmzmasek.github.io/archaeopteryx-js/demo.html?tree=dinosaur)
* [Ammonite time tree (fossil ranges)](https://cmzmasek.github.io/archaeopteryx-js/demo.html?tree=ammonite)
* [Late Cretaceous time tree (stages)](https://cmzmasek.github.io/archaeopteryx-js/demo.html?tree=late_cretaceous)
* [Bcl-2 family](https://cmzmasek.github.io/archaeopteryx-js/demo.html?tree=bcl2)
* [Node data links (Open PDB)](https://cmzmasek.github.io/archaeopteryx-js/demo.html?tree=node_data_links)
* [Confidence values](https://cmzmasek.github.io/archaeopteryx-js/demo.html?tree=confidences)
* [Branch events](https://cmzmasek.github.io/archaeopteryx-js/demo.html?tree=branch_events)
* [Influenza A H5Nx (354 strains)](https://cmzmasek.github.io/archaeopteryx-js/demo.html?tree=flu_h5)
* [Start circular](https://cmzmasek.github.io/archaeopteryx-js/demo.html?tree=circular)
* [Woese tree of life (start unrooted)](https://cmzmasek.github.io/archaeopteryx-js/demo.html?tree=woese)
* [Start with collapsed controls](https://cmzmasek.github.io/archaeopteryx-js/demo.html?tree=collapsed)
* [H5N1 segment 3 (13,246 tips)](https://cmzmasek.github.io/archaeopteryx-js/demo.html?tree=flu_h5n1_seg3)


### Detailed developer documentation
To be written. For now, the [For Developers](#for-developers) section below
covers the entry points, configuration, and the visualization system.

### Dependencies
Archaeopteryx.js has the following dependencies:
 * forester.js: https://www.npmjs.com/package/archaeopteryx
 * phyloxml.js: https://www.npmjs.com/package/phyloxml
 * d3.js (version 7): https://www.npmjs.com/package/d3
 * sax.js (1.6.1): https://www.npmjs.com/package/sax/v/1.6.1
 
For **raster PNG export** (optional — the PNG entry, the Copy PNG button and
the PNG-scale row appear only when `window.Canvg` is present):
 * canvg (4.x): https://www.npmjs.com/package/canvg. **Load it before
   `launch()` is called:** the Download menu looks for it at click time, but
   the Copy PNG button and the PNG-scale row are built with the control
   panel at launch, so a page that provides it later gets a PNG entry and
   nothing else. canvg publishes ES modules only (no classic-script global
   build); this repository ships two ready-made files:
   * `docs/lib/canvg.global.js` — a classic-script build for a plain
     `<script src="canvg.global.js"></script>`, or for one more file in a
     site's concatenated bundle; it defines `window.Canvg` itself. This is
     what the demo pages use. (Generated from `canvg.js` by
     `test/make_canvg_global.js`; a unit test keeps the two in step.)
   * `docs/lib/canvg.js` — the self-contained ES module build (npm's
     `canvg@4.0.3` bundled into one file via `esm.sh/canvg@4?bundle`, with
     its one unnecessary Node-environment shim import removed — see the
     file's own header), for a page that prefers a module bridge of its own:
     ```html
     <script type="module">
         import {Canvg} from 'http://path/to/canvg.js';
         window.Canvg = Canvg;
     </script>
     ```
     A module script runs after the document is parsed, so a page that calls
     `launch()` from an inline script during parsing must use the classic
     build instead.

For **vector PDF export** (optional — the PDF entry appears in the Download
menu only when both are loaded before archaeopteryx.js):
 * jspdf (4.x): https://www.npmjs.com/package/jspdf
 * svg2pdf.js (2.8.x): https://www.npmjs.com/package/svg2pdf.js

File (Newick/New Hampshire, Nexus, phyloXML, FASTA) and SVG download, as well as saving
the exported PNG, use native browser APIs (`Blob`, `canvas.toBlob()`, and an
`<a download>` link), so Blob.js, canvas-toBlob.js and FileSaver.js are no longer
required.

The user interface (control panel, sliders, dialogs) is built with native DOM
elements, so **jQuery and jQuery UI are no longer required** — neither their
JavaScript nor jQuery UI's CSS.


## Basic Example of HTML for launching Archaeopteryx.js

Example of HTML page to launch a basic Archaeopteryx.js instance:
```html
<!DOCTYPE html>
<html>
<head>
   <meta charset="utf-8">
   <title>Archaeopteryx.js Basic Demo</title>

   <!-- D3.js (version 7): -->
   <script src="https://d3js.org/d3.v7.min.js"></script>

   <!-- SAX XML parser (needed by phyloxml.js): -->
   <script src="https://path/to/sax.js"></script>

   <!-- Archaeopteryx.js requires forester.js and phyloxml.js: -->
   <script src="https://path/to/phyloxml.js"></script>
   <script src="https://path/to/forester.js"></script>
   <script src="https://path/to/archaeopteryx.js"></script>
</head>

<body>
<div>
   <h2>Archaeopteryx.js Basic Demo</h2>
   <div id="phylogram1"></div>
</div>

<script>
    window.addEventListener('load', async () => {
        const loc = 'https://path/to/apaf.xml';
        const config = {};  // see "For Developers" below for what can go here

        try {
            const response = await fetch(loc);
            if (!response.ok) {
                throw new Error('HTTP ' + response.status + ' loading ' + loc);
            }
            const data = await response.text();

            // launchArchaeopteryx returns a viewer handle:
            //   viewer.getSelectedNodes()  -- the user's node selection
            //   viewer.destroy()           -- unmount the viewer completely
            //                                 (call it when your view goes away;
            //                                  a later launch works normally)
            const viewer = archaeopteryx.launchArchaeopteryx('#phylogram1', loc, data, config);
        } catch (e) {
            document.getElementById('phylogram1').textContent = 'Error: ' + e.message;
        }
    });
</script>
</body>
</html>
```

Archaeopteryx.js reports problems by **throwing** — a failed download, an
unparsable tree, a container that does not resolve, and an unknown or removed
config key all land in the `catch` above with a message naming the problem.
See [For Developers](#for-developers) below for what goes into `config`.
Working copies of every file referenced above are vendored in this
repository's `docs/lib/` (they are what the [live demos](#live-demos) load),
and `docs/demo.html` is a real, running version of this page — including
using `viewer.destroy()` to switch trees in place.




## Using the visualizations

A tree opens **already coloured** by its most informative field — the viewer
inspects what the tree carries (taxonomy, sequence fields, metadata)
and decides by itself what is worth showing. There is nothing to configure.

* The **Color** and **Shape** menus (top of the control panel) list every
  field worth visualizing, best first. A field named for a **taxonomic rank
  above species** — Genus, Subfamily, Family, Order and so on, whatever its
  namespace — comes before everything else, so a tree carrying one opens
  coloured by it; species, strain and a clade or lineage scheme do not count
  as such a rank, and a rank field that most tips lack, that barely
  repeats, or that holds numbers rather than names is ranked like any other. Colouring paints the node label and
  the node itself; shapes draw a symbol per value. Fields with many values
  (hosts, species) sit at the end of the Color list — they are offered, but
  never chosen for you (a rank with many values leads the list and is still
  not chosen for you).
* Numeric fields with few values are treated as **codes** (H5N1 vs H5N2)
  and get individual colours; with many values they become a **gradient**
  (years). The legend's `[colors]` / `[gradient]` chip switches between the
  two where both make sense.
* The **legend** is a card you can **drag anywhere**. It shows a colour and
  a **count** per value, `[by count]` / `[A-Z]` toggles the order, a dashed
  **no value** row counts the nodes the field does not cover (a value that is
  nothing but underscores or a `;`/`:` qualifier counts as no value), and very long
  legends show the top 20 with a `[+N more]` chip. Legends are part of PNG,
  PDF
  and SVG exports (exports always come out light).
* **Switch into a subtree** and the legend re-describes the subtree —
  rows, counts, the **no value** row, and a numeric field's colours-or-gradient
  band — while the menus and your Color / Shape choice stand exactly as they
  were: colouring by Genus and entering a one-genus clade shows a one-row
  legend, not a grey tree. A category value keeps its colour for the whole
  session; a gradient re-spans the subtree's values. **Collapsing** a clade
  changes only the drawing: every count, range, colour and row stays where it
  was, and a value only the collapsed clades' tips carry keeps its row,
  dimmed, with its full count (hover it: "only in collapsed clades"; a click
  still recolours it). A card stays even when every row is dimmed. **Deleting** part of the
  tree re-derives the menus from what is left, and keeps your choice as long
  as its field still has a value somewhere.
* The **Visualizations** checkbox hides the chosen colours/shapes; the
  **Visual Styles** checkbox controls colours embedded in the tree file
  itself (and phyloXML branch colours). Search hits and selections always
  outrank visualization colours. **Esc** returns to the opening state.

## Clades by rank

The desktop's **Colorize Subtrees via Taxonomic Rank** and **Annotate Clades
by Rank**, on what the file says and nothing else: no database is asked, no
annotation is corrected or inferred. The **Clades by rank** section of the
panel (shown when the tree names a rank anywhere) holds a **Rank** chooser
and two switches, both off until asked for:

* **Colorize subtrees** paints the branches of every clade of one taxon at
  the chosen rank in that taxon's colour, the branch into the clade's root
  included. A tip the file does not place keeps its branch grey: the viewer
  claims nothing about it. Labels and node dots stay the Color-by's, so
  genus-coloured branches under host-coloured tips is one figure, as on the
  desktop; the file's own branch colours step aside while the switch is on.
* **Annotate clades** marks every such clade, in the style the **Marks**
  choice names. **Bars**: in the rectangular layout a bar just past the
  labels (past the domain and gene tracks when those are shown), with the
  taxon's name beside it; in the circular layout an arc just outside the
  labels, the name riding the spoke; in the unrooted layout the name at the
  mouth of the clade's wedge. **Shaded boxes** (the desktop's):
  a translucent box under the tree from the clade's root out to where the
  bar would stand; in the circular layout a sector from the root's radius
  out to the arc's edge; in the unrooted layout a sector of the clade's
  wedge from its root. The names stand where the bars' do. A name is
  drawn two pixels larger than the tip labels and never smaller than
  11 px, and only where the clade gives it that much room: a bar that
  tall, an arc or a wedge that wide where the name stands; in the unrooted
  layout, where names stand at different distances, also only where it
  lands on no other name and no swatch (the larger clade's first; tip
  labels are not looked at). Elsewhere a bar, an arc or a swatch keeps the
  name as its tooltip (a shaded box, under the tree, does not answer the
  pointer: the legend keys its colour). So a small font no longer makes
  the names unreadable, and a large one leaves fewer of them.

Either switch brings up a legend card of the Color-by's kind — a count per
taxon over the tips of the tree or subtree shown (collapsed clades' tips
included, a taxon only they carry dimmed), a **no value** row for the tips the file does
not place, a swatch you click to change a colour, `[reset colors]` — unless
it would only repeat the Color-by card: the same taxa, each in the same
colour with the same count, and the same **no value** row, as when the
Color-by and the clades are on one rank. Then it is left out, on screen and
in a download, and the Color-by card keys the clades as well (the desktop's
rule since its 0.11.214); a colour picked there recolours them too. A view
where the rank places no tip shows no clades card, even where its tips sit
inside a clade's mark: in a subtree view only that subtree's annotations and
clades are shown. The
colours are the marks' own: a palette of ten, the desktop's, apart from the
Color-by's and dealt over the rank's taxa in name order, so a genus box and
a host dot no longer come out in one and the same colour. A taxon the Color-by legend
also names wears the Color-by's colour instead, so one genus never wears
two (the desktop's rule since its 0.11.198).

**A tip's taxon at a rank** comes from, in this order: its own `<taxonomy>`
element at exactly that rank (the scientific name, else the common name,
else the code); a property whose name after the namespace colon is the
rank, in any namespace — `vipr:Genus`, `repseq:family`, `BVBRC:species`,
`ncbi:genus`, `tol:Domain` (the desktop reads `ncbi:` and `gtdb:` only); the
nearest ancestor that itself names a taxon at that rank. **The ranks** are
the Linnaean ones down to species, then the terms viruses and microbes are
grouped by below it — subspecies, variety, subvariety, form, subform, forma
specialis, cultivar, biovar, serovar, pathovar, morphovar, serogroup,
serotype, genogroup, genotype, subgenotype, type, subtype, clade, subclade,
lineage, sublineage, variant — plus any clade or lineage naming scheme of
the file's own: a property whose name ends in *clade* or *lineage*, a level
suffix allowed (`ird:H5Clade`, `vipr:PANGO_Lineage`, `vipr:PANGO_Lineage_L1`),
or Nextstrain's `clade_membership`, carried by at least one tip, offered
under the file's spelling. A name that merely carries the word
(`clade_size`, `lineage_count`, `clade_color`) is a field, and so are branch
labels on internal nodes alone. Spellings fold: case, spaces, hyphens,
underscores and dots are ignored, so `Sub-Species`, `sub_species` and
`ssp.` are one rank, and so are `variety` and `varietas`, `form` and
`forma`. **Strain, substrain and isolate are not ranks here** (a strain is
one tip), nor are phyloXML's `other` and `unknown`; a property named
anything else (host, country, genome name) is a field for the Color-by,
not a rank. A `<taxonomy>` element's rank counts whatever it says, those
five apart. An internal
node's own annotation reaches only the tips below it that name nothing
themselves: a tip that names another taxon keeps it, and the contradiction
is said in the console and in the diagnostics report (how many internal
nodes, and the first node, tip and taxa), never corrected. **A clade** is a
maximal subtree whose placed tips all name one taxon; a taxon scattered over
the tree is several clades, each marked and coloured alike. A tip the file
places at no taxon **does not vote** (Christian's rule; the desktop's is
stricter: an unplaced tip keeps its clade mixed unless the clade's own
annotation names the taxon), so a sparsely annotated subtree is swept in
with its placed tips, and one placed tip is enough to make a subtree pure.
Taxa are matched by name, trimmed and case-insensitively, and shown in the
first spelling met. The clades are decided on the whole tree, never per
view: a subtree view keeps its clades' colours, and the legend re-describes
what is on screen. Deleting part of the tree or re-rooting derives the ranks
and the clades again.

**The ranks offered** are those that place a tip, in Linnaean order — and
not one whose taxa barely repeat (more than three taxa per five placed tips,
the Color-by's own near-unique line: a strain field, or the species of a
virus tree sampled once or twice per species), since its clades would be
single tips with nothing to colour. Each entry says how many taxa the rank
names, and its tooltip how many tips it places; the automatic choice is
the finest cut that still fits a legend: among the ranks naming 2 to 20
taxa, the one naming the most, a listed rank or a file's own scheme alike
(genus on a family tree; the full PANGO lineage over its levels), a tie
going to the listed rank; when none fits, the rank naming the most taxa.
The desktop opens on the same rank. The
config keys `cladeRank`, `colorizeByRank`, `annotateByRank` and
`cladeMarkStyle` set the start; a view carries `rank`, `rankColor`,
`rankMarks` and `rankStyle`. Live:
[Caliciviridae](https://cmzmasek.github.io/archaeopteryx-js/demo.html?tree=caliciviridae_500#rankColor=1&rankMarks=1)
by genus.

## Layouts

Three layouts, switched with the second row of buttons at the top of the
panel: **rectangular** (root at left), **circular**, and **unrooted** — the
desktop's equal-angle fan, where each subtree opens a wedge proportional to
how many tips it holds.

In the rectangular layouts a rooted tree shows a short **stub** branch into
its root; a tree that declares itself unrooted (phyloXML `rooted="false"`, a
Nexus `[&U]` tree) shows none, and the circular layout never draws one. A
subtree view always shows the stub, since a clade has a definite root,
whatever the branch above it was. When the whole tree is a phylogram and the
file gives the root a branch length, that branch is drawn to scale instead
of the stub — except in the **unrooted** display, which draws no root branch
of any kind, real or stub: there the root is a point of the fan, not the end
of a branch from nowhere. The root itself wears a circle only for the reasons
any node does — an event, a search hit, a selection, a visualization.

**Subtree views.** The node menu's **Switch to Subtree** shows only the clade
under a node, as a tree of its own (for a tip, its parent's clade; greyed for
a tip straight under the root shown, whose parent's clade is on view). On the
root of a subtree view the menu offers the two ways back instead:
**Return to Whole Tree**, and **Move Up One Level**, to the clade one node
further toward the root (left out where that is the whole tree) — what the
whole-tree and up-one-level buttons of **View & Tools** do (**Esc** goes
further: back to the opening state, the whole tree included). A view's root
is never collapsed, as the whole tree's is not: Collapse/Uncollapse is not
offered there, and a clade a view opens on is opened.

**Collapsing a clade.** The node menu's **Collapse/Uncollapse** folds an
internal node's whole clade into a wedge and opens it again; **Uncollapse
Subtree** opens everything below a node; the tool row's uncollapse-all button
(the desktop's glyph, lit only while something is collapsed) opens the whole
tree, and so does **Esc**. The wedge has its apex at the node, one edge
reaching the clade's nearest tip and the other its farthest, so the shape
shows how uneven the clade's branch lengths are (one depth
step in a cladogram). Its label stands where a tip's would: on the label
column in the aligned phylogram and on the outer ring in circular, with the
same guide line; it is filled in the colour most of its tips wear under the current
Color-by (the colour
they wore, even when no tip on screen shares their value), grows gently taller with its tip count, and is named — the node's
own name if it has one; else the one Color-by value nearly all its tips share,
so a clade reads "Bovine · 12 tips" while you look at hosts; else the tips'
common name prefix; always with the tip count, and with `[found/total]` while
a search hits inside it. Collapsing changes only the drawing: the alignment
rows, domain and gene tracks are drawn for the tips on screen, but every
legend (counts, ranges, colours, the order of its rows) and the alignment's
consensus and logo describe all the tips of the tree or subtree shown, the
collapsed clades' included; a value only they carry keeps its legend row,
dimmed (the rule both programs follow). A clade holding search
hits is one dot in the overview and one stop for the hit navigator; one
holding selected tips is outlined in the selection colour, and filled when
all its tips are selected. Re-rooting opens any collapsed clade whose tips it
would change, such as one the new midpoint falls inside. Collapsing is
display state only: nothing is removed, exports and downloads carry every
tip, and the unrooted layout, which has no rows to fold, shows every clade
open. The controls are the desktop's; the drawing and naming are this
program's.

A phylogram carries a **scale bar** at the bottom left: a round number of
branch-length units (1, 2 or 5 × 10ᵏ, whichever makes the bar about 100 px)
with its length written above it, followed by the unit the tree states
(phyloXML's `branch_length_unit`, e.g. `0.05 subs/site`) and by nothing when
it states none: a tree that does not say what its lengths measure gets no
guess. It is drawn with the tree, so it zooms and exports with it and its
label always holds. Under a rectangular tree it floats: it sits under the
last row, below the root, while that place is in the window, and is held at
the window's bottom, left or right edge once it is not (the scale axis
floats up and down only, since it has to stay under the tree it measures); a
downloaded figure has it under the tree. A cladogram has nothing to measure and shows none, and a
tree under a scale axis leaves the measuring to the axis. **Scale** under
Display Data > Options hides it (on by default; config `showScaleBar`, view
key `scaleBar`; the desktop's switch has the same name and defaults to off).

**Scale Axis** under Display Data (off by default, as on the desktop) draws a
labelled ruler under a phylogram, from 0 at the root out to the deepest tip, in
the tree's branch-length units, with the unit at its end when the tree states
one. **Scale Grid** adds a faint line at every tick, behind the tree. In the
circular layout the ruler runs out from the root along the gap between the last
tip and the first, and the grid lines become rings; the unrooted layout has no
axis. The ruler floats at the bottom of the window as the tree scrolls, and it
starts at a subtree view's own root. On a time tree the same switch draws the
time axis instead (below): a tree flipped to **Div** gets the distance ruler,
and one flipped back gets its time axis.

In the two radial layouts the zoom row changes meaning, exactly as on the
desktop: **Y+ / Y− become the plain + / − zoom** (a circle has one diameter;
the mouse wheel zooms too, and never rotates), **X− / X+ become rotate** (a
32nd of a turn per press), and the fit-width slot becomes the **node label
direction** flip — labels riding their spokes or standing upright — while
vertical expansion greys out. **Fit** centres and scales the fan; **Esc**
also resets rotation and label direction. **Each radial layout greys out the
display type it cannot show.** Circular always aligns — its external labels are
pulled out to a shared ring, with dashed connectors to match, whichever type is
chosen — so the circular phylogram is the aligned one, and the greyed button
there is the *unaligned* phylogram. Unrooted is the other way round: it has no
common edge to align to, so the aligned type is the one greyed. The button shown
as chosen describes the picture, and choosing the phylogram in circular leaves
your aligned-or-not preference for the other layouts untouched. Auto-hide Labels
stays live in every layout.

### The control-panel cheat sheet

The card button in the panel header opens **Control panel**: one row for every
control the panel is currently showing, in the order it shows them, each with
the control's own glyph or name and the sentence that explains it — the layout
and display-type buttons included, drawn with the very glyph they carry in the
panel. The About box has a row for it too, and one for
[Diagnostics](#diagnostics).

The display types say what they do and when they are greyed, whether or not
they are greyed in the view you are looking at: *"phylogram: branch lengths
drawn to scale, so the tips end ragged. Greyed in the circular layout, which
always carries its labels to the outer ring, so there the aligned phylogram is
the one drawn."*

It is **modeless** and sits beside the panel, so a row can be read while the
control it names is used. It describes what is on the screen: fold a section
and its controls leave the sheet, open a tree that offers no alignment and the
alignment controls are not listed. Nothing on it is written twice — a row's
words are the tooltip the control already carries, so a control added later
needs no edit here, only a tooltip. And no row shows a live value, so a sheet
that is saved or printed does not go wrong for every reader but the one who
made it.

For whoever writes documentation, `docs/control-panel/` holds the same sheet
as reStructuredText, taken from the running viewer over the demo trees, which
together show every control there is, with the panel's icons beside it as SVG
and PNG files: `control-panel.rst` has one row per wording and says which
demos show it, `archaeopteryx.rst` is a user-facing page with one row per
control and no demo mentioned. In both, the Download section ends with the
formats of the Download… menu, each with the sentence the menu shows for it,
and both end with the keyboard shortcuts, read from the viewer's own list,
and the node menu, its entries read off the menu as it opens on the demo
trees (the words of that table are the generator's: the entries carry no
tooltip). `node test/make_control_reference.js` regenerates both.

### Filling the browser window

A host page often gives the viewer only a part of its window. Where it does,
the panel header carries one more button, two arrows pointing apart: **Fill
the browser window**. It puts the viewer over the whole window, on top of the
page around it; the same button, its arrows now pointing together (**Back to
the page**), puts it back, and so does Esc, which then resets nothing. It is the same viewer both ways, not a copy: the
tree, the selection and every setting stay as they are, and the tree is
fitted to the room it now has (a zoom made for the one room says nothing
about the other). On a page the viewer already fills
there is no such button, and a host that does not want it leaves it out with
`enableFillWindow: false`. To try it, there is a demo page with the viewer in one
pane of a host's layout:
[cmzmasek.github.io/archaeopteryx-js/embedded.html](https://cmzmasek.github.io/archaeopteryx-js/embedded.html).

Nothing is asked of the host page. For as long as it lasts, the container is
`position: fixed` over the viewport (stated `!important`, inline) and every
element around it that has a `z-index` of its own, or is fixed or sticky, is
raised with it, since such an element would otherwise hold the viewer under the
page's header or its splitter bars. Each of those properties is put back as
it was (what the page's own scripts wrote on the same elements meanwhile is
left alone), also by `viewer.destroy()`, by a launch into another container,
and by itself when the page hides or removes the viewer's container without
a word. One thing it cannot get past: an element around the container with a
`transform`, a `filter` or the like, for which "fixed" means fixed to that
element. Then the viewer stays where it is, the button is greyed and says
so, and [Diagnostics](#diagnostics) has a note with the reason (so does the
console). A small thing of the page's that stays on top in a corner, a chat
button for one, is left there and is no reason to refuse.


## Rooting

The tool row's re-root button asks how: **MAD re-root (Tria et al., 2017)**
or **Midpoint re-root** (hover over the MAD entry for the full citation). A
node's menu offers **Reroot** on the branch above that node. None of them is
offered for a tree whose phyloXML says `rerootable="false"`, nor for a time
tree, one whose internal nodes are mostly dated (BEAST node heights,
Nextstrain dates, phyloXML `<date>`s): a new root would contradict the dates.
For such a tree the re-root button and the node menu's Reroot are greyed,
their tooltip saying why, and a shared view's root is ignored.

**Best clock root** is a third way, offered on a tree whose [clock
plot](#clock-plot) is the root-to-tip kind — the tips are dated and the
branch lengths are divergence. It puts the root where that plot's own
least-squares line fits the tips best: the least residual sum of squares, the
criterion TempEst calls "residual mean squared". The line itself does not
change; only the root moves. Three rules go with it:

- **Only a root the line rises at counts.** Divergence falling with time is
  no clock, so a branch whose best point falls is passed over, and where
  every branch's best point falls the viewer says so and changes nothing.
  This matters: the residual sum of squares alone is smallest where every tip
  is the same distance from the root, and that root has a rate of zero and no
  clock at all. Measured on 193 random dated trees, what the rule passes over
  is that flat-line root every time (R² 0.000, a rate one to two hundred
  times slower than the root chosen). One consequence is stated rather than
  hidden: the root offered can have a larger residual sum than the root the
  tree already has, so the present root is measured too and keeps its place
  when it wins.
- **Where the tree is at that root already it says so** and re-roots nothing,
  so asking twice is harmless.
- **A negative branch length, or a single branch above the first split,
  refuses the search**, with the reason: the root would not end up where the
  drawing puts it. The tree and its plot are left as they are.

R² is deliberately not the criterion: it cannot tell a rising line from a
falling one, and on this repo's dated trees it picks a different root on
eleven of twelve and a falling one on three. Every branch is solved exactly —
a tip's divergence is a straight line in where the root sits on a branch, so
the sum of squares is a quadratic — in time proportional to the number of
tips. A tie is settled by the side of the tree the branch cuts off (its tip
count, then its first and last tip name), never by the order the nodes happen
to be in, so the answer does not depend on how the tree is rooted now. A
shared view remembers the choice and runs the search again when it is opened.
The search is agreed with the desktop Archaeopteryx, which offers it in its
Tools menu, greyed with the reason where it does not apply, where this viewer
leaves the entry out.

A re-root can take the meaning away from data on internal nodes: a node's
name, taxonomy, sequence, events, distribution, date, references or node
properties describe its clade, and a new root changes the clade of every
node between the old root and the new one. So before re-rooting (from the
button's menu or the node menu), the change is worked out on a copy of the
tree, and when it would change the clade of any internal node carrying data,
a warning says how many (“This tree has data on 15 internal nodes.
Re-rooting changes the clade of 3 of them, so their data may no longer
describe them.”) with **Re-root** and **Cancel**. Branch lengths, support and
MAD values, branch colours and `style:` properties do not count: they belong
to the branch, or to the look.

A tree its file declares unrooted (phyloXML `rooted="false"`, Nexus `[&U]`),
shown in the unrooted layout, has no root to measure from. There the hover
card and Display Node Data show an internal node's **Tips around** — the tips
on each of its sides, smallest first, such as `2 · 3 · 5` — instead of
distance to parent, depth and tips below; a tip shows its **Branch length**
and no depth; and the Depth from Root, Distance from Root and Clade Size
search fields are not offered. The same tree in the rectangular or circular
layout keeps all of them, since those layouts draw a root.

**MAD rooting** (minimal ancestor deviation) roots the tree without assuming
a clock. The common ancestor of two tips ought to lie halfway between them,
so every branch and position is scored by how far the tip pairs' ancestors
fall from that halfway point, and the root goes where that deviation is
smallest [1]. It has been compared with other rooting methods on prokaryotic
gene families [2]. It needs branch lengths and at least three tips, and is
offered only then. Tip pairs closer than 1/100,000 of the tree's diameter
(identical sequences, or FastTree's 5 × 10⁻⁹ stand-in for a zero branch) are
left out of the deviation sums: their deviation measures noise, and summing
it would swamp the precision of all the others. The algorithm is the desktop
Archaeopteryx's, and gives the same roots; it runs in O(n²) time and O(n) memory (the 13,246-tip H5N1
demo tree roots in 0.4 s, measured in Node).

Every internal branch then carries its **MAD value**: the root-mean-square
deviation the tree would have with the root on that branch. Lower is better,
and the root's branch has the smallest. The **MAD Values** checkbox (Display
Data → Labels, present while the tree carries them) writes them on the
branches, ahead of any support value, as `MAD/support`: `0.02/95`. They are
not support, so the Confidence labels, Support Dots and the Confidence search
field leave them out. Midpoint or manual re-rooting removes them, since they
describe the MAD rooting only. A shared view remembers a MAD root. A phyloXML
download keeps them as `<confidence type="MAD">`, as the desktop writes them;
a Newick or Nexus download never puts one where a support value goes.

A tip is written under its **name**; where it has none, under its taxonomy
(code, then scientific, then common name), then its sequence's name, symbol or
gene name, then its sequence **accession**, and only if it has none of those
under a `node<N>` placeholder numbering it by position among the tips. Each
step is tried in turn, so a taxonomy element that is present but empty does
not stop the search. An unlabeled *internal* node stays unlabeled — a
placeholder there would invent a name for an ancestor. Newick and Nexus use
the one chain, so a tree saved in both formats names its tips identically, and
it is the desktop Archaeopteryx's chain, compared byte for byte.

Newick and Nexus have **one** support slot per branch and no place to name
what kind of support it is, so a branch carrying several confidences is
written with the first that is not a MAD value, exactly as the desktop writes
it, and a `bootstrap` read back from such a file is typed `unknown`. phyloXML
keeps every one of them, typed. Everything else survives a trip through
either format unchanged — names, branch lengths (including zero-length and
negative branches) and aligned sequences — in both directions, which the test
suite pins as two standing round trips.

1. Tria, F.D.K., Landan, G., Dagan, T. (2017). Phylogenetic rooting using
   minimal ancestor deviation. *Nature Ecology & Evolution*, 1, 0193.
   <https://www.nature.com/articles/s41559-017-0193>
2. Wade, T., Rangel, L.T., Kundu, S., Fournier, G.P., Bansal, M.S. (2020).
   Assessing the accuracy of phylogenetic rooting methods on prokaryotic
   gene families. *PLOS ONE*, 15(5), e0232950.
   <https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0232950>

## Representative tips

A large tree often holds many near-identical tips. The tool row's
**representative tips** button thins them out the way the desktop
Archaeopteryx's Tools → Select Representative Tips does: the tips are grouped
into the largest clades whose tips are all close to each other, and one tip of
each group is kept. Distance is patristic, the sum of the branch lengths on
the path between two tips; in a tree without branch lengths it counts edges.

The dialog takes either a **distance cutoff**, and no two tips of a group are
then farther apart than it, or a **target number** of representatives, for
which the cutoff giving the nearest count the tree allows is used (a tie keeps
more tips; the count reached is reported). A distance cutoff needs branch
lengths. The tip kept is the group's **most central** one (the medoid, with
the smallest summed distance to its group-mates) or its **most divergent** one
(the longest terminal branch). Tips that are selected or found by a search can
be kept whatever their group: they stand in for their group's representative,
so more tips than the target may stay.

The tips kept show as search A's hits, with its colour, hit count and
step-through, and a summary offers **Create tree**: a tree of only those tips,
added to the tree picker and opened drawn as the tree was — the same layout
and display type (phylogram, aligned or cladogram). It is named after the
tree and the count, as in
`mammals_233reps`, and its description says how it was made. An internal node
left with one child is replaced by that child, whose branch gains the node's
length; the new root keeps the original root's own branch length. The original
tree is not changed.

The grouping and the tips kept are the desktop's: they match its own results
on 129 generated trees in 5,666 settings (`test/fixtures/rep-contract.tsv`,
made by running the desktop's code).

## Metadata tables

A tree file rarely carries everything known about its tips. A **metadata
table** beside it does: TSV or CSV, a header row, the first column naming the
tip and every other column a piece of data. On the [open page](https://cmzmasek.github.io/archaeopteryx-js/open.html)
drop, choose or paste the table before or after the tree — a table pasted
first waits for the tree; one added while a tree is showing joins it and the
view relaunches — and the toolbar says how many columns joined how many tips,
with the rows that matched no tip and the tips without a row a hover away.

Each column becomes a node property (`meta:` plus the header, so "Collection
Date" comes back as `Collection Date` in every menu; a header that already
reads as `namespace:name` is kept as it is). From there nothing is special:
the columns are offered for **Color-by** and **Shape** by the same rules as
any property, with the same legends; they are **search** fields, typed
numeric when every filled cell is a number; the numeric ones become **heat
map** columns; they appear in the **node data**; and they are written into a
phyloXML export, so a saved tree keeps them.
Tip names are matched exactly, then case-insensitively; empty cells add
nothing; a column the tree already carries under the same ref is replaced by
the table's values. Quoted cells, `#` comment lines and Windows line ends are
fine.

The node menu's **Download Ext. Node Data** writes the other direction: the
tips under a node as a tab-separated table, header first, with the desktop
Archaeopteryx's column names (`name`, `taxonomy_scientific_name`, …,
`branch_length`, then one column per property ref). A column no tip fills
is left out, and a `node_id` column comes first when tip names are blank or
repeated. Such a file opens again as a metadata table.

Embedders do the same in two lines, before `launch()`:

```js
const tree = archaeopteryx.parseTree(name, treeText);
const report = forester.joinMetadataTable(tree, tableText);  // {columns, tips, matchedTips, unmatchedTips, unmatchedRows, properties}
archaeopteryx.launch('#tree', tree, config);
```

## Searching

Two search boxes (A and B), each with its own **field** menu (built from what
the tree actually carries — names, taxonomy and sequence fields, every custom
property, branch lengths, confidences, structural values) and **match mode**
(contains / starts with / ends with / whole word / regex for text;
`= != < <= > >= range` for numbers). Inside one box, `,` means OR and `+` means AND (plain-text
modes only); **Combine A & B** intersects or unites the two. **Match case**
and **Inverse** apply to both.

Hits are hard to miss: their labels take the search colour **in bold**, a
translucent **pulsing halo** breathes behind each hit, and everything that is
*not* a hit fades — the desktop's "dim non-matches", engaged only while at
least one hit is on screen, so a fruitless search never washes the tree out.
A collapsed clade holding a hit counts as on screen: it stays bright, its
wedge outlined in the search colour and its label counting the hits, and
the rest fades even when every hit is inside collapsed clades. The **overview** miniature marks every hit as a dot in the same
colour, and a **◀ k / N ▶** navigator appears under the search boxes: each
press centres the previous / next hit in the viewport, wrapping around. A collapsed clade holding hits is one dot and one stop.

## Keyboard

The same actions on every platform; only the modifier differs: **⌘** on
macOS, **Ctrl** on Windows and Linux. **⌘/** (Ctrl+/) shows this list in
the viewer, drawn for the platform you are on; the About box links to it
too.

| macOS | Windows / Linux | Does |
|---|---|---|
| ⌘0 | Ctrl+0 | Fit the tree to the window |
| ⌘+ / ⌘− | Ctrl++ / Ctrl+− | Zoom in / out |
| ⌘⇧↑ / ⌘⇧↓ | Ctrl+Shift+↑ / ↓ | Zoom in / out vertically |
| ⌘⇧→ / ⌘⇧← | Ctrl+Shift+→ / ← | Zoom in / out horizontally (circular: rotate) |
| ⌘⇧E | Ctrl+Shift+E | Expand vertically until the labels fit |
| ⌘⇧L | Ctrl+Shift+L | Next layout: rectangular, circular, unrooted |
| ⌘⇧D | Ctrl+Shift+D | Next display type: phylogram, aligned, cladogram |
| ⌘⇧X | Ctrl+Shift+X | Time \| Div, where the tree offers it; the Scale Axis on / off otherwise |
| ⌘⇧O | Ctrl+Shift+O | Ladderize |
| ⌘⇧U | Ctrl+Shift+U | Uncollapse every clade |
| ⌘F | Ctrl+F | Go to the search box |
| ⌘G / ⌘⇧G | Ctrl+G / Ctrl+Shift+G | Next / previous search hit |
| ⌘⇧< / ⌘⇧> | Ctrl+Shift+< / > | Previous / next tree of a multi-tree file |
| ⌘I | Ctrl+I | Tree properties and statistics |
| ⌘/ | Ctrl+/ | The shortcut list |
| Esc or Home | Esc or Home | Back to the whole tree, the launch view. While the viewer [fills the window](#filling-the-browser-window), Esc goes back to the page instead and resets nothing |
| O | O | Move the overview to the next corner |
| Page Up / Page Down | PageUp / PageDown | Larger / smaller font |

Mouse wheel, also the same everywhere: plain zooms both axes, **Shift**
vertical only, **Shift+Alt** (macOS: Shift+Option) horizontal only,
**Ctrl+Shift** the font size. Inside a text box only the combos that cannot
interfere with typing fire (fit, zoom, search, the list); the plain keys
never do. The letters follow the desktop Archaeopteryx where it has the
action (its Alt+O, Alt+U, Alt+E and ⌘0, ⌘G). There is no key for
re-rooting, by decision. On Linux, Ctrl+Shift+U inside a text field is the
desktop's Unicode entry: it stays with the text field there, as it should.

## Sharing a view

A view is what you made of a tree with the panel: the layout and display
type, which labels show, the colour and shape fields, both searches, the
clade you switched to, the clades you collapsed, the font, node and branch
sizes, the rotation, whether the branches show time or divergence, the
tracks — which track is shown, the heat map's column order (including one
you arranged by hand) and whether the alignment is summarised as a logo —
and the clades by rank: the rank, and whether the subtrees are coloured and
the clades marked. On
the demo pages it rides in the URL's
`#` hash and follows every change, so the address bar is always a link to
what is on screen: copy it (**Copy link to this view** in the toolbar) and
the recipient opens the same tree in the same view. Opening your own file
keeps the view in the hash too, so the same file reopened at that address
comes back as you left it. Zoom, pan, the legend's position and the node
selection are not part of a view; a shared view opens fitted.

In a file holding **several trees** each tree keeps its own view, so moving
between them with the picker brings each tree back as you had it (see
**Reading trees** below). The hash holds the view of the tree on screen, so
a link opens that tree the way it looks; the other trees' views last as long
as the page does.

Embedders get the same four pieces: the handle's `getViewState()` and
`applyViewState(state)`, the config's `view` (open straight into one) and
`onViewChange(state, encoded)` (called when it changes), and
`archaeopteryx.encodeViewState()` / `decodeViewState()` for the hash form
(every key the state can hold survives the hash — a test reads `getViewState`
and fails on any key the codec does not know),
which reads like
`layout=circular&colorBy=tax:common_name&show=name,external&font=9&collapsed=12,44&a=HUMAN&af=Any+Text&am=contains`.
Nodes are named by their launch-time preorder index, so a view belongs to
the tree it was made on; a key a view leaves out keeps its current value,
and anything that does not fit the tree is skipped.

## Protein domain architectures

A tree whose tips carry `<domain_architecture>` elements (a protein's length
and its domains, each with a position and, usually, an E-value) draws them as **domain
tracks** beside the tips: a thin grey backbone, `L` residues long, with a
rounded box per domain, placed at its residues on one scale shared by the
whole tree so lengths compare across tips, coloured by domain name from the
Tableau palette, with the name written on the box when it fits. The tracks
appear from the start whenever a tree carries them; the **Domain
Architectures** checkbox under Display Data toggles them, and their own
section holds the controls:

* **Track width** `−` / `+` — the longest architecture's track starts at a
  quarter of the window and scales by 0.8 / 1.2 per press (hold to repeat).
* **E-value ≤** `−` `10⁻³` `+` — only domains at or under the threshold are
  drawn; each press moves it by a factor of ten, from `10⁻²⁰` to `10³`. The
  colours are dealt again to the names that remain, in sorted order.
* **Labels** — `On domains` (the default), `Legend` (a card, at home in the
  bottom-right corner, draggable, double-click to send it back: one row per
  drawn name with its box count, in the order the names first appear down
  the tree), or `None`.
* **Glow** — a soft glow in each domain's own colour around its box.

**Hovering a domain** reads it out: the domain's name, its E-value where it
has one (small ones keep their exponent, 7.20e-117), the residues it spans with its own length and the protein's,
the tree tip it belongs to, and its accession where the file carries one.
**Clicking the box** looks the domain up: straight to the Pfam entry when
there is an accession, and an InterPro search by name when there is not —
phyloXML's domain `id` is optional, and a file with names alone (our own
`apaf.xml` among them) cannot address an entry, since InterPro resolves
accessions and not Pfam identifiers. Only the domain boxes take the mouse, so
the tree behind the track stays clickable.

In the circular and unrooted layouts the tracks ride each named tip's spoke
outward and carry no names of their own (the legend still works); they need
radial labels, which switching layouts turns on. An architecture goes with
its name: where the crowding rule has taken a tip's name away, its track is
left out too, since a track with no name beside it can only be identified by
which spoke it sits on. Switching the name fields off is not the same thing —
nothing is hidden by the rule then, and every track is still drawn. A malformed domain — a missing or
impossible position — is skipped and counted in a console warning, never
fatal. The E-value is optional: a domain without one (the attribute missing,
or the desktop's own `-1.0` for none) is drawn whatever the threshold, and
its readout names no E-value. The tracks ride into the SVG, PDF and PNG exports.
This is the desktop's domain display, drawn to the same numbers
(`test/domain_test.js` holds them).

## Genome regions

A tree whose tips are genomes can carry (part of) each genome: its genes as
`<sequence>` elements, one per gene, each with a `<location>` on a contig and
its family in an `<annotation ref="…">`, plus one `<sequence type="dna">`
record per contig. The viewer draws them as a **gene track** beside the
tips: a thin backbone per genome with an **arrow per gene**, pointing by
strand, coloured by family, on one scale shared by the whole tree so
distances compare across genomes. The rows are **anchored**: the anchor
family's gene sits at the same place in every row, pointing right, and the
neighbours follow — a genome carrying it on the other strand is mirrored —
so gene order, inversions, insertions and deletions read down the tree, as
in BV-BRC's Compare Region Viewer. A family met in one genome only is grey,
a gene with no family lighter grey, so conserved order stands out. A bar at
the end of a backbone marks a contig end; the track's own scale bar under
the rows reads in kb. The track appears from the start whenever a tree
carries regions; the **Genes** checkbox under Display Data toggles it, and
the **Genome regions** section holds the controls:

* **Track width** `−` / `+` — the widest row starts at a quarter of the
  window and scales by 0.8 / 1.2 per press (hold to repeat).
* **Anchor** — `Auto` (the family single-copy in the most genomes, at least
  half of them; the choice is named), any family that can anchor two
  genomes or more, or `None`, which left-aligns the rows.
* **Family** — which annotation namespace colours the genes and anchors the
  rows, offered when the genes carry more than one (a BV-BRC export carries
  both PGfams and PLfams).
* **Labels** — `On genes` (the symbol, when it fits), `Legend` (a card of
  the families with their commonest product and genome counts, draggable,
  double-click to send it home), or `None`.

**Hovering an arrow** reads the gene out: symbol, product, family, location,
length, the genome it belongs to and its accession; **clicking** opens its
BV-BRC feature page for a BV-BRC feature id (`fig|…`), NCBI's protein page
for a GenBank / RefSeq one, or the UniProt entry for a UniProt one. In the circular and unrooted layouts the arrows
ride each named tip's spoke, as the domain tracks do, and both tracks can
show at once, the genes past the domains. Whole genomes are for viruses; a
bacterial genome is shown as a window of a few dozen genes around a gene of
interest, chosen by whoever writes the file. The tree is labelled by node
name: a genome's sequences describe the region beside the tip, not the tip.

The file needs nothing phyloXML has not got — `<location>` is the schema's
"location of a sequence on a genome/chromosome", an annotation's `ref` its
reference to an external database:

```xml
<clade>
  <name>Brucella melitensis bv. 1 str. 16M</name>
  <sequence type="dna">                      <!-- the contig record, FIRST -->
    <accession source="RefSeq">NC_003317.1</accession>
    <name>chromosome I</name>
    <location>NC_003317.1:1-2117144</location>
  </sequence>
  <sequence type="protein">                  <!-- one per gene; the genes in any order -->
    <symbol>dnaK</symbol>
    <accession source="BV-BRC">fig|224914.11.peg.1021</accession>
    <name>Chaperone protein DnaK</name>
    <location>NC_003317.1:1055720-1057636(-)</location>
    <annotation ref="pgfam:PGF_00019355"></annotation>
  </sequence>
</clade>
```

Inside a `<sequence>` the elements come in the order phyloXML's schema gives
them (`symbol`, `accession`, `name`, `gene_name`, `location`, `mol_seq`, `uri`,
`annotation`, `cross_references`, `domain_architecture`). A file with them in
another order is refused, here (phyloxml 1.1.9; through 3.28.0 any order was
read) as in the desktop Archaeopteryx, with an error that names the two
elements and the line. Only the order is judged. A location is `contig:start-end(+)`, 1-based and inclusive, split on its
last colon; a located sequence **with** a strand is a gene, one **without**
is the contig's record, whose span says where the contig ends. The record
comes first because a tip's first sequence is "the" sequence to every other
reader. A tip's genes on a second contig are not drawn (one contig per
genome: the one with the most genes) and a location not in the grammar is
skipped; both are counted in a console warning. The demo is synthetic
([Genome regions](https://cmzmasek.github.io/archaeopteryx-js/demo.html?tree=genome_regions),
twelve genomes with one row per rule: an inversion, a deletion, two
insertions, a mirrored genome, a contig end, two contigs, overlapping genes,
a doubled anchor); `test/gene_test.js` pins its numbers.

## Sequence alignments

A tree whose tips carry `<mol_seq is_aligned="true">` shows the alignment as
a residue track beside the tree (rectangular layout only — an alignment is
inherently horizontal). Amino acids use a physico-chemical colour scheme,
nucleotides one colour per base — decided from the residues themselves — with
gaps drawn as faint dashes that join into lines, so indel blocks read at a
glance.

A long alignment shows a scrollable **window** (at most ~60% of the display):
drag the slider at the window bottom, or roll the mouse wheel over the track;
the tree itself never moves. Under the rows sit a **conservation** bar per
column with the consensus residue beneath it (scored over the tips of the
tree or subtree shown, collapsed clades' tips included; the caption says how
many, e.g. `n = 16, 4 in collapsed clades`, and on a band too narrow for that
leaves out the collapsed part first, then the count), and a 1-based **column ruler**. **Hover any residue** for its
alignment column, its position within that sequence's own ungapped residues,
its full name, class, and Kyte-Doolittle hydropathy. The **Alignment**
checkbox under Display Data toggles the whole track.
To find a motif, pick **Molecular Sequence** in a search box: it matches the
residues as written, gap characters included, as the desktop does.

**Sequence Logo** (the checkbox under **Alignment**) replaces the conservation
bar with a **logo**: a stack of letters per column, as tall as that column's
information content in bits and shared out by residue frequency, most frequent
on top — the display the MEME Suite and WebLogo draw. A conserved column is one
tall letter, a variable one a short pile, and the caption gives the scale
(0 to 2 bits for nucleotides, 0 to 4.3 for amino acids).

It summarises **the tips of the tree or subtree shown**, so entering a clade
gives that clade's motif rather than the file's, and the caption names how many
tips that is (`n = 12`); collapsing a clade changes nothing in it, and the
caption then adds how many are collapsed (`n = 16, 4 in collapsed clades`). Two consequences worth knowing: gaps are not a letter —
frequencies are taken over the residues present, and the stack is then scaled
by the column's occupancy, so a column held up by two sequences out of fifty
draws short rather than perfectly conserved and an all-gap column draws
nothing; and there is **no small-sample
correction**, because entering a three-tip clade is a normal thing to do and
Schneider's correction would subtract more than the maximum and leave the
column blank. Read `n` and judge.

Alignments arrive with the tree: as phyloXML `<mol_seq is_aligned="true">`
elements, or in a **Nexus** file whose characters matrix accompanies its tree.
The **Nexus** entry in the Download menu writes the current tree *and* its
alignment back into one Nexus file (Taxa, Characters and Trees blocks), in the
same bytes the desktop Archaeopteryx writes: a row per taxon rather than per
sequence, so a tip carrying no sequence gets a row of the missing symbol `?`
and the matrix still covers every taxon the file declares. Reading it back,
such a row is absence of data and not a sequence of question marks. Residues
from a Nexus matrix are normalised as the desktop normalises them — raised to
upper case, `.` read as a gap, and anything outside the declared alphabet read
as the unspecified residue, `X` for protein and `N` for nucleotides, so the
missing symbol `?` arrives as `X` or `N`. A phyloXML `<mol_seq>` is kept
exactly as written, by both programs. Sequences
of *unequal* length are not an alignment and cannot form a character matrix,
so they are not written at all — the file says so in a bracketed comment
rather than padding them into an alignment that does not exist, and the
Nexus entry of the Download menu says so before you choose it.

## Heat maps

A tree whose tips carry numeric fields shows them as a **heat map** beside the
tree: one row per tip, one column per field, each cell coloured by its value
(the columns stand on the tips' common edge; in the **circular** layout that
edge is a ring, so each column becomes a concentric ring past the labels — the
unrooted layout has no such edge, and so no heat map). Turn
it on with the **Heat Map** checkbox under
Display Data; it is offered whenever the tree has two or more numeric per-tip
fields.

Every column is painted on **one shared scale**, so a colour means the same
number wherever it appears — that is what makes a block of related columns
readable as a block, and it is the point of a heat map rather than a row of
independent stripes. In a **subtree view** the heat map is the subtree's:
only the columns its tips carry, on a scale over its own values, ordered and
clustered over its tips — so a colour means the same number within a view,
not across views, and a subtree's few values are not squeezed into one end
of the whole tree's scale. A collapsed subtree changes neither. The columns that
appear are the numeric fields the **Color by** menu offers, so the two agree
about what the tree holds — plus a field with **one value on every tip**, which
has nothing to colour by but is a column all the same (a single-copy core gene
is a column of 1s); by default their left-to-right order follows
the order the file lists them in, which keeps a producer's grouping (core genes,
then resistance, then prophages) intact even where some tips are missing a
field — see **Order columns** below for the alternatives.

Where a cell is at least 5 px on screen, each cell is drawn on its own with a
**thin border in its own hue, darker** — a block of equal values still reads
as a block, and each cell can be counted. The border stays 0.75 px at any
zoom. Smaller cells, or a matrix of more than 60,000 cells, are drawn as merged
runs of equal colour instead, and zooming across that threshold switches
between the two.

A cell **nobody filled in** is drawn as an outlined empty box, never as the
scale's low end: on a presence/absence matrix, reading a missing field as zero
states the opposite of what the file says. The key beside the scale names it.

**A file can open straight into its matrix.** The desktop Archaeopteryx
stores its figure setting as one property of the phylogeny, directly under
`<phylogeny>`:

```xml
<property ref="aptx:figure" datatype="xsd:string" applies_to="phylogeny">v1;columns=pgfam:PGF_00019355\sMATRIX\sCIRCLE\sfalse\ppgfam:PGF_00019313\sMATRIX\sCIRCLE\sfalse</property>
```

When it names two or more `MATRIX` columns the tree has, the tree opens with the
heat map on, showing **only those columns, in that order** (the order is then
`manual`, and **Order columns** can still change it). Other column types are
the desktop's and are not drawn here. Only a property directly under
`<phylogeny>` counts: an `aptx:figure` on a clade — where desktops
0.11.117 to 0.11.172 wrote it — is ignored and left out of what is saved; the phylogeny's
own is saved back unchanged. An explicit `showHeatmap`, `heatmapColumnOrder`
or `heatmapManualOrder` in the config wins over the file.

**The figure's Color-by is honoured too.** Its `colorby=` names the field the
desktop coloured by, as that field's ref (`vipr:Genus`; a built-in slot such
as `tax:code`), and the tree opens coloured by it when it offers that field;
a field it does not offer warns and yields to the automatic choice (the
desktop takes any ref unchecked). An empty `colorby=`, saved while Color by
was off, opens the tree uncoloured, and it stays so; a figure without the
key leaves the choice to the viewer. An `initialVisualization` in the config
wins over the file.

**The figure's switches are honoured too.** Since its 0.11.199 the desktop
opens a tree as its figure says rather than as its load-time guesses would
have it, and so does this viewer, for every switch it has a control for:
`displaytype=` (`CLADOGRAM`, `ALIGNED_PHYLOGRAM` or `UNALIGNED_PHYLOGRAM`; a
tree without branch lengths still opens as a cladogram, and the unrooted
layout cannot align), `layout=` (`RECTANGULAR`, `CIRCULAR` or `UNROOTED`;
the desktop's other rectangular-family layouts open rectangular),
`labeldirection=` (`HORIZONTAL` or `RADIAL`, the radial layouts' label
direction), and the display switches `show.WRITE_CONFIDENCE_VALUES` (Confidence),
`show.WRITE_EVENTS` (Node Events), `show.USE_STYLE` (Visual Styles),
`show.SHOW_DOMAIN_ARCHITECTURES` (Domains), `show.SHOW_MSA` (Alignment), `show.SHOW_GENES` (Genes),
`show.DISPLAY_EXTERNAL_DATA` and `show.DISPLAY_INTERNAL_DATA` (Ext. and
Int. Labels), besides `show.SHOW_PROPERTIES` and `show.SHOW_NODE_NAMES` (see
[Metadata in the label](#metadata-in-the-label)). A `show.` key with any
value names its switch: `true` (case aside) is on, anything else off, as the
desktop reads it. `show.WIDTH_BRANCHES` is not asked: a file's branch widths
are always drawn here. A `layout`, `showMsa`, `showDomainArchitectures` or
`showGenes` in the config wins over the file. The gene track's own keys are
read as well, in this viewer's config words: `geneanchor=` (`auto`, `none`
or a family ref), `genefamily=` (`auto` or a namespace) and `genelabels=`
(`none`, `genes` or `legend`; another word is not read); `geneAnchor`,
`geneFamily` and `geneLabels` in the config win over them, and a namespace
or a family the tree's genes do not carry is noted in the diagnostics and
yields to the automatic choice. In a file of several trees, a tree's own
figure also wins over the layout, display type and label direction carried
from the tree shown before it.

**Hover any cell** for its tip, the column and its value — or `not assessed` —
and the scale it was coloured against. The column names stand under the matrix,
turned; a matrix with more columns than will fit shows a window and says so
(`Columns 1–240 of 400`), which the mouse wheel over the matrix scrolls.

**Order columns** (in the Heat Map section of the panel) decides where the
columns go. The two **clustered** orders put columns that behave alike side by
side and draw the clustering itself as a **dendrogram above the matrix** — a
clustergram — and one of them is what a heat map opens on, because reading block
structure is what a matrix beside a tree is for. *As in the input* is there when
you want the producer's own grouping back — and, because phyloXML gives every
node its own property list, its tooltip says whether that really is the input's
order or only the order most tips agree on. Both clustered orders are
complete-linkage hierarchical clustering, written to give the same answer as
R's `hclust(dist(t(m)), method = "complete")`; they differ in what "alike" means:

* **Clustered (co-occurrence)** uses Euclidean distance, the default of R's
  `pheatmap`, `heatmap.2` and `ComplexHeatmap`.
* **Clustered (ignoring shared absence)** uses the **Bray–Curtis** dissimilarity
  (R `vegan`'s `vegdist` default). Euclidean distance has the *double-zero
  problem*: two genes both **absent** from the same strains are counted as
  agreeing there, so on a sparse pan-genome the rare genes cluster together
  merely for being rare. Bray–Curtis drops a tip where both columns are 0
  instead of scoring it as agreement. On 0/1 data it is exactly the
  Sørensen–Dice dissimilarity.

Which of the two a tree opens on is decided by its values: **Bray–Curtis where
the matrix has zeros to ignore and nothing negative, Euclidean otherwise**. A
zero is precisely the precondition for a double zero to exist, and Bray–Curtis is
meant for values 0 or more — on a matrix of years or coordinates it reads
magnitude instead of pattern, and negative values leave some pairs with no
distance at all. Set `heatmapColumnOrder` to override; an explicit choice is
never re-derived.

*Alphabetical* and *Frequency* (highest mean value first, over the tips that
have a value) are there too, and **Reorder columns…** opens a list you can drag
(or move with the arrow keys) into any order you like. Doing so sets **Manual**,
and nothing re-sorts a manual order — a sorting mode that quietly undid your
arrangement would make the arrangement pointless. *Automatic* in that dialog
hands the order back to the data. A manual order rides in a shared view, so a
link reproduces the figure exactly; a column it does not name — one added by an
edit, or a table joined since — follows the ones it does. Arranged while a
subtree is on view, the order covers that subtree's columns; the others keep
their places in the whole tree's order.

Whatever the mode, a blank is never read as 0, and
the dendrogram is drawn only when it describes the columns actually on screen —
never over a scrolled window, never over an order that did not come from a
clustering, and never over the rings, where it would have to bend.

Sørensen, T. (1948) *Biol. Skr.* 5, 1–34 · Bray, J.R., Curtis, J.T. (1957)
*Ecol. Monogr.* 27, 325–349 · Eisen, M.B. *et al.* (1998) *PNAS* 95, 14863–8.

Heat-map data arrives with the tree, as phyloXML `<property>` elements on the
tips (`<property ref="meta:recA" datatype="xsd:integer" applies_to="node">2
</property>`), or from a **metadata table** joined to it on the open page — a
table's numeric columns become heat-map columns like any others.

## Time trees

A **time tree** — one whose ancestors carry phyloXML `<date>` elements: at
least two, and more than half of the internal nodes, the root included (the
rule the desktop shares) — is drawn against time. Ages (`unit="mya"` and
friends) get the **geologic axis**: two rows of ICS intervals in their
official colours — Period over Epoch for most trees, coarser pairs for
Precambrian-deep ones — plus a "Ma before present" ruler. Years
(`unit="year"`) get a labelled **calendar axis**. A date without a
recognised unit draws no axis. Dates on the tips alone make no time tree:
a divergence tree in substitutions per site whose tips carry their
sampling dates keeps its scale bar, and those dates serve the [clock
plot](#clock-plot) and the Tree properties instead; nor do a couple of
calibration ages on a tree of otherwise undated ancestors. There is no
per-tree override — a tree whose branch lengths are years but whose
ancestors state no dates has no time axis here (the desktop offers one in
its Settings). The layout itself never changes: time is an overlay
calibrated by the dates, so it also works for a fossil-only tree, where the
axis stops at the youngest tip and labels that age (the ammonite demo ends
at the K-Pg, 66).

Nodes with a date **range** (`minimum`/`maximum` — minimum is the younger
bound) draw uncertainty bars: translucent blue **HPD age bars** on internal
nodes, and on tips whatever the axis says the range means — on geologic
time a fossil's observed range, sepia **FAD/LAD bars with end caps**; on
calendar time the uncertainty of a **sampling date**, drawn like an age bar,
slimmer, and only when it has a width. Node tooltips show the date. The
**Scale Axis** checkbox under Display Data toggles everything; the axis needs
a phylogram and the rectangular or circular layout. In **circular** the bars
run along each node's spoke — on through the centre where a range reaches
back past the root's own age — the ruler runs out from the root along the
gap between the last tip and the first, turning with the tree, and a
geologic axis lays its intervals down as coloured rings. **Scale Grid** (off
by default) adds faint lines, or rings, at the fine interval boundaries or
the calendar years.


### Time | Div

Where a tree can be laid out by **time** and by **divergence**, a
**Time | Div** switch appears beside the phylogram buttons (⌘⇧X). Two kinds
of tree state a divergence: an Auspice build, on its nodes (`div`), and a
BEAST clock-model tree, as a clock `rate` on every branch — its branch
lengths are time, and its divergence is each length times its rate, in
substitutions per site. A tree with neither has no second layout. A rate or
a recorded divergence is a plain decimal number (`0.01abc` is not one); a
negative divergence is a value, drawn at 0.

The switch is offered only when both layouts can state **every** branch —
every node dated, every branch with a length, and divergence on every node
or a rate on every branch — and each picture has some depth. A value the
file states counts, whether zero or negative; where one is missing the
switch is withheld rather than a branch drawn at a length the file never
gave. Whether the two pictures differ is not asked: a strict clock's
divergence is its time at another scale, and it is offered like any other.

Back in Time the tree has exactly the lengths it arrived with. A span that
runs backwards — a child dated before its parent, which real Nextstrain
builds state — keeps its sign, and is drawn at length 0 like any negative
branch length. The switch acts on the whole tree, also from a subtree view,
and a node deleted meanwhile leaves the branch that takes its place spanning
what both spanned, in either layout. The time axis is hidden while the
branches show divergence, and the Scale Axis measures distance instead. Each layout stamps the tree's `branch_length_unit`
(`subs/site`; for time the dates' unit, or `time`), so a tree saved while
Div is on screen says so and opens again showing divergence. All of this is
shared with the desktop.

### Clock plot

Beside the switch, a **Clock plot** button opens a panel that plots each
tip's **date** against its **divergence** from the root, with a straight
line through the tips — the root-to-tip plot of TempEst and TreeTime, and
Auspice's clock view. Under the plot:

- **Rate** — the slope of the line: substitutions per site per year (per
  unit of the tree's dates where they are not calendar years). Negative
  where the tips' divergence falls with time.
- **Root date, by the line** — the date at which the line comes down to the
  root's divergence — over **Root date, in the tree**, the one the tree
  states. How far apart they are is the point of showing both.
- **R²** and the number of **Tips** in the fit.

The line is ordinary least squares over the **tips only**: a tip's date is
an observation, an ancestor's was inferred (usually with a clock), and
counting it would have the estimate confirm itself. It is not forced through
the root. Tips share ancestry, so R² describes the fit and is no
significance test. On a BEAST clock-model tree the divergence *is* each
branch's time × its clock rate, so there the plot shows the model's rates,
not a measurement of its own (a strict clock is a perfect line), and the
panel says so.

The panel is **linked to the tree** and stays open while you work in it
(drag it by its title):

- a point wears its node's colour in the tree — the Color visualization,
  search hits, the selection;
- pointing at a point lights its node in the tree (the collapsed clade
  holding it, if it is hidden in one), and pointing at a node in the tree
  rings its point;
- **clicking** a point selects or deselects its node, and **dragging** a box
  selects the tips in it — the tree's own selection, so an outlier found on
  the plot is found in the tree. **Deselect all** clears it;
- tips with one date and one divergence — identical sequences sampled on one
  day — are drawn on one spot, and that dot answers for all of them: the
  readout says how many tips are there and names the first five, all of them
  light up in the tree, and a click selects them all (or deselects them all,
  where all were selected);
- in a subtree view the plot is the clade's, with the clade's own line.

**Regression line** shows and hides the line. **Internal nodes** adds the
ancestors' points, each at its own date and divergence; the panel opens
without them, since the line is the tips' and a deep root would crowd them
into a corner.

The button is offered on two kinds of tree, whenever the line can be drawn
(three tips or more, not all on one date; a tree sampled at one moment has
no slope to estimate):

- a tree that has **Time | Div**: every node is dated and has a divergence,
  so the ancestors can be shown too;
- a tree whose **branch lengths are its divergence and whose tips alone are
  dated** — the tree a root-to-tip plot is run on *before* dating, TempEst's
  case. A tip's divergence is the sum of the branch lengths from the root;
  the plot has tips only (**Internal nodes** is not offered, since no
  ancestor is dated); **Root date, in the tree** says `none`, since the tree
  states no root date, and **Rate** is in the tree's own branch length unit,
  where it states one. A tip's date is what the file states for it (a
  phyloXML `<date>`, a `num_date` annotation) or, failing that, the date in
  its **name**, as TempEst reads it: the rightmost date the label carries
  (`A/swine/Iowa/A02524571/2020|1A.3.3.3` is 2020; a year alone is taken as
  mid-year, 2020.5; a day/month-ambiguous `03/04/2020` is read day first),
  and the panel's note says how many names it read and how many were
  ambiguous. An ancestor is never dated by its name. Every tip must be
  dated, by the file or by its name, and every branch must have a length: a
  tree with a gap is not offered the plot, rather than plotted with tips
  missing.

# forester.js
forester.js is a general suite for dealing with phylogenetic trees.

## forester.js Example

This basic example shows how to parse a New Hampshire formatted String
into to a object representing a phylogenetic tree.
Followed by pre- and post-order traversal,
and writing back to a New Hampshire formatted String.

Change './forester' to 'forester' if you use this code outside of this package

```
var forester = require('./forester').forester;

var newHampshireFormattedString = "(((a:1,b:1,c:1)N:2,(d:1,e:1)M:4)O:4,f:1)R:1;";
var phylogeneticTree = forester.parseNewHampshire(newHampshireFormattedString);

console.log('Pre-order traversal:');
forester.preOrderTraversalAll(forester.getTreeRoot(phylogeneticTree), function (n) {
    console.log(n.name + ':' + n.branch_length);
});

console.log('Post-order traversal:');
forester.postOrderTraversalAll(forester.getTreeRoot(phylogeneticTree), function (n) {
    console.log(n.name + ':' + n.branch_length);
});

console.log('In New Hampshire format:');
var nh = forester.toNewHampshire(phylogeneticTree);
console.log(nh);
```

Expected output:

```
Pre-order traversal:
R:1
f:1
O:4
M:4
e:1
d:1
N:2
c:1
b:1
a:1
Post-order traversal:
a:1
b:1
c:1
N:2
d:1
e:1
M:4
O:4
f:1
R:1
In New Hampshire format:
(((a:1,b:1,c:1)N:2,(d:1,e:1)M:4)O:4,f:1)R:1;
```







# For Developers

This section describes the two configuration objects Archaeopteryx.js accepts.
It is generated against the current source; if something here disagrees with
the code, the code is right and this is a bug.

## The entry points

```js
// parse and launch in one step (what most callers want); fetch the file
// content yourself -- the library does no networking
const viewer = archaeopteryx.launchArchaeopteryx(container, fileName, data, config);

// or parse yourself, then launch
const tree = archaeopteryx.parseTree(fileName, data);
const viewer = archaeopteryx.launch(container, tree, config);

// every tree the file holds (a Nexus TREES block, a multi-tree Newick,
// several phylogenies): launch() takes the list, shows the first, and
// the panel gets a picker for the rest
const trees = archaeopteryx.parseTrees(fileName, data);
const viewer = archaeopteryx.launch(container, trees, config);
viewer.showTree(1);   // also viewer.getTreeIndex(), viewer.getTreeCount()

// later, e.g. when an SPA removes the view:
viewer.destroy();
```

Both entry points take **exactly** the arguments shown — a call with the old
trailing arguments (the separate settings bag, `nodeVisualizations`,
`nodeLabels`, `specialVisualizations`, or the positional Newick parse
options) **throws** with a message saying where each one went: everything now
lives in the **one config object** (`internalNumericLabels` is a config key;
`nodeLabels` is removed, see the removed keys below). `config` itself is optional — `archaeopteryx.launch('#phylogram1',
tree)` works.

`container` is a **CSS selector or the DOM element itself** (frameworks hand
you elements). A container that cannot be resolved **throws** — it used to
render nothing and say nothing. Both entry points return a **viewer handle**:

```js
viewer.getSelectedNodes(); // the node-menu selections (enableManualNodeSelection)
viewer.ready;              // a Promise: resolved once the tree is drawn
viewer.destroy();          // unmount COMPLETELY: the container DOM, the node
                           // menu / dialogs / alignment scroller, the window
                           // resize listener and every page-level key/wheel
                           // handler; a later launch() works normally
```

**Big trees draw on the next frame.** From 5,000 nodes, `launch()` does all
its validation, shows a "Drawing N nodes" card over the tree area, and
returns within milliseconds — the label analysis, visualization candidates,
control panel and the draw itself all run one frame later, so the browser
can paint the card instead of appearing frozen for the seconds a large tree
takes. Every error still throws synchronously from `launch()`
exactly as before; only the draw is deferred. `viewer.ready` resolves when it
has run (immediately for a smaller tree, which draws synchronously). Later
redraws — a checkbox, a slider, a search, the mouse wheel — run on the next
animation frame for a tree of any size, and every redraw requested before
that frame collapses into one: a wheel flick is one redraw, not one per
notch. A "Redrawing" card appears only when the tree's previous redraw took
300 ms or more on the computer it runs on. Wait on `ready` before reading
the tree's DOM after `launch()`:

```js
const viewer = archaeopteryx.launch(container, tree, config);
await viewer.ready;   // the SVG exists now
```

The one part the library cannot defer for you is your own parse of a big
file before `launch()`. `archaeopteryx.busy()` shows the same card for that,
yields a frame so it paints, runs your work, and removes it:

```js
archaeopteryx.busy(container, 'Reading ' + name, sizeMb + ' MB', function () {
    const tree = archaeopteryx.parseTree(name, text);
    viewer = archaeopteryx.launch(container, tree, config);
});
```

Pass `document.body` as the container for a whole-page card; without the
work function it returns a remover and the yielding is up to you.

One viewer per page: the library keeps its display state in one place, so a
second launch — into any container — replaces the first. Launching into the
same container is the supported way to switch trees (the demo pages do
exactly that).

### Loading the library

One file, loadable every way an embedder might want it:

* **`<script>` tags** (the classic path): load `d3` (v7), `sax`, `phyloxml`,
  `forester`, then `archaeopteryx`; use `window.archaeopteryx`.
* **AMD** (Dojo, RequireJS): `require(['archaeopteryx'], ...)` — the module
  reads its dependencies off the page's globals when first required (so load
  the dependency scripts first), and also still sets `window.archaeopteryx`.
* **CommonJS / bundlers / Node**: `const {archaeopteryx} =
  require('archaeopteryx')` — with **TypeScript definitions** included
  (`archaeopteryx.d.ts` types the whole config object and the handle). In
  plain Node, with no d3 at all, every **parser** works
  (`archaeopteryx.parseNexus(...)` etc.); only `launch()` needs a browser
  and d3, and says so by name. `forester` is importable as the extensionless
  subpath `require('archaeopteryx/forester')` (the package's exports map
  defines exactly that path).

Dependencies are checked when used, never at load time, and every failure
names exactly what is missing (including "the loaded d3 is not usable as d3
version 7"). The optional export libraries stay page-level globals in every
loading style: `window.Canvg` (PNG), `window.jspdf` + svg2pdf.js (PDF).

### Diagnostics

Checking at use rather than at load makes the viewer hard to break — and lets
it run half-equipped without a word: no PDF in the Download menu, a retired
config key ignored, a forced visualization overruled, each mentioned only in a
console nobody has open. **`archaeopteryx.doctor()`** says what state the
program is in on this page:

```javascript
var report = archaeopteryx.doctor();
report.ok;          // false when something is wrong that nobody chooses
report.summary;     // "nothing to report", or "2 things to check"
report.problems;    // ['jspdf: loaded without svg2pdf.js: PDF export needs both, so it is off', ...]
report.notes;       // stated, not flagged
report.libraries;   // [{name, role, loaded, version, status, detail}, ...]
report.functions;   // [{name: 'PDF export', available: false, detail: 'jspdf and svg2pdf.js are not loaded'}, ...]
report.launch;      // {config, tips, tree, trees, container}, or null when no tree is on view
report.text;        // all of it as plain text, to paste into an issue
console.log(archaeopteryx.doctor().text);
```

It works before a launch, after a launch that threw, and in Node, and it never
throws. The same report is in the viewer: the **About** box (a click on the
program name, or the "About Archaeopteryx.js" link at the foot of **Tree
properties**, the ⓘ button) has a **Diagnostics** row that opens it, with a **Copy report**
button — the copied text adds the keys passed to `launch()` (a string or a
number as given, anything else as its kind: a tree or a callback is never
copied) and the browser.

What is a **problem** and what is only stated:

| | |
|---|---|
| An optional library that is not loaded (canvg, jspdf, svg2pdf.js) | **stated**: "PNG export: off". Leaving one out is a site's choice. |
| Half of a pair: jspdf without svg2pdf.js, or the other way round; svg2pdf.js loaded before jspdf | **problem** |
| A library under its 2.x-era global (`window.canvg`, `window.jsPDF`) and not under the one this version reads; a `window.Canvg` without `fromString` | **problem** |
| A d3 that is not version 7 (d3 4 to 6 have `d3.zoom` and `d3.cluster` too, so the launch check lets them through) | **problem**; a d3 7 older than 7.9 is a note |
| `forester.js` and `archaeopteryx.js` from different releases (`forester.VERSION`) | **problem** |
| A phyloxml older than 1.1.9: one that drops something when saving, writes a node's style as the earlier releases did, saves a domain without an E-value as one of 0, or reads a file whose `<sequence>` elements are out of the schema's order | **problem** — and "Read and save phyloXML" stays **on**, since it still reads and saves |
| A phyloxml that only lays the file out differently from 1.1.9 (a newer release) | **note** |
| phyloxml or sax not loaded, or a phyloxml that cannot read or write at all | **problem** |
| What the last launch printed about its **config**: a deprecated key, an `initialVisualization` the tree cannot honour or that was overruled, a bad `pngExportScale`, a thrown `onViewChange`, and why a launch threw (`launchArchaeopteryx` included) | **problem** |
| An export that failed (a clipboard the browser refused, a canvas too large), what the viewer left out of a tree (a domain or a gene it could not place), a size setting ignored | **note**: nothing a site's configuration decides |

Only forester, jsPDF and d3's script build state a version; the others are
judged by what they do. The d3 the viewer was handed at load is the one
reported, as `launch()` uses it — a d3 with no `version` (the ES-module build
a bundler imports) is recognised by what only d3 7 has. phyloxml is given a
small tree to write, and the result is read for what the older releases are
known to do.

**While the report has a problem, a small dot follows the program name** in
the panel header, and the name's tooltip says how many. It is neutral, not a
warning colour: most of the people who see it are a site's visitors, who can
do nothing about it. Nothing appears when an optional library is merely
absent. The dot is brought up to date when a problem is recorded, when the
page finishes loading, when the pointer enters the panel, when the About box
opens and when `doctor()` is called — so a library that arrives after the
launch puts it out without a relaunch.

The warnings belong to **the tree on view**: `showTree()` starts them afresh
for the tree it moves to, and so does a new launch. A launch that is rejected
while an earlier viewer is still on the page leaves that viewer's report as
it was and adds one line saying what failed. The rejection itself touches
nothing: every check (the config's keys and values, the container) runs
before anything changes, so that viewer keeps its trees, the tree on view and
the view it remembers for each, and the trees the rejected call was given
come back as they were.

### The host page's stylesheet

The viewer is drawn inside your page, in your page's document, so your
stylesheet applies to it. A rule written for something else can reach it: on
one site, `.Phylogeny svg { background: #FFFFFF }`, written when the tree was
the only svg in that box, put a white square behind every icon of the control
panel. The viewer now says for itself what it used to leave to the page:

* **Everything it puts on the page starts from the browser's own defaults.**
  The control panel, the dialogs, the menus, the tooltip, the "working" card
  and the alignment bar are untouched by rules written with element names
  only, whichever stylesheet comes first: a reset's `* { box-sizing:
  border-box }`, a framework's `label { font-weight: 700 }` or `button { font:
  inherit }`, `svg { fill: currentColor }`. And a sheet's `:focus { outline:
  0 }` no longer takes the keyboard focus ring off the viewer's controls.
* **What your page hands down by inheritance stops at the viewer.** A page set
  in capitals, centred, or in a serif face does not set the panel, the dialogs
  or the tree that way.
* **The tree's svg is `svg.aptx-tree`.** Its size and its font are stated
  inline (a page whose only svgs were icons, with `svg { width: 24px; height:
  24px }`, drew the tree 24 px square), and its background is a rectangle the
  viewer draws, not the svg's own.
* **Every shape states its paint as an inline style**, in the tree and in the
  viewer's other svgs: its fill, its stroke, its opacity, a label's alignment.
  An svg *attribute* gives way to any rule of the page, so a chart's
  stylesheet written for a page with one chart on it, `path { fill: none;
  stroke: #000 }` or `text { font: 10px sans-serif }`, used to repaint the
  tree: its branches, its labels, its legends. What a shape does not state it
  has from its parent, whatever the page says of a `path`, a `rect` or a
  `text`: bare, in a state (`rect:hover`), or inside a container of yours
  (`.chart text`). Nor does a page-wide `* { transition: all .3s }` make the
  tree ease behind its own redraws.
* **The icons, the logo and the clock plot** are untouched by a rule for a
  bare `svg` inside a container of yours (`.my-box svg { ... }`).

What still follows the page, on purpose: `direction`, `cursor`, `visibility`
and `pointer-events` on whatever contains the viewer.

**To restyle the viewer deliberately, name its classes**, inside a container
of your own so that your rule outweighs the viewer's: `.my-page svg.aptx-tree
{ border: 1px solid #ccc }` (the border fits inside the tree's size),
`.my-page .aptx-panel { ... }`.

**A shape's colours and strokes are not restyled by CSS any more.** Through
3.27.0 a rule such as `#tree path { stroke-width: 2px }` thickened the
branches, because their width was an attribute; an inline style gives way to
nothing but `!important`. Colours, widths and fonts are what the
configuration and the control panel are for; a rule that must override them
says `!important`.

**What the viewer cannot do from inside your document:**

* A rule that names **a class of yours and an element** (`.content button {
  text-transform: uppercase }`, `.page label { ... }`) still reaches the
  viewer's buttons, labels and fields wherever the viewer's own rule for that
  control does not state the same property: the defaults above weigh less than
  one class, or they would outweigh the viewer's own rules. If your page has
  such rules around the viewer, scope them to your own content.
* For a shape it takes more: a rule with two classes of yours, or an `id`,
  still reaches what a shape does not state itself (`.page .chart text {
  letter-spacing: 1px }` spaces the tree's labels).
* Where a shape is, and how large, is still in its attributes (`x`, `y`,
  `width`, `d`, `r`, `transform`): a rule such as `rect { width: 100% }` or
  `circle { r: 4px }` moves or resizes the viewer's shapes too.
* Nothing outranks a rule scoped by an `id`, or marked `!important`.

A file is another matter: it has no page around it. In an exported SVG file a
shape's colours, strokes, opacities and text alignment are attributes
(`fill="..."`, `stroke-opacity="..."`), the form every program that opens an
svg reads; only fonts and `paint-order` are in `style`. Its colours are those
SVG 1.1 has: what is `transparent` on the page is `none` in the file, and a
translucent colour is the colour with a `fill-opacity` or `stroke-opacity`
(Inkscape 1.1 draws `transparent` and `rgba(...)` as black).

`test/browser/host_css.html` launches the viewer under real stylesheets (the
BV-BRC website's, Bootstrap 3 and 5, Tailwind's reset, and a sheet of single
rules of kinds found on real pages), each added after the viewer's own, and
fails on any difference from a launch in a clean page: in what any element
computes to, and in where it sits.

### Downloads

The panel's **Download** section (folded until you open it) holds the choices
every download shares, and its **Download…** button opens the format menu,
grouped as Graphics, Tree and Tip data. Each entry says what that format keeps — phyloXML everything the
tree carries, Newick only names, branch lengths and support — and the Nexus
entry says, before you pick it, whether the file will carry the alignment or,
when the sequences are of unequal length, why it cannot.

* **Name** — the file name; each format adds its own extension (a typed
  `.svg` or `.tre` is not doubled). It starts as the tree's name.
* **Graphics: As shown / Full size** — what SVG, PDF and PNG draw. *As shown*
  is the window: the part of the tree in view, at the current zoom. *Full
  size* (the default) is the whole tree, re-laid-out large enough that no tip
  name has to be hidden — in rows in the rectangular layout, around the ring in
  the circular one — and cropped to the drawing, with the legends (colour,
  shape, domains, gene families, the heat-map ring's scale) stacked beside the tree rather
  than over it. The window itself is left exactly as it was. A ring or an
  unrooted fan is enlarged only while that still frees names, and to at most
  6,000 px across: tips on very short branches can collide at any size, and
  a drawing that chased them grew past what a PNG can be painted at, so
  names still crowded at that size are left out, as on screen. An alignment
  track is drawn as its window, the
  columns in view, in a full-size figure too: a genome-length alignment drawn
  whole would be hundreds of thousands of cells.
* **PNG: 2× / 4× / 8×** — the image's resolution relative to the screen
  (`pngExportScale` sets the starting choice, snapped to one of the three). A browser caps how large a
  canvas it will paint; past that the PNG comes out at the largest scale it can
  paint, with a console warning, rather than blank.
* **Copy Newick** puts the tree on the clipboard, exactly as the Newick
  download writes it.
* **Copy PNG** puts the picture on the clipboard, drawn as the Graphics and PNG
  choices say — ready to paste into a Word document or a slide. It needs a
  secure page (https, or localhost) and canvg, and is offered only where both
  are there.

**In a subtree, and with clades collapsed.** Every download follows the tree
you are looking at. In a **subtree** the files hold the subtree only — the
menu's Tree and Tip data groups say so ("subtree, 19 of 50 tips"), and
phyloXML and Nexus name it after the tree, marked "(subtree)"; the subtree is
written as a rooted tree of its own, its root keeping the branch that leads
into it. A **collapsed** clade is how the tree is drawn, not what it holds:
the graphics draw it collapsed, as on screen, and every file writes it in
full.

**TSV** (under Tip data) writes every tip's data as a table, one row per tip in
the order drawn: the node menu's **Download Ext. Node Data** for the whole
tree, with the same columns, and a table that joins back onto the tree as
[metadata](#metadata-tables).

A full-size PDF taller or wider than 200 inches (14,400 pt, the PDF page
limit) is scaled onto the largest page; it is vector, so nothing is lost.

**The SVG file is written for programs other than a browser**: a shape's
paint is in attributes, and its colours are those SVG 1.1 has (no
`transparent`, no `rgba(...)`, which Inkscape 1.1 draws as black). See [The
host page's stylesheet](#the-host-pages-stylesheet).

Newick and Nexus files usually carry branch support as a bare internal label
(`)100:0.05`). Archaeopteryx.js recognises those automatically and treats them
as confidence values, so support-based features work without any setup. If your
internal labels are clade names rather than support, set
`internalNumericLabels: 'label'`. Bracketed values (`)[95]:0.05`) are
always read as confidences; a bracket that is not a number is a comment and is
ignored.

### Database links

The node menu opens the records a node names, each in a new browser tab:

- **Open Sequence DB [accession]**: the node's sequence accession at NCBI
  (protein or nucleotide, RefSeq) or UniProt, found among its metadata fields
  named "accession", its sequences, or a UniProt-style name such as
  CASP9_HUMAN.
- **Open PDB [1JM7]**: the RCSB PDB page of the structure the node names;
  a node naming several gets **Open PDB…**, which lists them to choose from.
  A node names a PDB entry by a sequence accession or cross-reference whose
  source is PDB (`pdb`, `rcsb`, `wwpdb`), or in a metadata field named for
  PDB identifiers: `pdb_ids`, `pdb_id`, `pdb`, `pdb_entry`, `pdb_code`,
  `pdb_accession`, `pdb_structure` and their plurals, in any namespace and
  whatever the case or separators (`data:PDB-IDs`, `meta:PDBCode`), or a
  `pdb:` namespace with `ids`, `entry`, …. Such a field lists identifiers
  between commas, semicolons, bars or spaces; a token that is no identifier
  (`+58more`, `none`) stays text, and a web address in the field is offered
  as written. An identifier is a digit 1–9 and three letters or digits
  (`4KRR`, `4krr`), with at most a chain or entity after `_`, `.` or `:`
  (`4KRR_A` opens 4KRR); an identifier-shaped value under another field name
  is not guessed at. The rules are the desktop Archaeopteryx's (since its
  0.11.202), and its two demo trees are this viewer's acceptance test
  (`test/data/node-data-links.xml`, `node-data-links-none.xml`); the first is
  also a demo here (`demo.html?tree=node_data_links`). A node
  naming no entry has no "Open PDB" entry at all, as it has no sequence link
  without an accession (the desktop greys its entry and says why); several
  entries are listed in a dialog here, in a submenu there.

Both links are offered only while `enableAccessToDatabases` is true (its
default). The node-data dialog lists a sequence's cross-references, every
source alike.

### References

1. Felsenstein, J. *PHYLIP (Phylogeny Inference Package)*. Department of
   Genome Sciences, University of Washington, Seattle. The Newick tree
   format itself has no single peer-reviewed citation — it was agreed at a
   1986 meeting of phylogenetics software authors at Newick's Lobster
   House, Dover, New Hampshire, and has since been documented in the
   PHYLIP distribution and in most subsequent tree-software manuals.
2. Zmasek, C.M., Eddy, S.R. (2001). ATV: display and manipulation of
   annotated phylogenetic trees. *Bioinformatics*, 17(4), 383–384.
3. Maddison, D.R., Swofford, D.L., Maddison, W.P. (1997). NEXUS: an
   extensible file format for systematic information. *Systematic
   Biology*, 46(4), 590–621.
4. Han, M.V., Zmasek, C.M. (2009). phyloXML: XML for evolutionary biology
   and comparative genomics. *BMC Bioinformatics*, 10, 356.
5. Hadfield, J., Megill, C., Bell, S.M., Huddleston, J., Potter, B.,
   Callender, C., Sagulenko, P., Bedford, T., Neher, R.A. (2018).
   Nextstrain: real-time tracking of pathogen evolution. *Bioinformatics*,
   34(23), 4121–4123.
6. Drummond, A.J., Rambaut, A. (2007). BEAST: Bayesian evolutionary
   analysis by sampling trees. *BMC Evolutionary Biology*, 7, 214.
7. Bouckaert, R., Vaughan, T.G., Barido-Sottani, J., Duchêne, S., Fourment,
   M., Gavryushkina, A., Heled, J., Jones, G., Kühnert, D., De Maio, N.,
   Matschiner, M., Mendes, F.K., Müller, N.F., Ogilvie, H.A., du Plessis,
   L., Popinga, A., Rambaut, A., Rasmussen, D., Siveroni, I., Suchard,
   M.A., Wu, C.-H., Xie, D., Zhang, C., Stadler, T., Drummond, A.J. (2019).
   BEAST 2.5: an advanced software platform for Bayesian evolutionary
   analysis. *PLoS Computational Biology*, 15(4), e1006650.
8. Ronquist, F., Teslenko, M., van der Mark, P., Ayres, D.L., Darling, A.,
   Höhna, S., Larget, B., Liu, L., Suchard, M.A., Huelsenbeck, J.P. (2012).
   MrBayes 3.2: efficient Bayesian phylogenetic inference and model choice
   across a large model space. *Systematic Biology*, 61(3), 539–542.
9. Pearson, W.R., Lipman, D.J. (1988). Improved tools for biological
   sequence comparison. *Proceedings of the National Academy of Sciences
   USA*, 85(8), 2444–2448.

## Intelligent pre-sets

Almost everything that used to be configured is now read off the tree: a tree
with taxonomies shows taxonomies and offers a Taxonomy control, a tree without
them shows neither; a tree whose branches mostly carry lengths is drawn to
scale, one whose branches mostly do not is drawn as a cladogram.

So **the best configuration is usually an empty one**. What is left is the
handful of things no tree can answer for you: which layout, how the viewer is
sized, what the surrounding application allows, and what to prefill the search
boxes with.

Everything else is either derived, or a control the user can change once the
tree is on screen. Those controls still have defaults, and the defaults are
chosen per tree — they are simply no longer yours to set at launch.

That includes **which label checkboxes start checked**: instead of blindly
showing every field the tree carries, the viewer measures the actual label
text and unchecks fields that only repeat another field or that would make
the combined labels uselessly long (see *Initial label fields* in the
developer spec below). The checkboxes are still there to override it.

A tree with phyloXML `<date>` elements that opens shown in time has its
**time axis** drawn, with a checkbox under Display Data to turn it off. A
tree whose tips carry an aligned `mol_seq` opens **without** its sequence
alignment: the Alignment checkbox under Display Data is there, unticked, to
show it beside the tree (`showMsa: true`, or a saved figure's
`show.SHOW_MSA=true`, opens it shown).

Support and branch-length values draw **2 px smaller than the label font**
(never below 6 px), as on the desktop, so they annotate without competing.
And besides the numeric display there are **Support Dots**: a filled dot at
the midpoint of a branch whose support is at least 95% (`supportDotMinimum`;
posterior- and bootstrap-scaled trees are told apart automatically). The dot
is always a fixed amount wider than the branch itself, so it tracks the
Branch Width slider instead of sitting at one fixed size. A branch drawn
shorter than the dot itself stays clean, and so does one whose dot would land
on a dot already drawn — see the crowding rule below, which is what decides
between them rather than either one being shrunk.

The **control panel itself** follows the same idea. It opens showing the
sections that describe the tree — what it can be coloured by, what it shows —
plus Search, and folds the ones that are adjustments to make later: View &
Tools, Sizes and the domain controls. Whatever you open or close is then remembered, for the
page and across reloads, so a panel you have arranged stays arranged, even
when you switch to another tree. In a short window it also keeps itself to one
screen: opening a section folds the one you opened longest ago, and dragging
the window (or the element it sits in) shorter does the same — but only while
the panel would not otherwise fit, never past the last section left open, and
never at all on a tall screen. Growing the window back leaves the folds where
they are: what is open is your choice, and only running out of room overrules
it. Anything that puts something into a folded section opens it, so jumping to
the search box (⌘F / Ctrl+F) or a tool reporting its result as search hits
unfolds Search. The **ⓘ** button in the panel header (or ⌘I / Ctrl+I) opens **Tree
properties**, modelled on the desktop Archaeopteryx's *View › Tree
Properties* and read-only:

* **Tree** — name, description, identifier, type, branch-length unit,
  rootedness and rerootability (each shown only where the file actually says
  so), and "tree 2 of 3" when the file held several.
* **Structure** — tips, internal nodes, total nodes, branches, whether the
  tree is fully binary or how many polytomies it has and the widest of them,
  depth from root to deepest tip, the longest tip label, and how many internal
  nodes are named.
* **Branch lengths** — how many branches carry one, then **minimum, median,
  maximum and mean**, the sum as total tree length, the height from root to
  farthest tip, any zero-length or negative branches, and whether the tree is
  ultrametric.
* **Support** — the same n / minimum / median / maximum / mean, **one section
  per kind**. A bootstrap and a posterior on the same branch are not on one
  scale, so they are never pooled; MAD values are not support and are counted
  with the annotations instead.
* **The tree carries** — taxonomies (and how many are distinct), taxonomy
  identifiers, sequences, molecular sequences with the alignment width, domain
  architectures, dates, distributions, events, branch colours, and **every
  phyloXML property `ref` with the number of nodes carrying it** — each as
  "n of m tips" or "n of m nodes".
* **Time** — geologic ages or calendar years, dated nodes, the oldest node or
  most recent tip, and whether there are confidence intervals.

It describes what is on screen, so inside a subtree it describes the subtree
and says so, and it is recomputed each time it opens rather than cached (24 ms
on the 13,246-tip demo). There is no histogram.

**Auto-hide Labels** also thins out **crowded branch data**. Support values,
branch-length values and support symbols are drawn only where they fit: each
mark claims the box it is about to occupy, and one that would overlap a box
already claimed in that pass is left out. The claim order is the tree's own,
root first, so the mark nearer the root keeps its place and the same tree at
the same size always drops the same marks — on screen and in an *As shown*
export. A *Full size* figure is drawn larger, so it has room to keep more.

**The Auto-hide Labels toggle lights up while it is taking something away**,
and its tooltip says what. The switch governs three rules and the light asks
all three: *1 in k labels shown* in the rectangular layout, which thins by
index; *n names that would overprint* in the two radial layouts, which thin by
overlap; and *n branch values that would overlap*, in any layout. It stays dark
on a tree with room for everything.

**In the circular and unrooted layouts, crowded tip labels are hidden by
whether they actually overprint.** A name is drawn only where its own outline
overlaps no name already drawn; the order is the tree's own, root first, so
the same tree at the same size always keeps the same names. **A name found by
a search is the exception**: it is drawn without being asked, so what you
searched for is always on the screen — and since the names it would have
yielded to are already down, a hit can be drawn across one. That is the rule
both programs agreed on, the hit being the thing you are looking for, and it
is the one case where the sentence above does not hold. The outlines are compared as they are drawn, turned, not as the
upright boxes that enclose them — the bounds of a turned name are several
times its own area, and comparing those would drop names that are plainly
clear of each other.

The rectangular layout keeps the every-k-th thinning, where it belongs: its
rows really are evenly spaced, and `k` is read from the font size against the
row pitch. A fan has no rows, and until 2026-09-27 the circular layout
borrowed that rule anyway — thinning a ring by the display's *height* over the
node count, a quantity with nothing to do with a ring's circumference. It was
wrong in both directions. Measured at 1100×850: on `Caliciviridae_100.xml` it
kept 48 of 97 names where all 97 fit the ring with **not one** overlapping
pair; on `flu_h5.xml` it kept 59 of 354 where 118 are readable. Both now draw
what fits.

Both fans lose names where a fan is crowded — circular takes 236 of 354 on
`flu_h5.xml`, and unrooted is the harsher of the two: on `Caliciviridae_100.xml`
its 97 names had 172 overlapping pairs, the deepest printing 9.5 px through
its neighbour, and 34 remain with none overlapping by more than the width of
the measurement itself. Where there is room, nothing is dropped:
`woese-tree-of-life.xml` keeps all 23 in every layout.

**Names go down first, and numbers yield to them.** Every node label that will
be drawn — a tip name or a clade name — reserves its space before any mark is
placed, and it is never asked: a label is drawn whatever else is there, so a
number that would print through a name is the one left out. A value that has
landed across a name is worse than a value not drawn at all, and it is the
name that says what the tree is about. Measured at 1100×850 with both numbers
on, before this: 44 of 93 numbers printed through a name in the rectangular
view of `flu_h5.xml`, 30 of 55 on `confidences.xml`, 10 of 15 in the unrooted
view. Now none, in any of the three layouts, and no number is refused unless
something drawn is in its way.
Numbers and symbols are kept in separate maps, since the symbol sits on the
branch and the numbers just above and below it. Symbols are never shrunk to
fit: where a symbol's size means something, a smaller one would report
something else. Switch the toggle off and everything is drawn. Zero needs no
special case — a lone zero-length branch overlaps nothing, so its number
stays. Branch events take part too. This is the desktop Archaeopteryx's rule,
adopted so the two programs thin the same tree the same way; the marks they
drop are close but not identical, because the boxes come from each program's
own font metrics.

It applies in **all three layouts**. In the circular and unrooted views a mark
rides its branch: it is drawn at the branch's midpoint, turned to the branch's
direction and set just off the line, so the box claimed for it is the
axis-aligned bounds of that turned rectangle, centred where the text's own
centre lands — the desktop's formula, which carries over because both programs
measure it in real screen space rather than in the layout's own units. A
diagonal label's bounds are wider than its ink, so a crowded number is dropped
rather than overprinted. The circular view of `flu_h5.xml` goes from 785 drawn
numbers, 743 of them overlapping another, to 87 with none.

One placement follows from that: in the two radial views every mark is drawn on
the same point, the branch's midpoint, so a **branch event** sits a line clear
of the branch-length value rather than on top of it. In the rectangular layout
they are already apart along the branch and share the line above it.

A host with little room to give can
also start the whole panel tighter and narrower with
[`panelDensity: 'compact'`](#configuration), or collapsed to its header bar
with `collapseControlPanel`.

## Configuration

One object, passed as the third argument. It is optional, and the best
configuration is usually an empty one — almost everything that used to be
configured is now read off the tree (see **Intelligent pre-sets** above). The
thirty keys below are the ones no tree can answer for you.

There used to be two objects, `options` and `settings`, split by whether the
user could also change the value from the control panel. That was a fact about
the internals, not something a caller could derive, and getting it wrong was
silent: the right name in the wrong object did nothing at all. There is now one
object. A fourth argument is still accepted and merged, so existing call sites
keep working; it logs a deprecation warning.

### Still used

Every key below can be tried live in the
[open-your-own-tree page](https://cmzmasek.github.io/archaeopteryx-js/open.html)'s
**Expert options** panel, which also emits the resulting config as
copy-pastable JSON.

| Key | Default | What it does |
| --- | --- | --- |
| `collapseControlPanel` | `false` | Open with the control panel collapsed to just its header bar — the same state its own hide/show button toggles. |
| `panelDensity` | `'comfortable'` | `'compact'` tightens the control panel's spacing and narrows it from 214 to 196px, with the tree's left margin following. The same controls, nothing hidden — for a host page that has little room to give. |
| `enableDynamicSizing` | `true` | Size the tree to its container, and follow window resizes. |
| `displayWidth` | `800` | Width — only when dynamic sizing is off. |
| `displayHeight` | `600` | Height — only when dynamic sizing is off. |
| `zoomToFitUponWindowResize` | `true` | Re-fit the tree after a window resize. |
| `rootOffset` | `254` | Distance from the left edge to the root. The default clears the control panel: its inset plus its width plus a margin. |
| `layout` | `'rectangular'` | The starting layout: `'rectangular'`, `'circular'`, or `'unrooted'`. Unset, the file's figure (`layout=`) chooses, else rectangular. |
| `ladderizeTree` | `true` | Ladderize the tree on load: at each node, the larger clade first (any number of children, so a polytomy sorts too). |
| `showMsa` | `false` | Open with the alignment track shown. Default: as the file's figure says (`show.SHOW_MSA=`), else off; an explicit `true`/`false` overrides both. The Alignment checkbox is offered whenever the tree carries an aligned `mol_seq`, whatever this says. Through 3.28.0 the default was on for such a tree. A `showMsaLogo: true` opens the track too. |
| `showProperties` | tree-derived | Open with the nodes' metadata (their phyloXML properties) in their labels — the **Metadata** checkbox. Default: off, unless the file's figure setting (`show.SHOW_PROPERTIES=true`) says on. See [Metadata in the label](#metadata-in-the-label). |
| `labelProperties` | tree-derived | Which metadata fields the label shows, in order, as an array of refs (`['BVBRC:species', 'BVBRC:host_name']`). Default: the figure setting's `labelprops`, else `null` — every property but the heat map's columns. |
| `showMsaLogo` | `false` | Open with the alignment summarised as a sequence logo instead of a conservation bar: a stack of letters per column, as tall as its information content, over the tips of the tree or subtree shown. Only drawn while the alignment track is shown: asking for it opens the track as well, unless `showMsa` is `false`. |
| `showHeatmap` | tree-derived | Open with the heat map shown. Offered whenever the tree carries two or more numeric per-tip fields, but off unless asked for — almost any annotated tree has such fields, so turning it on by itself would be an opinion about the tree rather than a service — or unless the file's own figure setting (`aptx:figure`, see [Heat maps](#heat-maps)) draws them as a matrix. |
| `heatmapColumnOrder` | tree-derived | How the heat map's columns are ordered: `'document'` (as the file lists them), `'clustered'` (Euclidean), `'clustered-presence'` (Bray–Curtis), `'alphabetical'`, `'frequency'`. The clustered modes also draw the dendrogram. Default: a **clustered** order, with the distance chosen from the values — Bray–Curtis where the matrix has zeros to ignore and nothing negative, Euclidean otherwise. An explicit value always wins and is never re-derived. |
| `heatmapManualOrder` | `null` | The heat map's columns in your own order, as an array of property refs (`['meta:recA', 'meta:gyrA', …]`). Only read while `heatmapColumnOrder` is `'manual'`. A ref the tree has not got is ignored, and a column the list does not name follows the ones it does. |
| `showDomainArchitectures` | tree-derived | Open with the domain tracks shown. Default: as the file's figure says (`show.SHOW_DOMAIN_ARCHITECTURES=`), else on when any tip carries a `<domain_architecture>`, off otherwise — an explicit `true`/`false` overrides both. |
| `domainLabels` | `'domains'` | Where domain names go: `'domains'` (on the boxes), `'legend'` (a card), or `'none'`. |
| `domainGlow` | `false` | Open with the glow around each domain box on. |
| `domainEvalueExponent` | `-3` | The E-value threshold's exponent at launch, an integer from `-20` to `3`: domains with an E-value at or under `10^exponent` are drawn. |
| `showGenes` | tree-derived | Open with the gene track shown. Default: on when any tip carries a genome region (two or more located genes), off otherwise — an explicit `true`/`false` overrides that. |
| `geneAnchor` | `'auto'` | The family the gene track's rows line up on: `'auto'` (the family single-copy in the most genomes), `'none'` (left-aligned rows), or a family ref such as `'pgfam:PGF_00019355'`. |
| `geneFamily` | `'auto'` | The annotation namespace that colours the genes and anchors the rows: `'auto'` (the one most genes carry) or a prefix such as `'pgfam'`. |
| `geneLabels` | `'genes'` | Where gene symbols go: `'genes'` (on the arrows), `'legend'` (a card of the families), or `'none'`. |
| `cladeRank` | `'auto'` | The taxonomic rank the clades are cut at (see [Clades by rank](#clades-by-rank)): `'auto'` (the finest rank naming 2 to 20 taxa, else the one naming the most) or a rank such as `'genus'`, `'subtype'` or a file's own `'H5Clade'`; spelling folds (`'Sub-Type'` is `subtype`). A rank the tree places no tip at logs a console warning and falls back to the automatic choice. |
| `colorizeByRank` | `false` | Open with the branches of every clade at that rank painted in its taxon's colour. |
| `annotateByRank` | `false` | Open with every clade at that rank marked: a bar and the taxon's name beside the tips (an arc in circular, the name at the wedge's mouth in unrooted), or a shaded box. |
| `cladeMarkStyle` | `'bars'` | How Annotate clades marks a clade: `'bars'` or `'boxes'` (a translucent box under the tree from the clade's root to the tips; a sector in the radial layouts). |
| `showScaleAxis` | tree-derived | Open with the scale axis shown: the time axis on a time tree whose branches show time, a distance axis on any other phylogram. Default: on for a time tree (most of its ancestors dated; tip dates alone do not count) that opens shown in time, off otherwise (a time tree that opens in divergence is a divergence tree on screen) — an explicit `true`/`false` overrides that. |
| `showScaleBar` | `true` | Open with the scale bar at the bottom left of a phylogram (a round length in the tree's branch-length unit). It gives way while the scale axis is shown either way. |
| `showScaleGrid` | `false` | Open with the Scale Grid lines on (only meaningful — and only offered as a checkbox — while the scale axis itself is shown). |
| `showSupportDots` | `false` | Open with the Support Dots marks on (the checkbox appears whenever the tree has confidences). |
| `supportDotMinimum` | `95` | Support Dots threshold, as a percentage. On a tree whose confidences top out at 1 (posterior probabilities) it is read on the 0–1 scale, so the default means ≥ 0.95 there and ≥ 95 on a bootstrap tree. |
| `searchAinitialValue` | `null` | Prefill search box A. |
| `view` | `null` | Open straight into a saved view — the object `getViewState()` returns, or `decodeViewState()` reads from a URL hash: layout, display type, labels, colours, searches, the clade and the collapsed clades, sizes. See **Sharing a view**. |
| `onViewChange` | `null` | `function (state, encoded)`, called once per settled redraw when the view changed: `state` as `getViewState()` returns it, `encoded` its hash-ready string. The demo pages write it into the URL. |
| `searchBinitialValue` | `null` | Prefill search box B. |
| `enableVisualizations` | `true` | Offer the Color / Shape visualizations (which fields they cover is decided from the tree). |
| `initialVisualization` | `null` | The visualization to open with, by its Color-menu name (e.g. `'Host'`; case-insensitive). A name the tree cannot honour logs a console warning and falls back to the automatic choice, so a site-wide value is safe on trees without that field. A name the tree *can* honour is always honoured, but when it is a field the automatic choice would not have opened with -- more than 20 values, or a value on fewer than two thirds of the tips -- a console warning says so and names the field the viewer would have chosen. Default: Archaeopteryx.js picks the most informative field itself. |
| `visualizationsLegendXpos` | `254` | Legend position, x. |
| `visualizationsLegendYpos` | `30` | Legend position, y. |
| `enableDownloads` | `true` | Offer the download buttons. |
| `pngExportScale` | `4` | The PNG resolution the Download section starts on: 2, 4 or 8 (any other value is snapped to the nearest, with a console warning). |
| `nhExportWriteConfidences` | `true` | Write confidences into exported Newick. |
| `internalNumericLabels` | `'auto'` | Newick / Nexus parsing: how a bare numeric internal label (`)100:0.05`) is read. `'auto'` reads them as confidence values only when *every* internal label looks like support; `'confidence'` reads every numeric label as one, whatever its value; `'label'` keeps them as names. Replaces `nhConfidenceValuesAsInternalNames` (still accepted, with a warning; its `true` maps to `'confidence'`). |
| `enableSubtreeDeletion` | `true` | Offer node / subtree deletion in the node menu. |
| `enableAccessToDatabases` | `true` | Offer the “Open Sequence DB” and “Open PDB” links in the node menu. |
| `enableFillWindow` | `true` | Offer the [Fill the browser window](#filling-the-browser-window) button in the panel header, where the viewer has only a part of the window. |
| `enableManualNodeSelection` | `false` | Add the Select/Deselect entries to the node menu. |

### Anything else throws

An unrecognised key is an error, whether it was removed in this modernization
or simply mistyped (the deprecated keys below are the exception — they
warn rather than throw):

```
ArchaeopteryxJS: ERROR: removed config key(s) passed to launch:
"circular" -- renamed to "layout": use layout: "circular"

ArchaeopteryxJS: ERROR: unknown config key(s) passed to launch: "enableDownlods"
```

An ignored key looks like it worked. If you are upgrading, run once and fix
whatever it names.

### Accepted, with a warning

Four keys are neither current nor removed: they are accepted so an existing
embed keeps working, and warn on the console.

| Key | What happens |
|---|---|
| `nhConfidenceValuesAsInternalNames` | Translated to `internalNumericLabels`. **`true` becomes `'confidence'`, not `'auto'`** — `'auto'` is all-or-nothing and promotes nothing in a tree that mixes clade names with support, so a caller moved to it silently would lose promotions they had. An explicit `internalNumericLabels` always wins. |
| `nhConfidenceValuesInBrackets` | Retired: ignored. It gated whether `[95]` is read as a confidence, but setting it `false` never reinterpreted the bracket — it *discarded* it, so the option's only effect was to throw support values away. A bracket that is not a number is a Newick comment and was ignored either way, and NHX / BEAST blobs go through a different path. Bracketed values are now always read as confidences. |
| `showTimeAxis` | Translated to `showScaleAxis`, value unchanged: the switch now also draws a distance axis on a tree that is not in time. An explicit `showScaleAxis` always wins. |
| `timeAxisGrid` | Translated to `showScaleGrid`, value unchanged. |

### What replaced the rest

A few of these are worth spelling out, because they are decisions rather than
constants:

* **Phylogram or cladogram** — the tree is drawn to scale when **more than half
  its branches carry a positive length**. A tree where a handful of branches
  have a length and the rest do not is not a phylogram with gaps; it is a
  cladogram, and is now drawn as one.
* **Branch width** — `2` for a tree of 50 tips or fewer, `1` above that.
  Hairlines suit a crowded tree; on a dozen branches they just look faint.
* **Labels** — node names, taxonomy, sequences, confidences and events are each
  shown when the tree actually contains them.
* **Short names** — on from the start when the tree has names longer than 18
  characters, off otherwise. The checkbox is always there either way.
* **Font** — one size (11) for every label, in whichever sans-serif the
  reader's own system renders best.

### Removed — passing these throws

All 119 of them, alphabetically:

| Key | Why, and what to do instead |
| --- | --- |
| `alignPhylogram` | Aligning the tips is a control, not a launch option; the file's figure (`displaytype=ALIGNED_PHYLOGRAM`) can open the tree aligned. |
| `allowManualNodeSelection` | Renamed to `enableManualNodeSelection`. |
| `backgroundColorDefault` | The background is fixed. |
| `backgroundColorForPrintExportDefault` | The export background is fixed. |
| `border` | Style the tree's svg with CSS instead: it is `svg.aptx-tree` (a rule for a bare `svg` reaches the panel's icons too). |
| `branchColorDefault` | The default branch colour is fixed. |
| `branchDataFontSize` | Font size is fixed at launch (derived: 2px smaller than labels, floor 6px) and changed only via the in-panel Font slider — not a launch config key. |
| `branchWidthDefault` | Branch width follows the size of the tree. |
| `circular` | Renamed to `layout` (use `layout: 'circular'`). |
| `circularDisplay` | Replaced by `layout`: `'rectangular'` \| `'circular'` \| `'unrooted'`. |
| `collapsedLabelLength` | The collapse feature was removed. |
| `collapseLabelWidth` | The collapse feature was removed. |
| `controls0` | The control panel is created inside the tree's own container now. |
| `controls0Left` | The control panel is placed against the tree; drag it to move it. |
| `controls0Top` | The control panel is placed against the tree; drag it to move it. |
| `controls1` | The visualization menus moved into the main control panel. |
| `controls1Left` | The visualization menus moved into the main control panel. |
| `controls1Top` | The visualization menus moved into the main control panel. |
| `controls1Width` | The control panel sizes itself. |
| `controlsBackgroundColor` | The control panel follows the light / dark palette. |
| `controlsFont` | The legend uses the same sans-serif as the rest of the interface. |
| `controlsFontColor` | This never had any effect; the legend follows the tree's label colour. |
| `controlsFontSize` | The legend has one size. |
| `decimalsForLinearRangeMeanValue` | No longer configurable. |
| `defaultFont` | Labels use the sans-serif the reader's own system renders best. |
| `dynahide` | On by default; use the Auto-hide Labels checkbox. |
| `dynamicallyAddNodeVisualizations` | Visualizations are always derived automatically from the tree now. |
| `enableBranchVisualizations` | Merged into `enableVisualizations`. |
| `enableCollapseByBranchLenghts` | The collapse feature was removed. |
| `enableCollapseByFeature` | The collapse feature was removed. |
| `enableCollapseByTaxonomyRank` | The collapse feature was removed. |
| `enableMsaResidueVisualizations` | Colouring by aligned residue was removed. |
| `enableNodeVisualizations` | Merged into `enableVisualizations`. |
| `enableSpecialVisualizations2` | The special visualizations were removed. |
| `enableSpecialVisualizations3` | The special visualizations were removed. |
| `enableSpecialVisualizations4` | The special visualizations were removed. |
| `externalNodeFontSize` | Font size is fixed at launch (11px) and changed only via the in-panel Font slider — not a launch config key. |
| `filterValues` | Reshape the tree's properties yourself before calling launch. |
| `fontSize` | One default size for every label; the font-size slider changes it. |
| `found0and1ColorDefault` | The search / selection colours are fixed so they stay distinguishable. |
| `found0ColorDefault` | The search / selection colours are fixed so they stay distinguishable. |
| `found1ColorDefault` | The search / selection colours are fixed so they stay distinguishable. |
| `groupSpecies` | This setting was never read; it did nothing. |
| `groupYears` | This setting was never read; it did nothing. |
| `initialCollapseDepth` | The collapse feature was removed. |
| `initialCollapseFeature` | The collapse feature was removed. |
| `initialLabelColorVisualization` | Choose the visualization in the Visualizations panel. |
| `initialNodeFillColorVisualization` | Choose the visualization in the Visualizations panel. |
| `internalNodeFontSize` | Font size is fixed at launch (11px) and changed only via the in-panel Font slider — not a launch config key. |
| `labelColorDefault` | The default label colour is fixed. |
| `minBranchLengthValueToShow` | No longer configurable. |
| `minConfidenceValueToShow` | No longer configurable. |
| `nameForFastaDownload` | Download names follow `treeName`, or the Download section's Name field. |
| `nameForNhDownload` | Download names follow `treeName`, or the Download section's Name field. |
| `nameForPhyloXmlDownload` | Download names follow `treeName`, or the Download section's Name field. |
| `nameForPngDownload` | Download names follow `treeName`, or the Download section's Name field. |
| `nameForSvgDownload` | Download names follow `treeName`, or the Download section's Name field. |
| `nhExportReplaceIllegalChars` | Always on; Newick cannot carry those characters. |
| `nodeLabelGap` | The label gap is fixed. |
| `nodeLabels` | Retired in 3.25.0 (ignored, with a warning), removed in 3.29.0. The custom label checkboxes it declared predate the Metadata checkbox and its "Metadata fields…" chooser, which offer exactly the fields the tree carries; a fixed site-wide list put checkboxes for absent fields on every tree. `labelProperties` sets the starting fields where the automatic choice is not wanted. |
| `nodeSizeDefault` | Node size is fixed; the Node size slider changes it. |
| `nodeVisualizations` | The visualization-dictionary mechanism (with its per-visualization regex matching) was removed for good; visualizations are derived automatically from the tree itself. Throws as a config key — and any old positional argument after `config` is rejected by count. |
| `nodeVisualizationsOpacity` | No longer configurable. |
| `orderTree` | Renamed to `ladderizeTree`, to match the wording used everywhere else. |
| `phylogram` | The tree is drawn to scale when most of its branches have a length, or as the file's figure says. |
| `propertiesToIgnoreForNodeVisualization` | Every property the tree carries is offered; choose what to show in the panel. |
| `searchFieldWidth` | The search boxes size themselves to the control panel. |
| `searchIsCaseSensitive` | Off by default; use the Match case checkbox. |
| `searchIsPartial` | Each search box picks its own match mode (contains / starts with / ends with / whole word / regex). |
| `searchNegateResult` | This is the state of the Inverse checkbox, not an input. |
| `searchProperties` | Choose the property in the search box's field menu instead. |
| `searchUsesRegex` | Choose the `regex` match mode in the search box instead. |
| `selectedColorDefault` | The search / selection colours are fixed so they stay distinguishable. |
| `shortenNodeNames` | On by default when the tree has long node names; use the Short Names checkbox. |
| `showBranchColors` | Merged into the Visual Styles checkbox, like the desktop's `Visual Styles/Branch Colors`. |
| `showBranchColorsButton` | The Visual Styles checkbox appears when the tree has branch colours or style properties. |
| `showBranchEvents` | Shown when the tree has branch events. |
| `showBranchLengthValues` | Off by default; use the Branch Length checkbox. |
| `showBranchVisualizations` | Node and branch visualizations are one switch now; use the Visualizations checkbox. |
| `showConfidenceValues` | Shown when the tree has confidences; on or off as the file's figure says. |
| `showDistributions` | Off by default. |
| `showDynahideButton` | The Auto-hide Labels checkbox is always shown. |
| `showExternalLabels` | On by default, or as the file's figure says; use the Ext. Labels checkbox. |
| `showExternalLabelsButton` | Always shown. |
| `showExternalNodes` | Node shapes now appear wherever a node visualization applies. |
| `showExternalNodesButton` | The Ext. Nodes switch no longer exists. |
| `showInternalLabels` | Off by default, or as the file's figure says; use the Int. Labels checkbox. |
| `showInternalLabelsButton` | Shown automatically when the tree has internal node data. |
| `showInternalNodes` | Node shapes now appear wherever a node visualization applies. |
| `showInternalNodesButton` | The Int. Nodes switch no longer exists. |
| `showNodeEvents` | Shown when the tree has node events, unless the file's figure says not. |
| `showNodeName` | Shown when the tree has node names. |
| `showNodeNameButton` | Shown automatically when the tree has node names. |
| `showNodeVisualizations` | Node and branch visualizations are one switch now; use the Visualizations checkbox. |
| `showSearchPropertiesButton` | Properties are searched by choosing them in a search box's field menu. |
| `showSequence` | Shown when the tree has sequences. |
| `showSequenceAccession` | Sequence labelling follows what the tree contains. |
| `showSequenceButton` | Shown automatically when the tree has sequences. |
| `showSequenceGeneSymbol` | Sequence labelling follows what the tree contains. |
| `showSequenceName` | Sequence labelling follows what the tree contains. |
| `showSequenceSymbol` | Sequence labelling follows what the tree contains. |
| `showShortenNodeNamesButton` | The Short Names checkbox is always shown; it starts on when the tree has long node names. |
| `showTaxonomy` | Shown when the tree has taxonomies. |
| `showTaxonomyButton` | Shown automatically when the tree has taxonomies. |
| `showTaxonomyCode` | Taxonomy labelling follows what the tree contains. |
| `showTaxonomyCommonName` | Taxonomy labelling follows what the tree contains. |
| `showTaxonomyRank` | Taxonomy labelling follows what the tree contains. |
| `showTaxonomyScientificName` | Taxonomy labelling follows what the tree contains. |
| `showTaxonomySynonyms` | Taxonomy labelling follows what the tree contains. |
| `showVisualizations` | Off by default; use the Visualizations checkbox. |
| `specialVisualizations` | Removed along with the enableSpecialVisualizations2/3/4 settings. Throws as a config key — and any old positional argument after `config` is rejected by count. |
| `textFieldHeight` | The text fields size themselves to their content. |
| `treeName` | The name comes from the tree file. |
| `unrootedDisplay` | Replaced by `layout`; use `layout: 'unrooted'`. |
| `useVisualStyles` | On by default, or as the file's figure says; use the Visual Styles checkbox. |
| `valuesToIgnoreForNodeVisualization` | Every value is shown; choose what to show in the panel. |
| `visualizationsLegendOrientation` | The legend orientation is fixed; the legend has its own control. |
| `visualizationsLegendXposOrig` | Internal bookkeeping; set visualizationsLegendXpos. |
| `visualizationsLegendYposOrig` | Internal bookkeeping; set visualizationsLegendYpos. |

### Removed from `forester` — calling these throws `TypeError`

3.0.0 also dropped twelve exports of `forester.js` that the viewer no longer
used. They are gone, not stubbed, so a 2.x embedding that calls one fails with
`TypeError: forester.<name> is not a function` — inside its own parse step, if
that is where it called it.

| Function | Why, and what to do instead |
| --- | --- |
| `collectPropertyRefs` | Nothing to call. The viewer derives the Color-by candidates (`forester.visualizationCandidates(tree)`, below) and the label-field chooser's list from the tree itself, and substitutes a readable name property (`genome_name`) for identifier-like tip names on its own. A 2.x embedding that built `nodeLabels` from this function's result should delete that block together with the `nodeLabels` key; `labelProperties` sets the starting label fields where the automatic choice is not wanted. |
| `collapse`, `unCollapse` | The subtree-collapse feature was removed; they were its only writers. |
| `getChildren` | Only meant something while collapse existed; read `node.children`. |
| `findByTaxonomyCode`, `findByTaxonomyScientificName` | Superseded by the search (the panel's search fields). |
| `calcAverageTreeHeight`, `calcMaxDepth`, `calcBranchLengthSimpleStatistics`, `removeMaxBranchLength`, `isHasNodeData`, `getOneDistinctTaxonomy` | Never used by the viewer; nothing replaces them. |

## The automatic visualization system (developer spec)

This section, together with **Value grouping** below, is written to be
sufficient for a skilled developer (or another Claude) to rebuild the
system. The division of labour is strict:

* **forester.js decides** — pure, DOM-free, Node-testable functions:
  `visualizationCandidates(tree)` (what to offer and how),
  `visualizationNodeValue(node, candidate)` (a node's folded value),
  `nodeLabelProperty(tree)` (readable tip names),
  `commonNamePrefix(tree, ref)` (shared-prefix for shortening),
  `nodeVisualStyle(node)` (the `style:` namespace), and the `VIS_SYNONYMS`
  dictionary.
* **archaeopteryx.js renders** — builds d3 scales from the descriptors,
  owns one state object (`_vis`), the menus, the legends, and the
  precedence chains below. It contains no classification logic.

The **Color** and **Shape** menus are filled **from the tree alone**. There is
nothing to configure and nothing to pass in: `launch()`'s old
`nodeVisualizations` argument and the `dynamicallyAddNodeVisualizations`
setting are gone, and passing either throws. What is worth offering is
decided by `forester.visualizationCandidates(tree)` and is under test
(`test/visualization_test.js`, 45 tests; the ten demo trees under
`docs/data/` are the fixtures and the executable spec — five of them real
ViPR / BV-BRC virus trees whose messy annotations the rules were tuned
against).

What gets offered, briefly:

* Candidates are taxonomy (code, scientific name, common name), sequence
  (name, symbol, gene name), and node properties. The `style:` namespace is
  never offered — the desktop reserves it for rendering instructions.
* A field must cover at least **⅔ of the external nodes** and have at least
  2 — and fewer than all — distinct values. Identifier-like fields
  (accessions, genome ids) and record-keeping fields (authors, data-use
  terms) are refused by name. So is a **date as text**: a field whose name
  has the word "date" or "month" (Collection Date, Date Added, Year Month,
  Nextstrain's `date`) is offered only when every value is a number — a
  year, a month, or Nextstrain's `num_date` decimal year — and is then a
  measurement like Year, a gradient. Database dates mix `2016` with
  `Jan-2006` and `14-Jun-2013` and are missing on many tips, and a colour
  per spelling says nothing about the tree. The field is still a label field
  and a search field.
* Up to **20** distinct values → **Color** (one fixed, colour-vision-aware
  palette at every cardinality). Fields with **21+ values** (hosts, species)
  are still offered — every value coloured, desktop-style, by extending the
  palette with lightened / darkened cycles — provided their values genuinely
  repeat (distinct ≤ 60% of covered nodes; near-unique fields like strains
  stay out). Their legends show the 20 most frequent values with a
  `[+N more]` chip to expand, and they are listed last and never
  auto-applied. Numeric fields come in three bands: up to
  **10** distinct values default to individual colours — numbers that few are
  usually codes, like HA/NA subtypes — **11–20** default to a viridis
  **colour ramp**, and both of those carry a `[colors]` / `[gradient]` switch
  in their legend; above 20 it is a ramp with no switch. Legends list numeric
  values in numeric order by default (words sort by count).
* Up to **7** distinct values → also **Shape** (the seven distinct d3 symbols).
* A node without a value keeps the default look, and the legend names the
  field so partial coverage is visible.
* Property values are **grouped for colouring after normalization** —
  spelling variants, host/country qualifiers, and a common-animal synonym
  dictionary. The exact algorithm is specified under **Value grouping**
  below; raw values remain untouched everywhere else — exports, search,
  and the node-data dialog.

The menus are ordered **best first** — a field named for a **taxonomic rank
above species** (Genus, Subfamily, Family, Order, …, in any namespace; not
species, strain or a clade / lineage scheme, and not when it is sparse or
barely repeats) ahead of everything else; then categorical fields ahead of
numeric ramps, then by coverage × balance (the normalized entropy of the
value distribution), so a field that reads "Nonhuman Mammal" on 92% of its
nodes sits below one that actually splits the tree. **The best candidate is
applied automatically on load**: a tree opens coloured by its most
informative field rather than grey with a menu to discover. Esc resets back
to that state.

**Candidacy on the tree, summaries on the view.** What is offered, and in
what order, is decided once on the whole tree; bands, counts and legends
describe the **displayed** tree: switch into a subtree and they are
re-derived, while the menus stand (a field refused on the full tree — Species
at 66 values, say — is not offered inside a clade where it has six, and a
field that is one value inside the clade keeps its colour). Deleting part of
the tree re-derives the menus from what is left, keeping your choice. A
value's **colour and shape, by contrast, are
identities**: assigned once per launch and remembered, so nothing recolours
when you dive in and out, and deleting a clade never shifts the colours of
what survives. Numeric ramps are the exception by design — a ramp's colour is
position in the view's range, so a six-year subtree gets a full-width
gradient. Your Color/Shape choice survives a view change when its field is
still a candidate there; otherwise the menu returns to default (and the tree
falls back to `style:` colours where the file carries them). Auto-apply
happens only at launch, and view changes never touch any checkbox. Choosing a
Color also switches the Visualizations checkbox on, since one colour paints
both the label and the node.

### Candidate descriptors

`visualizationCandidates` returns an ordered array of plain objects:

```js
{ id: 'prop:vipr:Genus',        // 'prop:'+ref | 'tax:code' | 'seq:name' | ...
  kind: 'property',             // 'property' | 'taxonomy' | 'sequence'
  ref: 'vipr:Genus',            // property ref; null for element slots
  label: 'Genus',               // prettified for menus and legend titles
  numeric: false,
  coverage: 307, total: 321,    // nodes with a value / external nodes
  values: ['Aviadenovirus', …], // one entry per GROUP (sorted; numeric fields numerically)
  counts: {Aviadenovirus: 12, …},
  canon: {aviadenovirus: 'Aviadenovirus', …},  // group key → display (property fields)
  cut: null,                    // ';' | ':' | null (host/country qualifier)
  score: 0.704,                 // coverage/total × normalized entropy
  colorMode: 'category',        // 'category' | 'range' (the DEFAULT mode)
  switchable: false,            // numeric ≤20 distinct: legend chip may flip the mode
  wide: false,                  // categorical 21+ distinct (legend caps at 20)
  shape: true }                 // ≤7 distinct: also offered in the Shape menu
```

Labels are prettified from refs (underscores → spaces, camelCase split,
lowercase words capitalized, words with capitals kept: `PANGO_Lineage_L0` →
"PANGO Lineage L0"); a cross-namespace label collision falls back to the
verbatim refs.

### Ranking and auto-apply

`score = (coverage / total) × (H / ln distinct)` where
`H = −Σ p·ln p` over the groups, `p = groupCount / coverage` — coverage
times the normalized entropy of the value distribution, so a field that
reads one value on 92% of nodes ranks low even at full coverage. Candidates
sort in **two priorities**, then by **tier** (clean categorical → range →
wide → deprioritized → sparse → near-unique), then score descending, ties by
label case-insensitively then id. A candidate is **high** priority (`high:
true`) when it is a property whose local name, in any namespace, folded as a
rank is (case, spaces, hyphens, underscores, dots; `rankKey`), is one of
`forester.TAXONOMIC_RANKS` placed before `species` — domain … family,
subfamily, … genus, subgenus, superspecies — whose values are not all numbers
(a rank is names; a column of taxon ids is a measurement) and that the data
do not make sparse or near-unique; everything else is low: species and below
(subspecies, strain, serotype, variety), a file's own clade or lineage scheme
(`ird:H5Clade`, `clade_membership`), the element slots (a `<taxonomy>`'s
scientific name is not a rank), and six botanical rank names that are left
out of this test alone — superdivision, division, subdivision, infradivision,
section, subsection — because a Nextstrain build's `division` is a state or
province, not a rank (the Clades-by-rank chooser still knows them). Every high candidate precedes
every low one; inside each priority the order is as before. At launch the
viewer applies the first candidate that is not wide (`openingVisualization`,
unchanged by the priority: a wide Genus leads the menu and does not open the
tree) and turns the Visualizations checkbox on. Auto-apply happens **only**
at launch. The two priorities are the desktop's rule too (2026-10-27).

### Palettes, scales and shapes

* **Categorical**: `VIS_COLOR_PALETTE`, exactly 20 entries — Observable10
  (`#4269d0 #efb118 #ff725c #6cc5b0 #3ca951 #ff8ab7 #a463f2 #97bbf5
  #9c6b4e #9498a0`) followed by each darkened (× 0.7^0.9 per RGB channel).
  Past 20 (wide fields), `extendedPaletteColor(i)` continues it: cycle
  `k = ⌊i/20⌋` re-uses entry `i mod 20` blended `min(0.55, 0.2·k)` toward
  white (odd cycles) or black (even), via d3.interpolateRgb.
* **Ranges**: 3-stop viridis `#440154 #21908C #FDE725` on a linear scale
  with domain `[min, mean, max]` of the view's **distinct** numeric values
  (mean of distinct values, not of nodes).
* **Shapes**: `['circle','square','diamond','triangle','cross','star','wye']`
  — the 7 genuinely distinct d3 v7 fill symbols.

### Views: local candidacy, stable identity

Candidates, bands, counts, menus and legends always describe the
**displayed** tree. On every view change — switch to subtree, return (whole
or by one), subtree deletion, Esc — `refreshVisualizations()` re-runs the
classifier on `displayedRoot()` (`_in_subtree ? _root : _treeData`). A field
refused on the full tree is offered inside a clade that earns it.

Colour and shape are **identities**, held in launch-lifetime memory maps
(`_vis.colorMemory` / `shapeMemory`, keyed `fieldId → normalizedValue →
colour`; values lowercased for property fields, verbatim for element slots).
First assignment wins forever; new values met in smaller views take the next
free palette slot (`colorNext`/`shapeNext` counters). The launch view
assigns its sorted domain 0,1,2,…, so first-view behaviour equals a plain
indexed palette. **Numeric ramps are the deliberate exception**: their
domain is recomputed per view (a ramp's colour is position in the view's
range, and a six-year subtree deserves a full-width gradient).

A selection survives a view change when its field is still a candidate;
otherwise the menu returns to `default` and the tree falls back down the
precedence chain (often to `style:` colours). View changes move no
checkbox. Esc re-applies the launch auto-choice only if its field still
exists, and clears the per-legend chip states.

### Rendering precedence

Highest first, at each paint:

* **Label colour**: search/selection highlight → active Color visualization
  (its colour; the theme ink for a node without a value) → `style:font_color`
  → phyloXML branch colour → theme ink.
* **Node fill**: highlight → duplication/speciation event colour → active
  Color visualization (its colour; a node without a value draws no dot,
  or a hollow one while Node events are shown) → `style:node_color` (else
  `style:font_color`) → background.
* **Node outline**: darkened highlight → event colour → visualization fill
  → style colour (not while a Color visualization is active) → branch colour
  → branch default.
* **Node shape path**: suppressed for highlighted/event nodes; chosen Shape
  visualization → `style:node_shape`. A node earns its default dot when a
  Color visualization is active (and no shape was drawn), or when it
  carries `style:node_color` — `font_color` alone paints only the label.

While a Color visualization is active the style colours are **not consulted
for any node**, valued or not: not for the label, the dot, its outline, the
hover glow or the clock plot's points. The visualization owns the colours and
its legend explains them; a node without a value takes the default label
colour and draws no dot. That is the desktop's rule (its TreePanel.setColor).
Clearing the Color menu brings the file's colours back. Branch colours,
shapes, font sizes and styles are not colours of the visualization's kind
and stay.

### Legend anatomy

One draggable SVG card per active visualization (colour, then shape,
stacked; both move together, positions from
`visualizationsLegendXpos/Ypos`). Card: background `backgroundColorDefault`
at 0.92 opacity, border `branchColorDefault` at 0.5, radius 5 — all theme
colours, so the always-light export rewrite handles them. Title row: the
candidate's label plus chips laid right-to-left, each shown only when
meaningful: sort (`[by count]` ⇄ `[A-Z]`/`[by value]`; numeric legends
default to value order, word legends to count order), mode
(`[colors]` ⇄ `[gradient]`, switchable numeric fields), expand
(`[+N more]` ⇄ `[fewer]`, wide fields; the cap keeps the 20 most frequent
under either sort order). Rows: 9px rounded swatch (or stroked shape
glyph), value text (ellipsized past 28 chars), count right-aligned at 0.55
opacity; a dashed **no value** row (total − coverage) pinned last. Gradient
legends: a 10px bar filled by an SVG linearGradient whose middle stop sits
at the mean's true position in `[min,max]`, min/max labels beneath, no
sort/expand chips. Text measured with a canvas 2D context in the legend's
font: the tree's font size floored at 11. Chip clicks stopPropagation on
mousedown so they do not start a drag; per-legend chip state lives in
`_vis.legendSortById / colorModeById / legendExpandedById` (keyed by field
id, surviving view changes, cleared by Esc).

### Legends under a fold (the joint collapse rule)

Christian, 2026-12-16, for both programs ("i approve"): collapsing a clade
changes only the drawing. `summarizeView(displayedRoot())` counts every tip of
the view, the ones collapsed clades hide included, so a fold moves no count,
range, colour or row; `refreshVisualizations(edited, foldOnly)` skips it for
a fold (`collapseToggle`, `uncollapse`), and bumps `_foldGen` on every call.
A row whose value only hidden tips carry is kept and dimmed: swatch, text and
count at `LEGEND_DIM_OPACITY` (opacity on each shape, never a blended colour,
which the dark theme's export rewrite would not recognise, and never on a
group), with the hover `LEGEND_HIDDEN_ONLY_TIP` ("only in collapsed clades")
and still clickable. Which values the visible tips carry comes from
`legendShownOf(vis)` (cached per `_foldGen` and `collapseAllowed()`, null with
nothing hidden), `rankVis().shown` for the clades card, and for the Protein
domains and Gene families cards a second summary over the visible tips
(`legendShownNames`); those two take `viewTipsInScreenOrder()`, every tip of
the view in screen order with a hidden tip at its wedge's place. The
alignment's consensus and logo score every tip of the view and caption it
(`n = 16, 4 in collapsed clades`; `caption(head, tails, y)` takes the first
tail that keeps the caption inside its band: the collapsed part goes first,
then the count, the desktop's order); its rows are still the tips on screen. The
heat map already ignored folds. Harness `collapse_rule` (six cases).

### State and code map

All viewer state is one object, `_vis`, reset per launch:
`candidates`, `byId`, `colorId`, `shapeId` (current choices),
`autoColorId`, `labelRef`, `labelPrefix`, `hasStyles` (launch-frozen),
`legendSortById`, `colorModeById`, `legendExpandedById` (per-legend chips),
`colorMemory`, `colorNext`, `shapeMemory`, `shapeNext` (identity maps).
Key viewer functions: `initializeVisualizations` (launch),
`computeVisualizationCandidates(viewRoot)` (descriptors → scales),
`refreshVisualizations` (view change), `visualizationColorFor` /
`makeNodeVisShape` (per-node paint), `displayNodeName` (readable names),
`drawLegendCard` / `addLegends`, `populateVisualizationMenus`.

### Value grouping (normalization + synonym dictionary)

Applies to **node property values only**, and only for colouring/legends:
taxonomy and sequence elements are used verbatim, and node names, exports,
search, autocomplete and the node-data dialog always see the raw values.
Grouping runs **before** classification, so distinct-value counts, the
category/range/wide bands, and the entropy score are all computed on groups.

Each raw value maps to its **display form** by these steps, in order:

1. **Qualifier cut** — only when the ref's local name (the part after the
   last `:` in the ref, compared case-insensitively) is exactly `host` or
   exactly `country`. For `host`, cut at the first `;`; for `country`, at
   the first `:`. No other refs are cut (`host_group`,
   `isolation_country` etc. keep their full values).
2. **Parenthesis repair** — if a cut left an unclosed `(`, truncate at the
   first unmatched `(`. (`Saimiri boliviensis (squirrel monkey; voucher:
   SBB04)` → cut at `;` → repair → `Saimiri boliviensis`.)
3. **Spelling fold** — trim; replace every `_` with a space; collapse each
   whitespace run to a single space; trim again (a leading/trailing `_`
   survives the underscore replacement as a bare space, so the fold is not
   done until this second trim). A value that becomes empty is dropped.
4. **Dictionary lookup** — lowercase the whole folded value and look it up
   in the synonym table below (each canonical name matches itself too). If
   there is no hit and the value ends in a parenthetical, retry once with
   one trailing `(...)` removed (`Bos taurus (cattle)` → `bos taurus`). On
   a hit, the display form is the canonical name. Matching is **whole-value
   only, never substring** — `ferret badger` and `42-day-old pig` keep
   their own groups.

The **group key** is the display form lowercased; values sharing a key are
one group (one legend row, one colour, counts summed). The legend shows the
group's **representative**: the canonical name for dictionary hits;
otherwise the group's most frequent display spelling (ties broken by
code-point order, ascending) with its first character uppercased.

The dictionary (`VIS_SYNONYMS` in forester.js — one constant, extend it
there). Synonyms are matched lowercase. **Cross-implementation contract:**
this dictionary, the element-slot ids (`tax:code`, `seq:name`, ...), and the
verbatim-for-elements rule above are carried identically on the desktop —
extend either side and the other, never just one.

| canonical | synonyms |
| --- | --- |
| Human | humans, homo sapiens, h. sapiens |
| Cow | bovine, calf, cattle, bull, heifer, bos taurus, b. taurus |
| Chicken | broiler chicken, broiler, hen, rooster, gallus gallus, g. gallus, gallus gallus domesticus |
| Mouse | house mouse, murine, mus musculus, m. musculus |
| Rat | brown rat, norway rat, black rat, rattus norvegicus, r. norvegicus, rattus rattus |
| Ferret | domestic ferret, mustela putorius furo, mustela furo, m. putorius furo |
| Guinea pig | cavy, domestic guinea pig, cavia porcellus, c. porcellus |
| Rhesus monkey | rhesus macaque, macaca mulatta, m. mulatta |
| Rabbit | european rabbit, oryctolagus cuniculus, o. cuniculus |
| Dog | canine, canis familiaris, canis lupus familiaris, c. familiaris |
| Cat | feline, domestic cat, felis catus, f. catus, felis silvestris catus |
| Duck | mallard, mallard duck, domestic duck, anas platyrhynchos, a. platyrhynchos |
| Pig | swine, porcine, hog, piglet, sus scrofa, s. scrofa, sus scrofa domesticus |
| Horse | equine, mare, stallion, equus caballus, e. caballus |
| Sheep | ovine, lamb, ewe, ovis aries, o. aries |
| Goat | caprine, capra hircus, c. hircus |
| Camel | dromedary, bactrian camel, camelus dromedarius, camelus bactrianus, c. dromedarius |

This is deliberately **display grouping, not data cleaning**: spelling and
a short list of unambiguous synonyms, nothing semantic beyond it. It goes
one step further than the desktop (which folds spellings and
`human → Homo sapiens` only) — the dictionary, the parenthesis repair, and
folding to capitalized common names (`Human`, not `Homo sapiens`) are this
viewer's own choices.

### Readable tip names

Database exports often name their tips with identifiers
(`PATRIC.10334.249.FJ478159…`, `11320.305060`) while carrying the readable
name in a property such as `BVBRC:genome_name`. When at least 80% of the tip
names look like identifiers and a `…name` property is well-covered, mostly
distinct and mostly wordy, that property is **displayed as the tip label**
instead (`forester.nodeLabelProperty` makes the call, under test). Readable
names are never overridden, exports and the node-data dialog keep the real
name, and searching Node Name still searches the real name.

Shortened names drop the boring part first: when every tip shares a long
prefix ("Influenza A virus …"), Short Names strips it before truncating, so
what survives is the part that tells the tips apart ("A/duck/V..668/2017"
rather than 300 identical "Influenz.." labels).

Both menus live in the single control panel, above Display Data, which is where
the desktop puts them.

### Metadata in the label

A tip's other fields — a species, a host, a country, anything a node carries
as a `<property>` — are its **metadata**, and they can go into its label, as
on the desktop. **Metadata** under Display Data (offered when nodes carry
any, off by default) adds the **values** after the rest of the label, joined by ` | ` as the rest of the
label is: `255457.3 | Brucella lupini | host`, or `Brucella lupini` alone with
Node Name off. (The desktop joins them with `, `; a pipe was chosen here
because values often contain commas — a host such as `Bottlenose dolphin,
Tursiops truncatus`.) A unit follows its value. With nothing chosen, every
field shows in the node's own order, except the heat map's columns while it is
shown — a field has one display role. **Metadata fields…** picks which fields
(tick them; **All** and **None** tick and untick the lot) and in what order
(drag a row, or use its arrows); Apply keeps the ticked ones in the order
shown, and picking a field turns Metadata on. The checkbox and the fields
travel in a shared view (`show=…,properties`, `labelFields=`), and the config keys are
`showProperties` and `labelProperties`.

A file can choose for itself: the desktop's figure setting (`aptx:figure`,
see [Heat maps](#heat-maps)) carries `labelprops=` (the fields, in order)
and the display switches `show.SHOW_PROPERTIES=true` and
`show.SHOW_NODE_NAMES=false`, and a tree opens labelled that way in both
programs. The config wins over the file.

### Initial label fields

Which of the three label checkboxes — Node Name, Taxonomy, Sequence — start
checked is decided per tree by `forester.suggestLabelFields(root, extractors)`
(pure, under test). The viewer hands it, per external node, exactly the text
each field would print with the subfield cascade already applied (one good
taxonomy identifier, one good sequence identifier, and the **displayed** node
name — when the readable-tip-name substitution applies, the substituted name
is what gets judged; only Short Names shortening is a later display nicety).
Two rules, in order:

1. **Redundancy.** For each ordered pair of fields (priority: name >
   taxonomy > sequence), if one field's text is *contained* in the other's —
   compared lowercased with spaces and underscores stripped — on **≥ 90%** of
   the nodes carrying both (and at least 2 such nodes), the contained field
   starts unchecked; on mutual containment the higher-priority field is kept.
   This is what removes ` | Feline calicivirus` from tips already named
   `Feline_calicivirus|CH-JL2|…`, and ` | MOUSE` from `22_MOUSE`.
2. **Length budget.** If the median length of the combined remaining label
   (fragments joined with `" | "`) still exceeds **50 characters**, only the
   single most *identifying* field stays: highest ratio of distinct
   (normalized) values to **all external nodes** — judged over every tip, not
   just the labelled ones, so a field carried by a handful of tips cannot win
   and leave the rest unlabelled. The top ratio is found first; every field
   within **0.05** of it then competes by the priority order, with one
   override: a lower-priority contender whose median length is under **60%**
   of the current pick's (substantially more economical) takes it.

A field with no printable values is never checked (apaf's sequences carry
only domain architectures, so its Sequence box starts unchecked). On a tree
of genomes the sequence field has none either: a tip's located sequences —
its contig record and its genes — describe the region drawn beside it, not
the tip, so the node name stands. The choice
is logged to the console at launch, and the user can recheck anything — the
rules only set the initial state.

### Visual styles (the desktop's `style:` namespace)

phyloXML written by the desktop, ViPR or BV-BRC can carry per-node rendering
instructions as properties in the reserved `style:` namespace. Five are
honoured: `style:font_color`, `style:node_color`, `style:node_shape`
(circle / rectangle / diamond), `style:font_size` and `style:font_style`
(italic / bold / bold_italic). The rest of the vocabulary (font name,
`node_size`, `node_transparency`, `node_fill_type`) is not, yet.

The **Visual Styles** checkbox — the desktop's "Visual Styles/Branch Colors",
shown when the tree carries either, on by default — turns them off and on,
and gates phyloXML `<color>` branch colours too, exactly as on the desktop.
An active Color visualization outranks the style colours for every node,
valued or not, on labels and node dots alike, as on the desktop: set the
Color menu to default to see the tree as its file styled it.
`style:` never appears in the Color / Shape menus — it is rendering, not data.

### Moving the legends

The legends drawn over the tree are **dragged with the mouse** — grab one
anywhere and both move together, keeping their stacked order. The old Vis
Legend fieldset (Show / Dir / four arrows / R) is gone; so is the shift- or
alt-click placement it documented. `visualizationsLegendXpos` and
`visualizationsLegendYpos` still set where they start out.

## The layouts, tracks and time axes (developer spec)

The 2026 additions beyond the visualization system, specified tightly enough
to rebuild. All pure logic lives in forester.js under `npm test`; the viewer
draws.

The counts quoted above are measurements on one machine, and how many names
fit a ring depends on how wide the system draws them: the same tree keeps 34
in the unrooted view here and 33 on a Linux CI runner, with the crowding
identical on both (97 names, 172 overlapping pairs with the rule off). The
rule is the same; the font is not.

What the viewer draws is checked separately, by driving it in headless Chrome:
`npm run test:browser` (or `test:browser:quick`, one case per harness, which is
what CI runs). Those harnesses open a real tree, work the controls and measure
the result — which marks are drawn, where they sit, whether a control lights.
They exist because `npm test` cannot reach any of it: it covers the arithmetic,
and the defects this code has actually had were wiring. A connector drawn out
to the ring for a name that was hidden, an Auto-hide indicator dark over a tree
it was thinning, a domain architecture left beside a tip whose name had gone —
each of those passed every node test and every lint.

### The unrooted layout

`forester.equalAngleLayout(root, startAngle, lengthOf)` — Meacham's
equal-angle rule, one pass, no daylight iterations. The root sits at (0,0)
and owns `[startAngle, startAngle + 2π)`; each child receives a wedge of its
parent's proportional to the external nodes it encloses, sits at its wedge's
**mid-angle** at distance `lengthOf(child)`, and recurses into its own wedge.
Angles are absolute screen radians (y down), inherited and subdivided — never
re-referenced to the incoming branch, whose direction is implicitly the wedge
midpoint. Writes `ux, uy, uangle` onto every node; returns `{maxRad}`.
`startAngle` is `-π/2` (first wedge opens upward) plus the shared rotation
offset. Spoke lengths: phylogram — `distToRoot` differences × a factor
fitting the deepest tip into `0.42 × min(displayWidth, displayHeight)`;
cladogram — one constant step per level (the desktop's integer-division bug
here was fixed, not ported). Straight branch lines.

Circular and unrooted form the **radial family** (`radialDisplay()`): they
share rotation, the label-direction flip, single-axis zoom, and the label
mathematics — `spokeAngle(d)` is `uangle` in unrooted and the cluster angle
minus π/2 in circular; `labelAngleDeg` rotates a label along its spoke and
`labelFlip` adds 180° on the left half (`spokeAngle mod 2π ∈ (π/2, 3π/2)`).
`layoutPointXY(d)` resolves a node's position in any layout for every
consumer (overview dots, hit navigator, node transforms). Unrooted has no
common edge to align labels to, so the aligned phylogram is the display type
it greys out (circular greys the unaligned one instead, since it always
aligns). Neither radial layout has even rows, so the every-k-th
tip-label thinning runs in the rectangular layout alone — both fans hide their
crowded names by overlap instead, as on the desktop.

### The domain tracks

Data model: per-tip `sequences[i].domain_architecture = {length, domains:
[{name, from, to, confidence}]}` — the first sequence carrying one; `length`
must be a positive integer or the architecture is not drawn. A domain is
drawable when `from` and `to` are integers with `to > from`; otherwise it is
skipped and counted (`forester.domainArchitectureDomains`). Its `confidence`
(the E-value) is optional: missing, not a number or negative means none,
`evalue: null`, which every threshold admits and no readout names — the
desktop's rule since its 0.11.195; it saves none as `-1.0`, phyloxml 1.1.8
as `-1`. Gate: `showDomainArchitectures`
state (auto-on when `_basicTreeProperties.domainArchitectures`) AND external
labels shown AND, in a radial layout, radial rather than upright labels AND,
per tip, a name the crowding rule has not taken (`_labelDropped`) — note
"taken by the rule", not "absent": with the name fields switched off nothing
is hidden by the rule and every track is still drawn.

Scale: one factor for the tree, `f = W_eff / Lmax × 0.9` px per residue.
`W` (the track width) starts at `0.25 × viewport width`; `d+` / `d−` scale it
by 1.2 / 0.8 and stop at 2000 / 20. `W_eff = W` in the rectangular layout,
a width of the radial layouts' own, which starts at `min(W, 0.2 × radius)`
and is then stepped by the same buttons (the desktop caps the drawn width at
that fifth of the radius instead). `Lmax` is the longest architecture
in the displayed tree, counting every domain whatever its E-value, so the
threshold never rescales. The rectangular layout reserves `20 + W + 10` px
from `_w` past the label reservation (`_domainReserve`, counted wherever `_w`
is), so the tree compresses to make room; the radial fit adds
`4 + W_eff + 10` to the ring. Placement: rectangular `start = _w +
nodeLabelGap + labelSpace + 20` for every tip still showing its name (one
aligned column) with box height `clamp(round(tipPitch / 2), 6, 16)`; circular `r0 = maxRad +
labelSpace + 4` under `rotate(spoke)`; unrooted `translate(tip)
rotate(spoke)` with `start = labelSpace + 4`. A domain `from..to` covers
`[start + (from − 1) f, start + to f]` — residue `r` is `[(r − 1) f, r f]`,
decided jointly with the desktop on 2026-09-12.

Drawing, per box, in this order: three stepped shadow rects (`rgb(8,18,21)`
at 40 / 28 / 17 of 255, offset 0.4/0.7, 0.9/1.5, 1.6/2.5), the optional two
glow rects (the base colour at 20 then 34 of 255, grown by 3.2 then 1.6),
the body (a vertical gradient `lighten(base, 0.12)` → `darken(base, 0.10)`,
corner radius `min(2, min(w, h) / 2)`) with a 1 px `darken(base, 0.24)`
border, and the name — rectangular only, in `min(external font, h − 2)` px
when that is over 4 px and the text is at most `w − 4` wide, in near-black
when the base luminance is over 0.55 and white otherwise. Colours: the drawn
names over the whole tree, sorted by code unit, take Tableau 10 in order,
then the same ten shifted toward white (odd cycles) or black (even cycles)
by `min(0.55, 0.2 × cycle)`; an unnamed domain is `#808080`; dealt at load,
after an edit and on every threshold change, and a name met later takes the
next unused index. Legend (`'legend'` mode): title `Protein domains
(E ≤ 1e<exp>)`, rows `NAME (count)` in first-appearance order over the tips
in display order, clipped to 240 px; home bottom-right, inset 10; a drag
keeps its place as a fraction of the view, a double-click sends it home.
Everything is plain rects plus one `<linearGradient>` per colour in the
track group's own `<defs>`, so exports match the screen. The acceptance
numbers — apaf.xml: 31 tips, `Lmax` 2080, 202 domains; 9 names / 166 boxes
at 1e−3; the palette; 22_MOUSE's box offsets at `W = 300` — are the
desktop's, in `test/domain_test.js`.

### The gene track

Data model (forester): a tip's `sequences` with a `location` the grammar
reads (`forester.parseSequenceLocation`: `contig:start-end(+)`, split on the
last colon, 1-based, `end ≥ start`) are genes when the strand is given and
contig records when not; `forester.geneRegionOf(node)` is the tip's genes
on ONE contig (the most genes, ties to the first listed) in position order,
that contig's record, the span and the count left out; null without a gene.
A gene's family in a namespace is its annotation ref with that prefix, of
several the smallest by code unit, as the desktop application takes it
(`geneFamilyOf`); `geneFamilyNamespaces` ranks the prefixes by use.
`collectBasicTreeProperties` sets `geneRegions` when some tip carries two
genes or more (a gene-family tree locating one gene per tip is not a tree
of genomes) and `maxGeneRegionLength`; `treeStatistics` counts
`tipsWithGenes`. Anchor: `geneAnchorCandidates` counts per family the
regions carrying it exactly once (`single`) and at all; `geneDefaultAnchor`
is the top one when `single` is at least half the regions, ties by code
unit. Rows: `geneTrackRows(regions, anchor, ns)` maps every row onto one
coordinate in bp — an anchored row's anchor midpoint at 0, mirrored
(`x → −x`, directions flipped) when the anchor is on `−`; a row with no
anchor gene, or two, left-aligned at the anchored rows' leftmost edge (0
without any). The backbone is the span padded by 2% (`GENE_REGION_PAD`),
clamped to the record's span with a cap where it was clamped (caps swap
with the flip). Lanes: greedy by start, the first of two that is free, else
the one that frees first. Scale: `f = W / (extent.max − extent.min) × 0.9`
px per bp, `W` by the domain track's rules (a quarter of the viewport,
−/+ by 0.8/1.2, 20…2000; radial `min(W, 0.2 × radius)`), kept apart from
the domain track's width. Placement as the domain tracks and past them when
both show: rectangular `start = _w + nodeLabelGap + labelSpace +
_domainReserve + 20`, reserve `20 + W + 10` in `_geneReserve` (counted
wherever `_w` is); circular `r0 = maxRad + labelSpace + domainRadialExtent
+ 4`; unrooted `start = labelSpace + domainRadialExtent + 4`; the radial fit
adds `4 + W + 10`. Arrow: `geneArrowPath(x, y, w, h, dir)`, head
`min(h/2, w)`, a triangle when shorter than its head; two lanes share the
height (`max(3, h/2)` each); each arrow is its own path carrying
`__aptxGene` for the readout, with a 1 px `darken(base, 0.3)` border; the
backbone (1 px) and the caps (1.5 px bars) are one path per track, one per
row in the radial layouts. Symbol (or gene name) on the body in `min(font,
h − 2)` px when over 4 px and at most `w − head − 4` wide, rectangular
only. Colours: the families SHARED over the tree (two regions or more),
sorted by code unit, take the domain palette (`domainQualitativeColor`) in
order; a singleton `#9e9e9e`, no family `#cfcfcf`; dealt at load and on a
namespace change. The kb bar: `geneScaleBar(f, 80)`, a round number of bp
labelled in kb from 1000 up, 12 px under the lowest row. Legend
(`'legend'`): title `Gene families (<ns>)`, rows `product (regions)` in
screen order over the view (`geneFamilySummary` with the tree's shared set,
so a family shown once in a subtree keeps its colour), then `unique to one
genome (n)` and `no family (n)`; home bottom-right, drag keeps its place as
a fraction of the view, double-click sends it home. Links: `geneReference`
— BV-BRC's feature page for `fig|…` (under the source BV-BRC / PATRIC only a
feature id, `fig|genome.version.type.number`), NCBI's
protein page for GenBank / RefSeq, the UniProt entry for UniProt. State: `showGenes` (auto-on
with `geneRegions`), `geneAnchor` (`'auto'` | `'none'` | a ref),
`geneFamily` (`'auto'` | a namespace), `geneLabels`; the view carries
`genes`, `geneLabels`, and `geneAnchor` / `geneFamily` as the EFFECTIVE
values. Labels: on a tree with `geneRegions`, a tip whose first sequence is
located contributes no sequence text to the label suggestion
(`suggestLabelFields`), so the node name stands. Gates as the domain
tracks (external labels on, radial labels in a radial layout, a name the
crowding rule left). The rows are laid (the scale, the anchor's place)
over every tip shown and drawn where the name is, so neither moves while
names thin out; the desktop application does the same. Fixture `test/data/genome_regions.xml`, generated by
`test/make_genome_regions_fixture.js` (the demo copy is byte-identical and
a test says so); the numbers in `test/gene_test.js`, the SVG in
`test/browser/genes.html`.

### Clades by rank

Data model (forester, pure and offline): `forester.ownRankTaxon(node,
rank)` is a node's OWN taxon at a rank — the first `taxonomies[i]` whose
`rank` is it (`scientific_name`, else `common_name`, else `code`), else the
first property whose ref's local name (after the last colon) is the rank,
with a non-blank value; `{name, source}` or null. A rank is handled by its
KEY, `rankKey(rank)`: the name folded (lower case; spaces, hyphens,
underscores and dots removed; `ssp`/`subsp`, `var`, `varietas`, `subvar`,
`forma`, `fsp`/`formasp`, `cv` folded onto their terms; the tables have no
prototype, so `constructor` is a rank named constructor), '' for none and
for the refused `other`, `unknown`, `strain`, `substrain`, `isolate` (the
last three his word, 2026-10-19). `TAXONOMIC_RANKS` (67) lists the canonical
spellings: phyloXML's vocabulary down to species in the desktop's
`TaxonomyUtil.TAXONOMY_RANKS_LIST` order (section and subsection moved
under the genus; strain dropped), then the terms below species
(subspecies … variant, the user section's list); `rankLabel(key)` gives a
listed rank's spelling, null otherwise. A `<taxonomy>` rank counts
whatever it says (its key); a property's local name (`propertyLocalName`:
after the last colon, trimmed) counts when its key is listed, or when its
key matches `RANK_SCHEME` (`/(clade|lineage)(l?\d+)?$/`: ends in the
word, a level suffix allowed) or is `clademembership` — a clade / lineage
scheme of the file's own, keyed by its folded name (`h5clade`,
`pangolineagel1`), and offered only when a TIP carries it (`ranksNamed`:
the auspice reader's `nextstrain:clade_label` branch labels live on
internal nodes alone and are not a rank of the tips; a name that merely
carries the word, `clade_size`, is a field; his /code-review, 2026-10-19).
`tipRankTaxon` adds the nearest ancestor's own taxon (`source:
'ancestor'`). `rankCoverage (tree)` lists the ranks named anywhere that
place a tip and whose distinct taxa are at most 3/5 of the placed tips, in
`compareRanks` order (canonical first, the rest alphabetically; keys or
names, folded alike), each `{rank, label, placed, tips, taxa}` — `rank` the key, `label` the canonical spelling or, for a rank
outside the list, the file's first spelling (`H5Clade`), which the chooser,
the card's title ("H5Clade clades") and the warnings show (viewer
`rankLabel`); the config's and the view's `rank` are keys, folded on the way
in;
`defaultRank(coverage, maxTaxa = 20)`: among the ranks with 2..maxTaxa
taxa, the one naming the most, listed or not; a tie goes to the listed
rank over a scheme, to the finer of two listed ranks, to the first met of
two schemes; none within the cap, the most taxa of all (the joint rule of
2026-10-20, after the cross-run with the desktop's 0.11.186: it let a
listed rank beat a scheme, we the reverse; before that the alphabet
decided among schemes, his /code-review, 2026-10-19). `rankClades(tree, rank)`: tips keyed by their taxon (lower-
cased; the display spelling is the first met in document order), then a
postorder pass gives every subtree the one taxon its placed tips agree on,
`MIXED` on two or more, null with none — an unplaced tip never breaks a
subtree, the one difference from the desktop's `maximalMonochromaticRoots`
— and a preorder pass takes as a clade every pure node whose parent is not
pure for the same taxon. Result `{clades: [{node, taxon, tips, placed}],
cladeOf: Map node → clade (every node under a root, the root included),
tipTaxon: Map placed tip → name, taxa: [{name, tips, clades}] by tips desc
then name, conflicts: [{node, taxon, tip, tipTaxon}], tips, placed,
unplaced}`. `conflicts` are the internal nodes that name a taxon at the
rank themselves while a placed tip below names another (its own, or a
nearer ancestor's): the node's taxon, the first such tip in document order
and its taxon — found by comparing the node's own taxon with its subtree's
consensus, so a nearer internal annotation that places the tips counts as
a contradiction of a farther one; one walk, the open entries carried down
and settled by the first differing placed tip (a walk per node was
quadratic). Reported, never corrected (his word, 2026-10-19). 23 ms on 13,000 tips.

Viewer: `_rank = {coverage, cache}` per launch (`rankInit`, after the
config's `cladeRank` is read; a rank not offered warns through `say` and
yields to `'auto'`); `cladeRank()` the rank in effect, `rankClades()` its
model cached per rank until `rankTreeEdited()` (from `refreshVisualizations
(edited)`); when a rank's model is first built and it carries `conflicts`,
one `say('note', 'warn', …)` line names how many internal nodes annotated at
the rank the tips contradict, with the first (the node and its taxon, the
tip and its taxon), so the console and the diagnostics report carry it.
Colours: `rankDealColors` deals `RANK_COLOR_PALETTE` (the desktop's ten,
apart from the Color-by's) through `extendedPaletteColor` over the whole
tree's taxa in name order (code-unit order, as the desktop sorts) into
`_vis.colorMemory['rank:<rank>']`, once per rank per launch; a swatch click
goes through `setColorOverride` unchanged. `rankColorOf(taxon)` is the
colour drawn: the user's pick on the clades card when there is one; else
`rankSharedColor(taxon)`, the colour the categorical Color-by on screen
gives that name (the spelling exactly, else case aside, among several such
values the one on most tips), read live, so the marks follow the Color-by
menu and a pick on its card; else the dealt colour.
`rankBranchColor(node)` is the clade's colour
for a node in `cladeOf`, null for a tip not in `tipTaxon`; read first in
`makeBranchColor` (so the file's branch colours yield), in
`makeNodeStrokeColor` after the Color-by and a style, in `hoverGlowColor`
before the file's colour, and by `collapsedColor` when no Color-by paints
the wedge. Legend: `rankVis()` builds a candidate-shaped record (`kind:
'rank'`, `label: '<Rank> clades'`, values = the taxa with a placed tip in
the view, counts over every tip of the view, collapsed ones included, `total`
/ `coverage`, and `shown`: the taxa a VISIBLE tip is placed in and whether a
visible tip is unplaced, null while nothing is hidden) and `addLegends` draws
it with `drawLegendCard` under the colour and shape cards, outside their
Visualizations gate, while `rankLegendOn()` (a switch on, the rank has
clades) and the card has a taxon row, unless
`rankLegendRepeats(rankVis, colorVis)` finds it would only repeat the
Color-by card drawn above (a
categorical Color-by, the same values, each with the same count, the same
colour after `d3.color` normalising and the same dimming, the same "no value"
count and dimming; a rank card without a taxon row never repeats); class `legendRank`, in
`WINDOW_LEGEND_CLASSES` so the full-size export stacks it. Marks
(`drawRankMarks`, a `g.aptx-rankmarks` [marks, names] at the end of the
tree group): the rows on screen (tips and collapsed clades) grouped by
`cladeOf`; rectangular: a 9 px bar (`RANK_BAR_WIDTH`) 16 px
(`RANK_BAR_GAP`, the desktop's) past the labels AS DRAWN — `rankLabelsEnd()`,
the farthest right edge of a row's label, a tip's (`nodeLabelGeometry`) or
a collapsed clade's (`collapsedLabelGeometry`), bold or styled as drawn,
never left of `_w + nodeLabelGap`; or, when a domain or gene track lies
between, past the track at `_w + nodeLabelGap + labelSpace + _domainReserve
+ _geneReserve + 16` (the tracks start past the layout's label estimate,
which stands 80 px and more past the labels; the marks placed past that
estimate wasted the difference, Christian, 2026-10-19) — from midway above
the clade's first row to midway below its last (half the rows' pitch at the
ends), the name 4 px right of it in the tree's font when the bar is at least
a font size tall, else a `<title>`; the column is reserved in `_rankReserve`
(`rankColumnBudget`: `16 + 9 + 4 + widest name + 10`, LESS the estimate's
headroom over the widest label any row could draw, `rankLabelBound()`, so
the tree keeps that headroom; the whole column when a track lies between;
counted wherever `_w` and the other reserves are); circular: an arc at
`maxRad + rankLabelsEnd() + 6 + 4.5` (the farthest label corner's distance
past the ring, at least the label gap), or past the rings at `maxRad +
labelSpace + the domain, gene and heat map radial extents + 6 + 4.5` when
one is drawn, from half a row before the first row's angle to half a row
after the last (a full circle when it closes), stroked 9 px, the name on
the spoke at the arc's middle, flipped on the left half; unrooted: the
name after a 9 px swatch at the mouth of the wedge — the clade's root (the
view's top node when the root is above the view) plus that root's spoke
direction (`uangle`, the wedge's bisector) times the farthest row's
distance, that row's label included (its measured width, bold or styled as
drawn), plus the extents and gaps; the radial fit adds `rankRadialExtent()`
(the same budget, the label gap counted since `fitRadialExtent` budgets
none). The unrooted wedge is the one the equal-angle layout gave the
clade's root — a full turn times the clade's rows over the fan's tips,
about the spoke (`forester.equalAngleLayout` subdivides arcs by tip count
all the way down) — never built from where the tips landed: tips on
zero-length branches sit on their clade's root (Christian, 2026-10-20). Shaded boxes (`cladeMarkStyle: 'boxes'`, `rankBoxes()`): the marks group
is inserted FIRST in the tree group, under the branches; rectangular: a
rect from the clade's origin (`rankCladeOrigin`: the clade root, or the
view's top node when the root is above the view) at its `y` to the end of
the bar's column, over the same rows, `fill-opacity` 0.18
(`RANK_BOX_OPACITY`, the desktop's 46 of 255) as a style on the shape (the
file gets the attribute); circular: `rankSectorPath(rIn, rOut, a0, a1)`,
an annular sector from the origin's `radialRadius` out to the arc's outer
edge, even-odd so a closed span is an annulus; unrooted: a sector from the
origin over the rows' angles about the mean direction (each in (−π, π]),
half a row wider at each edge, to just inside the name. The names are the
bars'. State: `cladeRank` (`'auto'` | a rank), `colorizeByRank`,
`annotateByRank`, `cladeMarkStyle` (`'bars'` | `'boxes'`); the view `rank`
(the EFFECTIVE rank), `rankColor`, `rankMarks`, `rankStyle`. Panel: the
`Clades by rank` fieldset (`syncRankControls`: hidden without a rank; the
select's entries `genus (10 taxa)` with the placed tips in the tooltip; the
two switches on rows of their own; a Marks select), closed by default.
Numbers in
`test/rank_test.js` (a hand-built tree, every rule once), the SVG and the
panel in `test/browser/ranks.html`, the saved figure in
`test/browser/exports.html?legends=1`.

### The alignment track

Data model: per-tip `sequences[0].mol_seq = {is_aligned, value}` (the gapped
row); alignment length = the **max** row length (never assume rectangular —
a short row's tail reads as gaps). Gate: `showMsa` state (off unless the
config or the file's figure says on; the checkbox is offered when
`alignedMolSeqs && maxMolSeqLength > 0`) AND rectangular layout.

Geometry: the track reserves `MSA_TRACK_GAP(8) + band` from `_w`, where
`band = clamp(viewportWidth × 0.6, 120 px, whatever leaves the tree ≥ 220
px)` — budgeted from the **viewport**, not the zoomed layout width. Its right
edge lands exactly on the canvas edge (the fit translates the layout by
`rootOffset`, so the track anchors at `displayWidth − rootOffset − band`).
Rows tile the cluster height: each shared boundary is derived **once** as the
midpoint between adjacent tip rows (per-row `y ± half` rounds a pixel apart
and paints a seam); a cell's width is the *next* cell's rounded left edge
minus its own, so cells abut at fractional widths. Column width is fixed
(7 px); letters draw when rows are ≥ 8 px tall, in monospace with black or
white ink by luminance (< 140 → white); when letters are off, same-colour
runs merge into single rects and gap runs into single lines — that is what
keeps big trees drawable. Only a true alignment edge gets a boundary line, so
a scroll cutoff is distinguishable from the end.

Palettes (forester, frozen, byte-matched against the desktop): seven
Zappo-style amino-acid classes, one colour per base (T ≡ U), grey ambiguity;
amino-vs-nucleotide judged from the residues of the first non-empty row
(> 90% ACGTUN of non-gaps → nucleotide). Gap characters: `- . ~ space`.
Conservation (`forester.msaConservation`, scored over the **visible window**
only): identity = most-common-residue count / rows (gaps stay in the
denominator); information = `(log₂K − H)/log₂K × nonGapFraction`, K = 4 or
20; consensus = most common non-gap residue, ties alphabetical. The hover
readout (`forester.msaResidueInfo`, `msaUngappedPosition`) names the residue
(desktop vocabulary, selenocysteine and pyrrolysine included), its class
(purine/pyrimidine for bases) and Kyte-Doolittle hydropathy.

Navigation: a lazily-created bar fixed at the viewport bottom — first / page
back / slider / page forward / last, a jump-to-column box (1-based, matching
the hover readout) and a live "column N M of total" — plus wheel-over-track
at a tenth of a screen per notch. Every route lands in one `msaScrollTo()`,
which clamps and redraws; the tree never moves. A faint dashed guide runs
from each tip's label (or its node, when labels are hidden) across to that
tip's row, so a row reads back to its sequence without counting.

**The sequence logo** (`showMsaLogo`, `forester.msaLogo`) replaces the
conservation bar and the consensus row rather than joining them: a stack's
height *is* the column's conservation and its top letter *is* the consensus,
so all three would say one thing three times. Per column the model returns
`bits` = `log₂K − H` over the non-gap residues, `occupancy` = non-gap / rows,
`height` = `bits × occupancy`, and the letters most frequent first (ties
alphabetical, so a figure reproduces). Rows are the **displayed** tips over
the visible window, which is what makes entering a clade re-read the summary.
**No small-sample correction**: Schneider's `e_n = (K−1)/(2 ln2 · n)` is for a
motif sampled from many sequences, and at n = 3 for protein it exceeds the
4.32-bit maximum, so a perfectly conserved column of a small clade would draw
nothing — the caption names `n` instead.

Each letter is scaled to fill its slice: `sy = hpx / (ascent + descent)` of
**that glyph's** ink box, measured once per character off a canvas, with the
baseline placed at `y − descent × sy` so the ink lands inside the slice.
Measured off one glyph instead, Q and G hung their descenders through the
ruler. Note that an SVG `<text>`'s `getBoundingClientRect` is the *font's*
layout box, not the ink, so it cannot check this — `test_trees/msa_logo.html`
compares letters and order through the DOM and the ink itself is measured from
rendered pixels.

The conservation bar or logo, the consensus row and the column ruler are a
**floating strip** (see the time axes below); the residue rows stay with their
tips. The strip's height follows what it holds (`msaBottomReserve()`), and the
bottom reserve the fit allows for follows that.

### The heat map

Model (`forester.heatmapColumns(tree)` → `{refs:[{ref,label}], min, max}`,
pure, in `test/heatmap_test.js`): a column is any candidate that
`forester.visualizationCandidates(tree, {keepConstant: true})` calls a
**numeric property** — so candidacy is not re-invented here and the refusal
rules are inherited, except the one against a field with a single value, which
suits colour-by and not a matrix — carried
by at least one **tip**; an internal node has no row, so a ref only internal
nodes hold is not a column and its values never reach the scale. `min`/`max`
span every cell of the whole tree. `forester.heatmapValue(node, ref)`
returns the number or **null**: null for absent, blank and non-numeric alike,
and for a ref a node carries twice, the first.

That model decides what the tree OFFERS (`heatmapAvailable`, the automatic
order mode `heatmapMode`, the label fields the matrix takes). What is DRAWN is
the view's (his word, 2026-12-15: in a subtree, only that subtree's
annotations): `heatmapView()` is the whole model in the whole tree and, in a
subtree view, `forester.heatmapColumnsIn(subtreeRoot, model.refs)` (pure, in
`test/heatmap_test.js`): the refs some tip under the node holds a value in (a
column only blank there is none, as a ref with no value is no column of a
tree), in the order given, with `min`/`max` over those tips' cells; no
candidacy is decided again. It is kept on the whole model (`m._view`, one view
at a time), so whatever drops the model drops it, and the view's own order
(`_order`, `forester.heatmapOrder` over the subtree's root), input-order
agreement (`_agreement`, the "as in the input" tooltip) and colour scale
(`heatmapScale()`, `_scale`) are cached on it in turn. Where the view's cells
all hold one value the scale is the whole tree's, so that value keeps its
colour (a subtree of 1s on a presence/absence matrix stays "present", not the
ramp's middle), and the legend's ends say so. `heatmapOnView()` (shown, and
the view has a column) gates the track, the rings, the reserves and the
dendrogram: a subtree whose tips hold no value draws nothing and keeps no room.
The panel's heat-map controls follow the view without help: every render
syncs them (`update` → `updateButtonEnabledState` → `syncZoomRowButtons` →
`syncHeatmapControls`). A new view root resets the column scroll.
Every tip under the view's root counts, folded or not (what a fold should
change is undecided). A manual order applied in a subtree view goes through
`heatmapManualMerged`: the view's columns take the places they held in the
whole tree's order (`heatmapOrderedWhole`), the others keep theirs. Harness
`heatmap_subtree` (four cases).

Column order is a **consensus** (`forester.heatmapConsensusOrder`), because
phyloXML gives every node its own property list: tips can list the same columns
in different orders, and on `docs/data/influenza.xml` 2 of 6 do. Each tip votes
on the pairs it lists next to each other, the majority direction of each pair
becomes an edge, and the columns are read off a topological sort of that graph.

Two rules this replaced, both wrong in ways that showed:

* **First appearance** put a core gene at column 40 of 40 — 7 of 100 tips in the
  pan-genome demo carry no `dnaK` and the first tip is one of them. (Worse, the
  traversal reaches a flat tree's tips *last*-first, so "first" meant the file's
  last tip.)
* **Mean position** fixed that, and then interleaved blocks no tip carries
  together: tips holding `A,B` and tips holding `X,Y` put A and X both at
  position 0, giving `X A Y B` instead of `A B X Y`. No tie-break can mend it —
  the average is what is wrong, because it compares positions measured on tips
  that share no frame of reference.

Only **adjacent** pairs vote, which keeps this linear in the data; every pair
would be quadratic in the column count, which is exactly where a wide matrix
hurts. Transitivity comes from the sort instead. The cost is that adjacency can
manufacture a cycle where all pairs would not (tips `A,B,C` and `C,A` give
A→B→C→A), so cycles are broken at the column fewest others wait on rather than
assumed away — a column is never dropped because the votes disagreed. Where the
graph is silent the old rule still decides: mean position, then the
better-attested column, then the ref. None of it depends on the order the tips
were reached in, which matters because that order follows the tree's current
child arrangement and `ladderizeTree` rewrites it — measured, one file once gave
`B A` ladderized and `A B` not.

`'manual'` is the reader's own order (`forester.heatmapManualOrder`), and the
only mode that is **not** normalised first — being left alone is the whole point
of it. It is set by the **Reorder columns…** dialog, which drags or arrow-keys a
list of the columns as drawn; applying it writes `heatmapManualOrder` and sets
the mode, exactly as the desktop's Metadata Fields arrows switch a tab to
Manual. (Theirs also chooses which fields are columns and of what type; ours
takes every numeric field automatically, so the dialog is about order alone.)
Choosing Manual from the menu with nothing arranged yet freezes the order on
screen — an empty list would mean "no opinion" and silently re-derive the very
order the reader asked to keep. A manual order offers no dendrogram, because
nothing clustered it.

The mode a tree opens on, when the caller did not say, is
`forester.heatmapDefaultOrder`: `'clustered-presence'` when some value is 0 and
none is negative, `'clustered'` otherwise, `'document'` when there are no values
at all. Measured, which is why the rule is not simply "always Bray–Curtis": on a
latitude/longitude matrix 2 of 6 pairs come out `+Infinity` (no distance, so
they join last arbitrarily), and a year column among small ones sits at 0.9995
from every one of them — maximally distant for being large rather than for any
pattern, while *within* a block of comparable magnitude Bray–Curtis is exactly
right. The desktop fixes its default at Euclidean instead, which is consistent
with its columns being hand-picked where ours are every numeric field the tree
carries. The resolved choice is cached on the model, never written back into the
state, so the next tree in a multi-tree file does not inherit this one's answer.

Gate (`heatmapShown`): `showHeatmap` state (default **false**) AND **not** the
unrooted layout AND at least `HEATMAP_MIN_COLUMNS` (2) columns with values —
one column is a stripe, not a matrix. Rectangular draws the track, circular the
rings (`heatmapCircular`).

Geometry: the matrix reserves `HEATMAP_TRACK_GAP(8) + band` from `_w`, where
`band = min(columns × 14 px, clamp(viewportWidth × 0.45, 60 px, whatever leaves
the tree ≥ 220 px))`. It is budgeted **before** the alignment, and the
alignment's own band then yields to it: the matrix wants a fixed, finite width
while the alignment's band is a window that scrolls and so loses nothing by
giving way. (Budgeted the other way round, an 18-column matrix got a 60 px
sliver.) It sits between the domain and gene tracks and the alignment, its right edge at
`displayWidth − rootOffset − msaReserve`. Rows tile the cluster height by the
same once-derived midpoints the alignment uses. Column width is
`clamp(band / columns, 3, 14)`; past `band / 3` columns the matrix shows a
window, scrolled by the wheel and stated in the caption.

Colour: `d3.scaleLinear().range(VIS_COLOR_RAMP).domain([min, mid, max])` — the
same 3-stop viridis the numeric visualizations use — built once and kept with
the model, so every redraw and every view paints the same colours. A degenerate
range (one value everywhere) takes the ramp's middle stop rather than mapping a
zero-width domain. Same-colour runs merge into single rects.

A blank cell is the background **with an outline**, and a run of them stays a
run of cells wherever a column is at least 7 px wide. Leaving a blank bare is
not enough: measured on the sparse demo, a bare blank stands at a contrast
ratio of 13.4 against the scale's low end in the light theme but **1.08** in
the dark one — that is to say, in the dark theme "not assessed" and "zero" were
the same picture.

**Column order** (`forester.heatmapOrder(tree, columns, mode)` →
`{columns, dendrogram}`, pure, in `test/clustering_test.js`): the desktop's
*View → Order Matrix Columns*, minus its Manual mode, which means "the order you
dragged the rows into" and there is no drag-to-reorder dialog here. Every
data-driven mode first normalises to **document order**
(`forester.heatmapInDocumentOrder`, the same consensus over exactly the columns
given, with columns no tip carries at the end) so a result cannot depend on the
order the columns happened to be in. Measured: without it, the 6×6 linkage
fixture fed in reverse clustered to `h6,h5,h3,h4,h2,h1` instead of R's
`h6,h3,h5,h4,h1,h2` — the index order drives the tie-break and the leaf order,
so the incoming order really does leak through. The normaliser deliberately does
**not** go through `heatmapColumns`: that applies candidacy rules, and
ordering must not move with them.

`forester.heatmapColumns(tree, only)` keeps just the refs in `only` — the
figure's MATRIX columns (`forester.figureMatrixRefs(tree)`, from
`forester.readFigure`, which reads the phylogeny's own `aptx:figure` only:
`"v1;key=value;…"`, values escaped as the desktop's `PropertyTextCodec` does,
`columns=` a `|` list of `ref~TYPE~SHAPE~normalized`, `colorby=` the field the
desktop coloured by (`colorBy`: its ref, `''` while Color by was off, `null`
when unsaid), `layout=` and `displaytype=` as the view's words (`layout`:
`'rectangular'`, `'circular'` or `'unrooted'`; `display`: `'cladogram'`,
`'aligned'` or `'phylogram'`; `labelDirection`: `'horizontal'` or `'radial'`;
each `null` when unsaid or a name this viewer has not),
`show.<DisplayOption>=` (`show`: by the desktop's name, `true` for `true` in
any case, `false` for any other value); an unknown version is no figure,
unknown keys are ignored). `forester.dropCladeFigures(tree)` removes
the old clade-level copies at launch.

Distances are `forester.heatmapEuclideanDistances` (R's `dist` convention for
missing values: pairwise deletion, the squared sum scaled up by `tips / used`;
a pair sharing no assessed tip is `+Infinity`, where R returns `NA` and its
`hclust` then refuses) and `forester.heatmapBrayCurtisDistances`
(`sum|x−y| / sum(x+y)` over the jointly assessed tips — being a ratio it needs
no scale-up; three cases `vegdist` cannot answer are decided so clustering never
sees a `NaN`: no shared tip → `+Infinity`, 0 at every shared tip → 0, a
non-positive total with columns that differ → `+Infinity`).
`forester.heatmapCompleteLinkage` returns R's `hclust` object — `$merge` node
ids (negative = singleton, positive = the cluster formed at that stage), the
`$height` each merge happened at, and `$order` — reproducing R's tie-break
(first pair the `(i, j)` scan finds) and `hcass2` leaf order.

**The expectations are R's own output**, R 4.5.3 and vegan 2.7-2, carried over
from the desktop's `MatrixColumnOrderTest`, which generated them. Pinning to R
pins the JS and the desktop to each other, which is the point: the two must
cluster a matrix identically.

The dendrogram is drawn above the grid in the tree's own group, so it zooms,
pans and exports with the cells. Heights are **linear in the merge distance**,
so a block that joins low really is drawn tighter than one that joins high;
spacing merges evenly by rank would read more clearly and would say something
false. A merge with no finite height goes to the top of the band, above every
measurable merge, which is where it belongs: it joined last. It is drawn only
when the dendrogram's leaves ARE the columns on screen — never over a scrolled
**window**, whose merges would reach columns the reader cannot see.

Its band is reserved **inside** the layout (the rows are laid out in a span
shorter by the band and every node moves down by it), not taken off the canvas
and made up for by the fit: a fit happens once, and switching the order is a
redraw, so the fit route left the dendrogram 34 px above the top of the window.

**Circular** (`drawHeatmapRings`) is the same matrix in polar form: each column
a concentric **ring** starting at `maxRad + tipLabelSpace + 7`, each cell an arc
over that tip's own angular slice, with the slice boundaries derived once
between neighbours exactly as the rows are. Ring thickness is
`clamp(maxRad × 1.2 / columns, 1, 14)` — capped against the tree's own radius,
so a wide matrix cannot turn the tree into a dot at the middle of a dartboard —
and `fitRadialExtent` allows for the stack. Same-colour neighbours merge into
one sector, which is what keeps a big fan drawable (281 paths for 18 × 50
cells on the sparse demo).

Each ring carries its name **tangentially at the fan's seam**, the gap the
layout already leaves between the last tip and the first: the one place a label
can sit without covering a cell. Tangentially means rotated by the angle
itself — `polarXY` puts angle *a* at screen direction *a* − 90°, so rotating by
*a* − 90 instead lays every name out along the seam, where the rings are one
ring-width apart and the names several times that. Measured before the fix: 44
overlapping pairs out of 18 names.

The scale becomes a **corner card** (`drawHeatmapRingLegend`, bottom-left,
screen coordinates so it neither turns nor scales with the fan), because a ring
has no "under" to hang a strip from. There is no dendrogram: it would have to
bend, and the desktop makes the same call. **Unrooted gets no heat map at all** —
every tip there ends at its own radius, so a column has no ring to be. Hover is
the same two questions in polar form: which ring, and which slice, the slice
compared modulo a full turn because the fan rotates.

**Where the readout lands** is one function, `placeHoverReadout(el, event)`,
shared by the heat map, the alignment track and the node tooltip. It sets the
text, then measures the element — `.aptx-tip` is `width:max-content`, so its
size is whatever it is currently saying — and offers it at `pageX + 14`,
`pageY + 14`, flipping to the other side of the pointer on either axis only
where that would leave the window (clamped to the edge if neither side fits).
The heat map and the alignment both used to guess instead, shifting left by a
hard-coded 280 px against a readout 181 px wide: since both tracks hug the right
edge, every cell flipped and every readout floated ~95 px clear of the cell it
described. `test_trees/heatmap_tip.html` pins it, in both layouts, and fails
unless all four placements were exercised.

**How the readout is laid out** is one grid for the whole of it, whoever
filled it: the label column is as wide as its widest label, so every value
starts on one x, and a label wider than `HOVER_KEY_MAX` (190 px of the 320 the
readout may take) wraps. A row is `display:contents` there — its two cells
are the grid's items — and a heading spans both columns. In the node-data
dialog the same markup is a flex line a row, its label a fixed share of the
width. `test/browser/hover_columns.html` pins the readout.

In the rectangular layout the turned column names, the gradient, its two
numbers, the blank key and the caption are a **floating strip**; its reserve adds `MSA_NAV_RESERVE` while the
alignment is shown, or the alignment's navigation bar (fixed at the viewport
bottom) covers the scale.

Everything is plain rects, lines, text and one `<linearGradient>`, so the SVG,
PDF and PNG exports match the screen.

### The time axes

Data model: per-node `date = {unit, desc, value, minimum, maximum}` —
**minimum is the younger bound, maximum the older**, everywhere. Detection
(`forester.timeAxisInfo`): `dateUnit` is what the dates *mean*, from the
unit sets alone (`mya ma myr(s) my ga gya bya kya million/billion years` →
geologic; `year(s) yr(s) cal ce ad calendar…` → calendar; no unit, no kind —
the guess from the size of the numbers went on 2026-09-17, when BEAST's
unitless heights banded twelve years of influenza as 12 Ma); `type` is the
*axis*: `dateUnit` on a time tree (`forester.isTimeTree`: at least two and
more than half of the internal nodes dated, asked of the whole tree however
deep the root handed is: a subtree view keeps its tree's answer to the
rule, while its units and calibration are read under the root handed, so a
clade with no date on view draws nothing), `null` on any other (until
2026-10-24 a majority of dated *tips* counted too, and a divergence tree
with sampling dates on its tips, or two calibration ages, was banded over
substitutions). The clock plot, a tip interval's meaning and the Tree
properties (always the whole tree's) read `dateUnit`; the axis, its default
and its tooltip read `type`. The desktop's `dateUnitAxisType` reads the
first stated unit where `dateUnit` counts them all, ages winning a tie: a
difference only a file mixing units could show. Non-finite values are
ignored (a `1e400` in a file once hung the tick loops). Calibration: the
**largest** date value under the root handed is the root age (geologic) or
the present (calendar) — no unit conversion is done, so a Ga-valued tree is
misbanded exactly as on the desktop.

Rendering (phylogram, rectangular or circular; the layout never changes):
age→x is `anchorX + (anchorAge − age) × corr` with `corr` the branch-length
scale's slope, anchored at the **deepest dated tip** rather than the root,
so the root's own branch, drawn to scale where the file states one, shifts
no band. In circular the same arithmetic runs along each spoke: a bar is a
segment of its node's spoke (a bound past the root's estimate a negative
radius, continued through the centre), the ruler a ray along the gap between
the last tip and the first, the grid and the geologic intervals rings. The
geologic axis draws
`forester.geoBandRanks(rootAge)` — the finest of Period/Epoch, Era/Period,
Eon/Era that still covers the range — as two 13 px rows of ICS intervals
(official colours; ink by the same luminance rule), clipped to
`[youngestTipAge, rootAge]`, then a ruler with ~8 ticks at 1/2/5 × 10ᵏ steps;
a fossil-only tree's youngest age is labelled even when it is not a round
tick. The calendar axis is a whole-year ruler over
`[present − maxDistToRoot, present]`. Uncertainty bars use
`x ± (bound − value) × s` where `s` is `+corr` for ages and `−corr` for
years (so the earlier bound always lands left): internal → 7 px translucent
blue `rgba(70,130,220,.35)`; tips → 5 px sepia `rgba(150,100,55,.86)` with
±4 px end caps. The MSA footer and the time axis occupy the same bottom
strip side by side (track right, axis left), so their reserves take
`max(56, 52 or 26)`, not the sum. The ICS table (`forester.geoIntervals`
etc., 69 intervals, frozen) is byte-identical to the desktop's; reference:
Cohen, K.M., Harper, D.A.T., Gibbard, P.L. & Car, N. (2025, updated),
Episodes 48: 105-115; www.stratigraphy.org.

Banding ranks (`forester.geoBandRanks(youngMa, oldMa)`, shared with the
desktop — change both or neither) take the span the tree actually occupies,
youngest tip to root, not zero to root, so a fossil-only clade bands on its
own window. A window overlapping one or two Series bands Series over **Stage**
(the 101 ratified Phanerozoic stages plus the Pridoli, standing in for its own
span as the printed ICS chart does); wider windows fall through the
Period/Epoch → Era/Period → Eon/Era ladder, the finest pair that still fully
covers the range. The overlap test is strict at both ends, so a window that
merely touches a Series does not count it. A band label is drawn only where it
fits its cell; a narrow stage keeps its colour and loses its name.

**Floating strips.** The axes and the alignment's conservation/consensus/ruler
strip live on `_floatGroup`, a sibling of the zoomed tree group that is not
itself transformed. Each is drawn in tree coordinates as usual and registered
with `floatStripGroup(cls, top, height)`; `placeFloatingOverlays()` then gives
it the tree's x and scale but a **sticky** y — `min(tree y, viewport bottom −
strip)` — so it rides at the tree's bottom edge until that edge would leave
the viewport and holds there instead. Each carries an opaque backdrop with a
top rule, so tips panned underneath do not show through. Grid lines, per-node
age bars and the alignment rows stay in the tree group, being bound to tips or
spanning the tree's height. Exports re-anchor every strip to the tree, so a
figure never carries an artefact of where the view happened to be scrolled.
(The desktop pins its axes to the viewport bottom always; sticky is a
deliberate difference.)

### The clock plot

**Model** (`forester.js`, pure). `forester.clockPlotKind(phy)` answers
`'divergence'`, `'root-to-tip'` or `null`: `'divergence'` where the tree has
Time and Div (`forester.hasTimeAndDivergence`); `'root-to-tip'` where every
tip is dated (by the file, or by the date in its name:
`forester.parseTipLabelDate`), no ancestor is, every branch states a length
and no branch states a clock rate (a clock-model tree's lengths are time) — and in
both cases three tips or more, not all on one date. It is asked of the
**tree**, never of the view. `forester.clockPlotData(phy, view)` returns
`{kind, forward, unit, divUnit, fromRates, points, root, fit}`: a point
`{node, date, div, tip}` per node of the view (a tip also carries its
`residual`; on a root-to-tip tree the tips only, their `div` the sum of the
branch lengths from the tree's root), `forward` false where the dates are
ages (on a root-to-tip tree: where their unit is geologic), `divUnit` the
divergence's unit (`subs/site` on a Time | Div tree, a root-to-tip tree's
stated branch length unit, or `null`), `fromRates` true where the divergence
is time × clock rate, `calendar` true where the dates are calendar years
(their unit says so, or they were read off the tips' names), `fromNames` and
`ambiguousNames` how many tips a root-to-tip tree dates by their names and
how many of those are day/month-ambiguous (read day first), `root.date`
`null` on a root-to-tip tree, and `fit` =
`forester.clockRegression(dates, divergences)` over the tips — ordinary least
squares about the means, `{n, slope, intercept, r2}` — plus `rate` (the slope
in the direction time runs) and `rootDate` (where the line reaches the view
root's divergence; `null` unless the rate is positive). `fit` is `null` for a
view with fewer than three tips or one date. `forester.calendarTickMonths`
gives month ticks for a span too short for whole years.

`forester.bestClockRoot(phy)` is the **best clock root** (above, under
[Rooting](#rooting)). It never returns `null`: `{ok: false, reason}` where
there is none — `'kind'` (no root-to-tip clock plot), `'negative'` (a
negative branch length), `'stem'` (a single branch above the first split,
which `forester.reRoot` cannot keep), `'lengths'` (no branch has a length) or
`'rate'` (every branch fits best where the line does not rise) — and
otherwise `{ok: true, node, distance, rate, r2, rss, current, alreadyBest,
tips}`, where `node` and `distance` are what `forester.reRoot(phy, node,
distance)` takes (the distance is from the node's own end, measured, not
assumed), `current` is `{rate, r2, rss}` at the root the tree has now, and
`alreadyBest` says the tree is there already. Each branch of the UNROOTED
tree is solved exactly from sums gathered in two walks, so the search is
O(n); the two branches either side of a two-child root are one branch and are
scored once. The rule, and why it is not "the least residual sum among all
rising points", is written out at the function: the sum alone is least where
the divergences are flat, which is no clock. `CLOCK_ROOT_TIE` (1e-9 of the
divergences' total sum of squares) is when two places count as tied; ties go
by the side the branch cuts off, in two passes, since a tolerance comparison
is not transitive.

**Panel** (`archaeopteryx.js`, the "Clock plot" section). A modeless
`makeDialogShell` dialog, dragged by its title, placed in the tree area's top
right corner and below anything the host page keeps there. The drawing is one
SVG in the panel's own `--p-*` inks. `renderClockPlot` runs at the end of
every `update()`: it works the points out and lays them down again only when
the top of the view or its node count changed, or a checkbox did; otherwise
it only goes over the points' colours. A point's colour is its node's in the
tree (found, selected, the Color visualization, the file's styles).

**The link.** Pointer events on the SVG: the nearest point within 7 px, and
with it every point of its kind within 1 px of it — one dot for tips that
share a date and a divergence. The dot's nodes are lit through
`showHoverGlow(node, also)` (each as the tree shows it: a tip hidden in a
collapsed clade lights the clade); a click toggles them in `_selectedNodes`,
a dragged box adds the tips inside it; `mouseover` on a tree node rings its
point. Closing is synchronous: nothing waits for the dialog's `close` event.

There is no config key and no view key for the panel yet, and it is not part
of any download. The numbers are pinned in `test/clock_test.js` (computed by
hand), the panel in `test/browser/clock_plot.html`.

## Node selection

With `enableManualNodeSelection` on, the node menu gains **Select/Deselect Node**
and **Select/Deselect Tips**, and the selection is readable from outside
the viewer:

```js
var selected = archaeopteryx.getSelectedNodes();   // array of node objects
```

Selected nodes are drawn in the selection colour, which is fixed so that it
stays distinguishable from the two search colours.

The **Clock plot** selects too, whatever this setting says: a click on a
point, or a box dragged over tips, changes the same selection.

Every change of the selection — from the node menu or from the clock plot —
dispatches a `selected_nodes_changed_event` on `document`, so the embedding
application can read the selection then, or whenever it wants from its own
button. Nothing announces "the user is done selecting". (Versions before 3.0
carried a dormant, never-rendered "Submit Selected" button in the source; it
was removed.)
