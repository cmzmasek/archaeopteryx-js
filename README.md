# Archaeopteryx.js
Archaeopteryx.js is a software tool for the visualization and analysis of highly annotated phylogenetic trees.


### npm
https://www.npmjs.com/package/archaeopteryx

### GitHub
https://github.com/cmzmasek/archaeopteryx-js

### In use
Archaeopteryx.js (version 3.29.0) is the phylogenetic tree viewer of the
[Bacterial and Viral Bioinformatics Resource Center (BV-BRC)](https://www.bv-brc.org/),
a resource funded by the National Institutes of Health (NIH). An example
tree there:
[the phylogeny of the family *Caliciviridae*](https://www.bv-brc.org/view/Taxonomy/11974#view_tab=phylogenyVirus).


### Live demos

Self-contained demos, served from this repository with no external
dependencies; they run entirely in your browser:

**https://cmzmasek.github.io/archaeopteryx-js/**

**Try your own tree:**
[**cmzmasek.github.io/archaeopteryx-js/open.html**](https://cmzmasek.github.io/archaeopteryx-js/open.html)
— paste or open a Newick / NHX / Nexus / phyloXML / Auspice JSON file. The
tree is read locally in your browser; nothing is uploaded. Its **Expert
options** panel has a live control for nearly every launch config key (a raw
JSON box takes the others) and shows the exact config JSON to copy into your
own `launch()` call.

* [Auspice / Nextstrain JSON (Time | Div, Clock plot)](https://cmzmasek.github.io/archaeopteryx-js/demo.html?tree=auspice)
* [Nextstrain mutations, read as branch events](https://cmzmasek.github.io/archaeopteryx-js/demo.html?tree=auspice_mutations)
* [Mutations on a real Nextstrain build (Zika), fetched live from nextstrain.org](https://cmzmasek.github.io/archaeopteryx-js/open.html?url=https%3A%2F%2Fnextstrain.org%2Fcharon%2FgetDataset%3Fprefix%3Dzika) (their data and analysis, not a file of this site; it needs a connection)
* [Swine H1 HA1 + alignment (Nexus; Clock plot from the years in the names)](https://cmzmasek.github.io/archaeopteryx-js/demo.html?tree=swh1)
* [BEAST annotations (Nexus)](https://cmzmasek.github.io/archaeopteryx-js/demo.html?tree=beast)
* [Flavivirus mature peptides (10 trees)](https://cmzmasek.github.io/archaeopteryx-js/demo.html?tree=flavivirus)
* [SARS-CoV-2 time tree (calendar)](https://cmzmasek.github.io/archaeopteryx-js/demo.html?tree=sarscov2)
* [Herpesviridae DNA polymerase (201 tips)](https://cmzmasek.github.io/archaeopteryx-js/demo.html?tree=herpes_dnapol)
* [Caliciviridae (186 strains)](https://cmzmasek.github.io/archaeopteryx-js/demo.html?tree=caliciviridae_500)
* [Adenoviridae (321 strains)](https://cmzmasek.github.io/archaeopteryx-js/demo.html?tree=adenoviridae)
* [Apaf-1 gene family (domain architectures)](https://cmzmasek.github.io/archaeopteryx-js/demo.html?tree=apaf)
* [Genome regions (gene arrows, anchored)](https://cmzmasek.github.io/archaeopteryx-js/demo.html?tree=genome_regions)
* [Nucleotide alignment (600 columns)](https://cmzmasek.github.io/archaeopteryx-js/demo.html?tree=alignment_nt)
* [Genome alignment (150 × 30,000 columns)](https://cmzmasek.github.io/archaeopteryx-js/demo.html?tree=genome_alignment)
* [Sequence alignment](https://cmzmasek.github.io/archaeopteryx-js/demo.html?tree=alignment)
* [Sequence logo (the motif changes by clade)](https://cmzmasek.github.io/archaeopteryx-js/demo.html?tree=sequence_logo)
* [Clustergram (heat map + column clustering)](https://cmzmasek.github.io/archaeopteryx-js/demo.html?tree=clustergram)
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
Required:
 * forester.js: https://www.npmjs.com/package/archaeopteryx (in the same
   package as archaeopteryx.js)
 * phyloxml.js: https://www.npmjs.com/package/phyloxml
 * d3.js (version 7): https://www.npmjs.com/package/d3
 * sax.js (1.6.1, needed by phyloxml.js): https://www.npmjs.com/package/sax/v/1.6.1

For **raster PNG export** (optional — the Download menu's PNG entry, the
Copy PNG button and the PNG-scale row appear only when `window.Canvg` is
present; Copy PNG also needs a secure page, https or localhost):
 * canvg (4.x): https://www.npmjs.com/package/canvg. **Load it before
   `launch()` is called:** the Download menu looks for it when it opens, but
   the Copy PNG button and the PNG-scale row are built with the control
   panel at launch, so a page that provides it later gets the PNG entry and
   nothing else. canvg publishes ES modules only (no classic-script global
   build); this repository ships two ready-made files of canvg 4.0.3:
   * `docs/lib/canvg.global.js` — a classic-script build that defines
     `window.Canvg` itself, for a plain
     `<script src="canvg.global.js"></script>` or as one more file in a
     site's concatenated bundle. The demo pages use it. (Generated from
     `canvg.js` by `test/make_canvg_global.js`; a unit test keeps the two in
     step.)
   * `docs/lib/canvg.js` — the self-contained ES module build (its header
     says how it was made), for a page that prefers a module bridge of its
     own:
     ```html
     <script type="module">
         import {Canvg} from 'http://path/to/canvg.js';
         window.Canvg = Canvg;
     </script>
     ```
     A module script runs after the document is parsed, so a page that calls
     `launch()` from an inline script during parsing must use the classic
     build instead.

For **vector PDF export** (optional — the Download menu's PDF entry appears
only when both are on the page, jspdf loaded before svg2pdf.js):
 * jspdf (4.x): https://www.npmjs.com/package/jspdf
 * svg2pdf.js (2.8.x): https://www.npmjs.com/package/svg2pdf.js

Nothing else is needed: file and SVG download and saving the PNG use native
browser APIs, and the user interface is built with native DOM elements, so
Blob.js, canvas-toBlob.js, FileSaver.js, jQuery and jQuery UI (with its CSS)
are not required.


## Basic Example of HTML for launching Archaeopteryx.js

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
            //   viewer.destroy()           -- unmount the viewer completely (call it
            //                                 when your view goes away; a later
            //                                 launch works normally)
            const viewer = archaeopteryx.launchArchaeopteryx('#phylogram1', loc, data, config);
        } catch (e) {
            document.getElementById('phylogram1').textContent = 'Error: ' + e.message;
        }
    });
</script>
</body>
</html>
```

Archaeopteryx.js reports problems by **throwing**: an unparsable tree, a
container that does not resolve, and an unknown or removed config key all
land in the `catch` above with a message naming the problem (as does the
failed download the example itself throws for).
See [For Developers](#for-developers) below for what goes into `config`.
Working copies of every script referenced above are in this repository's
`docs/lib/` (they are what the [live demos](#live-demos) load) and the tree
is `docs/data/apaf.xml`; `docs/demo.html` is a running version of this page,
which also uses `viewer.destroy()` to switch trees in place.




## Using the visualizations

A tree opens **already coloured** by its most informative field: the viewer
inspects what the tree carries (taxonomy, sequence fields, metadata) and
decides what is worth showing. There is nothing to configure.

* The **Color by** and **Shape** menus (the panel's Visualizations section)
  list every field worth visualizing, best first. Colouring paints the node
  label and the node itself; shapes draw a symbol per value. A field named
  for a **taxonomic rank above species** (Genus, Subfamily, Family, Order and
  so on, in any namespace) comes before everything else, so a tree carrying
  one opens coloured by it. Species, strain, a clade or lineage scheme, and
  the botanical division and section ranks do not count as such a rank, and
  a rank field that most tips lack, that barely repeats, or that holds
  numbers rather than names is ranked like any other. Fields with many
  values (hosts, species; a rank too) are offered but never chosen for you.
* Numeric fields with few values are treated as **codes** (H5N1 vs H5N2)
  and get individual colours; with many values they become a **gradient**
  (years). The legend's `[colors]` / `[gradient]` chip switches between the
  two where both make sense.
* The chosen field **colours the branches** too. A branch wears the colour
  of what it leads to: its node's own value where the node carries one (a
  tip, or an internal node with an inferred value), else the one value all
  the branches below it share. A clade of mixed values, or one holding a tip
  without a value, keeps the default ink down to where it becomes uniform,
  so a coloured branch always means "everything below is this". With a
  gradient each tip's branch has its own colour. **Color Branches** under
  Display Data > Options turns it off (on by default; config
  `colorBranches`, view key `branchColors`). While **Colorize subtrees** is
  on it paints the branches instead, and while the field paints them the
  file's own branch colours wait, as its style colours do.
* The **legend** is a card you can **drag anywhere**. It shows a colour and
  a **count** per value; `[by count]` / `[A-Z]` (`[by value]` for numbers)
  toggles the order; a dashed **no value** row counts the nodes the field
  does not cover (a value that is nothing but underscores or a `;`/`:`
  qualifier counts as no value); a long legend shows the top 20 with a
  `[+N more]` chip. Legends are part of PNG, PDF and SVG exports (exports
  always come out light).
* **Switch into a subtree** and the legend re-describes the subtree (rows,
  counts, the **no value** row, and a numeric field's colours-or-gradient
  band) while the menus and your Color by / Shape choice stand as they
  were: colouring by Genus and entering a one-genus clade shows a one-row
  legend, not a grey tree. A category value keeps its colour for the whole
  session; a gradient re-spans the subtree's values. **Collapsing** a clade
  changes only the drawing: every count, range, colour and row stays, and a
  value only the collapsed clades' tips carry keeps its row, dimmed, with
  its full count (hover it: "only in collapsed clades"; a click still
  recolours it). A card stays even when every row is dimmed. **Deleting**
  part of the tree re-derives the menus from what is left, and keeps your
  choice as long as its field still has a value somewhere.
* The **Visualizations** checkbox hides the chosen colours and shapes; the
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
  included. A tip the file does not place keeps its branch grey. Labels and
  node dots stay the Color-by's, so genus-coloured branches under
  host-coloured tips is one figure, as on the desktop; the file's own branch
  colours step aside while the switch is on.
* **Annotate clades** marks every such clade, in the style the **Marks**
  choice names. **Bars**: in the rectangular layout a bar just past the
  labels (past the domain and gene tracks when those are shown), with the
  taxon's name beside it; in the circular layout an arc just outside the
  labels, the name riding the spoke; in the unrooted layout a swatch and the
  name at the mouth of the clade's wedge. **Shaded boxes**: a translucent
  box under the tree from the clade's root out to where the bar would stand;
  in the circular layout a sector from the root's radius out to the arc's
  edge; in the unrooted layout a sector of the clade's wedge from its root.
  The names stand where the bars' do. A name is drawn two pixels larger than
  the tip labels and never smaller than 11 px, and only where the clade
  gives it that much room: a bar that tall, an arc or a wedge that wide
  where the name stands; in the unrooted layout also only where it lands on
  no other name and no swatch (the larger clade's name first; tip labels are
  not looked at). Elsewhere a bar, an arc or a swatch keeps the name as its
  tooltip (a shaded box, lying under the tree, does not answer the pointer:
  the legend keys its colour).

Either switch brings up a legend card of the Color-by's kind: a count per
taxon over the tips of the tree or subtree shown (collapsed clades' tips
included, a taxon only they carry dimmed), a **no value** row for the tips
the file does not place, a swatch you click to change a colour, and
`[reset colors]`. The card is left out, on screen and in a download, where
it would only repeat the Color-by card (the same taxa, each in the same
colour with the same count, and the same **no value** row, as when the
Color-by and the clades are on one rank); the Color-by card then keys the
clades as well, and a colour picked there recolours them too (the desktop's
rule). A view where the rank places no tip shows no clades card, even where
its tips sit inside a clade's mark: in a subtree view only that subtree's
annotations and clades are shown. The colours are the marks' own: a palette
of ten, the desktop's, apart from the Color-by's and dealt over the rank's
taxa in name order, so a genus box and a host dot do not share a colour. A
taxon the Color-by legend also names wears the Color-by's colour instead, so
one genus never wears two (the desktop's rule).

**A tip's taxon at a rank** comes from, in this order: its own `<taxonomy>`
element at exactly that rank (the scientific name, else the common name,
else the code); a property whose name after the namespace colon is the
rank, in any namespace (`vipr:Genus`, `repseq:family`, `BVBRC:species`,
`ncbi:genus`, `tol:Domain`); the nearest ancestor that itself names a taxon
at that rank. **The ranks** are the Linnaean ones down to species, then the
terms viruses and microbes are grouped by below it — subspecies, variety,
subvariety, form, subform, forma specialis, cultivar, biovar, serovar,
pathovar, morphovar, serogroup, serotype, genogroup, genotype, subgenotype,
type, subtype, clade, subclade, lineage, sublineage, variant — plus any
clade or lineage naming scheme of the file's own: a property whose name ends
in *clade* or *lineage*, a level suffix allowed (`ird:H5Clade`,
`vipr:PANGO_Lineage`, `vipr:PANGO_Lineage_L1`), or Nextstrain's
`clade_membership`, carried by at least one tip, offered under the file's
spelling. A name that merely carries the word (`clade_size`,
`lineage_count`, `clade_color`) is a field, and so are branch labels on
internal nodes alone. Spellings fold: case, spaces, hyphens, underscores and
dots are ignored, so `Sub-Species`, `sub_species` and `ssp.` are one rank,
and so are `variety` and `varietas`, `form` and `forma`. **Strain, substrain
and isolate are not ranks here** (a strain is one tip), nor are phyloXML's
`other` and `unknown`; a property named anything else (host, country, genome
name) is a field for the Color-by, not a rank. A `<taxonomy>` element's rank
counts whatever it says, those five apart.

An internal node's own annotation reaches only the tips below it that name
nothing themselves: a tip that names another taxon keeps it, and the
contradiction is said in the console and in the diagnostics report (how many
internal nodes, and the first node, tip and taxa), never corrected. **A
clade** is a maximal subtree whose placed tips all name one taxon; a taxon
scattered over the tree is several clades, each marked and coloured alike. A
tip the file places at no taxon **does not vote**, so a sparsely annotated
subtree is swept in with its placed tips, and one placed tip is enough to
make a subtree pure. Taxa are matched by name, trimmed and
case-insensitively, and shown in the first spelling met. The clades are
decided on the whole tree, never per view: a subtree view keeps its clades'
colours, and the legend re-describes what is on screen. Deleting part of the
tree or re-rooting derives the ranks and the clades again. The desktop reads
a tip's taxon and cuts the clades by the same rules.

**The ranks offered** are those that place a tip, in Linnaean order, less
any whose taxa barely repeat (more than three taxa per five placed tips, the
Color-by's own near-unique line: a strain field, or the species of a virus
tree sampled once or twice per species), since its clades would be single
tips with nothing to colour. Each entry says how many taxa the rank names,
and its tooltip how many tips it places. The automatic choice is the finest
cut that still fits a legend: among the ranks naming 2 to 20 taxa, the one
naming the most, a listed rank or a file's own scheme alike (genus on a
family tree; the full PANGO lineage over its levels), a tie going to the
listed rank; when none fits, the rank naming the most taxa. The desktop
opens on the same rank. The config keys `cladeRank`, `colorizeByRank`,
`annotateByRank` and `cladeMarkStyle` (`'bars'` or `'boxes'`) set the start;
a view carries `rank`, `rankColor`, `rankMarks` and `rankStyle`. Live:
[Caliciviridae](https://cmzmasek.github.io/archaeopteryx-js/demo.html?tree=caliciviridae_500#rankColor=1&rankMarks=1)
by genus.

## Layouts

Three layouts, switched with the layout buttons at the top of the panel
(the row above the display types): **rectangular** (root at left),
**circular**, and **unrooted**, the desktop's equal-angle fan, where each
subtree opens a wedge proportional to how many tips it holds.

In the rectangular layout a rooted tree shows a short **stub** branch into
its root; a tree that declares itself unrooted (phyloXML `rooted="false"`, a
Nexus `[&U]` tree) shows none, and the two radial layouts never draw one. A
subtree view always shows the stub, since a clade has a definite root. When
the whole tree is a phylogram and the file gives the root a branch length,
that branch is drawn to scale instead of the stub, except in the unrooted
layout, which draws no root branch of any kind.

**Subtree views.** The node menu's **Switch to Subtree** shows only the clade
under a node, as a tree of its own (for a tip, its parent's clade; greyed for
a tip straight under the root shown, whose parent's clade is already on
view). On the root of a subtree view the menu offers the two ways back
instead: **Return to Whole Tree**, and **Move Up One Level**, to the clade
one node further toward the root (left out where that is the whole tree).
The whole-tree and up-one-level buttons of **View & Tools** do the same;
**Esc** goes further, back to the opening state, the whole tree included. A
view's root is never collapsed, as the whole tree's is not:
Collapse/Uncollapse is not offered there, and a clade a view opens on is
opened.

**Collapsing a clade.** The node menu's **Collapse/Uncollapse** folds an
internal node's whole clade into a wedge and opens it again; **Uncollapse
Subtree** opens everything below a node; the tool row's uncollapse-all button
(the desktop's glyph, lit only while something is collapsed) opens the whole
tree, and so does **Esc**. The wedge has its apex at the node, one edge
reaching the clade's nearest tip and the other its farthest (one depth step
in a cladogram), and grows gently taller with its tip count. Its label
stands where a tip's would, with the same guide line. It is filled in the
colour most of its tips wear under the current Color-by, and named by the
node's own name; else by the one Color-by value nearly all its tips share
("Bovine · 12 tips" while you look at hosts); else by the tips' common name
prefix; always with the tip count, and with `[found/total]` while a search
hits inside it.

Collapsing changes only the drawing. The alignment rows, domain and gene
tracks are drawn for the tips on screen, but every legend (counts, ranges,
colours, the order of its rows) and the alignment's consensus and logo
describe all the tips of the tree or subtree shown, the collapsed clades'
included; a value only they carry keeps its legend row, dimmed (the rule
both programs follow). A clade holding search hits is one dot in the overview
and one stop for the hit navigator; one holding selected tips is outlined in
the selection colour, and filled when all its tips are selected. Re-rooting
opens any collapsed clade whose tips it would change, such as one the new
midpoint falls inside. Nothing is removed: exports and downloads carry every
tip. The unrooted layout, which has no rows to fold, shows every clade open,
and Collapse/Uncollapse is greyed there. The controls are the desktop's; the
drawing and naming are this program's.

A phylogram carries a **scale bar** at the bottom left: a round number of
branch-length units (1, 2 or 5 × 10ᵏ, whichever makes the bar about 100 px)
with its length written above it, followed by the unit the tree states
(phyloXML's `branch_length_unit`, e.g. `0.05 subs/site`) and by nothing when
it states none: a tree that does not say what its lengths measure gets no
guess. It is drawn with the tree, so it zooms and exports with it and its
label always holds. Under a rectangular tree it floats: it sits under the
last row, below the root, while that place is in the window, and is held at
the window's bottom, left or right edge once it is not, and to the right of
the control panel where the panel would cover it (the scale axis
floats up and down only, since it has to stay under the tree it measures); a
downloaded figure has it under the tree. A cladogram has nothing to measure
and shows none, and a tree under a scale axis leaves the measuring to the
axis. **Scale** under Display Data > Options hides it (on by default; config
`showScaleBar`, view key `scaleBar`; the desktop's switch has the same name
and defaults to off).

**Scale Axis** under Display Data > Options draws a labelled ruler under a
phylogram, from 0 at the root out to the deepest tip, in the tree's
branch-length units, with the unit at its end when the tree states one.
**Scale Grid** adds a faint line at every tick, behind the tree. In the
circular layout the ruler runs out from the root along the gap between the
last tip and the first, and the grid lines become rings; the unrooted layout
has no axis. The ruler floats at the bottom of the window as the tree
scrolls, and it starts at a subtree view's own root. On a time tree the same
switch draws the time axis instead (see [Time trees](#time-trees)): a tree
flipped to **Div** gets the distance ruler, and one flipped back gets its
time axis. The axis is off by default, as on the desktop, except on a time
tree shown in time, which opens with its time axis (config `showScaleAxis`
decides either way).

In the two radial layouts the zoom row changes meaning, as on the desktop:
**Y+ / Y− become the plain + / − zoom** (a circle has one diameter; the
mouse wheel zooms too, and never rotates), **X− / X+ become rotate** (a 64th
of a turn, π/32, per press), and the fit-width slot becomes the **node label
direction** flip, labels riding their spokes or standing upright, while
vertical expansion greys out. **Fit** centres and scales the fan; **Esc**
also resets rotation and label direction. **Each radial layout greys out the
display type it cannot show.** Circular always pulls its external labels out
to a shared ring, with dashed connectors, so its phylogram is the aligned one
and the *unaligned* phylogram is greyed. Unrooted has no common edge to align
to, so there the aligned type is greyed. Choosing the phylogram in circular
leaves your aligned-or-not preference for the other layouts untouched.
Auto-hide Labels stays live in every layout.

**Very large trees** are drawn with two shortcuts, in the rectangular layout
and on screen only. Where the tips stand twenty or more to a pixel row, a
subtree thinner than one pixel row is drawn as one line from its root to its
deepest point (the desktop's rule; the overview does the same at its own
scale), unless it holds a branch of another colour or width than the branch
into it. And a drawing that still has 20,000 or more branches, node dots
and node shapes (a large tree zoomed in, where every branch is drawn) leaves out
what lies outside the window and a margin of half a window around it, and
draws it as a pan or zoom brings it near. Every download (SVG, PNG, PDF)
holds every branch.

### The control-panel cheat sheet

The card button in the panel header opens **Control panel**: one row for every
control the panel is currently showing, in the order it shows them, each with
the control's own glyph or name and the sentence that explains it, the layout
and display-type buttons included. The About box has a row for it too, and
one for [Diagnostics](#diagnostics).

The display types say what they do and when they are greyed, whether or not
they are greyed in the view you are looking at: *"phylogram: branch lengths
drawn to scale, so the tips end ragged. Greyed in the circular layout, which
always carries its labels to the outer ring, so there the aligned phylogram is
the one drawn."*

It is **modeless** and sits beside the panel, so a row can be read while the
control it names is used. It lists what is on the screen: a folded section's
controls leave the sheet, and a tree without an alignment lists no alignment
controls. A row's words are the tooltip the control already carries, so a
control added later needs only a tooltip, and no row shows a live value.

For whoever writes documentation, `docs/control-panel/` holds the same sheet
as reStructuredText, taken from the running viewer over the demo trees, which
together show every control there is, with the panel's icons beside it
(`glyphs/`, as SVG and PNG files): `control-panel.rst` has one row per
wording and says which demos show it, `archaeopteryx.rst` is a user-facing
page with one row per control and no demo mentioned. In both, the Download
section ends with the formats of the Download… menu, each with the sentence
the menu shows for it, and both end with the keyboard shortcuts, read from
the viewer's own list, and the node menu, its entries read off the menu as it
opens on the demo trees (the words of that table are the generator's: the
entries carry no tooltip). `node test/make_control_reference.js` regenerates
both.

### Filling the browser window

A host page often gives the viewer only a part of its window. Where it does,
the panel header carries one more button, two arrows pointing apart: **Fill
the browser window**. It puts the viewer over the whole window, on top of the
page around it; the same button, its arrows now pointing together (**Back to
the page**), puts it back, and so does Esc, which then resets nothing. The
tree, the selection and every setting stay as they are, and the tree is
fitted to the room it now has. On
a page the viewer already fills there is no such button, and a host that
does not want it leaves it out with `enableFillWindow: false`. To try it,
there is a demo page with the viewer in one pane of a host's layout:
[cmzmasek.github.io/archaeopteryx-js/embedded.html](https://cmzmasek.github.io/archaeopteryx-js/embedded.html).

Nothing is asked of the host page. For as long as it lasts, the container is
`position: fixed` over the viewport (stated `!important`, inline) and every
element around it that has a `z-index` of its own, or is fixed or sticky, is
raised with it, since such an element would otherwise hold the viewer under the
page's header or its splitter bars. Each of those properties is put back as
it was (what the page's own scripts wrote on the same elements meanwhile is
left alone), also by `viewer.destroy()`, by a launch into another container,
and by itself when the page hides or removes the viewer's container. One
thing it cannot get past: an element around the container with a
`transform`, a `filter` or the like, for which "fixed" means fixed to that
element. Then the viewer stays where it is, the button is greyed and says
so, and [Diagnostics](#diagnostics) has a note with the reason (so does the
console). A small thing of the page's that stays on top in a corner, a chat
button for one, is left there and is no reason to refuse.


## Rooting

The tool row's re-root button asks how: **Best clock root** (where the tree
has one, below), **MAD re-root (Tria et al., 2017)** (hover over the entry
for the full citation) or **Midpoint re-root**. A node's menu offers
**Reroot** on the branch above that node, except for a child of the root.
Re-rooting is for the whole tree: none of it is available in a subtree view.
A tree whose phyloXML says `rerootable="false"` cannot be re-rooted, nor can
a time tree, one whose internal nodes are mostly dated (BEAST node heights,
Nextstrain dates, phyloXML `<date>`s): a new root would contradict the
dates; nor can a tree that states events on its branches, such as
mutations (below). For such a tree the re-root button and the node menu's
Reroot are greyed, their tooltip saying why, and a shared view's root is
ignored.

**Best clock root** is offered on a tree whose [clock plot](#clock-plot) is
the root-to-tip kind: the tips are dated and the branch lengths are
divergence. It puts the root where that plot's own least-squares line fits
the tips best: the least residual sum of squares, the criterion TempEst
calls "residual mean squared". Three rules go with it:

- **Only a root the line rises at counts.** Divergence falling with time is
  no clock, so a branch whose best point falls is passed over, and where
  every branch's best point falls the viewer says so and changes nothing.
  The rule matters because the residual sum of squares alone is smallest
  where every tip is the same distance from the root, and that root has a
  rate of zero and no clock at all. One consequence: the root offered can
  have a larger residual sum than the root the tree already has, so the
  present root is measured too and keeps its place when it wins.
- **Where the tree is at that root already it says so** and re-roots nothing,
  so asking twice is harmless.
- **A negative branch length, a single branch above the first split, or a
  tree with no branch that has a length refuses the search**, with the
  reason. The tree and its plot are left as they are.

R² is not the criterion: it cannot tell a rising line from a falling one.
Every branch is solved exactly (a tip's divergence is a straight line in
where the root sits on a branch, so the sum of squares is a quadratic), in
time proportional to the number of tips. A tie is settled by the side of the tree the branch cuts off (its tip
count, then its first and last tip name), never by the order of the nodes,
so the answer does not depend on how the tree is rooted now. A shared view
remembers the choice and runs the search again when it is opened. Embedders
call `forester.bestClockRoot(tree)`, which returns the branch (`node`,
`distance`), the line there and at the present root, `alreadyBest`, or
`ok: false` with a `reason`. The search is agreed with the desktop
Archaeopteryx, which offers it in its Tools menu, greyed with the reason
where it does not apply; this viewer leaves the entry out there.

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

Data on a branch moves with it. Support, width and colour go where their
branch goes: a node between the old root and the new one takes those of
the branch it now hangs under, and none where that branch had none. Both
halves of the branch that takes the new root carry its support. Where the
old root is taken out and both of its branches carried data, the one
nearer the new root wins. Any other property with
`applies_to="parent_branch"` goes wherever its branch goes; where the old
root is taken out, the branch that is left keeps its own, and takes the
other branch's only where it has none of that kind.

**A tree that states events on its branches is not re-rooted.** A branch
event (`aptx:branch_event`: a mutation, a gain of a gene) is stated from
the root outward, and a new root would turn some branches around. For
such a tree the re-root button and the node menu's Reroot are greyed,
with the reason, as for a time tree; this includes every tree whose
mutations were read from a TreeTime or Auspice file. The library call
`forester.reRoot` still moves the events with their branches, as written,
which is not meaningful; `forester.hasBranchEvents(tree)` is the test.

Deleting keeps the events of a path: when **Delete Subtree**, **Create tree from
the tips shown** or the representatives copy leaves a node with one child,
the child's branch takes the node's length and its branch events, the
node's ahead of its own, so that a tip is still reached through every event
of its path.

A tree its file declares unrooted (phyloXML `rooted="false"`, Nexus `[&U]`),
shown in the unrooted layout, has no root to measure from. There the hover
card and Display Node Data show an internal node's **Tips around**, the tips
on each of its sides, smallest first, such as `2 · 3 · 5`, instead of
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
Archaeopteryx's, and gives the same roots; it runs in O(n²) time and O(n)
memory (the 13,246-tip H5N1 demo tree roots in 0.4 s, measured in Node).

Every internal branch then carries its **MAD value**: the root-mean-square
deviation the tree would have with the root on that branch. Lower is better,
and the root's branch has the smallest. The **MAD Values** checkbox (Display
Data > Labels, present while the tree carries them) writes them on the
branches, ahead of any support value, as `MAD/support`: `0.02/95`. They are
not support, so the Confidence labels, Support Dots and the Confidence search
field leave them out. Any other re-rooting (midpoint, best clock root, a
node's Reroot) removes them, since they describe the MAD rooting only. A
shared view remembers a MAD root. A phyloXML download keeps them as
`<confidence type="MAD">`, as the desktop writes them; a Newick or Nexus
download never puts one where a support value goes.

In a Newick or Nexus download a tip is written under its **name**; where it
has none, under its taxonomy (code, then scientific, then common name), then
its sequence's name, symbol or gene name, then its sequence **accession**,
and only if it has none of those under a `node<N>` placeholder numbering it
by position among the tips. Each step is tried in turn, so a taxonomy element
that is present but empty does not stop the search. An unlabeled *internal*
node stays unlabeled, since a placeholder there would invent a name for an
ancestor. Newick and Nexus use the one chain, so a tree saved in both formats
names its tips identically, and it is the desktop Archaeopteryx's chain,
compared byte for byte.

Newick and Nexus have **one** support slot per branch and no place to name
what kind of support it is, so a branch carrying several confidences is
written with the first that is not a MAD value, exactly as the desktop writes
it, and a `bootstrap` read back from such a file is typed `unknown`. phyloXML
keeps every one of them, typed. Everything else survives a trip through
either format unchanged (names, branch lengths, including zero-length and
negative branches, and aligned sequences) in both directions, which the test
suite pins as two standing round trips.

1. Tria, F.D.K., Landan, G., Dagan, T. (2017). Phylogenetic rooting using
   minimal ancestor deviation. *Nature Ecology & Evolution*, 1, 0193.
   <https://www.nature.com/articles/s41559-017-0193>
2. Wade, T., Rangel, L.T., Kundu, S., Fournier, G.P., Bansal, M.S. (2020).
   Assessing the accuracy of phylogenetic rooting methods on prokaryotic
   gene families. *PLOS ONE*, 15(5), e0232950.
   <https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0232950>

## Representative tips

The tool row's **representative tips** button thins them out the way the desktop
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
added to the tree picker and opened in the same layout and display type. It
is named after the tree and the count, as in `mammals_233reps`, and its
description says how it was made. An internal node left with one child is
replaced by that child, whose branch gains the node's length; the new root
keeps the original root's own branch length. The original tree is not
changed.

The grouping and the tips kept are the desktop's: they match its own results
on 129 generated trees in 5,666 settings (`test/fixtures/rep-contract.tsv`,
made by running the desktop's code).

## A tree at a web address

The [open page](https://cmzmasek.github.io/archaeopteryx-js/open.html) opens a tree
straight from a web address, typed into its *open a tree from a web address* field or
given in a link:

```
https://cmzmasek.github.io/archaeopteryx-js/open.html?url=https://example.org/trees/my_tree.xml
```

Every format the page reads is read this way, and the view travels in the link's hash as
it does elsewhere (`…?url=…#layout=circular&colorBy=…`), so a link can show a tree exactly
as you left it: the address bar is that link while the tree is open, and copying it from
there is the safe way to make one (an address holding `&`, `#` or `+` must be
percent-encoded inside `?url=`, which the page does). The browser fetches
the file itself; nothing passes through a server of ours, and no cookies or referrer are
sent. The address must be `https://` (a browser lets an https page read nothing from `http://`), and **its server must allow other web
pages to read the file** (CORS): GitHub's raw files and gists do, many others do not, and
then the page says so and the file has to be downloaded and dropped in. A link to a file's
page on GitHub (`github.com/…/blob/…`) is fetched from its raw address for you.

## Metadata tables

A **metadata table** adds data to a tree's tips: tab-, comma- or semicolon-separated text, a header
row, the first column naming the tip and every other column a piece of data.
On the [open page](https://cmzmasek.github.io/archaeopteryx-js/open.html)
drop, choose or paste the table before or after the tree (a table pasted
first waits for the tree; one added while a tree is showing joins it and the
view relaunches), and the toolbar says how many columns joined how many tips,
with the rows that matched no tip and the tips without a row a hover away.

Each column becomes a node property (`meta:` plus the header, so "Collection
Date" comes back as `Collection Date` in every menu; a header that already
reads as `namespace:name` is kept as it is). From there nothing is special:
the columns are offered for **Color-by** and **Shape** by the same rules as
any property, with the same legends; they are **search** fields, typed
numeric when every filled cell is a number; the numeric ones become **heat
map** columns; they appear in the **node data**; and they are written into a
phyloXML export, so a saved tree keeps them. Tip names are matched exactly,
then case-insensitively; empty cells add nothing; a column the tree already
carries under the same ref is replaced by the table's values. Quoted cells,
`#` comment lines, blank lines and Windows line ends are fine.

The node menu's **Download Ext. Node Data** writes the other direction: the
tips under a node as a tab-separated table, header first, with the desktop
Archaeopteryx's column names (`name`, `taxonomy_scientific_name`, …,
`branch_length`, then one column per property ref). A column no tip fills
is left out, and a `node_id` column comes first when tip names are blank or
repeated. Such a file opens again as a metadata table. What a tip states of
its branch is not changed by a table: a cell is left alone where the tip
carries that field with `applies_to="parent_branch"`, and a column named
`aptx:branch_event` adds nothing (the report counts both as `onBranch`).

Embedders do the same in two lines, before `launch()`
(`joinMetadataTable` throws on a table without a header or with fewer than
two columns):

```js
const tree = archaeopteryx.parseTree(name, treeText);
const report = forester.joinMetadataTable(tree, tableText);  // {columns: [{header, ref, datatype, filled, onBranch}], tips, matchedTips, unmatchedTips, unmatchedRows, properties}
archaeopteryx.launch('#tree', tree, config);
```

## Searching

Two search boxes (A and B), each with its own **field** menu (built from what
the tree actually carries: names, taxonomy and sequence fields, every custom
property, branch lengths, confidences, the events stated on branches (**Branch
Events**, such as mutations; **Any Text** reads them too), structural values) and **match mode**
(contains / starts with / ends with / whole word / regex for text;
`= ≠ < ≤ > ≥` and range for numbers). Inside one text box, `,` means OR and
`+` means AND (not in regex mode). While both boxes hold a search,
**Combine A & B** appears and keeps them independent, intersects them (A AND
B) or unites them (A OR B). **Match case** and **Inverse** apply to both;
Inverse selects, among the nodes that carry the field, those that do not
match.

Hits are hard to miss: their labels take the search colour **in bold**, a
translucent **halo** stands behind each hit (pulsing while there are at most
1,000 hits), and everything that is *not* a hit fades. The fading is the
desktop's "dim non-matches", engaged only while at least one hit is on
screen, so a fruitless search never washes the tree out. A collapsed clade
holding a hit counts as on screen: it stays bright, its wedge outlined in the
search colour and its label counting the hits. The **overview** miniature
marks every hit as a dot in the same colour, and a **◀ k / N ▶** navigator
appears under the search boxes: each press centres the previous or next hit
in the viewport, wrapping around. A collapsed clade holding hits is one dot
and one stop.

**Show Only Matches** (under the search boxes) turns the search into a
filter: while it is ticked and the view holds a hit, every tip that is not a
hit is taken out of the picture and the tree is laid out on the rest, so
forty tips out of thirteen thousand fill the window. A tip speaks for
itself, and an ancestor only for the tips that say nothing: a hit on an
internal node by its name, its taxonomy, an event on its branch (a mutation:
every tip below carries it) or a number of its own (branch
length, confidence, clade size, depth) means the clade, and all its tips
are shown; a hit there in a metadata or sequence field (a host or a region
the file states on ancestors too) stands only for the tips below that carry
nothing in that field, up to the next ancestor stating another value, so an
ancestor placed in Europe shows no tip sampled in Asia (nor does the set of
states a reconstruction gives an ancestor, `region_set` beside `region`,
or its `region_confidence` and `region_entropy`:
a tip stating the trait has spoken there too). With two searches
combined by AND a tip is shown where both speak for it (a clade one names,
a host the other finds). Under Inverse the tips alone count, and hits that
speak for no tip hide nothing. A
clade left with one branch is drawn straight through, every length as it is,
so each tip keeps its distance from the root; a collapsed clade stays a fold
where it holds a hit. A chip at the head of the legends, **"40 of 13,246 tips
shown"**, says so on screen and in a downloaded picture, and its × brings the
rest back. Legends, the alignment, the heat map's rows and the hit navigator
describe the tips shown. The tree itself is not changed: a search still
looks at every tip of the view (its suggestions too), a re-rooting, a new
order and the representative tips are worked out on the whole tree, and a
phyloXML, Newick or Nexus download holds every tip; the TSV and FASTA
downloads list the tips shown, and the Download menu says so. The heat map
keeps the whole tree's columns and scale (in a subtree view: those of the
subtree's tips shown). Deleting a subtree is not offered
while tips are taken out. A click on the count of a legend row is a shortcut
to it: Search A is set to find exactly that row's tips (every spelling the
legend folded into the row, as a regular expression) and the switch is turned
on. While it is on, the rows it took out stay listed, dimmed, so the
next click goes straight to another value (a file lists only the rows its
picture shows). On a tree with a numeric date field (a metadata field named `num_date`,
as Auspice and TreeTime trees carry) two sliders under **Dates**, From and To,
do the same for a span of time: a move sets Search B to a range of that field,
and the whole range clears it again. Both shortcuts untick Inverse, and where
the other search box holds a search they set Combine to A AND B, so the two
narrow each other. A search without a hit hides nothing, and a note
in the chip's place says so ("No tip matches: all 17 shown"); a downloaded
picture leaves the note out. A shared view carries it as `onlyMatches`.

**Create tree from the tips shown** (the button under the switch, greyed
until a search is holding tips back) keeps what the filter is showing: the
tips in the picture are cut out into a tree of their own, which joins the
tree menu and opens, exactly as *Select Representative Tips* does with the
tips it keeps. The new tree is named `<parent>_40tips` and its description
says how it was made — *Kept the 40 tips shown by the search for "cow" in
Any Text (contains) in tree named "swine_flu" with 13246 tips.* — so a
phyloXML download carries the provenance. A clade left with one branch has
its lengths summed into the branch above, so every tip keeps its distance
from the root. The tree it came from is left as it is, filter and all; in a
subtree view the button is greyed, and says to return to the whole tree.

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
| ⌘⇧→ / ⌘⇧← | Ctrl+Shift+→ / ← | Zoom in / out horizontally (radial layouts: rotate / rotate back) |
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
| Esc or Home | Esc or Home | Back to the whole tree, the launch view. While the viewer [fills the window](#filling-the-browser-window), Esc goes back to the page instead and resets nothing (Home still resets) |
| O | O | Move the overview to the next corner |
| Page Up / Page Down | PageUp / PageDown | Larger / smaller font |

Mouse wheel, also the same everywhere: plain, over the tree, zooms both
axes; **Shift** vertical only; **Shift+Alt** (macOS: Shift+Option)
horizontal only; **Ctrl+Shift** the font size. In the radial layouts every
wheel zoom is the one uniform zoom. Inside a text box only the combos that
cannot interfere with typing fire (fit, zoom, go to search, next / previous
hit, the list); the plain keys never do. The letters follow the desktop
Archaeopteryx where it has the action (its Alt+O, Alt+U, Alt+E and ⌘0, ⌘G).
There is no key for re-rooting. On Linux, Ctrl+Shift+U inside a text field
is the desktop environment's Unicode entry, and stays with the text field.

## Sharing a view

A view is what you made of a tree with the panel: the layout and display
type, which labels show, the colour and shape fields and whether the colour
field colours the branches, both searches with their options and whether
only their matches are shown, the clade you switched to, the clades you collapsed, a
ladderizing and a midpoint, MAD or best-clock re-rooting, the font, node and
branch sizes, the rotation and label direction, whether the branches show
time or divergence, the scale bar, axis and grid, the tracks (which are
shown, the domain and gene tracks' settings, the heat map's column order,
including one you arranged by hand, and whether the alignment is summarised
as a logo) and the clades by rank: the rank, the mark style, and whether the
subtrees are coloured and the clades marked. On the demo pages it rides in
the URL's `#` hash and follows every change, so the address bar is always a
link to what is on screen: copy it (**Copy link to this view** in the
toolbar) and the recipient opens the same tree in the same view. Opening
your own file keeps the view in the hash too, so the same file reopened at
that address comes back as you left it. Zoom, pan, the legend's position and
the node selection are not part of a view; a shared view opens fitted.

In a file holding **several trees** each tree keeps its own view, so moving
between them with the picker brings each tree back as you had it. A tree not
opened yet takes over only the geometry of the tree you come from (layout,
display type, sizes, rotation, label direction), less what its own saved
figure states. The hash holds the view of the tree on screen (and which tree
that is), so a link opens that tree the way it looks; the other trees' views
last as long as the page does.

Embedders get the same four pieces: the handle's `getViewState()` and
`applyViewState(state)`, the config's `view` (open straight into one) and
`onViewChange(state, encoded)` (called when it changes), and
`archaeopteryx.encodeViewState()` / `decodeViewState()` for the hash form
(every key the state can hold survives the hash: a test reads `getViewState`
and fails on any key the codec does not know), which reads like
`layout=circular&colorBy=tax:common_name&font=9&show=name,external&collapsed=12,44&a=HUMAN&af=Any+Text&am=contains`.
Nodes are named by their launch-time preorder index, so a view belongs to
the tree it was made on; a key a view leaves out keeps its current value
(except the two searches, which a view without them clears), and anything
that does not fit the tree is skipped.

## Protein domain architectures

A tree whose tips carry `<domain_architecture>` elements (a protein's length
and its domains, each with a position and, usually, an E-value) draws them as
**domain tracks** beside the tips: a thin grey backbone as long as the
protein, with a rounded box per domain at its residues. One scale serves the
whole tree, so lengths compare across tips. Boxes are coloured by domain name
from the Tableau palette and carry the name when it fits. The tracks appear
from the start whenever a tree carries them; the **Domain Architectures**
checkbox under Display Data toggles them, and the panel section of the same
name holds the controls:

* **Track width** `−` / `+` — the longest architecture's track starts at a
  quarter of the window and scales by 0.8 / 1.2 per press (hold to repeat),
  between 20 and 2,000 px.
* **E-value ≤** `−` `10⁻³` `+` — only domains at or under the threshold are
  drawn; each press moves it by a factor of ten, from `10⁻²⁰` to `10³`. The
  colours are dealt again to the names that remain, in sorted order.
* **Labels** — `On domains` (the default), `Legend` (a draggable card, at
  home in the bottom-right corner, double-click to send it back: one row per
  drawn name with its box count, in the order the names first appear down
  the tree), or `None`.
* **Glow** — a soft glow in each domain's own colour around its box.

The config keys are `showDomainArchitectures`, `domainLabels`, `domainGlow`
and `domainEvalueExponent` (see [Configuration](#configuration)).

**Hovering a domain** reads it out: its name, its E-value where it has one
(small ones keep their exponent, `7.20e-117`), the residues it spans with its
own length and the protein's, the tip it belongs to, and its accession where
the file carries one. **Clicking the box** looks the domain up at InterPro:
the Pfam entry where the domain's `id` is a Pfam accession (`PF00931`; a
version suffix is ignored), a text search by the domain's name otherwise
(phyloXML's domain `id` is optional). Only the domain boxes take the mouse,
so the tree behind the track stays clickable.

In the circular and unrooted layouts the tracks ride each named tip's spoke
outward and carry no names of their own (the legend still works); they need
radial labels, which switching layouts turns on. An architecture goes with
its name: where the crowding rule has taken a tip's name away, its track is
left out too. With the name fields switched off the rule hides nothing, and
every track is drawn.

A malformed domain (a missing or impossible position) is skipped and counted
in a console warning, never fatal. The E-value is optional: a domain without
one (the attribute missing, or the desktop's `-1.0` for none) is drawn
whatever the threshold, and its readout names no E-value. The tracks are part
of the SVG, PDF and PNG exports. This is the desktop's domain display, drawn
to the same numbers (`test/domain_test.js` holds them); the geometry and the
colour rules are in [The domain tracks](#the-domain-tracks).

## Genome regions

A tree whose tips are genomes can carry (part of) each genome: its genes as
`<sequence>` elements, one per gene, each with a `<location>` on a contig and
its family in an `<annotation ref="…">`, plus one `<sequence type="dna">`
record per contig. The viewer draws them as a **gene track** beside the
tips: a thin backbone per genome with an **arrow per gene**, pointing by
strand, coloured by family, on one scale shared by the whole tree so
distances compare across genomes. The rows are **anchored**: the anchor
family's gene sits at the same place in every row, pointing right, and the
neighbours follow (a genome carrying it on the other strand is mirrored), so
gene order, inversions, insertions and deletions read down the tree, as in
BV-BRC's Compare Region Viewer. A family met in one genome only is grey, a
gene with no family lighter grey, so conserved order stands out. A bar at the
end of a backbone marks a contig end; the track's own scale bar under the
rows reads in kb (bp under 1 kb). The track appears from the start whenever
some tip carries two or more genes; the **Genes** checkbox under Display Data
toggles it, and the **Genome regions** section holds the controls:

* **Track width** `−` / `+` — the widest row starts at a quarter of the
  window and scales by 0.8 / 1.2 per press (hold to repeat), between 20 and
  2,000 px.
* **Anchor** — `Auto` (the family single-copy in the most genomes, at least
  half of them; the choice is named), any family single-copy in two genomes
  or more, or `None`, which left-aligns the rows.
* **Family** — which annotation namespace colours the genes and anchors the
  rows, offered when the genes carry more than one (a BV-BRC export carries
  both PGfams and PLfams).
* **Labels** — `On genes` (the symbol, when it fits), `Legend` (a card of
  the families with their commonest product and genome counts, draggable,
  double-click to send it home), or `None`.

The config keys are `showGenes`, `geneAnchor`, `geneFamily` and `geneLabels`
(see [Configuration](#configuration)).

**Hovering an arrow** reads the gene out: symbol, product, family, location,
length, the tip it belongs to and its accession. **Clicking** it opens the
BV-BRC feature page for a BV-BRC feature id (`fig|…`), the UniProt entry for
a UniProt accession, or NCBI's protein page for a GenBank / RefSeq one. In
the circular and unrooted layouts the arrows ride each named tip's spoke, as
the domain tracks do, and both tracks can show at once, the genes past the
domains. Whole genomes are for viruses; a bacterial genome is shown as a
window of a few dozen genes around a gene of interest, chosen by whoever
writes the file. The tree is labelled by node name: a genome's sequences
describe the region beside the tip, not the tip.

The file is plain phyloXML: `<location>` is the schema's "location of a
sequence on a genome/chromosome", an annotation's `ref` its reference to an
external database.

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
another order is refused, here as in the desktop Archaeopteryx, with an error
that names the two elements and the line; only the order is judged.

A location is `contig:start-end(+)`, 1-based and inclusive, split on its last
colon. A located sequence **with** a strand is a gene; one **without** is the
contig's record, whose span says where the contig ends. The record comes
first because a tip's first sequence is "the" sequence to every other reader.
One contig is drawn per genome, the one with the most genes: genes on a
second contig are not drawn, and a location not in the grammar is skipped;
both are counted in a console warning. Where a gene carries several families
in one namespace, the smallest ref counts, as in the desktop.

The demo is synthetic
([Genome regions](https://cmzmasek.github.io/archaeopteryx-js/demo.html?tree=genome_regions),
twelve genomes with one row per rule: an inversion, a deletion, two
insertions, a mirrored genome, a contig end, two contigs, overlapping genes,
a doubled anchor); `test/gene_test.js` pins its numbers. The model, the row
geometry and the link rules are in [The gene track](#the-gene-track).

## Sequence alignments

A tree whose tips carry `<mol_seq is_aligned="true">` can show the alignment
as a residue track beside the tree, in the rectangular layout only (an
alignment is inherently horizontal). Such a tree opens **without** the track,
in both programs; the **Alignment** checkbox under Display Data turns it on,
and `showMsa: true` in the config, or a file's figure saying
`show.SHOW_MSA=true`, opens with it. Amino acids use a physico-chemical
colour scheme, nucleotides one colour per base (which of the two is decided
from the residues themselves), and gaps are faint dashes that join into
lines, so indel blocks read at a glance.

A long alignment shows a scrollable **window** (at most about 60% of the
display): use the navigation bar at the window bottom (a slider, paging
buttons and a jump-to-column box), or roll the mouse wheel over the track;
the tree itself never moves. Under the rows sit a **conservation** bar per
column with the consensus residue beneath it, and a 1-based **column ruler**.
The conservation is scored over the tips of the tree or subtree shown,
collapsed clades' tips included; the caption says how many (`n = 16, 4 in
collapsed clades`), and on a band too narrow for that leaves out the
collapsed part first, then the count. **Hover any residue** for its alignment
column, its position within that sequence's own ungapped residues, its full
name, class, and Kyte-Doolittle hydropathy. To find a motif, pick
**Molecular Sequence** in a search box: it matches the residues as written,
gap characters included, as the desktop does.

**Sequence Logo** (the checkbox under **Alignment**; `showMsaLogo` in the
config, which also opens the track) replaces the conservation bar and the
consensus with a **logo**: a stack of letters per column, as tall as that
column's information content in bits and shared out by residue frequency,
most frequent on top, the display the MEME Suite and WebLogo draw. A
conserved column is one tall letter, a variable one a short pile, and the
caption gives the scale (0 to 2 bits for nucleotides, 0 to 4.3 for amino
acids).

Like the conservation bar, the logo summarises **the tips of the tree or
subtree shown**, so entering a clade gives that clade's motif rather than the
file's, and its caption carries the same count (`n = 12`). Gaps are not a
letter: frequencies are taken over the residues present, and the stack is
then scaled by the column's occupancy, so a column held up by two sequences
out of fifty draws short rather than perfectly conserved, and an all-gap
column draws nothing. There is **no small-sample correction**, which on a
three-tip clade would subtract more than the maximum and leave the column
blank: read `n` and judge.

Alignments arrive with the tree: as phyloXML `<mol_seq is_aligned="true">`
elements, or in a **Nexus** file whose characters matrix accompanies its tree.
The **Nexus** entry in the Download menu writes the current tree *and* its
alignment back into one Nexus file (Taxa, Characters and Trees blocks), in the
same bytes the desktop Archaeopteryx writes: a row per taxon rather than per
sequence, so a tip carrying no sequence gets a row of the missing symbol `?`
and the matrix covers every taxon the file declares. Reading it back, such a
row is absence of data and not a sequence of question marks. Residues from a
Nexus matrix are normalised as the desktop normalises them: raised to upper
case, `.` read as a gap, and anything outside the declared alphabet read as
the unspecified residue, `X` for protein and `N` for nucleotides, so the
missing symbol `?` arrives as `X` or `N`. A phyloXML `<mol_seq>` is kept
exactly as written, by both programs. Sequences of *unequal* length cannot
form a character matrix, nor can those of two tips sharing one taxon label:
the sequences are then not written, the file says why in a bracketed
comment, and the Nexus entry of the Download menu says so before you choose
it.

The track's geometry, the palettes and the scoring are in
[The alignment track](#the-alignment-track).

## Heat maps

A tree whose tips carry numeric fields can show them as a **heat map** beside
the tree: one row per tip, one column per field, each cell coloured by its
value. The columns stand on the tips' common edge; in the **circular** layout
that edge is a ring, so each column becomes a concentric ring past the
labels, and the unrooted layout has no such edge, and so no heat map. Turn it
on with the **Heat Map** checkbox under Display Data; it is offered whenever
the tree has two or more numeric per-tip fields.

Every column is painted on **one shared scale**, so a colour means the same
number wherever it appears. In a **subtree view** the heat map is the
subtree's: only the columns its tips carry, on a scale over its own values,
ordered and clustered over its tips, so a colour means the same number
within a view, not across views. Collapsing a clade changes none of this.

The columns are the numeric fields the **Color by** menu offers, so the two
agree about what the tree holds, plus a field with **one value on every
tip**, which has nothing to colour by but is a column all the same (a
single-copy core gene is a column of 1s).

Where a cell is at least 5 px on screen, each cell is drawn on its own with a
**thin border in its own hue, darker** (0.75 px at any zoom), so a block of
equal values still reads as a block and each cell can be counted. Smaller
cells, or a matrix of more than 60,000 cells, are drawn as merged runs of
equal colour, and zooming across that threshold switches between the two.

A cell **nobody filled in** is drawn as an outlined empty box, never as the
scale's low end, and no column order reads it as 0: on a presence/absence
matrix a missing field is not an absence. The key beside the scale names it.

**Hover any cell** for its tip, the column and its value (or `not assessed`)
and the scale it was coloured against. The column names stand under the
matrix, turned; a matrix with more columns than will fit shows a window and
says so (`Columns 1–240 of 400`), which the mouse wheel over the matrix
scrolls.

**Order columns** (in the Heat Map section of the panel) decides where the
columns go:

* **As in the input** keeps the order the file lists the fields in, which
  keeps a producer's grouping (core genes, then resistance, then prophages)
  intact even where some tips are missing a field. Because phyloXML gives
  every node its own property list, the option's tooltip says whether that
  really is the input's order or only the order most tips agree on.
* **Clustered (co-occurrence)** and **Clustered (ignoring shared absence)**
  put columns that behave alike side by side and draw the clustering as a
  **dendrogram above the matrix** (a clustergram). Both are complete-linkage
  hierarchical clustering, written to give the same answer as R's
  `hclust(dist(t(m)), method = "complete")`, and the same as the desktop;
  they differ in what "alike" means. *Co-occurrence* uses Euclidean distance,
  the default of R's `pheatmap`, `heatmap.2` and `ComplexHeatmap`. *Ignoring
  shared absence* uses the **Bray–Curtis** dissimilarity (R `vegan`'s
  `vegdist` default; on 0/1 data exactly the Sørensen–Dice dissimilarity).
  Euclidean distance has the *double-zero problem*: two genes both **absent**
  from the same strains count as agreeing there, so on a sparse pan-genome
  the rare genes cluster together merely for being rare. Bray–Curtis leaves
  out a tip where both columns are 0 instead.
* **Alphabetical** sorts by column name, ignoring case; **Frequency** puts
  the highest mean value first, over the tips that have a value.
* **Manual** is your own order. **Reorder columns…** opens a list you can
  drag (or move with the arrow keys) into any order; doing so sets Manual,
  and nothing re-sorts a manual order. *Automatic* in that dialog hands the
  order back to the data.

A heat map opens on a clustered order, decided by its values: **Bray–Curtis
where the matrix has zeros to ignore and nothing negative, Euclidean
otherwise** (Bray–Curtis is meant for values 0 or more; on years or
coordinates it reads magnitude instead of pattern). Set `heatmapColumnOrder`
to override; an explicit choice is never re-derived.

A manual order rides in a shared view, so a link reproduces the figure
exactly; a column it does not name (one added by an edit, or a table joined
since) follows the ones it does. Arranged while a subtree is on view, the
order covers that subtree's columns; the others keep their places in the
whole tree's order.

The dendrogram is drawn only when it describes the columns on screen: never
over a scrolled window, and never over the rings, where it would have to
bend.

Sørensen, T. (1948) *Biol. Skr.* 5, 1–34 · Bray, J.R., Curtis, J.T. (1957)
*Ecol. Monogr.* 27, 325–349 · Eisen, M.B. *et al.* (1998) *PNAS* 95, 14863–8.

Heat-map data arrives with the tree, as phyloXML `<property>` elements on the
tips (`<property ref="meta:recA" datatype="xsd:integer" applies_to="node">2
</property>`), or from a **metadata table** joined to it on the open page: a
table's numeric columns become heat-map columns like any others. The model,
the geometry, the distances and the rings are in
[The heat map](#the-heat-map).

**A file can open straight into its matrix.** The desktop Archaeopteryx
stores its figure setting as one property of the phylogeny, directly under
`<phylogeny>`:

```xml
<property ref="aptx:figure" datatype="xsd:string" applies_to="phylogeny">v1;columns=pgfam:PGF_00019355\sMATRIX\sCIRCLE\sfalse\ppgfam:PGF_00019313\sMATRIX\sCIRCLE\sfalse</property>
```

When it names two or more `MATRIX` columns the tree has, the tree opens with
the heat map on, showing **only those columns, in that order** (the order is
then `manual`, and **Order columns** can still change it). Other column types
are the desktop's and are not drawn here. Only a property directly under
`<phylogeny>` counts: an `aptx:figure` on a clade, where desktops 0.11.117 to
0.11.172 wrote it, is ignored and left out of what is saved; the phylogeny's
own is saved back unchanged. An explicit `showHeatmap`, `heatmapColumnOrder` or `heatmapManualOrder`
in the config wins over the file.

**The figure's Color-by is honoured too.** Its `colorby=` names the field the
desktop coloured by, as that field's ref (`vipr:Genus`; a built-in slot such
as `tax:code`), and the tree opens coloured by it when it offers that field;
a field it does not offer warns and yields to the automatic choice (the
desktop takes any ref unchecked). An empty `colorby=`, saved while Color by
was off, opens the tree uncoloured, and it stays so; a figure without the
key leaves the choice to the viewer. An `initialVisualization` in the config
wins over the file.

**The figure's switches are honoured too**, in place of the load-time
guesses, as on the desktop, for every switch this viewer has a control for:

* `displaytype=` — `CLADOGRAM`, `ALIGNED_PHYLOGRAM` or `UNALIGNED_PHYLOGRAM`
  (a tree without branch lengths still opens as a cladogram, and the unrooted
  layout cannot align);
* `layout=` — `RECTANGULAR`, `CIRCULAR` or `UNROOTED` (the desktop's other
  rectangular-family layouts open rectangular);
* `labeldirection=` — `HORIZONTAL` or `RADIAL`, the radial layouts' label
  direction;
* the display switches `show.WRITE_CONFIDENCE_VALUES` (Confidence),
  `show.WRITE_EVENTS` (Node Events), `show.USE_STYLE` (Visual Styles),
  `show.SHOW_DOMAIN_ARCHITECTURES` (Domain Architectures), `show.SHOW_MSA`
  (Alignment), `show.SHOW_GENES` (Genes), `show.DISPLAY_EXTERNAL_DATA` and
  `show.DISPLAY_INTERNAL_DATA` (Ext. and Int. Labels), besides
  `show.SHOW_PROPERTIES` and `show.SHOW_NODE_NAMES` (see
  [Metadata in the label](#metadata-in-the-label)). A `show.` key with any
  value names its switch: `true` (case aside) is on, anything else off, as
  the desktop reads it. `show.WIDTH_BRANCHES` is not asked: a file's branch
  widths are always drawn here;
* the gene track's keys, in this viewer's config words: `geneanchor=`
  (`auto`, `none` or a family ref), `genefamily=` (`auto` or a namespace)
  and `genelabels=` (`none`, `genes` or `legend`; another word is not read).
  A namespace or a family the tree's genes do not carry is noted in the
  diagnostics and yields to the automatic choice.

A `layout`, `showMsa`, `showDomainArchitectures`, `showGenes`, `geneAnchor`,
`geneFamily` or `geneLabels` in the config wins over the file. In a file of
several trees, a tree's own figure also wins over the layout, display type
and label direction carried from the tree shown before it.

## Time trees

A **time tree** is drawn against time: a tree whose ancestors carry phyloXML
`<date>` elements, at least two of them and more than half of the internal
nodes, the root included (the rule the desktop shares). Ages (`unit="mya"`
and friends) get the **geologic axis**: two rows of ICS intervals in their
official colours (Period over Epoch for most trees, coarser pairs for
Precambrian-deep ones, Series over Stage for a tree within one or two
Series), plus a "Ma before present" ruler. Years (`unit="year"`) get a
labelled **calendar axis**. A date without a recognised unit draws no axis.

Dates on the tips alone make no time tree: a divergence tree whose tips
carry their sampling dates keeps its scale bar, and those dates serve the
[clock plot](#clock-plot) and the Tree properties instead; nor do a couple
of calibration ages among otherwise undated ancestors. There is no per-tree
override: a tree whose branch lengths are years but whose ancestors state no
dates has no time axis here (the desktop offers one in its Settings). The
layout never changes: time is an overlay calibrated by the dates, so it also
works for a fossil-only tree, where the axis stops at the youngest tip and
labels that age (the ammonite demo ends at the K-Pg, 66).

Nodes with a date **range** (`minimum`/`maximum`; minimum is the younger
bound) draw uncertainty bars: translucent blue **HPD age bars** on internal
nodes, and on tips whatever the axis says the range means. On geologic time
that is a fossil's observed range, sepia **FAD/LAD bars with end caps**; on
calendar time the uncertainty of a **sampling date**, drawn like an age bar,
slimmer, and only when it has a width. Node tooltips show the date.

The **Scale Axis** checkbox under Display Data toggles everything; it is on
from the start for a tree shown in time, and the axis needs a phylogram and
the rectangular or circular layout. Under a rectangular tree the axis stays
in the window: it rides at the tree's bottom edge and is held at the
window's bottom once that edge is out of view. In **circular** the bars run
along each node's spoke (on through the centre where a range reaches back
past the root's own age), the ruler runs out from the root along the gap
between the last tip and the first, turning with the tree, and a geologic
axis lays its intervals down as coloured rings. **Scale Grid** (off by
default) adds faint lines, or rings, at the fine interval boundaries or the
calendar years. Detection, calibration and the banding ranks are in
[The time axes](#the-time-axes).


### Time | Div

Where a tree can be laid out by **time** and by **divergence**, a
**Time | Div** switch appears beside the phylogram buttons (⌘⇧X). Two kinds
of tree state a divergence: an Auspice build, on its nodes (`div`), and a
BEAST clock-model tree, as a clock `rate` on every branch: its branch
lengths are time, and its divergence is each length times its rate, in
substitutions per site. A tree with neither has no second layout. A rate or
a recorded divergence is a plain decimal number (`0.01abc` is not one); a
negative divergence is a value, drawn at 0.

The switch is offered only when both layouts can state **every** branch
(every node dated, every branch with a length, and divergence on every node
or a rate on every branch) and each picture has some depth. A value the file
states counts, whether zero or negative; where one is missing the switch is
withheld rather than a branch drawn at a length the file never gave. Whether
the two pictures differ is not asked: a strict clock's divergence is its
time at another scale, and it is offered like any other.

Back in Time the tree has exactly the lengths it arrived with. A span that
runs backwards (a child dated before its parent, which real Nextstrain
builds state) keeps its sign, and is drawn at length 0 like any negative
branch length. The switch acts on the whole tree, also from a subtree view,
and a node deleted meanwhile leaves the branch that takes its place spanning
what both spanned, in either layout. The time axis is hidden while the
branches show divergence, and the Scale Axis measures distance instead. Each
layout stamps the tree's `branch_length_unit` (`subs/site`; for time the
dates' unit, or `time`), so a tree saved while Div is on screen says so and
opens again showing divergence. All of this is shared with the desktop.

### Clock plot

Beside the switch, a **Clock plot** button opens a panel that plots each
tip's **date** against its **divergence** from the root, with a straight
line through the tips: the root-to-tip plot of TempEst and TreeTime, and
Auspice's clock view. Under the plot:

- **Rate** — the slope of the line: substitutions per site per year (per
  unit of the tree's dates where they are not calendar years). Negative
  where the tips' divergence falls with time.
- **Root date, by the line** — the date at which the line comes down to the
  root's divergence (`none` where divergence does not rise with time) — over
  **Root date, in the tree**, the one the tree states. How far apart they
  are is the point of showing both.
- **R²** and the number of **Tips** in the fit.

The line is ordinary least squares over the **tips only** (an ancestor's
date was inferred, usually with a clock, and counting it would have the
estimate confirm itself) and is not forced through the root. Tips share
ancestry, so R² describes the fit and is no significance test. On a BEAST
clock-model tree the divergence *is* each branch's time × its clock rate, so
there the plot shows the model's rates, not a measurement of its own (a
strict clock is a perfect line), and the panel says so.

The panel is **linked to the tree** and stays open while you work in it
(drag it by its title):

- a point wears its node's colour in the tree: the Color visualization,
  search hits, the selection;
- pointing at a point lights its node in the tree (the collapsed clade
  holding it, if it is hidden in one), and pointing at a node in the tree
  rings its point;
- **clicking** a point selects or deselects its node, and **dragging** a box
  selects the tips in it. This is the tree's own selection, so an outlier
  found on the plot is found in the tree. **Deselect all** clears it;
- tips with one date and one divergence (identical sequences sampled on one
  day) are drawn on one spot, and that dot answers for all of them: the
  readout says how many tips are there and names the first five, all of them
  light up in the tree, and a click selects them all (or deselects them all,
  where all were selected);
- in a subtree view the plot is the clade's, with the clade's own line (no
  line where the clade has fewer than three tips or one date).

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
  dated**: the tree a root-to-tip plot is run on *before* dating, TempEst's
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
  missing. On such a tree the re-root button also offers **Best clock
  root**, which puts the root where this line fits best (see
  [Rooting](#rooting)), unless the tree may not be re-rooted: one that
  states events on its branches, such as a TreeTime tree with mutations,
  has the plot and not the root.

The model's functions and the panel's internals are in
[The clock plot](#the-clock-plot).

# forester.js
forester.js is the tree library the viewer is built on: it parses, traverses,
re-roots, measures and writes phylogenetic trees, and it runs in Node without
a browser.

## forester.js Example

This example parses a New Hampshire (Newick) string into a tree object,
traverses it in pre- and post-order, and writes it back as New Hampshire.
Inside this repository the module is `./forester`; from the installed package
it is `require('archaeopteryx/forester')`.

```js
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

This section describes how to embed Archaeopteryx.js: its entry points, how to
load it, and its one configuration object. It is written against the current
source; if something here disagrees with the code, the code is right and this
is a bug.

## The entry points

```js
// parse and launch in one step (what most callers want); fetch the file
// content yourself -- the library does no networking. A file holding
// several trees is launched with all of them.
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

`parseTree` and `parseTrees` pick the parser from the content and the file
name: Nexus, Auspice (Nextstrain) JSON, phyloXML, otherwise Newick. The
parsers can also be called directly: `archaeopteryx.parsePhyloXML(data)`,
`parseNewHampshire(data)`, `parseNexus(data)` and `parseAuspiceJson(data)`.

The mutations a file states for a branch are read as branch events, one
`aptx:branch_event` property each on the branch above the node, and drawn
under the **Branch Events** switch. A branch shows its first three events
and then how many more it has (`S:D614G, S:N501Y, nuc:A123G, +5 more`);
all of them are in **Display Node Data** and in a saved file, and the
hover readout lists the first ten. From an Auspice / Nextstrain JSON
(`branch_attrs.mutations`): `<gene>:<mutation>` for each gene list, the
genes in code-unit order of their names, then `nuc:<mutation>` for the
nucleotide list. From a Nexus annotation `mutations="A123G,G468A"`
(TreeTime): `A123G`, `G468A`, each as the file states it, with or without
a gene of its own (`S:D614G`); a piece that does not read as a mutation
(`3`, `none`) is left out. No `nuc:` is put in front: such a list does not
say whether its changes are of nucleotides or of amino acids, so the same
TreeTime run reads `nuc:A123G` from its JSON and `A123G` from its Nexus.
The text field (`treetime:mutations`) stays beside the events as the file
wrote it. An entry that is empty or no text is skipped. A tree written
to Newick or Nexus does not carry them; phyloXML does.

Both entry points take **exactly** the arguments shown, and `config` is
optional (`archaeopteryx.launch('#phylogram1', tree)` works). A call with the
trailing arguments of version 2 (the separate settings bag,
`nodeVisualizations`, `nodeLabels`, `specialVisualizations`, the positional
Newick parse options) **throws** with a message saying where each one went:
everything is in the **one config object** (`internalNumericLabels` is a
config key; `labelProperties` sets the starting label fields where the automatic
choice is not wanted).

`container` is a **CSS selector or the DOM element itself**; one that cannot
be resolved **throws**. Both entry points return a **viewer handle**:

```js
viewer.getSelectedNodes(); // the node-menu selections (enableManualNodeSelection)
viewer.ready;              // a Promise: resolved once the tree is drawn
viewer.getViewState();     // the view, and viewer.applyViewState(state):
                           // see "Sharing a view"
viewer.destroy();          // unmount COMPLETELY: the container DOM, the node
                           // menu / dialogs / alignment scroller, the window
                           // resize listener and every page-level key/wheel
                           // handler; a later launch() works normally
```

**Big trees draw on the next frame.** From 5,000 nodes, `launch()` does all
its validation, shows a "Drawing N nodes" card over the tree area and
returns at once; the draw runs one frame later, so the browser can paint the
card instead of appearing frozen. Every error still throws synchronously from
`launch()`; only the draw is deferred. `viewer.ready` resolves when the draw
has run (immediately for a smaller tree, which draws synchronously), so wait
on it before reading the tree's DOM:

```js
const viewer = archaeopteryx.launch(container, tree, config);
await viewer.ready;   // the SVG exists now
```

Later redraws (a checkbox, a slider, a search, the mouse wheel) run on the
next animation frame for a tree of any size, and every redraw requested before
that frame collapses into one: a wheel flick is one redraw, not one per notch.
A "Redrawing" card appears only when the tree's previous redraw took 300 ms or
more on the computer it runs on.

The one part the library cannot defer for you is your own parse of a big
file before `launch()`. `archaeopteryx.busy()` shows the same card for that,
yields a frame so it paints, runs your work, and removes it:

```js
archaeopteryx.busy(container, 'Reading ' + name, sizeMb + ' MB', function () {
    const tree = archaeopteryx.parseTree(name, text);
    viewer = archaeopteryx.launch(container, tree, config);
});
```

Pass `document.body` as the container for a whole-page card. Without the work
function, `busy()` returns a function that removes the card, and the yielding
is up to you.

One viewer per page: the library keeps its display state in one place, so a
second launch, into any container, replaces the first. Launching into the
same container is the supported way to switch trees (the demo pages do
exactly that).

### Loading the library

One file, loadable every way an embedder might want it:

* **`<script>` tags**: load `d3` (v7), `sax`, `phyloxml`, `forester`, then
  `archaeopteryx`; use `window.archaeopteryx`.
* **AMD** (Dojo, RequireJS): `require(['archaeopteryx'], ...)`. The module
  reads its dependencies off the page's globals when first required (so load
  the dependency scripts first), and also sets `window.archaeopteryx`.
* **CommonJS / bundlers / Node**: `const {archaeopteryx} =
  require('archaeopteryx')`, with **TypeScript definitions** included
  (`archaeopteryx.d.ts` types the config object, the handle and the
  diagnostics report). In plain Node every **parser** works
  (`archaeopteryx.parseNexus(...)` etc.), with or without d3; only `launch()`
  needs a browser and d3. `forester` is importable as the extensionless
  subpath `require('archaeopteryx/forester')`, the one path the package's
  exports map defines for it.

Dependencies are checked when used, never at load time, and every failure
names what is missing (including "the loaded d3 is not usable as d3
version 7"). The optional export libraries are page-level globals in every
loading style: `window.Canvg` (canvg 4, for PNG), `window.jspdf` with
svg2pdf.js (for PDF).

### Diagnostics

Because dependencies are checked at use, the viewer can run half-equipped
without a word: no PDF in the Download menu, a retired config key ignored, a
forced visualization overruled, each mentioned only in the console.
**`archaeopteryx.doctor()`** says what state the program is in on this page:

```javascript
var report = archaeopteryx.doctor();
report.ok;          // false when something is wrong that nobody chooses
report.summary;     // "nothing to report", or "2 things to check"
report.problems;    // ['jspdf: loaded without svg2pdf.js: PDF export needs both, so it is off', ...]
report.notes;       // stated, not flagged
report.libraries;   // [{name, role, loaded, version, status, detail}, ...]
report.functions;   // [{name: 'PDF export', available: false, detail: 'jspdf and svg2pdf.js are not loaded'}, ...]
report.launch;      // {config, tips, tree, trees, container}, or null when no tree is on view
report.environment; // {userAgent, secureContext}
report.text;        // all of it as plain text, to paste into an issue
console.log(archaeopteryx.doctor().text);
```

It works before a launch, after a launch that threw, and in Node, and it never
throws. The same report is in the viewer: the **About** box (a click on the
program name, or the "About Archaeopteryx.js" link at the foot of **Tree
properties**, the ⓘ button) has a **Diagnostics** row that opens it, with a
**Copy report** button. The copied text is `report.text`: it includes the keys
passed to `launch()` (a string, a number or a boolean as given, anything else
as its kind: a tree or a callback is never copied) and the browser.

What is a **problem** and what is only stated:

| | |
|---|---|
| An optional library that is not loaded (canvg, jspdf, svg2pdf.js) | **stated**: "PNG export: off". Leaving one out is a site's choice. |
| Half of a pair: jspdf without svg2pdf.js, or the other way round; svg2pdf.js loaded before jspdf | **problem** |
| A library under its 2.x-era global (`window.canvg`, `window.jsPDF`) and not under the one this version reads; a `window.Canvg` without `fromString` | **problem** |
| A d3 that is not version 7 (d3 4 to 6 have `d3.zoom` and `d3.cluster` too, so the launch check lets them through) | **problem**; a d3 7 older than 7.9, or a jspdf of another major version than 4, is a note |
| `forester.js` and `archaeopteryx.js` from different releases (`forester.VERSION`) | **problem** |
| A phyloxml older than 1.1.9: one that drops something when saving, writes a node's style as the earlier releases did, saves a domain without an E-value as one of 0, or reads a file whose `<sequence>` elements are out of the schema's order | **problem**, and "Read and save phyloXML" stays **on**, since it still reads and saves |
| A phyloxml that only lays the file out differently from 1.1.9 (a newer release) | **note** |
| phyloxml or sax not loaded, or a phyloxml that cannot read or write at all | **problem** |
| What the last launch printed about its **config**: a deprecated key, an `initialVisualization` the tree cannot honour or that forces a field with too many values, or a value on too few tips, over the viewer's own choice, a `cladeRank` the tree cannot honour, a bad `pngExportScale`, a thrown `onViewChange`, and why a launch threw (`launchArchaeopteryx` included) | **problem** |
| An export that failed (a clipboard the browser refused, a canvas too large), what the viewer left out of a tree (a domain or a gene it could not place), a key of the file's saved figure it could not honour, a size setting ignored | **note**: nothing a site's configuration decides |

Only forester, jsPDF and d3's script build state a version; the others are
judged by what they do. The d3 reported is the one the viewer was handed at
load, as `launch()` uses it; a d3 with no `version` (the ES-module build a
bundler imports) is recognised by what only d3 7 has. phyloxml is given a
small tree to write, and the result is read for what the older releases are
known to do.

**While the report has a problem, a small dot follows the program name** in
the panel header, and the name's tooltip says how many. It is neutral, not a
warning colour: most of the people who see it are a site's visitors, who can
do nothing about it. Nothing appears when an optional library is merely
absent. The dot is brought up to date when a problem is recorded, when the
page finishes loading, when the pointer enters the panel, when the About box
opens and when `doctor()` is called, so a library that arrives after the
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

The viewer is drawn inside your page's document, so your stylesheet applies
to it, and a rule written for something else can reach it (for example
`.Phylogeny svg { background: #FFFFFF }`, written when the tree was the only
svg in that box, put a white square behind every icon of the control panel).
The viewer therefore states for itself what it would otherwise leave to the
page:

* **Everything it puts on the page starts from the browser's own defaults.**
  The control panel, the dialogs, the menus, the tooltip, the "working" card
  and the alignment bar are untouched by rules written with element names
  only, whichever stylesheet comes first: a reset's `* { box-sizing:
  border-box }`, a framework's `label { font-weight: 700 }` or `button { font:
  inherit }`, `svg { fill: currentColor }`. A sheet's `:focus { outline: 0 }`
  does not take the keyboard focus ring off the viewer's controls.
* **What your page hands down by inheritance stops at the viewer.** A page set
  in capitals, centred, or in a serif face does not set the panel, the dialogs
  or the tree that way.
* **The tree's svg is `svg.aptx-tree`.** Its size and its font are stated
  inline (so a page's `svg { width: 24px; height: 24px }`, meant for icons,
  does not shrink the tree), and its background is a rectangle the viewer
  draws, not the svg's own.
* **Every shape states its paint as an inline style**, in the tree and in the
  viewer's other svgs: its fill, its stroke, its opacity, a label's alignment.
  An svg *attribute* would give way to any rule of the page, such as a chart
  stylesheet's `path { fill: none; stroke: #000 }` or `text { font: 10px
  sans-serif }`. What a shape does not state it has from its parent, whatever
  the page says of a `path`, a `rect` or a `text`: bare, in a state
  (`rect:hover`), or inside a container of yours (`.chart text`). Nor does a
  page-wide `* { transition: all .3s }` make the tree ease behind its own
  redraws.
* **The icons, the logo and the clock plot** are untouched by a rule for a
  bare `svg` inside a container of yours (`.my-box svg { ... }`).

What still follows the page, on purpose: `direction`, `cursor`, `visibility`
and `pointer-events` on whatever contains the viewer.

**To restyle the viewer deliberately, name its classes**, inside a container
of your own so that your rule outweighs the viewer's: `.my-page svg.aptx-tree
{ border: 1px solid #ccc }` (the border fits inside the tree's size),
`.my-page .aptx-panel { ... }`.

**A shape's colours and strokes are not restyled by CSS.** An inline style
gives way to nothing but `!important`, so a rule such as `#tree path {
stroke-width: 2px }` does not thicken the branches (it did through 3.27.0,
when the width was an attribute). Colours, widths and fonts are what the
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
every download shares, and its **Download…** button opens the format menu:

| Group | Formats |
|---|---|
| Graphics | SVG; PDF (only where jspdf and svg2pdf.js are loaded); PNG (only where canvg is loaded) |
| Tree | phyloXML (everything the tree carries), Newick (names, branch lengths and support only), Nexus |
| Tip data | TSV; FASTA (only where tips carry molecular sequences, aligned or not) |

Each entry says what that format keeps, and the Nexus entry says, before you
pick it, whether the file will carry the alignment or, when the sequences are
of unequal length, why it cannot.

* **Name**: the file name; each format adds its own extension (a typed
  `.svg` or `.tre` is not doubled). It starts as the tree's name.
* **Graphics: As shown / Full size**: what SVG, PDF and PNG draw. *As shown*
  is the window: the part of the tree in view, at the current zoom. *Full
  size* (the default) is the whole tree, laid out again large enough that no
  tip name has to be hidden (in rows in the rectangular layout, around the
  ring in the circular one) and cropped to the drawing, with the legends
  (colour, shape, domains, gene families, the heat-map ring's scale) stacked
  beside the tree rather than over it. The window itself is left as it was. A
  ring or an unrooted fan is enlarged only while that still frees names, and
  to at most 6,000 px across: tips on very short branches can collide at any
  size, so names still crowded at that size are left out, as on screen. An
  alignment track is drawn as its window, the columns in view, in a full-size
  figure too: a genome-length alignment drawn whole would be hundreds of
  thousands of cells.
* **PNG: 2× / 4× / 8×**: the image's resolution relative to the screen
  (`pngExportScale` sets the starting choice, snapped to one of the three). A
  browser caps how large a canvas it will paint; past that the PNG comes out
  at the largest scale it can paint, with a console warning, rather than
  blank.
* **Copy Newick** puts the tree on the clipboard, exactly as the Newick
  download writes it.
* **Copy PNG** puts the picture on the clipboard, drawn as the Graphics and PNG
  choices say, ready to paste into a document or a slide. It needs a secure
  page (https, or localhost) and canvg, and is offered only where both are
  there.

**A graphic holds everything.** What the screen leaves out of a very large
rectangular tree for speed (a subtree thinner than a pixel row drawn as one
line, branches outside the window) is drawn in full in every SVG, PDF and PNG.

**In a subtree, and with clades collapsed.** Every download follows the tree
you are looking at (under Show Only Matches a picture shows the tips shown,
while a tree file still holds every tip: see [Searching](#searching)). In a **subtree** the files hold the subtree only: the
menu's Tree and Tip data groups say so ("subtree, 19 of 50 tips"), and
phyloXML and Nexus name it after the tree, marked "(subtree)"; the subtree is
written as a rooted tree of its own, its root keeping the branch that leads
into it. A **collapsed** clade is how the tree is drawn, not what it holds:
the graphics draw it collapsed, as on screen, and every file writes it in
full.

**TSV** writes every tip's data as a table, one row per tip in the order
drawn (names, taxonomy, sequence names, branch lengths and every metadata
field). It is the node menu's **Download Ext. Node Data** applied to all the
tips shown, with the same columns, and it joins back onto the tree as
[metadata](#metadata-tables).

A full-size PDF taller or wider than 200 inches (14,400 pt, the PDF page
limit) is scaled onto the largest page; it is vector, so nothing is lost.

**The SVG file is written for programs other than a browser**: a shape's
paint is in attributes, and its colours are those SVG 1.1 has. See [The
host page's stylesheet](#the-host-pages-stylesheet).

Reading works the other way round for one thing: Newick and Nexus files
usually carry branch support as a bare internal label (`)100:0.05`).
Archaeopteryx.js recognises those and treats them as confidence values, so
support-based features work without any setup. If your internal labels are
clade names rather than support, set `internalNumericLabels: 'label'`.
Bracketed values (`)[95]:0.05`) are always read as confidences; a bracket that
is not a number is a comment and is ignored.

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
  (`4KRR`, `4krr`; not four digits, which is a number), with at most a chain
  or entity after `_`, `.` or `:` (`4KRR_A` opens 4KRR); an identifier-shaped
  value under another field name is not guessed at. The rules are the desktop
  Archaeopteryx's, and its two demo trees are this viewer's acceptance test
  (`test/data/node-data-links.xml`, `node-data-links-none.xml`); the first is
  also a demo here (`demo.html?tree=node_data_links`). A node naming no entry
  has no "Open PDB" entry at all, as it has no sequence link without an
  accession (the desktop greys its entry and says why); several entries are
  listed in a dialog here, in a submenu there.

Both links are offered only while `enableAccessToDatabases` is true (its
default). The node-data dialog lists a sequence's cross-references, every
source alike.

### References

1. Felsenstein, J. *PHYLIP (Phylogeny Inference Package)*. Department of
   Genome Sciences, University of Washington, Seattle. The Newick tree
   format itself has no single peer-reviewed citation: it was agreed at a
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

Almost everything is read off the tree rather than configured: a tree with
taxonomies shows taxonomies and offers a Taxonomy control, a tree without
them shows neither; a tree whose branches mostly carry lengths is drawn to
scale, one whose branches mostly do not is drawn as a cladogram.

So **the best configuration is usually an empty one**. What is left is the
handful of things no tree can answer for you: which layout, how the viewer is
sized, what the surrounding application allows, and what to prefill the search
boxes with. Everything else is either derived, or a control the user can
change once the tree is on screen, with a default chosen per tree.

That includes **which label checkboxes start checked**: the viewer measures
the actual label text and unchecks fields that only repeat another field or
that would make the combined labels uselessly long (see [Initial label
fields](#initial-label-fields)). The checkboxes are there to override it.

A tree with phyloXML `<date>` elements that opens shown in time has its
**time axis** drawn; the **Scale Axis** checkbox under Display Data turns it
off. A tree whose tips carry an aligned `mol_seq` opens **without** its
sequence alignment: the Alignment checkbox under Display Data is there,
unticked, to show it beside the tree (`showMsa: true`, or a saved figure's
`show.SHOW_MSA=true`, opens it shown).

Support and branch-length values draw **2 px smaller than the label font**
(never below 6 px), as on the desktop, so they annotate without competing.
Besides the numeric display there are **Support Dots**: a filled dot at the
midpoint of a branch whose support is at least 95% (`supportDotMinimum`;
posterior- and bootstrap-scaled trees are told apart automatically). The dot
is a fixed amount wider than the branch, so it follows the Branch Width
slider. A branch drawn shorter than the dot stays clean, and so does one whose
dot would land on a dot already drawn (the crowding rule below decides between
them; neither is shrunk).

The **control panel itself** follows the same idea. It opens showing the
sections that describe the tree (what it can be coloured by, what it shows)
plus Search & Filter, and folds the ones that are adjustments to make later: View &
Tools, Sizes, Domain Architectures, Genome regions, Clades by rank and
Download. Whatever you open or close is then remembered, for the page and
across reloads, even when you switch to another tree. In a short window the
panel also keeps itself to one screen: opening a section folds the one you
opened longest ago, and dragging the window (or the element it sits in)
shorter does the same, but only while the panel would not otherwise fit,
never past the last section left open, and never on a tall screen. Growing
the window back leaves the folds where they are. Anything that puts something
into a folded section opens it, so jumping to the search box (⌘F / Ctrl+F) or
a tool reporting its result as search hits unfolds Search & Filter. A host with little
room can also start the whole panel tighter and narrower with [`panelDensity:
'compact'`](#configuration), or collapsed to its header bar with
`collapseControlPanel`.

The **ⓘ** button in the panel header (or ⌘I / Ctrl+I) opens **Tree
properties**, modelled on the desktop Archaeopteryx's *View › Tree
Properties* and read-only:

* **Tree**: name, description, identifier, type, branch-length unit,
  rootedness and rerootability (each shown only where the file says so), and
  "tree 2 of 3" when the file held several.
* **Structure**: tips, internal nodes, total nodes, branches, whether the
  tree is fully binary or how many polytomies it has and the widest of them,
  depth from root to deepest tip, the longest tip label, and how many internal
  nodes are named.
* **Branch lengths**: how many branches carry one, then **minimum, median,
  maximum and mean**, the sum as total tree length, the height from root to
  farthest tip, any zero-length or negative branches, and whether the tree is
  ultrametric.
* **Support**: the same count, minimum, median, maximum and mean, **one
  section per kind**. A bootstrap and a posterior on the same branch are not
  on one scale, so they are never pooled; MAD values are not support and are
  counted with the annotations instead.
* **The tree carries**: taxonomies (and how many are distinct), taxonomy
  identifiers, sequences, molecular sequences with the alignment width, domain
  architectures, dates, distributions, events, branch colours, and **every
  phyloXML property `ref` with the number of nodes carrying it**, each as
  "n of m tips" or "n of m nodes".
* **Time**: geologic ages or calendar years, dated nodes, the oldest node or
  most recent tip, and whether there are confidence intervals.

It describes what is on screen, so inside a subtree it describes the subtree
and says so, and it is recomputed each time it opens. There is no histogram.

**Auto-hide Labels** thins crowded tip labels and crowded branch data, and
**its toggle lights up while it is taking something away**, with a tooltip
that says what: *1 in k labels shown* in the rectangular layout, *n names that
would overprint* in the two radial layouts, and *n branch values that would
overlap* in any layout. It stays dark on a tree with room for everything.
Switched off, everything is drawn. The three rules:

**Tip labels, rectangular layout.** Where the rows are too close for the
font, every k-th label is shown; the rows are evenly spaced, and `k` is read
from the font size against the row pitch.

**Tip labels, circular and unrooted layouts.** A name is drawn only where its
own outline overlaps no name already drawn; the order is the tree's own, root
first, so the same tree at the same size always keeps the same names. The
outlines are compared as they are drawn, turned, not as the upright boxes that
enclose them (the bounds of a turned name are several times its own area, and
comparing those would drop names that are plainly clear of each other). Where
there is room nothing is dropped; a crowded fan loses names, the unrooted
layout more than the circular one. **A name found by a search is the
exception**: it is always drawn, so what you searched for is on the screen,
and since the names it would have yielded to are already down, a hit can be
drawn across one. Both programs follow that rule.

**Branch data, all three layouts.** Support values, branch-length values,
support symbols and branch events are drawn only where they fit: each mark
claims the box it is about to occupy, and one that would overlap a box already
claimed is left out. The claim order is the tree's own, root first, so the
mark nearer the root keeps its place and the same tree at the same size always
drops the same marks, on screen and in an *As shown* export. A *Full size*
figure is drawn larger, so it has room to keep more.

* **Names go down first, and numbers yield to them.** Every node label that
  will be drawn, a tip name or a clade name, reserves its space before any
  mark is placed, and a label is drawn whatever else is there: a number that
  would print through a name is the one left out. No number is refused unless
  something drawn is in its way; a lone zero-length branch overlaps nothing,
  so its number stays.
* Numbers and symbols are kept in separate maps, since the symbol sits on the
  branch and the numbers just above and below it. Symbols are never shrunk to
  fit: where a symbol's size means something, a smaller one would report
  something else.
* In the circular and unrooted views a mark rides its branch: it is drawn at
  the branch's midpoint, turned to the branch's direction and set just off the
  line, and the box claimed for it is the axis-aligned bounds of that turned
  rectangle, centred where the text's own centre lands. A diagonal label's
  bounds are wider than its ink, so a crowded number is dropped rather than
  overprinted. Because every mark there is drawn on the branch's midpoint, a
  **branch event** sits a line clear of the branch-length value; in the
  rectangular layout the two are apart along the branch and share the line
  above it.
* This is the desktop Archaeopteryx's rule and formula, adopted so the two
  programs thin the same tree the same way; the marks they drop are close but
  not identical, because the boxes come from each program's own font metrics.

## Configuration

One object, optional: the third argument of `launch(container, tree, config)`
and the fourth of `launchArchaeopteryx(container, fileName, data, config)`.
The best configuration is usually an empty one, because almost everything
else is read off the tree (see **Intelligent pre-sets** above). The 50 keys
below are the ones no tree can answer for you.

Any argument after `config` makes either function throw.

### Still used

All but five of these keys have a control in the
[open-your-own-tree page](https://cmzmasek.github.io/archaeopteryx-js/open.html)'s
**Expert options** panel, which also emits the resulting config as
copy-pastable JSON. `panelDensity` and the two array-valued keys
(`labelProperties`, `heatmapManualOrder`) go through that panel's raw JSON
box; `view` and `onViewChange` are set by the page itself.

| Key | Default | What it does |
| --- | --- | --- |
| `collapseControlPanel` | `false` | Open with the control panel collapsed to just its header bar — the same state its own hide/show button toggles. |
| `panelDensity` | `'comfortable'` | `'compact'` tightens the control panel's spacing and narrows it from 214 to 196px, with the tree's left margin following. The same controls, nothing hidden — for a host page that has little room to give. |
| `enableDynamicSizing` | `true` | Size the tree to its container, and follow window resizes. |
| `displayWidth` | `800` | Width — only when dynamic sizing is off (ignored, with a console note, while it is on). |
| `displayHeight` | `600` | Height — only when dynamic sizing is off (ignored, with a console note, while it is on). |
| `zoomToFitUponWindowResize` | `true` | Re-fit the tree after a window resize, unless the reader has zoomed. |
| `rootOffset` | `254` | Distance from the left edge to the root. The default clears the control panel: its inset plus its width plus a margin (`236` with `panelDensity: 'compact'`). |
| `layout` | `'rectangular'` | The starting layout: `'rectangular'`, `'circular'`, or `'unrooted'`. Unset, the file's figure (`layout=`) chooses, else rectangular. |
| `ladderizeTree` | `true` | Ladderize the tree on load: at each node, the larger clade first (any number of children, so a polytomy sorts too). |
| `showMsa` | `false` | Open with the alignment track shown. Default: as the file's figure says (`show.SHOW_MSA=`), else off; an explicit `true`/`false` overrides both. The Alignment checkbox is offered whenever the tree carries an aligned `mol_seq`, whatever this says. Through 3.28.0 the default was on for such a tree. A `showMsaLogo: true` opens the track too. |
| `showProperties` | tree-derived | Open with the nodes' metadata (their phyloXML properties) in their labels — the **Metadata** checkbox. Default: off, unless the file's figure setting (`show.SHOW_PROPERTIES=true`) says on. See [Metadata in the label](#metadata-in-the-label). |
| `labelProperties` | tree-derived | Which metadata fields the label shows, in order, as an array of refs (`['BVBRC:species', 'BVBRC:host_name']`). Default: the figure setting's `labelprops`, else `null` — every property but the heat map's columns. |
| `showMsaLogo` | `false` | Open with the alignment summarised as a sequence logo instead of a conservation bar: a stack of letters per column, as tall as its information content, over the tips of the tree or subtree shown. Only drawn while the alignment track is shown: asking for it opens the track as well, unless `showMsa` is `false`. |
| `showHeatmap` | tree-derived | Open with the heat map shown. Default: off, unless the file's own figure setting (`aptx:figure`, see [Heat maps](#heat-maps)) draws columns as a matrix. The Heat Map checkbox is offered whenever the tree carries two or more numeric per-tip fields; almost any annotated tree does, so it is not turned on unasked. |
| `heatmapColumnOrder` | tree-derived | How the heat map's columns are ordered: `'document'` (as the file lists them), `'clustered'` (Euclidean), `'clustered-presence'` (Bray–Curtis), `'alphabetical'`, `'frequency'`, or `'manual'` (the order `heatmapManualOrder` gives). The clustered modes also draw the dendrogram. Default: `'manual'`, in the figure's order, where the file's figure names matrix columns; else a **clustered** order, with the distance chosen from the values — Bray–Curtis where the matrix has zeros to ignore and nothing negative, Euclidean otherwise. An explicit value always wins and is never re-derived. |
| `heatmapManualOrder` | `null` | The heat map's columns in your own order, as an array of property refs (`['meta:recA', 'meta:gyrA', …]`). Only read while `heatmapColumnOrder` is `'manual'`. A ref the tree has not got is ignored, and a column the list does not name follows the ones it does. Default: the matrix columns of the file's figure, where it names any. |
| `showDomainArchitectures` | tree-derived | Open with the domain tracks shown. Default: as the file's figure says (`show.SHOW_DOMAIN_ARCHITECTURES=`), else on when any tip carries a `<domain_architecture>`, off otherwise — an explicit `true`/`false` overrides both. |
| `domainLabels` | `'domains'` | Where domain names go: `'domains'` (on the boxes), `'legend'` (a card), or `'none'`. |
| `domainGlow` | `false` | Open with the glow around each domain box on. |
| `domainEvalueExponent` | `-3` | The E-value threshold's exponent at launch, an integer from `-20` to `3`: domains with an E-value at or under `10^exponent` are drawn. |
| `showGenes` | tree-derived | Open with the gene track shown. Default: on when any tip carries a genome region (two or more located genes), unless the file's figure says off (`show.SHOW_GENES=false`); off on any other tree — an explicit `true`/`false` overrides that. |
| `geneAnchor` | `'auto'` | The family the gene track's rows line up on: `'auto'` (the family single-copy in the most genomes), `'none'` (left-aligned rows), or a family ref such as `'pgfam:PGF_00019355'`. Unset, the file's figure (`geneanchor=`) chooses where it names a family the tree's genes carry. |
| `geneFamily` | `'auto'` | The annotation namespace that colours the genes and anchors the rows: `'auto'` (the one most genes carry) or a prefix such as `'pgfam'`. Unset, the file's figure (`genefamily=`) chooses where it names a namespace the tree's genes carry. |
| `geneLabels` | `'genes'` | Where gene symbols go: `'genes'` (on the arrows), `'legend'` (a card of the families), or `'none'`. Unset, the file's figure (`genelabels=`) chooses. |
| `cladeRank` | `'auto'` | The taxonomic rank the clades are cut at (see [Clades by rank](#clades-by-rank)): `'auto'` (among the ranks naming 2 to 20 taxa the one naming the most, else the rank naming the most of all) or a rank such as `'genus'`, `'subtype'` or a file's own `'H5Clade'`; spelling folds (`'Sub-Type'` is `subtype`). A rank the tree places no tip at, or one that is not offered as a rank (strain, substrain, isolate, other, unknown), logs a console warning and falls back to the automatic choice. |
| `colorizeByRank` | `false` | Open with the branches of every clade at that rank painted in its taxon's colour. |
| `colorBranches` | `true` | The Color-by field paints the branches as well as the labels and nodes — the **Color Branches** checkbox. `false` opens with the branches in the default ink (or the file's own colours). |
| `annotateByRank` | `false` | Open with every clade at that rank marked: a bar and the taxon's name beside the tips (an arc in circular, the name at the wedge's mouth in unrooted), or a shaded box. |
| `cladeMarkStyle` | `'bars'` | How Annotate clades marks a clade: `'bars'` or `'boxes'` (a translucent box under the tree from the clade's root to the tips; a sector in the radial layouts). |
| `showScaleAxis` | tree-derived | Open with the scale axis shown: the time axis on a time tree whose branches show time, a distance axis on any other phylogram. Default: on for a time tree (most of its ancestors dated; tip dates alone do not count) that opens shown in time, off otherwise (a time tree that opens in divergence is a divergence tree on screen) — an explicit `true`/`false` overrides that. |
| `showScaleBar` | `true` | Open with a phylogram's scale bar shown (a round length in the tree's branch-length unit) — the **Scale** checkbox. It gives way while the scale axis is shown. |
| `showScaleGrid` | `false` | Open with the Scale Grid lines on. They are drawn only while the scale axis is shown; the checkbox is greyed until then. |
| `showSupportDots` | `false` | Open with the Support Dots marks on (the checkbox appears whenever the tree has confidences). |
| `supportDotMinimum` | `95` | Support Dots threshold, as a percentage above 0, up to 100. On a tree whose confidences top out at 1 (posterior probabilities) it is read on the 0–1 scale, so the default means ≥ 0.95 there and ≥ 95 on a bootstrap tree. |
| `searchAinitialValue` | `null` | Prefill search box A. |
| `searchBinitialValue` | `null` | Prefill search box B. |
| `view` | `null` | Open straight into a saved view — the object `getViewState()` returns, or `decodeViewState()` reads from a URL hash: layout, display type, labels, colours, searches, the clade and the collapsed clades, sizes. See **Sharing a view**. |
| `onViewChange` | `null` | `function (state, encoded)`, called once per settled redraw when the view changed: `state` as `getViewState()` returns it, `encoded` its hash-ready string. The demo pages write it into the URL. |
| `enableVisualizations` | `true` | Offer the Color / Shape visualizations (which fields they cover is decided from the tree). |
| `initialVisualization` | `null` | The visualization to open with, by its Color-menu name (e.g. `'Host'`; case-insensitive). A name the tree cannot honour logs a console warning and falls back to the file's figure (`colorby=`), else to the automatic choice, so a site-wide value is safe on trees without that field. A name the tree *can* honour is always honoured, but when it is a field the automatic choice would not have opened with — more than 20 values, or a value on fewer than two thirds of the tips — a console warning says so and names the field the viewer would have chosen. Default: the figure's `colorby`, else the most informative field, chosen by the viewer. |
| `visualizationsLegendXpos` | `254` | Legend position, x. The default is where the tree starts, clear of the control panel (`236` with `panelDensity: 'compact'`); left unset, the viewer moves the legends to a bottom corner when they would cover the drawing here and that corner is clear. |
| `visualizationsLegendYpos` | `30` | Legend position, y. |
| `enableDownloads` | `true` | Offer the download buttons. |
| `pngExportScale` | `4` | The PNG resolution the Download section starts on: 2, 4 or 8 (any other positive number is snapped to the nearest, with a console warning). |
| `nhExportWriteConfidences` | `true` | Write confidences into exported Newick. |
| `internalNumericLabels` | `'auto'` | Newick / Nexus parsing: how a bare numeric internal label (`)100:0.05`) is read. `'auto'` reads them as confidence values only when *every* internal label looks like support; `'confidence'` reads every numeric label as one, whatever its value; `'label'` keeps them as names. Replaces `nhConfidenceValuesAsInternalNames` (still accepted, with a warning; its `true` maps to `'confidence'`). |
| `enableSubtreeDeletion` | `true` | Offer node / subtree deletion in the node menu. |
| `enableAccessToDatabases` | `true` | Offer the “Open Sequence DB” and “Open PDB” links in the node menu. |
| `enableFillWindow` | `true` | Offer the [Fill the browser window](#filling-the-browser-window) button in the panel header, where the viewer has only a part of the window. |
| `enableManualNodeSelection` | `false` | Add the Select/Deselect Node and Select/Deselect Tips entries to the node menu. |

### Anything else throws

A key the viewer does not know is an error, whether it is mistyped or was
dropped in an earlier version; for a dropped key the message says what to use
instead (the four keys below are the exception: they warn). So is a value a key
does not allow (`layout: 'radial'`). Every check runs before the launch
touches anything, so a refused launch leaves the page as it was.

```
ArchaeopteryxJS: ERROR: removed config key(s) passed to launch: "circular" -- renamed to "layout": use layout: "circular"

ArchaeopteryxJS: ERROR: unknown config key(s) passed to launch: "enableDownlods"
```

If you are upgrading an older embedding, run once and fix whatever the
message names.

### Accepted, with a warning

Four older keys are still accepted so an existing embed keeps working, and each warns on the console and in the
[diagnostics](#diagnostics) report.

| Key | What happens |
|---|---|
| `nhConfidenceValuesAsInternalNames` | Translated to `internalNumericLabels`. **`true` becomes `'confidence'`, not `'auto'`** — `'auto'` is all-or-nothing and promotes nothing in a tree that mixes clade names with support, so a caller moved to it silently would lose promotions they had. Any other value becomes `'auto'`. An explicit `internalNumericLabels` always wins. |
| `nhConfidenceValuesInBrackets` | Retired: ignored. Bracketed values such as `[95]` are always read as confidences. Setting it `false` never reinterpreted the bracket, it discarded the support value; a bracket that is not a number is a Newick comment and is ignored either way, and NHX / BEAST blobs go through a different path. |
| `showTimeAxis` | Translated to `showScaleAxis`, value unchanged: the switch now also draws a distance axis on a tree that is not in time. An explicit `showScaleAxis` always wins. |
| `timeAxisGrid` | Translated to `showScaleGrid`, value unchanged. An explicit `showScaleGrid` always wins. |

### Decided from the tree

What a tree is opened with is not configured but read off the tree:

* **Phylogram or cladogram** — the tree is drawn to scale when **more than half
  its internal branches state a length** (an explicit zero counts; where the
  tree has no internal branch, the tips are counted). Tips are left out of the
  count because exporters often omit a zero length there, and a missing
  internal length is what destroys the scale. The file's figure
  (`displaytype=`) overrides this on a tree that has branch lengths.
* **Branch width** — `2` for a tree of 50 tips or fewer, `1` above that.
  Hairlines suit a crowded tree; on a dozen branches they just look faint.
* **Labels** — node names, taxonomy, sequences and events are each shown when
  the tree contains them; of names, taxonomy and sequences, a field whose text
  another already contains starts unchecked. Confidences get their checkbox
  whenever the tree has them, but start shown only where they were read from
  bare internal labels (the desktop shows them on any tree that has them). The
  file's figure overrides these where it names the switch.
* **Short names** — on from the start when the tree has names longer than 18
  characters, off otherwise. The checkbox is always there either way.
* **Font** — one size (11) for every label, in whichever sans-serif the
  reader's own system renders best.

## The automatic visualization system (developer spec)

This section and **Value grouping** below are meant to be sufficient to
rebuild the system; the desktop's implementation is checked against them.
The division of labour is strict:

* **forester.js decides** — pure, DOM-free, Node-testable functions:
  `visualizationCandidates(tree)` (what to offer and in what order),
  `openingVisualization(candidates)` (what a tree opens with),
  `visualizationSummary(candidate, root)` (a view's values and counts),
  `visualizationCandidatesKeeping(tree, chosen)` (after an edit),
  `visualizationNodeValue(node, candidate)` (a node's folded value),
  `nodeLabelProperty(tree)` (readable tip names),
  `commonNamePrefix(tree, ref)` (the shared prefix, for shortening),
  `nodeVisualStyle(node)` (the `style:` namespace), and the `VIS_SYNONYMS`
  dictionary.
* **archaeopteryx.js renders** — builds d3 scales from the descriptors,
  owns one state object (`_vis`), the menus, the legends, and the
  precedence chains below. It contains no classification logic.

The **Color by** and **Shape** menus are filled **from the tree alone**:
`launch()`'s old `nodeVisualizations` argument and the
`dynamicallyAddNodeVisualizations` setting are gone, and passing either
throws. The rules are under test in `test/visualization_test.js`. Its
fixtures are the executable spec: ten of the demo trees under `docs/data/`
(five of them real ViPR / BV-BRC virus trees whose messy annotations the
rules were tuned against) and the files shared with the desktop under
`test/fixtures/` (`vis-contract.tsv`, `vis-trees.tsv` with `vis-trees/`,
`pangenome/`), which are regenerated deliberately, never to make a test pass.

What gets offered:

* Candidates are taxonomy (code, scientific name, common name), sequence
  (name, symbol, gene name), and node properties whose `applies_to` is
  `node` or `clade`. Only external nodes are counted. A field that some tip
  carries twice is not offered.
* **Refused by name**, whatever the values: the `style:` namespace (the
  desktop reserves it for rendering instructions); a ref whose local name,
  lowercased and with everything but letters and digits removed, ends in
  `taxonomyid`, `taxonid` or `taxid`; and a ref whose displayed name (the
  prettified label below, lowercased, every run of non-alphanumerics read as
  one word break) has the word `author(s)`, `set`, `data use`,
  `restricted until` or `id(s)`, or ends in `accession(s)` or
  `identifier(s)`. These are identifiers and record-keeping fields. "Id" is
  a word rule so that Plasmid and Hybrid survive; Dataset and Authority
  survive likewise.
* **A date as text is refused**: a property whose displayed name has the word
  `date(s)` or `month(s)` (Collection Date, Date Added, Year Month,
  Nextstrain's `date`) is offered only when every value is a number (a year,
  a month, Nextstrain's `num_date` decimal year), and is then a measurement
  like Year. Database dates mix `2016`, `Jan-2006` and `14-Jun-2013`, and a
  colour per spelling says nothing about the tree. The field is still a label
  field and a search field. Year alone is not a date word.
* **The field the branch events were read from is refused**: on a tree that
  states events on its branches (`aptx:branch_event`, as for the re-rooting
  refusal), a property whose local name is `mutations`, in any case and any
  namespace (TreeTime's `treetime:mutations`). It repeats the events, one
  list per node. Without events the name is a field like any other, and so
  is a field of that name holding numbers (a count of mutations).
* A field needs at least **2 distinct values**. A categorical field with as
  many distinct values as the tree has external nodes is an identifier and is
  refused; numbers have no uniqueness test (a measurement is naturally one
  value per sample).
* **Numeric** means every value matches
  `/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/` after trimming
  (`VIS_NUMERIC_RE`; pinned as a grammar because each language's own number
  parser accepts different spellings). Spellings of one number (`1`, `1.0`,
  `+1`) are one value, shown as the shortest spelling, ties by code-point
  order.
* Up to **20** distinct values: **Color**, from one fixed palette at every
  cardinality. A categorical field with **21 or more** is **wide**: still
  offered, every value coloured, its legend showing the 20 most frequent with
  a `[+N more]` chip, and never applied automatically. A wide field whose
  values barely repeat (distinct > 3/5 of the covered nodes) is
  **near-unique** and listed last of all.
* Numeric fields come in three bands, computed per view: up to **10**
  distinct values default to individual colours (numbers that few are usually
  codes, like HA/NA subtypes), **11–20** default to a colour ramp, and both
  carry a `[colors]` / `[gradient]` switch in their legend; above 20 it is a
  ramp with no switch.
* Up to **7** distinct values on the tree: also **Shape**, numeric or not.
* A field on fewer than **2/3 of the external nodes** is **sparse**: offered,
  ranked after everything dense, and opening a tree only when nothing denser
  can. A field named In-Group or Out-Group (`in group(s)`, `ingroup(s)` and
  the same for `out`, as words of the displayed name) is **deprioritized**
  in the same way: it says how the tree was rooted, which its maker knows.
* A node without a value keeps the default look, and the legend's
  **no value** row counts such tips.
* Property values are **grouped after normalization** (spelling variants,
  host/country qualifiers, a common-animal synonym dictionary; see **Value
  grouping** below). Raw values remain untouched everywhere else.

The menus are ordered **best first** and **the best candidate that is not
wide is applied automatically on load** (see **Ranking and auto-apply**), so
a tree opens coloured by its most informative field. Esc resets to that
state. What is offered is decided once on the whole tree; counts, numeric
bands and legends describe the displayed tree; a value's colour and shape
are identities for the launch (see **Views** below). View changes never touch
a checkbox; choosing a Color or a Shape switches the Visualizations checkbox
on.

### Candidate descriptors

`visualizationCandidates` returns an ordered array of plain objects:

```js
{ id: 'prop:vipr:Genus',        // 'prop:'+ref | 'tax:code' | 'tax:scientific_name' | 'tax:common_name'
                                //   | 'seq:name' | 'seq:symbol' | 'seq:gene_name'
  kind: 'property',             // 'property' | 'taxonomy' | 'sequence'
  ref: 'vipr:Genus',            // property ref; null for element slots
  label: 'Genus',               // prettified for menus and legend titles
  numeric: false,
  coverage: 307, total: 321,    // nodes with a value / external nodes
  values: ['Aviadenovirus', …], // one entry per GROUP (sorted; numeric fields numerically)
  counts: {Aviadenovirus: 12, …},
  canon: {aviadenovirus: 'Aviadenovirus', …},  // group key → display; null for a non-numeric element slot
  cut: null,                    // ';' | ':' | null (host/country qualifier)
  score: 0.704,                 // coverage/total × normalized entropy
  colorMode: 'category',        // 'category' | 'range' (the DEFAULT mode)
  switchable: false,            // numeric ≤20 distinct: legend chip may flip the mode
  wide: false,                  // categorical 21+ distinct (legend caps at 20)
  nearUnique: false,            // wide and distinct > 3/5 of coverage
  sparse: false,                // coverage < 2/3 of total
  deprioritized: false,         // an In-Group / Out-Group field
  high: true,                   // named for a rank above species (see Ranking)
  shape: true }                 // ≤7 distinct: also offered in the Shape menu
```

The element slots' labels are Taxonomy Code, Scientific Name, Common Name,
Sequence Name, Sequence Symbol and Gene Name. A property's label is its
local name (the ref after its first `:`) prettified: underscores become
spaces, camelCase is split (between a lowercase letter and a capital, and
between a digit and a capital followed by a lowercase letter, so `H5N1`
stays whole), words starting lowercase are capitalized, words with capitals
are kept: `PANGO_Lineage_L0` reads "PANGO Lineage L0". Two candidates with
the same label fall back to their verbatim refs.

### Ranking and auto-apply

`score = (coverage / total) × (H / ln distinct)` where
`H = −Σ p·ln p` over the groups, `p = groupCount / coverage`: coverage
times the normalized entropy of the value distribution, so a field that
reads one value on 92% of nodes ranks low even at full coverage.

Candidates sort by **priority** (high before low), then by **tier**, then
score descending, ties by label case-insensitively, then id. The tiers, with
the first that applies taken in this order of test: near-unique is 5, sparse
is 4, deprioritized is 3, numeric is 1 (every numeric field, whatever its
colour mode), wide is 2, and a clean categorical field is 0.

A candidate is **high** priority (`high: true`) when it is a non-numeric
property, neither sparse nor near-unique, whose local name in any namespace,
folded as a rank is (`forester.rankKey`: case, spaces, hyphens, underscores,
dots), is one of `forester.TAXONOMIC_RANKS` placed before `species`: domain
… family, subfamily, … genus, subgenus, superspecies. Everything else is
low: species and below (subspecies, strain, serotype, variety), a file's own
clade or lineage scheme (`ird:H5Clade`, `clade_membership`), the element
slots (a `<taxonomy>`'s scientific name is not a rank), a rank-named column
of numbers (taxon ids are a measurement), and six botanical rank names left
out of this test alone (`VIS_RANK_NOT_PRIORITIZED`: superdivision, division,
subdivision, infradivision, section, subsection), because a Nextstrain
build's `division` is a state or province. The Clades-by-rank chooser still
knows them. The two priorities are the desktop's rule too.

At launch the viewer opens with, in this order: the config's
`initialVisualization` if the tree offers it (a wide or sparse field asked
for this way is honoured with a console warning naming the automatic
choice); the file's figure `colorby=` (a ref the tree does not offer notes
and yields; an empty one opens uncoloured); else
`forester.openingVisualization(candidates)`, the first candidate that is not
wide. So a wide Genus leads the menu without opening the tree, and a wide
field above an In-Group does not stop the In-Group from opening it. The
Visualizations checkbox is turned on with it. Auto-apply happens **only** at
launch.

### Palettes, scales and shapes

* **Categorical**: `VIS_COLOR_PALETTE`, exactly 20 entries: Observable10
  (`#4269d0 #efb118 #ff725c #6cc5b0 #3ca951 #ff8ab7 #a463f2 #97bbf5
  #9c6b4e #9498a0`) followed by a darkened copy of each (`#304c97 #ad8011
  #b95343 #4e8f80 #2c7b3b #b96485 #7748b0 #6e88b2 #714e39 #6b6e74`).
  Past 20 (wide fields), `extendedPaletteColor(i)` continues it: cycle
  `k = ⌊i/20⌋` re-uses entry `i mod 20` blended `min(0.55, 0.2·k)` toward
  white (odd cycles) or black (even), via d3.interpolateRgb.
* **Ranges**: `VIS_COLOR_RAMP`, 3-stop viridis `#440154 #21908C #FDE725`, on
  a linear scale with domain `[min, mean, max]` of the view's **distinct**
  numeric values (mean of distinct values, not of nodes).
* **Shapes**: `VIS_SHAPES`,
  `['circle','square','diamond','triangle','cross','star','wye']`, the 7
  distinct d3 v7 fill symbols.

### Views: local candidacy, stable identity

Candidacy is the tree's; only the summaries are local. On a view change
(switch to subtree, return to the whole tree or up one level, Esc),
`refreshVisualizations()` calls `summarizeView(displayedRoot())`
(`_in_subtree ? _root : _treeData`), which runs
`forester.visualizationSummary` for every candidate over every tip of the
view and rebuilds its scales: values, counts, coverage, total, and for a
numeric field the colour-mode band. The candidate list, its order, `wide`,
`shape` and the current choice do not change. The legend's `[colors]` /
`[gradient]` choice holds only while the field is switchable in the view.

After an **edit** (a subtree deleted), `refreshVisualizations(true)` takes
the candidates from `forester.visualizationCandidatesKeeping(_treeData,
[colour choice, shape choice])`: the classifier run on what is left, with a
chosen field it would now refuse appended (flagged `kept`) as long as some
remaining tip still carries a value. The refusal rules decide what is
offered, never what is already chosen. A choice with no value left returns
its menu to `default`, and the tree falls back down the precedence chain.

Colour and shape are **identities**, held in launch-lifetime memory maps
(`_vis.colorMemory` / `shapeMemory`, keyed `fieldId → value → colour`; the
value lowercased for property fields, verbatim for element slots). The first
assignment stands; a value first met later takes the next free palette slot
(`colorNext` / `shapeNext` counters; shapes wrap after seven). The launch
summary assigns the whole tree's sorted domain 0, 1, 2, …. A colour picked
in the legend replaces the memory entry, and `colorOverrides` keeps the
displaced palette colour for `[reset colors]`. **Numeric ramps are the
exception**: their domain is recomputed per view, so a six-year subtree gets
a full-width gradient.

View changes move no checkbox. Esc re-applies the launch choice if its field
still exists, clears the Shape choice and clears the per-legend chip states.

### Rendering precedence

Highest first, at each paint:

* **Label colour**: search/selection highlight, then the active Color
  visualization (its colour; the theme ink for a node without a value), then
  `style:font_color`, then the phyloXML branch colour, then the theme ink.
* **Branch colour**: the clade's colour under Colorize subtrees, then the
  active Color visualization while Color Branches is on (the colour of the
  node's own value, else of the one value its children's branches share,
  `visBranchColor`; the default ink otherwise, the file's branch colour not
  consulted), then the phyloXML branch colour while Visual Styles is on,
  then the branch default.
* **Node fill**: highlight, then the duplication/speciation event colour
  (internal nodes, while Node events are shown), then the active Color
  visualization (its colour; a node without a value draws no dot, or a
  hollow one while Node events are shown), then `style:node_color` (else
  `style:font_color`), then the background.
* **Node outline**: darkened highlight, then the event colour, then the
  visualization's colour, then the style colour (not while a Color
  visualization is active), then the branch's colour as `branchColorOf` gives
  it (the clade's under Colorize subtrees, else the Color-by's while Color
  Branches is on, else the phyloXML branch colour), then the branch default.
* **Node shape path**: none for highlighted or event nodes; else the chosen
  Shape visualization, else `style:node_shape`. A node earns its default dot
  when a Color visualization is active (and no shape was drawn), or when it
  carries `style:node_color`; `font_color` alone paints only the label.

While a Color visualization is active the style colours are **not consulted
for any node**, valued or not: not for the label, the dot, its outline, the
hover glow or the clock plot's points (every reader goes through
`nodeStyleColor`). The visualization owns the colours and its legend explains
them. That is the desktop's rule (its TreePanel.setColor). Clearing the Color
menu brings the file's colours back. Branch colours, shapes, font sizes and
font styles stay. The style and branch colours apply only while the Visual
Styles checkbox is on.

### Legend anatomy

One SVG card per active visualization, stacked colour, shape, then the
clades-by-rank card, 10 px apart, under the "N of M tips shown" chip while
Show Only Matches holds tips back; all move together when one is dragged,
from the origin `visualizationsLegendXpos/Ypos`. Card: background
`backgroundColorDefault` at 0.92 opacity, border `branchColorDefault` at
0.5, radius 5, padding 9: theme colours, so the always-light export rewrite
handles them. The font is the small tree font (the one support values draw
in) held between 11 and 16 px (`LEGEND_FONT_MIN` / `LEGEND_FONT_MAX`, the
desktop's rule); the title is one px larger, weight 600; a row is the font
size + 6 high. Text is measured with a canvas 2D context.

Title row: the candidate's label plus chips laid right-to-left, each shown
only when meaningful, each naming the current state:

* sort: `[by count]` ⇄ `[A-Z]` (`[by value]` on a numeric field), with more
  than one value; numeric legends default to value order, word legends to
  count order (ties by name, case-insensitively);
* mode: `[colors]` ⇄ `[gradient]`, on switchable numeric fields;
* `[reset colors]`, once a colour has been picked;
* expand: `[+N more]` ⇄ `[fewer]`, past 20 values (`LEGEND_MAX_ROWS`); the
  cap keeps the 20 most frequent under either sort order.

Rows: a 9 px rounded swatch (or a stroked shape glyph), the value (cut to 27
characters and an ellipsis past 28), the count right-aligned at 0.55
opacity; a dashed **no value** row (total − coverage) last. On a Color card
a click on a swatch or its text opens the in-page colour picker for that
value. Gradient legends: a 10 px bar, at least 150 px wide, filled by an SVG
linearGradient whose middle stop sits at the mean's true position in
`[min, max]`, the min and max beneath it, no sort or expand chips. Chips and
swatches stop propagation on mousedown so they do not start a drag. Per-legend
chip state lives in `_vis.legendSortById / colorModeById /
legendExpandedById` (keyed by field id, surviving view changes, cleared by
Esc).

### Legends under a fold (the joint collapse rule)

In both programs, collapsing a clade changes only the drawing.
`summarizeView(displayedRoot())` counts every tip of the view, the ones
collapsed clades hide included, so a fold moves no count, range, colour or
row; `refreshVisualizations(edited, foldOnly)` skips the summary for a fold
(`collapseToggle`, `uncollapse`) and bumps `_foldGen` on every call. A row
whose value only hidden tips carry is kept and dimmed: swatch, text and
count at `LEGEND_DIM_OPACITY` (0.35; opacity on each shape, never a blended
colour, which the dark theme's export rewrite would not recognise, and never
on a group), with the hover `LEGEND_HIDDEN_ONLY_TIP` ("only in collapsed
clades", followed on a Color row by the click hint) and still clickable.

Which values the visible tips carry comes from `legendShownOf(vis)` (cached
per `_foldGen` and `collapseAllowed()`, null with nothing hidden),
`rankVis().shown` for the clades card, and for the Protein domains and Gene
families cards a second summary over the visible tips (`legendShownNames`);
those two take `viewTipsInScreenOrder()`, every tip of the view in screen
order with a hidden tip at its wedge's place. The alignment's consensus and
logo score every tip of the view and caption it (`n = 16, 4 in collapsed
clades`; `caption(head, tails, y)` takes the first tail that keeps the
caption inside its band: the collapsed part is dropped first, then the
count, the desktop's order); its rows are still the tips on screen. The heat
map ignores folds. Harness `collapse_rule` (six cases).

### State and code map

All viewer state is one object, `_vis`, reset per launch:
`candidates`, `byId`, `colorId`, `shapeId` (current choices),
`autoColorId`, `labelRef`, `labelPrefix`, `hasStyles` (launch-frozen),
`legendSortById`, `colorModeById`, `legendExpandedById` (per-legend chips),
`colorMemory`, `colorNext`, `colorOverrides`, `shapeMemory`, `shapeNext`
(identity maps), `gen` (bumped when a colour or the view changes).
Key viewer functions: `initializeVisualizations` (launch),
`installCandidates`, `summarizeView(root)` and `buildScales` (descriptors
to scales), `refreshVisualizations` (view change or edit),
`visualizationColorFor` / `nodeShapeType` (per-node paint),
`makeLabelColor` / `makeNodeFillColor` / `makeNodeStrokeColor` (the
precedence chains), `displayNodeName` (readable names),
`drawLegendCard` / `addLegends`, `populateVisualizationMenus`.

### Value grouping (normalization + synonym dictionary)

Applies to **node property values only**, and only for colouring/legends:
taxonomy and sequence elements are used verbatim, and node names, exports,
search, autocomplete and the node-data dialog always see the raw values.
Grouping runs **before** classification, so distinct-value counts, the
category/range/wide bands, and the entropy score are all computed on groups.

Each raw value is trimmed (an empty one is no value) and maps to its
**display form** by these steps, in order:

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
   done until this second trim). A value that becomes empty is **no value**:
   the tip is not covered and no group is made.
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

This is **display grouping, not data cleaning**: spelling and a short list
of unambiguous synonyms, nothing semantic beyond it. Groups fold to
capitalized common names (`Human`, not `Homo sapiens`), on the desktop as
here.

### Readable tip names

Database exports often name their tips with identifiers
(`PATRIC.10334.249.FJ478159…`, `11320.305060`) while carrying the readable
name in a property such as `BVBRC:genome_name`. `forester.nodeLabelProperty`
(under test) names a property to **display as the tip label** instead when
all of this holds: at least 80% of the named external nodes have
identifier-like names (no whitespace, at least one digit); the property's
local name ends in `name`, case aside, and it is not in the `style:`
namespace; it has a value on at least 90% of the external nodes; at least
half of those values are distinct; and at least half contain a space. Of
several such properties the best-covered wins, ties by ref order. Readable
names are never overridden, exports and the node-data dialog keep the real
name, and searching Node Name still searches the real name.

Short Names drops the boring part first. `forester.commonNamePrefix`
returns the longest prefix shared, case-insensitively, by at least 95% of
the displayed tip names (`COMMON_PREFIX_QUANTILE`, the desktop's value too),
cut back to its last separator (one of ` /|_.-:`) where it would split a
word, and only when at least 6 characters remain. Short Names strips it
before truncating, so what survives is the part that tells the tips apart
("A/duck/V..668/2017" rather than 300 identical "Influenz.." labels); tips
without the prefix keep their names. With a name property displayed, Short
Names starts on when the longest displayed name exceeds 18 characters.

The Color by and Shape menus are in the control panel's Visualizations
group, above Display Data, where the desktop puts them.

### Metadata in the label

A tip's other fields — a species, a host, a country, anything a node carries
as a `<property>` — are its **metadata**, and they can go into its label, as
on the desktop. **Metadata** under Display Data (offered when nodes carry
any, off by default) adds the **values** after the rest of the label, joined
by ` | ` as the rest of the label is: `255457.3 | Brucella lupini | host`,
or `Brucella lupini` alone with Node Name off. (The desktop joins them with
`, `; a pipe is used here because values often contain commas, as in the
host `Bottlenose dolphin, Tursiops truncatus`.) A unit follows its value.
With nothing chosen, every field shows in the node's own order, except the
heat map's columns while it is shown: a field has one display role.
**Metadata fields…** picks which fields (tick them; **All** and **None**
tick and untick the lot) and in what order (drag a row, or use its arrows or
the arrow keys); Apply keeps the ticked ones in the order shown, and adding
a field turns Metadata on. The checkbox and the fields travel in a shared
view (`show=…,properties`, `labelFields=`), and the config keys are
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
name: where a readable name property is substituted, the substituted name is
what gets judged; Short Names shortening comes later). Two rules, in order:

1. **Redundancy.** For each pair of fields (priority: name > taxonomy >
   sequence), if one field's text is *contained* in the other's — compared
   lowercased with whitespace and underscores stripped — on **≥ 90%** of
   the nodes carrying both (and at least 2 such nodes), the contained field
   starts unchecked; on mutual containment the higher-priority field is kept.
   This removes ` | Feline calicivirus` from tips already named
   `Feline_calicivirus|CH-JL2|…`, and ` | MOUSE` from `22_MOUSE`.
2. **Length budget.** If the median length of the combined remaining label
   (fragments joined with `" | "`) still exceeds **50 characters**, only the
   single most *identifying* field stays: highest ratio of distinct
   (normalized) values to **all external nodes**, so a field carried by a
   handful of tips cannot win and leave the rest unlabelled. The top ratio
   is found first; every field within **0.05** of it then competes by the
   priority order, with one override: a lower-priority contender whose
   median length is under **60%** of the current pick's takes it.

A field with no printable values is never checked (apaf's sequences carry
only domain architectures, so its Sequence box starts unchecked). On a tree
of genomes the sequence field has none either: a tip's located sequences —
its contig record and its genes — describe the region drawn beside it, not
the tip, so the node name stands. The choice is logged to the console at
launch; the rules only set the initial state.

### Visual styles (the desktop's `style:` namespace)

phyloXML written by the desktop, ViPR or BV-BRC can carry per-node rendering
instructions as properties in the reserved `style:` namespace. Five are
honoured: `style:font_color`, `style:node_color`, `style:node_shape`
(`circle`, `rectangle` drawn as a square, `diamond`), `style:font_size` (a
positive number, held between 4 and 48) and `style:font_style` (`plain`,
`italic`, `bold`, `bold_italic`). The rest of the vocabulary (font name,
`node_size`, `node_transparency`, `node_fill_type`) is not.

The **Visual Styles** checkbox — the desktop's "Visual Styles/Branch Colors",
shown when the tree carries either, on by default — turns them off and on,
and gates phyloXML `<color>` branch colours too, as on the desktop.
An active Color visualization outranks the style colours for every node,
valued or not, on labels and node dots alike, as on the desktop: set the
Color by menu to default to see the tree as its file styled it.
`style:` never appears in the Color by / Shape menus: it is rendering, not
data.

### Moving the legends

The legends drawn over the tree are **dragged with the mouse**: grab one
anywhere and all move together, keeping their stacked order, held inside the
window. `visualizationsLegendXpos` and `visualizationsLegendYpos` set where
they start out. Without them the viewer chooses: when a tree, a subtree view
or a layout is first fitted, the legends stay at the top-left unless they
would cover part of the drawing there and the bottom-left or the bottom-right
is completely clear; then they go to that corner (never over a track right of the names, and
above the overview's corner). In a bottom corner the column is held by its
foot, so added rows grow upward, and it follows the window's size. A position
you set, dragged to, or opened with a shared view is kept.

## The layouts, tracks and time axes (developer spec)

The layouts, tracks and axes beyond the visualization system, specified
tightly enough to rebuild. All pure logic lives in forester.js under
`npm test`; the viewer draws.

The name counts quoted under [Intelligent pre-sets](#intelligent-pre-sets)
are measurements on one machine: how many names fit a ring depends on how
wide the system draws them (the same tree keeps 34 names in the unrooted
view on one machine and 33 on a Linux CI runner). The rule is the same; the
font is not.

What the viewer draws is checked by driving it in headless Chrome:
`npm run test:browser` (or `test:browser:quick`, one case per harness, which
is what CI runs). The harnesses open a real tree, work the controls and
measure the result; `npm test` covers the arithmetic and cannot reach the
wiring.

### The unrooted layout

`forester.equalAngleLayout(root, startAngle, lengthOf)` is Meacham's
equal-angle rule, one pass, no daylight iterations. The root sits at (0,0)
and owns `[startAngle, startAngle + 2π)`; each child receives a wedge of its
parent's proportional to the external nodes it encloses, sits at its wedge's
**mid-angle** at distance `lengthOf(child)` from its parent, and recurses
into its own wedge. Angles are absolute screen radians (y down), inherited
and subdivided, never re-referenced to the incoming branch, whose direction
is implicitly the wedge midpoint. It writes `ux`, `uy`, `uangle` onto every
node and returns `{maxRad}`.

The viewer lays the fan out from the displayed tree's own root (no root
branch is drawn), with `startAngle` = `UNROOTED_START_ANGLE` (`-π/2`, the
first wedge opens upward) plus the shared rotation offset. Spoke lengths:
in a phylogram the `distToRoot` differences times a factor that gives the
deepest tip a path length of `0.42 × min(displayWidth, displayHeight)`; in
a cladogram one constant step per level, that budget over the number of
levels (the desktop's integer-division bug here was fixed, not ported).
Branches are straight lines.

Circular and unrooted form the **radial family** (`radialDisplay()`): they
share rotation, the label-direction flip, single-axis zoom and the label
mathematics. `spokeAngle(d)` is `uangle` in unrooted and the cluster angle
minus π/2 in circular; `labelAngleDeg` rotates a label along its spoke and
`labelFlip` adds 180° on the left half (`spokeAngle mod 2π ∈ (π/2, 3π/2)`).
`layoutPointXY(d)` resolves a node's position in any layout for every
consumer (overview dots, hit navigator, node transforms). Unrooted has no
common edge to align labels to, so the aligned phylogram is the display type
it greys out (circular greys the unaligned one instead, since it always
aligns). The every-k-th tip-label thinning runs in the rectangular layout
alone; both fans hide their crowded names by overlap, as on the desktop.

### The domain tracks

**Data model.** Per tip, `sequences[i].domain_architecture = {length,
domains: [{name, from, to, confidence, id}]}`, the first sequence carrying
one (`forester.domainArchitectureOf`); `length` must be a positive integer
or the architecture is not drawn. A domain is drawable when `from` and `to`
are integers with `to > from`; otherwise it is skipped and counted
(`forester.domainArchitectureDomains`, which returns the drawable domains in
`from` order and `ignored`). Its `confidence` (the E-value) is optional:
missing, not a number or negative means none (`evalue: null`), which every
threshold admits and no readout names. This is the desktop's rule; it saves
none as `-1.0`, phyloxml as `-1`. An explicit `0` is a score.

**Gate** (`domainsShown()`): the `showDomainArchitectures` state (auto-on
when `_basicTreeProperties.domainArchitectures`) AND external labels shown
AND, in a radial layout, radial rather than upright labels. Per tip, also a
name the crowding rule has not taken (`_labelDropped`). That is "taken by
the rule", not "absent": with the name fields switched off nothing is hidden
by the rule and every track is still drawn.

**Scale.** One factor for the tree, `f = W_eff / Lmax × 0.9` px per residue
(`DOMAIN_SCALE_HEADROOM`). `W`, the track width, starts at `0.25 × viewport
width`; the **Track width** `−` / `+` buttons scale it by 0.8 / 1.2 and stop
at 20 / 2000. `W_eff = W` in the rectangular layout. The radial layouts keep
a width of their own, which starts at `min(W, 0.2 × radius)` (at least 20)
and is then stepped by the same buttons (the desktop caps the drawn width at
that fifth of the radius instead). `Lmax` is the longest architecture in the
whole tree, counting every domain whatever its E-value, so the threshold
never rescales.

**Reservation.** The rectangular layout reserves `20 + W + 10` px from `_w`
past the label reservation (`_domainReserve`, counted wherever `_w` is), so
the tree compresses to make room; the radial fit adds `4 + W_eff + 10` to
the ring (`domainRadialExtent()`).

**Placement.** `labelSpace` is the layout's label estimate
(`tipLabelSpace()`).

* Rectangular: `start = _w + nodeLabelGap + labelSpace + 20` for every tip
  still showing its name (one aligned column), box height
  `clamp(round(tipPitch / 2), 6, 16)`.
* Circular: `r0 = maxRad + labelSpace + 4` under `rotate(spoke)`.
* Unrooted: `translate(tip) rotate(spoke)` with `start = labelSpace + 4`.
* In both radial layouts the box height is the same clamp of the ring's
  circumference over the tips drawn (`2π r0` in circular, `2π maxRad` in
  unrooted).
* A domain `from..to` covers `[start + (from − 1) f, start + to f]`: residue
  `r` is `[(r − 1) f, r f]`, the same in the desktop.

**Drawing** (`g.aptx-domains`: defs, the batched paths, the bodies, the
names), bottom to top:

1. the backbone, 1 px, `rgb(100,100,100)`, the architecture's `length` long;
2. three stepped shadows (`rgb(8,18,21)` at 40 / 28 / 17 of 255, offset
   0.4/0.7, 0.9/1.5, 1.6/2.5);
3. with `domainGlow`, two glows (the base colour at 20 then 34 of 255,
   grown by 3.2 then 1.6);
4. the body: a vertical gradient from `lighten(base, 0.12)` to
   `darken(base, 0.10)`, corner radius `min(2, min(w, h) / 2)`, with a 1 px
   `darken(base, 0.24)` border;
5. the name (`domainLabels: 'domains'`, rectangular only), in
   `min(external font, h − 2)` px when that is over 4 px and the text is at
   most `w − 4` wide, in near-black (`#141a1d`) when the base luminance is
   over 0.55 and white otherwise.

Backbones, shadows and glows are shared path data (`roundRectPath`): one
set for the whole track in the rectangular layout, one per tip in the
radial layouts, in the tip's own turned frame, which keeps a radial PDF
small. The bodies are rects, each carrying `__aptxDomain` for the hover
readout and the click (`forester.domainReference`); they alone take pointer
events. One `<linearGradient>` per colour sits in the track group's own
`<defs>`, so exports match the screen.

**Colours.** The names the threshold admits over the whole tree, sorted by
code unit, take Tableau 10 in order, then the same ten shifted toward white
(odd cycles) or black (even cycles) by `min(0.55, 0.2 × cycle)`
(`forester.domainQualitativeColor`); an unnamed domain is `#808080`. Dealt
at load, after an edit and on every threshold change; a name met later takes
the next unused index.

**Legend** (`domainLabels: 'legend'`): title `Protein domains
(E ≤ 1e<exp>)`, rows `NAME (count)` in first-appearance order over every tip
of the view in screen order (`forester.domainSummary`), clipped to 240 px; a
name only collapsed clades' tips carry is dimmed. Home bottom-right, inset
10; a drag keeps its place as a fraction of the view, a double-click sends
it home.

The acceptance numbers are the desktop's, in `test/domain_test.js`:
apaf.xml has 31 tips, `Lmax` 2080, 202 domains; 9 names / 166 boxes at
1e−3; the palette; 22_MOUSE's box offsets at `W = 300`.

### The gene track

**Data model** (forester).

* A tip's `sequences` with a `location` the grammar reads
  (`forester.parseSequenceLocation`: `contig:start-end(+)`, split on the
  last colon, 1-based, `end ≥ start`, the strand optional) are genes when
  the strand is given and contig records when not.
* `forester.geneRegionOf(node)` is the tip's genes on ONE contig (the one
  with the most genes, ties to the first listed) in position order, with
  that contig's record, the span and the count left out (`otherContigs`);
  null without a gene.
* A gene's family in a namespace is its annotation ref with that prefix, of
  several the smallest by code unit, as the desktop takes it
  (`forester.geneFamilyOf`); `forester.geneFamilyNamespaces` ranks the
  prefixes by use, ties by code unit.
* `collectBasicTreeProperties` sets `geneRegions` when some tip carries two
  genes or more (a gene-family tree locating one gene per tip is not a tree
  of genomes) and `maxGeneRegionLength`; `treeStatistics` counts
  `tipsWithGenes`.

**Anchor.** `forester.geneAnchorCandidates` counts per family the regions
carrying it exactly once (`single`) and at all (`tips`);
`forester.geneDefaultAnchor` is the top one when `single` is at least half
the regions, ties by code unit. The anchor, the namespace and the palette
are decided on the whole tree, never on the view.

**Rows.** `forester.geneTrackRows(regions, anchor, ns)` maps every row onto
one coordinate in bp. An anchored row (its anchor family exactly once) has
the anchor's midpoint at 0 and is mirrored (`x` becomes `−x`, directions
flipped) when the anchor is on `−`. A row with no anchor gene, or two, is
left-aligned at the anchored rows' leftmost edge (0 without any). The
backbone is the span padded by 2% at each end (`GENE_REGION_PAD`), clamped
to the record's span with a cap where it was clamped (the caps swap with the
flip). Lanes, two at most: greedy by start, the first lane that is free,
else the one that frees first. The rows are laid (the scale, the anchor's
place) over every tip shown and drawn only where the name is, so neither
moves while names thin out; the desktop does the same.

**Scale.** `f = W / (extent.max − extent.min) × 0.9` px per bp, `W` by the
domain track's rules (a quarter of the viewport, `−` / `+` by 0.8 / 1.2,
20 to 2000; radial `min(W, 0.2 × radius)`), kept apart from the domain
track's width.

**Placement**, as the domain tracks and past them when both show:

* rectangular `start = _w + nodeLabelGap + labelSpace + _domainReserve +
  20`, reserve `20 + W + 10` in `_geneReserve` (counted wherever `_w` is);
* circular `r0 = maxRad + labelSpace + domainRadialExtent + 4`;
* unrooted `start = labelSpace + domainRadialExtent + 4`;
* the radial fit adds `4 + W + 10` (`geneRadialExtent()`).

**Drawing** (`g.aptx-genes`: backbones and caps, arrows, symbols, the kb
bar).

* Arrow: `forester.geneArrowPath(x, y, w, h, dir)`, head `min(h/2, w)`, a
  triangle when shorter than its head. Two lanes share the height
  (`max(3, h/2)` each). Each arrow is its own path carrying `__aptxGene`
  for the readout and the click, with a 1 px `darken(base, 0.3)` border.
* The backbone (1 px) and the caps (1.5 px bars, `GENE_CAP_W`) are one path
  per track, one per row in the radial layouts.
* The symbol (else the gene name) on the body (`geneLabels: 'genes'`,
  rectangular only) in `min(font, h − 2)` px when over 4 px and at most
  `w − head − 4` wide.
* The kb bar, rectangular only: `forester.geneScaleBar(f, 80)`, a round
  number of bp labelled in kb from 1000 up, 12 px under the lowest row.

**Colours.** The families SHARED over the tree (in two regions or more),
sorted by code unit, take the domain palette
(`forester.domainQualitativeColor`) in order; a singleton is `#9e9e9e`, no
family `#cfcfcf`; dealt at load and on a namespace change.

**Legend** (`geneLabels: 'legend'`): title `Gene families (<ns>)`, rows
`product (regions)` (the commonest product, else symbol, else the ref) in
first-appearance order over every tip of the view in screen order
(`forester.geneFamilySummary` with the tree's shared set, so a family shown
once in a subtree keeps its colour), then `unique to one genome (n)` and
`no family (n)`, `n` counting genes. Dimming, home, drag and double-click
as the domain legend's.

**Links.** `forester.geneReference`: BV-BRC's feature page for a `fig|…`
accession (under the source BV-BRC / PATRIC only for a feature id,
`fig|genome.version.type.number`), the UniProt entry for a UniProt source,
NCBI's protein page for GenBank / RefSeq.

**State.** `showGenes` (auto-on with `geneRegions`), `geneAnchor` (`'auto'`
| `'none'` | a ref), `geneFamily` (`'auto'` | a namespace), `geneLabels`
(`'none'` | `'genes'` | `'legend'`). The view carries `genes`,
`geneLabels`, and `geneAnchor` / `geneFamily` as the EFFECTIVE values.

**Labels.** On a tree with `geneRegions`, a tip whose first sequence is
located contributes no sequence text to the tip label, so the node name
stands.

**Gates** as the domain tracks (external labels on, radial labels in a
radial layout, a name the crowding rule left).

Fixture `test/data/genome_regions.xml`, generated by
`test/make_genome_regions_fixture.js` (the demo copy,
`docs/data/genome-regions-synthetic.xml`, is byte-identical and a test says
so); the numbers in `test/gene_test.js`, the SVG in
`test/browser/genes.html`.

### Clades by rank

The rules as a user meets them are under [Clades by rank](#clades-by-rank);
this is the model and the drawing.

**Data model** (forester, pure and offline).

* `forester.ownRankTaxon(node, rank)` is a node's OWN taxon at a rank: the
  first `taxonomies[i]` whose `rank` is it (`scientific_name`, else
  `common_name`, else `code`), else the first property whose ref's local
  name (after the last colon, trimmed) is the rank, with a non-blank value;
  `{name, source}` (`'taxonomy'` | `'property'`) or null.
  `forester.tipRankTaxon` adds the nearest ancestor's own taxon (`source:
  'ancestor'`).
* A rank is handled by its KEY, `forester.rankKey(rank)`: the name folded
  (lower case; spaces, hyphens, underscores and dots removed; `ssp` /
  `subsp`, `var`, `varietas`, `subvar`, `forma`, `fsp` / `formasp`, `cv`
  folded onto their terms), `''` for none and for the refused `other`,
  `unknown`, `strain`, `substrain`, `isolate`. The tables have no prototype,
  so `constructor` is a rank named constructor.
* `forester.TAXONOMIC_RANKS` (67) lists the canonical spellings: phyloXML's
  vocabulary down to species in the desktop's
  `TaxonomyUtil.TAXONOMY_RANKS_LIST` order (section and subsection moved
  under the genus; strain dropped), then the terms below species
  (subspecies … variant). `forester.rankLabel(key)` gives a listed rank's
  spelling, null otherwise.
* Which names are ranks: a `<taxonomy>` rank counts whatever it says (its
  key). A property's local name counts when its key is listed, or when its
  key matches `RANK_SCHEME` (`/(clade|lineage)(l?\d+)?$/`) or is
  `clademembership`. Such a scheme of the file's own is keyed by its folded
  name (`h5clade`, `pangolineagel1`) and offered only when a TIP carries it
  (the auspice reader's `nextstrain:clade_label` branch labels, on internal
  nodes alone, are not a rank of the tips).
* `forester.rankCoverage(tree)` lists the ranks named anywhere that place a
  tip and whose distinct taxa are at most 3/5 of the placed tips, in
  `forester.compareRanks` order (canonical first, the rest alphabetically;
  keys or names, folded alike), each `{rank, label, placed, tips, taxa}`.
  `rank` is the key; `label` is the canonical spelling or, for a rank
  outside the list, the file's first spelling (`H5Clade`), which the
  chooser, the card's title ("H5Clade clades") and the warnings show (the
  viewer's `rankLabel`). The config's and the view's `rank` are keys,
  folded on the way in.
* `forester.defaultRank(coverage, maxTaxa = 20)`: among the ranks with
  2..maxTaxa taxa, the one naming the most, listed or not; a tie goes to
  the listed rank over a scheme, to the finer of two listed ranks, to the
  first met of two schemes; with none within the cap, the rank with the
  most taxa of all (the joint rule with the desktop).
* `forester.rankClades(tree, rank)`: tips are keyed by their taxon
  (lower-cased; the display spelling is the first met in document order);
  a postorder pass gives every subtree the one taxon its placed tips agree
  on, `RANK_MIXED` on two or more, null with none; a pass in document
  order takes as a clade every pure node whose parent is not pure for the
  same taxon. An unplaced tip never breaks a subtree, the one difference
  from the desktop's `maximalMonochromaticRoots`. Result:
  `{rank, clades: [{node, taxon, tips, placed}], cladeOf: Map node → clade
  (every node under a root, the root included), tipTaxon: Map placed tip →
  name, taxa: [{name, tips, clades}] by tips descending then name,
  conflicts: [{node, taxon, tip, tipTaxon}], tips, placed, unplaced}`.
* `conflicts` are the internal nodes that name a taxon at the rank
  themselves while a placed tip below names another (its own, or a nearer
  ancestor's): the node's taxon, the first such tip in document order and
  its taxon. They are found by comparing the node's own taxon with its
  subtree's consensus, so a nearer internal annotation that places the
  tips counts as a contradiction of a farther one. One walk: the open
  entries are carried down and settled by the first differing placed tip.
  Reported, never corrected.

**Viewer state.** `_rank = {coverage, cache, dealt, shared}` per launch
(`rankInit`, after the config's `cladeRank` is read; a rank not offered
warns through `say` and yields to `'auto'`). `cladeRank()` is the rank in
effect; `rankClades()` its model, cached per rank until `rankTreeEdited()`
(from `refreshVisualizations(edited)` and a re-rooting), which also reads
the coverage again. When a rank's model is first built and it carries
`conflicts`, one `say('note', 'warn', …)` line names how many internal
nodes annotated at the rank the tips contradict, with the first (the node
and its taxon, the tip and its taxon), so the console and the diagnostics
report carry it.

**Colours.** `rankDealColors` deals `RANK_COLOR_PALETTE` (the desktop's
ten) through `extendedPaletteColor` over the
whole tree's taxa in name order (code-unit order, as the desktop sorts)
into `_vis.colorMemory['rank:<rank>']`, once per rank per launch; a swatch
click goes through `setColorOverride` unchanged. `rankColorOf(taxon)` is
the colour drawn: the user's pick on the clades card when there is one;
else `rankSharedColor(taxon)`, the colour the categorical Color-by on
screen gives that name (the spelling exactly, else case aside, among
several such values the one on most tips), read live, so the marks follow
the Color-by menu and a pick on its card; else the dealt colour.
`rankBranchColor(node)` is the clade's colour for a node in `cladeOf`, null
for a tip not in `tipTaxon` and while Colorize subtrees is off. It is read
first in `branchColorOf(node)`, the one reader of a branch's colour (so the
Color-by's branch colour and the file's yield), which `makeBranchColor`,
`makeNodeStrokeColor` (after the Color-by and a style) and `hoverGlowColor`
all go through, and by `collapsedColor` when no Color-by paints the wedge.

**Legend.** `rankVis()` builds a candidate-shaped record (`kind: 'rank'`,
`label: '<Rank> clades'`, `values` = the taxa with a placed tip in the
view, `counts` over every tip of the view, collapsed ones included,
`total` / `coverage`, and `shown`: the taxa a VISIBLE tip is placed in and
whether a visible tip is unplaced, null while nothing is hidden).
`addLegends` draws it with `drawLegendCard` under the colour and shape
cards, outside their Visualizations gate, while `rankLegendOn()` (a switch
on, the rank has clades) and the card has a taxon row, unless
`rankLegendRepeats(rankVis, colorVis)` finds it would only repeat the
Color-by card drawn above: a categorical Color-by, the same values, each
with the same count, the same colour after `d3.color` normalising and the
same dimming, the same "no value" count and dimming. Class `legendRank`,
in `WINDOW_LEGEND_CLASSES` so the full-size export stacks it.

**Marks** (`drawRankMarks`, a `g.aptx-rankmarks` holding the marks, then
the names, at the end of the tree group): the rows on screen (tips and
collapsed clades) grouped by `cladeOf`. Every mark carries a `<title>`,
`taxon (n rows)`.

* **Names**, all layouts: `rankNameSize()` =
  `max(11, external font + 2)` px (`RANK_NAME_MIN_PX`,
  `RANK_NAME_OVER_TIP_PX`) in the tree's font, clipped to 240 px
  (`RANK_LABEL_MAX_PX`), 4 px (`RANK_LABEL_GAP`) from the mark, and drawn
  only where the clade gives it that size: a bar that tall, an arc that
  long at the name's radius, a wedge that wide at the name's distance.
* **Rectangular**: a 9 px bar (`RANK_BAR_WIDTH`) 16 px (`RANK_BAR_GAP`, the
  desktop's) past the labels AS DRAWN: `rankLabelsEnd()`, the farthest
  right edge of a row's label, a tip's (`nodeLabelGeometry`) or a collapsed
  clade's (`collapsedLabelGeometry`), bold or styled as drawn, never left
  of `_w + nodeLabelGap`. When a domain or gene track lies between, the bar
  stands past the track at `_w + nodeLabelGap + labelSpace + _domainReserve
  + _geneReserve + 16` (the tracks start past the layout's label estimate,
  which stands 80 px and more past the labels). The bar runs from midway
  above the clade's first row to midway below its last (half the rows'
  pitch at the ends).
* The column is reserved in `_rankReserve` (`rankColumnBudget`:
  `16 + 9 + 4 + widest name + 10`, LESS the estimate's headroom over the
  widest label any row could draw, `rankLabelBound()`, so the tree keeps
  that headroom; the whole column when a track lies between; counted
  wherever `_w` and the other reserves are).
* **Circular** (`drawRankArcs`): an arc at `maxRad + rankLabelsEnd() + 6 +
  4.5` (`RANK_RADIAL_GAP` plus half the bar; `rankLabelsEnd()` is here the
  farthest label corner's distance past the ring, at least the label gap),
  or past the rings at `maxRad + labelSpace + the domain, gene and heat map
  radial extents + 6 + 4.5` when one is drawn. It runs from half a row
  before the first row's angle to half a row after the last (a full circle
  when it closes), stroked 9 px; the name is on the spoke at the arc's
  middle, flipped on the left half.
* **Unrooted** (`drawRankWedgeNames`): the name after a 9 px swatch at the
  mouth of the wedge: the clade's origin (`rankCladeOrigin`: the clade
  root, or the view's top node when the root is above the view) plus that
  node's spoke direction (`uangle`, the wedge's bisector) times the
  farthest row's distance, that row's label included (its measured width,
  bold or styled as drawn), plus the domain and gene radial extents and the
  gaps (6 + 4). The wedge is the one the equal-angle layout gave the
  clade's root: a full turn times the clade's rows over the fan's tips,
  about the spoke. It is never built from where the tips landed, because
  tips on zero-length branches sit on their clade's root. The larger
  clade's name is placed first (ties by taxon); a name that would land on
  a name already placed or on any swatch is not drawn. The desktop draws no
  mark in unrooted.
* The radial fit adds `rankRadialExtent()` (the same budget, the label gap
  counted since `fitRadialExtent` budgets none).

**Shaded boxes** (`cladeMarkStyle: 'boxes'`, `rankBoxes()`): the marks
group is inserted FIRST in the tree group, under the branches, and takes no
pointer events. The names are the bars'. `fill-opacity` is 0.18
(`RANK_BOX_OPACITY`, the desktop's 46 of 255) as a style on the shape (the
file gets the attribute).

* Rectangular: a rect from the clade's origin at its `y` to the end of the
  bar's column, over the same rows.
* Circular: `rankSectorPath(rIn, rOut, a0, a1)`, an annular sector from the
  origin's `radialRadius` out to the arc's outer edge, even-odd so a closed
  span is an annulus.
* Unrooted: a sector of the clade's wedge from the origin, `uangle ± π ×
  share` (`share` the clade's rows over the fan's tips), out to just inside
  the name; a disc when the clade is the whole fan.

**State.** `cladeRank` (`'auto'` | a rank), `colorizeByRank`,
`annotateByRank` (both off by default), `cladeMarkStyle` (`'bars'` |
`'boxes'`); the view carries `rank` (the EFFECTIVE rank), `rankColor`,
`rankMarks`, `rankStyle`.

**Panel.** The `Clades by rank` fieldset (`syncRankControls`: hidden
without a rank; the select's entries read `genus (10 taxa)` with the placed
tips in the tooltip; the two switches on rows of their own; a Marks
select), closed by default.

Numbers in `test/rank_test.js` (a hand-built tree, every rule once), the
SVG and the panel in `test/browser/ranks.html`, the saved figure in
`test/browser/exports.html?legends=1`.

### The alignment track

**Data model.** Per tip, `sequences[0].mol_seq = {is_aligned, value}` (the
gapped row); alignment length = the **max** row length (never assume
rectangular: a short row's tail reads as gaps). Gate (`msaShown()`): the
`showMsa` state AND the rectangular layout AND `alignedMolSeqs &&
maxMolSeqLength > 0`, which is also when the checkbox is offered. `showMsa`
is off unless the config says on, the config asks for `showMsaLogo`, or the
file's figure names the switch (`show.SHOW_MSA`).

**Geometry.** The track reserves `MSA_TRACK_GAP (8) + band` from `_w`,
where `band = clamp(viewportWidth × 0.6, 120 px, whatever leaves the tree
≥ 220 px)`, never wider than the alignment itself (`length × 7`), and
budgeted from the **viewport**, not the zoomed layout width. Its right edge
lands exactly on the canvas edge (the fit translates the layout by
`rootOffset`, so the track anchors at `displayWidth − rootOffset − band`).
Rows tile the cluster height: each shared boundary is derived **once** as
the midpoint between adjacent tip rows (per-row `y ± half` rounds a pixel
apart and paints a seam); a cell's width is the *next* cell's rounded left
edge minus its own, so cells abut at fractional widths. Column width is
fixed (7 px, `MSA_COL_WIDTH`); letters draw when rows are ≥ 8 px tall, in
monospace with black or white ink by luminance (< 140 gives white). When
letters are off, same-colour runs merge into single rects and gap runs into
single lines, which is what keeps big trees drawable. Only a true alignment
edge gets a boundary line, so a scroll cutoff is distinguishable from the
end. A faint dashed guide runs from each tip's label (or its node, when
labels are hidden) across to that tip's row.

**Palettes** (forester, frozen, byte-matched against the desktop): seven
Zappo-style amino-acid classes, one colour per base (T ≡ U), grey
ambiguity. Amino acid or nucleotide is judged from the residues of the
first non-empty row (`forester.msaIsNucleotide`: > 90% ACGTUN of non-gaps
is nucleotide). Gap characters: `- . ~ space`.

**Conservation** (`forester.msaConservation`, scored over the **visible
window** only): identity = most-common-residue count / rows (gaps stay in
the denominator), which is what the bar draws; information =
`(log₂K − H)/log₂K × nonGapFraction`, K = 4 or 20; consensus = most common
non-gap residue, ties alphabetical. The rows scored are every tip of the
view, the ones collapsed clades hide included; the caption reads
`Consensus identity (n = 16, 4 in collapsed clades)`. On a narrow band the
collapsed part is dropped first, then the count; a band of 170 px or under
has no caption.

**Hover readout** (`forester.msaResidueInfo`, `msaUngappedPosition`): the
residue's name (desktop vocabulary, selenocysteine and pyrrolysine
included), its class (purine / pyrimidine for bases) and Kyte-Doolittle
hydropathy.

**Navigation.** A lazily-created bar fixed at the viewport bottom, shown
only while the alignment is wider than its window: first / page back /
slider / page forward / last, a jump-to-column box (1-based, matching the
hover readout) and a live readout: the word "column", the jump box holding
the first column on view, then "M of total" for the last. The wheel over the track
moves a tenth of a screen per notch, never under three columns. Every
route lands in one `msaScrollTo()`, which clamps and redraws; the tree
never moves.

**The sequence logo** (`showMsaLogo`, `forester.msaLogo`) replaces the
conservation bar and the consensus row rather than joining them: a stack's
height *is* the column's conservation and its top letter *is* the
consensus. Per column the model returns `bits` = `log₂K − H` over the
non-gap residues, `occupancy` = non-gap / rows, `height` = `bits ×
occupancy`, and the letters most frequent first (ties alphabetical, so a
figure reproduces); the result also carries `maxBits`. The rows are the
conservation's: every tip of the view over the visible window, so entering
a clade re-reads the summary and a fold does not. The caption reads
`Sequence logo — 0 to <maxBits> bits` with the same count. **No
small-sample correction**: Schneider's `e_n = (K−1)/(2 ln2 · n)` exceeds
the 4.32-bit maximum at n = 3 for protein, so a perfectly conserved column
of a small clade would draw nothing; the caption names `n` instead.

Each letter is scaled to fill its slice: `sy = hpx / (ascent + descent)` of
**that glyph's** ink box, measured once per character off a canvas at 24 px
monospace (`logoGlyphMetrics`), with the baseline placed at `y − descent ×
sy` so the ink lands inside the slice; a slice under half a pixel is not
drawn. An SVG `<text>`'s `getBoundingClientRect` is the *font's* layout
box, not the ink, so it cannot check this.

The conservation bar or logo, the consensus row and the column ruler are a
**floating strip** (see the time axes below); the residue rows stay with
their tips. The strip's height follows what it holds
(`msaBottomReserve()`), and the bottom reserve the fit allows for follows
that.

### The heat map

**Model** (`forester.js`, pure, in `test/heatmap_test.js`).
`forester.heatmapColumns(tree, only)` returns `{refs: [{ref, label}], min,
max}`. A column is any candidate that
`forester.visualizationCandidates(tree, {keepConstant: true})` calls a
**numeric property** and that at least one **tip** carries. Candidacy is
therefore not decided again here and the refusal rules are inherited, except
the one against a field with a single value, which suits Color-by and not a
matrix. An internal node has no row, so a ref only internal nodes hold is not
a column and its values never reach the scale. `min`/`max` span every cell of
the whole tree and are `null` when there is nothing to scale. `only`, an array
of refs, keeps just those. `forester.heatmapValue(node, ref)` returns the
number or **null**: null for absent, blank and non-numeric alike, and for a
ref a node carries twice, the first.

**The figure's columns.** `only` is the figure's MATRIX columns
(`forester.figureMatrixRefs(tree)`), used when at least `HEATMAP_MIN_COLUMNS`
of them are numeric fields the tree has; otherwise every numeric field is
offered. `forester.readFigure(tree)` reads the phylogeny's own `aptx:figure`
only (`forester.FIGURE_REF`): `"v1;key=value;…"`, values escaped as the
desktop's `PropertyTextCodec` does. An unknown version is no figure (`null`)
and unknown keys are ignored. It returns `{columns, labelProps, show,
colorBy, layout, display, labelDirection, geneAnchor, geneFamily,
geneLabels}`: `columns` from `columns=`, a `|` list of
`ref~TYPE~SHAPE~normalized`; `colorBy` the `colorby=` ref, `''` while Color
by was off, `null` when unsaid; `layout` (`'rectangular'`, `'circular'`,
`'unrooted'`), `display` (`'cladogram'`, `'aligned'`, `'phylogram'`) and
`labelDirection` (`'horizontal'`, `'radial'`), each `null` when unsaid or a
name this viewer has not; `show` by the desktop's `show.<DisplayOption>=`
name, `true` for `true` in any case, `false` for any other value.
`forester.dropCladeFigures(tree)` removes clade-level copies at launch. What
each key does is under [Heat maps](#heat-maps).

**Offered against drawn.** The whole tree's model decides what is OFFERED:
`heatmapAvailable()`, the automatic order mode (`heatmapMode()`) and the label
fields the matrix takes. What is DRAWN is the view's. `heatmapView()` is the
whole model in the whole tree and, in a subtree view,
`forester.heatmapColumnsIn(subtreeRoot, model.refs)`: the refs some tip under
the node holds a value in (a column only blank there is none), in the order
given, with `min`/`max` over those tips' cells; no candidacy is decided again.
Every tip under the view's root counts, folded or not: a fold changes only the
drawing; a tip Show Only Matches has taken out does not count. The view's model
is kept on the whole model (`m._view`, one view and one filter at a time), so whatever drops the model drops it, and the view's own order
(`_order`, `forester.heatmapOrder` over the subtree's root), input-order
agreement (`_agreement`, the "as in the input" tooltip) and colour scale
(`heatmapScale()`, `_scale`) are cached on it in turn. A new view root resets
the column scroll. The panel's heat-map controls follow the view: every
render syncs them (`update` → `updateButtonEnabledState` →
`syncZoomRowButtons` → `syncHeatmapControls`). Harness `heatmap_subtree`
(four cases).

**Gates.** `heatmapAvailable()`: at least `HEATMAP_MIN_COLUMNS` (2) columns
with values in the whole tree; one column is a stripe, not a matrix.
`heatmapShown()`: the `showHeatmap` state (default **false**, **true** where
the file's figure draws columns as a matrix) AND **not** the
unrooted layout AND available. `heatmapOnView()`: shown, and the view has a
column with a value; it gates the track, the rings, the reserves and the
dendrogram, so a subtree whose tips hold no value draws nothing and keeps no
room. Rectangular draws the track, circular the rings (`heatmapCircular()`).

**Document order is a consensus** (`forester.heatmapConsensusOrder(sequences,
refs)`), because phyloXML gives every node its own property list and tips can
list the same columns in different orders. Each tip votes on the pairs it
lists **next to each other**, the majority direction of each pair becomes an
edge (an even split gives none), and the columns are read off a topological
sort of that graph. Among the columns free to be placed, the choice goes to
one a tip lists next to the column just placed (which keeps a block
together), then to the lower mean position, then to the column more tips
carry, then to the ref. A cycle is broken at the column the fewest others
wait on, then by the same key: a column is never dropped because the votes
disagreed. First appearance and mean position alone are both wrong: the first
moves a column some tip lacks, the second interleaves blocks no tip carries
together (tips holding `A,B` and tips holding `X,Y` give `X A Y B`). Only
adjacent pairs vote because every pair is quadratic in the column count. And
nothing may depend on the order the tips were reached in, which follows the
tree's child order and so changes with `ladderizeTree`.

**Column order** (`forester.heatmapOrder(tree, columns, mode, wanted)` →
`{columns, dendrogram}`, pure, in `test/clustering_test.js`) is the desktop's
*View → Order Matrix Columns*. The modes are `'document'` (the columns as
given), `'alphabetical'` (by label, case aside, the ref breaking a tie),
`'frequency'` (highest mean first over the tips that have a value, a column
without values last, ties in document order), `'clustered'` (Euclidean),
`'clustered-presence'` (Bray–Curtis) and `'manual'`. Every data-driven mode
first normalises to document order (`forester.heatmapInDocumentOrder`: the
same consensus over exactly the columns given, columns no tip carries at the
end), because the incoming order otherwise leaks into the clustering through
the tie-break and the leaf order. The normaliser deliberately does **not** go
through `heatmapColumns`: that applies candidacy rules, and ordering must not
move with them. Fewer than three columns are not clustered.

`'manual'` is the reader's own order (`forester.heatmapManualOrder(tree,
columns, wanted)`) and the only mode that is not normalised first. A column
`wanted` does not name follows the ones it does, in document order; a name
for a column that is gone is ignored. It is set by the **Reorder columns…**
dialog, which drags or arrow-keys a list of the columns as drawn; applying it
writes the `heatmapManualOrder` state and sets the mode, as the desktop's
Metadata Fields arrows switch a tab to Manual. (The desktop's dialog also
chooses which fields are columns and of what type; here every numeric field
is a column, so the dialog is about order alone.) Choosing Manual from the
menu with nothing arranged freezes the order on screen: an empty list would
re-derive the order the reader asked to keep. A manual order applied in a
subtree view goes through `heatmapManualMerged`: the view's columns take the
places they held in the whole tree's order (`heatmapOrderedWhole`), the
others keep theirs. A manual order has no dendrogram.

The mode a tree opens on, when the caller did not say, is
`forester.heatmapDefaultOrder(tree, columns)`: `'clustered-presence'` when
some value is 0 and none is negative, `'clustered'` otherwise, `'document'`
when there are no values at all (the reasons are under
[Heat maps](#heat-maps)). The desktop fixes its default at Euclidean,
consistent with its columns being hand-picked. The resolved choice is cached
on the model (`_autoMode`), never written into the state, and is the whole
tree's in every view; only the order it gives follows the view.

**Distances and linkage.** `forester.heatmapEuclideanDistances` follows R's
`dist` for missing values: pairwise deletion, the squared sum scaled up by
`tips / used`; a pair sharing no assessed tip is `+Infinity` (R returns `NA`
and its `hclust` then refuses). `forester.heatmapBrayCurtisDistances` is
`sum|x−y| / sum(x+y)` over the jointly assessed tips, with no scale-up, being
a ratio; three cases `vegdist` cannot answer are decided so clustering never
sees a `NaN`: no shared tip gives `+Infinity`, 0 at every shared tip gives 0,
a non-positive total with columns that differ gives `+Infinity`.
`forester.heatmapCompleteLinkage` returns R's `hclust` object: `merge` node
ids (negative for a singleton, positive for the cluster formed at that
stage), the `height` each merge happened at, and `order`, with R's tie-break
(the first pair the `(i, j)` scan finds) and `hcass2` leaf order. **The
expectations are R's own output** (R 4.5.3, vegan 2.7-2), carried over from
the desktop's `MatrixColumnOrderTest`: pinning both programs to R pins them
to each other, and the two must cluster a matrix identically.

**Geometry (rectangular).** The matrix reserves `HEATMAP_TRACK_GAP` (8) `+
band` from `_w`, where `band = min(columns × 14 px, clamp(viewportWidth ×
0.45, 60 px, whatever leaves the tree ≥ 220 px))` (`HEATMAP_PREF_COL_W`,
`HEATMAP_MAX_VIEWPORT_FRACTION`, `HEATMAP_MIN_BAND_PX`,
`HEATMAP_MIN_TREE_PX`). It is budgeted **before** the alignment, whose band
then yields to it: the matrix wants a fixed, finite width, while the
alignment's band is a window that scrolls and loses nothing by giving way. It
sits between the domain and gene tracks and the alignment, its right edge at
`displayWidth − rootOffset − msaReserve`. Rows tile the cluster height by the
same once-derived midpoints the alignment uses. Column width is `clamp(band /
columns, 3, 14)`; past `band / 3` columns the matrix shows a window, scrolled
by the wheel and stated in the caption.

**Colour.** `d3.scaleLinear().range(VIS_COLOR_RAMP).domain([min, mid, max])`,
the 3-stop viridis the numeric visualizations use, over the view's own cells,
built once and kept with its model so every redraw of a view paints the same
colours. Where the view's cells all hold one value the scale is the whole
tree's, so that value keeps its colour (a subtree of 1s on a presence/absence
matrix stays "present") and the legend's ends say so; where the whole tree
holds one value, every cell takes the ramp's middle stop. Cells are drawn
one by one with a border while each is at least `HEATMAP_BORDER_MIN_PX` (5)
on screen and there are at most `HEATMAP_BORDER_MAX_CELLS` (60,000);
otherwise same-colour runs merge into single rects, and a zoom across the
threshold redraws the heat map alone.

A blank cell is the background **with an outline** (a bare blank has a
contrast of 1.08 against the scale's low end in the dark theme), and a run of
blanks stays a run of cells wherever a column is at least 7 px wide.

**The dendrogram** is drawn above the grid in the tree's own group, so it
zooms, pans and exports with the cells. Heights are **linear in the merge
distance**; a merge with no finite height goes to the top of the band, above
every measurable merge. It is drawn only when its leaves ARE the columns on
screen, never over a scrolled window. Its band, `clamp(3 × (tip font size +
2), 24, 72)` px plus a 5 px gap, is reserved **inside** the layout (the rows
are laid out in a span shorter by the band and every node moves down by it),
not taken off the canvas and made up for by the fit: a fit happens once, and
switching the order is only a redraw.

**Circular** (`drawHeatmapRings`) is the same matrix in polar form: each
column a concentric **ring** starting at `maxRad + tipLabelSpace() + 7`, each
cell an arc over that tip's own angular slice, the slice boundaries derived
once between neighbours as the rows are. Ring thickness is `clamp(maxRad ×
1.2 / columns, 1, 14)`, capped against the tree's own radius so a wide matrix
cannot shrink the tree to a dot, and `fitRadialExtent` allows for the stack.
Same-colour neighbours merge into one sector. A ring at least 7 px thick
carries its name **tangentially at the fan's seam**, the gap the layout
leaves between the last tip and the first and the one place a label covers no
cell. `polarXY` puts angle *a* at screen direction *a* − 90°, so the tangent
is a rotation by *a* itself. The scale is a **corner card**
(`drawHeatmapRingLegend`, bottom-left, in screen coordinates, so it neither
turns nor scales with the fan). There is no dendrogram, as on the desktop.
Hover asks which ring and which slice, the slice compared modulo a full turn
because the fan rotates.

**The bottom strip.** In the rectangular layout the turned column names
(dropped under 7 px columns, clipped at 96 px), the gradient, its two
numbers, the blank key and the caption are a **floating strip**
(`aptx-heatmap-strip`, see the time axes below); its reserve
(`heatmapBottomReserve()`) adds `MSA_NAV_RESERVE` (46) while the alignment is
shown, or the alignment's navigation bar, fixed at the window's bottom, would
cover the scale.

**The hover readout** is placed by one function, `placeHoverReadout(el,
event)`, shared by the heat map, the alignment track and the node tooltip.
With the text already set, it measures the element (`.aptx-tip` is
`width:max-content`, at most 320 px) and puts it at `pageX + 14`, `pageY +
14`, flipping to the other side of the pointer on either axis where it would
leave the window, clamped to the window's edge if neither side fits. Its
content is one grid: the label column is as wide as its widest label, so
every value starts on one x, and a label wider than `HOVER_KEY_MAX` (190 px)
wraps; a row is `display:contents` and a heading spans both columns. In the
node-data dialog the same markup is a flex line per row, its label a fixed
share of the width. `test/browser/hover_columns.html` pins the readout.

Everything is plain rects, paths, lines, text and one `<linearGradient>`, so
the SVG, PDF and PNG exports match the screen.

### The time axes

**Data model.** Per-node `date = {unit, desc, value, minimum, maximum}`;
**minimum is the younger bound, maximum the older**, everywhere. Bounds are
an interval only where they differ by more than floating-point noise
(`forester.isGenuineDateInterval`, relative tolerance 1e-9, the desktop's
constant). Non-finite values are ignored.

**Detection** (`forester.timeAxisInfo(root)` → `{dateUnit, type, dated,
rootAge, presentDate, hasInternalIntervals, hasExternalIntervals}`):

* `dateUnit` is what the dates *mean*, from their units alone: `mya ma myr
  myrs my ga gya bya kya`, `million years` and `billion years` are
  `'geologic'`; `year years yr yrs cal ce ad calendar`, `calendar year` and
  `calendar years` are `'calendar'`; no recognised unit is `null`, never a
  guess from the size of the numbers (BEAST's unitless heights would band
  twelve years of influenza as 12 Ma). Every stated unit is counted, ages
  winning a tie; the desktop's `dateUnitAxisType` reads the first stated
  unit, a difference only a file mixing units could show.
* `type` is the *axis*: `dateUnit` on a time tree (`forester.isTimeTree`: at
  least two and more than half of the internal nodes dated), `null` on any
  other. Dated tips alone make no time tree: a divergence tree with sampling
  dates on its tips would be banded over substitutions.
* `type` and `dated` are the whole tree's answer whatever root is handed, so
  a subtree view keeps its tree's; `dateUnit`, the intervals and the
  calibration are read under the root handed, so a subtree view calibrates to
  its own and a clade with no date on view draws nothing.
* Calibration: the **largest** date value under the root handed is `rootAge`
  (geologic) or `presentDate` (calendar). No unit conversion is done, so a
  Ga-valued tree is misbanded, exactly as on the desktop.

The clock plot, a tip interval's meaning and the Tree properties (always the
whole tree's) read `dateUnit`; the axis, its default and its tooltip read
`type`. The time axis is drawn only while the **Scale Axis** is on, in a
rectangular or circular phylogram, and the branches do not show divergence;
on any other tree the Scale Axis is a distance ruler (`aptx-distance-axis`,
about 8 ticks from 0 at the root).

**Rendering** (the layout never changes). Age→x is `anchorX + (anchorAge −
age) × corr`, with `corr` the branch-length scale's slope, anchored at the
**deepest dated tip** rather than the root, so the root's own branch shifts
no band. In circular the same arithmetic runs along each spoke: a bar is a
segment of its node's spoke (a bound past the root's estimate is a negative
radius, continued through the centre), the ruler a ray along the gap between
the last tip and the first, the grid and the geologic intervals rings.

* The **geologic axis** draws the two ranks of
  `forester.geoBandRanks(youngestTipAge, rootAge)` as two 13 px rows of ICS
  intervals (official colours; ink by the alignment's luminance rule,
  `forester.msaLetterInk`), clipped to `[youngestTipAge, rootAge]`, then a
  "Ma" ruler with about 8 ticks at 1/2/5 × 10ᵏ steps
  (`forester.maAxisTickValues`). A fossil-only tree's youngest age is
  labelled even when it is not a round tick. A band label is drawn only where
  it fits its cell.
* The **calendar axis** is a whole-year ruler from the root's year to the
  present (`forester.calendarTickYears`).
* **Uncertainty bars** use `x ± (bound − value) × s`, where `s` is `+corr`
  for ages and `−corr` for years, so the earlier bound always lands left. An
  internal node gets a 7 px bar in translucent blue `rgba(70,130,220,0.35)`.
  A tip on geologic time gets a 5 px sepia bar `rgba(150,100,55,0.86)` with
  ±4 px end caps (a fossil's range); a tip on calendar time gets a 5 px bar
  in the same blue, without caps (a sampling date's uncertainty). Bars are at
  least 1 px long.

**Banding ranks** (`forester.geoBandRanks(youngMa, oldMa)`, shared with the
desktop: change both or neither) take the span the tree occupies, youngest
tip to root, not zero to root, so a fossil-only clade bands on its own
window. A window overlapping one or two Series bands Series over **Stage**
(`['epoch', 'age']`: the 101 ratified Phanerozoic stages plus the Pridoli,
standing in for its own span as the printed ICS chart does); wider windows
fall through `['period', 'epoch']`, `['era', 'period']`, `['eon', 'era']`,
the finest pair that still covers the old end. The overlap test is strict at
both ends, so a window that merely touches a Series does not count it. The
ICS table (`forester.geoIntervals(rank)`, `geoOverlapping`, `geoAt`,
`geoCoverage`; 69 intervals in the four upper ranks, frozen) is
byte-identical to the desktop's; reference: Cohen, K.M., Harper, D.A.T.,
Gibbard, P.L. & Car, N. (2025, updated), Episodes 48: 105-115;
www.stratigraphy.org.

**Floating strips.** What stands under a rectangular tree lives on
`_floatGroup` (`g.aptx-float`), a sibling of the zoomed tree group that is
not itself transformed: the time axis (`aptx-time-axis`), the distance axis
(`aptx-distance-axis`), the alignment's conservation/consensus/ruler strip
(`aptx-msa-strip`), the heat map's strip (`aptx-heatmap-strip`) and the plain
scale bar (`aptx-scalebar`, `drawScaleBar`). Each is drawn in tree
coordinates and registered with `floatStripGroup(cls, top, height, span)`;
`placeFloatingOverlays()`, called on every zoom event, then gives it the
tree's scale and a **sticky** y, `min(tree y, window bottom − 6 px − strip)`
(`FLOAT_STRIP_MARGIN`), so it rides at the tree's bottom edge until that edge
would leave the window and holds there instead. A strip registered without a
`span` takes the tree's x: an axis must stay under the tree it measures. The
scale bar passes `span = {left, right, top, bottom}` (its extent in tree
coordinates) and is held in the window sideways as well: it sits under the
last row below the root while that place is in the window, and at the
window's left or right edge, 6 px in, once it is not (at the left edge where
the window is too narrow for both). Where the control panel would cover it,
`clearOfControlPanel` moves it to the panel's right, or to its left where
the right has no room. Its strip ends above the alignment's navigation bar while
an alignment is shown. In the circular and unrooted layouts the scale bar is
in the tree group, below the fan at its left edge, and moves with it.

Each strip carries an opaque backdrop in the background colour, so tips
panned underneath do not show through. Grid lines, per-node bars and the
alignment rows stay in the tree group. The strips share one band under the
last row, side by side, so `bottomOverlayReserve()` is the **largest** of
their reserves, not the sum: the alignment's (`msaBottomReserve()`, 56 px
with the conservation bar, `+ MSA_NAV_RESERVE`), the axis's (`TIME_GEO_RESERVE` 52, `TIME_CAL_RESERVE`
26, `DISTANCE_AXIS_RESERVE` 26), the heat map's, and the scale bar's
(`max(30, font size + 19)`). Exports re-anchor every strip to the tree, so a
figure never shows where the view happened to be scrolled. The desktop pins
its axes to the window's bottom always; sticky is a deliberate difference.

### The clock plot

**Model** (`forester.js`, pure). `forester.clockPlotKind(phy)` answers
`'divergence'`, `'root-to-tip'` or `null`: `'divergence'` where the tree has
Time and Div (`forester.hasTimeAndDivergence`); `'root-to-tip'` where every
tip is dated (by the file, or by the date in its name:
`forester.parseTipLabelDate`), no ancestor is, every branch states a length
and no branch states a clock rate (a clock-model tree's lengths are time). In
both cases it needs three tips or more, not all on one date. It is asked of
the **tree**, never of the view.

`forester.clockPlotData(phy, view)` returns `null` where the tree has no
clock plot, else `{kind, forward, unit, divUnit, fromRates, calendar,
fromNames, ambiguousNames, points, root, fit}`: a point `{node, date, div,
tip}` per node of the view, in preorder (a tip also carries its `residual`;
on a root-to-tip tree the tips only, their `div` the sum of the branch
lengths from the **tree's** root); `forward` false where the dates are ages
(on a root-to-tip tree: where their unit is geologic); `unit` the dates' unit
as stated, or `null`; `divUnit` the divergence's unit (`subs/site` on a
Time | Div tree, a root-to-tip tree's stated branch length unit, or `null`);
`fromRates` true where the divergence is time × clock rate; `calendar` true
where the dates are calendar years (their unit says so, or they were read off
the tips' names); `fromNames` and `ambiguousNames` how many tips a
root-to-tip tree dates by their names and how many of those are
day/month-ambiguous (read day first); `root` = `{node, date, div}` for the
top of the view, its `date` `null` on a root-to-tip tree; and `fit` =
`forester.clockRegression(dates, divergences)` over the tips: ordinary least
squares about the means, `{n, slope, intercept, r2, meanX, meanY}` (`r2` is
`null` where every divergence is the same), plus `rate` (the slope in the
direction time runs) and `rootDate` (where the line reaches the view root's
divergence; `null` unless the rate is positive). `fit` is `null` for a view
with fewer than three tips or one date.

`forester.calendarTickMonths(from, to)` gives month ticks for a span too
short for whole years.

`forester.bestClockRoot(phy)` is the **best clock root** (above, under
[Rooting](#rooting)). It never returns `null`. Where there is none it returns
`{ok: false, reason}`: `'kind'` (no root-to-tip clock plot), `'negative'` (a
negative branch length), `'stem'` (a single branch above the first split,
which `forester.reRoot` cannot keep), `'lengths'` (no branch has a length) or
`'rate'` (every branch fits best where the line does not rise); the last two
also carry `current` and `tips`. Otherwise it returns `{ok: true, node,
distance, rate, r2, rss, current, alreadyBest, tips}`: `node` and `distance`
are what `forester.reRoot(phy, node, distance)` takes (the distance is from
the node's own end), `current` is `{rate, r2, rss, syy}` at the root the tree has
now, and `alreadyBest` says the tree is there already.

Each branch of the UNROOTED tree is solved exactly on the closed [0, L] from
sums gathered in two walks, so the search is O(n); the two branches either
side of a two-child root are one branch and are scored once. A branch counts
only if the line rises at its own best point (the rule under
[Rooting](#rooting); it is shared with the desktop, and its full statement is
the comment at the function), and a branch on which every position scores
alike takes the middle of its positive-rate part. `CLOCK_ROOT_TIE` (1e-9 of
the divergences' total sum of squares) is when two places count as tied: the
present root wins a tie, and other ties go by the side the branch cuts off,
in two passes, since a tolerance comparison is not transitive.

**Panel** (`archaeopteryx.js`, the "Clock plot" section). A modeless
`makeDialogShell` dialog, dragged by its title, placed in the tree area's top
right corner and below anything the host page keeps there. The drawing is one
SVG (440 × 300) in the panel's own `--p-*` inks. `renderClockPlot` runs at
the end of every `update()`: it lays the points down again only when the top
of the view or its node count changed, a checkbox did, or Show Only Matches
changed the tips shown (its points are those tips); otherwise it only
recolours them. A point's colour is its node's in the tree (found, selected,
the Color visualization, the file's styles). A tree that loses its plot (the tip that made it deleted) loses the
panel at its next render.

**The link.** Pointer events on the SVG: the nearest point within 7 px
(`CLOCK_PLOT_HIT_PX`), and with it every point of its kind within 1 px of it
(`CLOCK_PLOT_SAME_PX`), one dot for tips that share a date and a divergence.
The dot's nodes are lit through `showHoverGlow(node, also)` (each as the tree
shows it: a tip hidden in a collapsed clade lights the clade); a click
toggles them in `_selectedNodes`; a press that moves more than 4 px
(`CLOCK_PLOT_DRAG_PX`) is a box, which adds the tips inside it; `mouseover`
on a tree node rings its point. Closing is synchronous: nothing waits for the
dialog's `close` event.

There is no config key and no view key for the panel, and it is not part of
any download. The numbers are pinned in `test/clock_test.js` (computed by
hand), the panel in `test/browser/clock_plot.html`, the best root in
`test/browser/best_clock_root.html`.

## Node selection

With `enableManualNodeSelection` on (default `false`), the node menu gains
**Select/Deselect Node** and **Select/Deselect Tips**, and the selection is
readable from outside the viewer:

```js
var selected = archaeopteryx.getSelectedNodes();   // array of node objects
```

Selected nodes are drawn in the selection colour, which is fixed so that it
stays distinguishable from the two search colours.

The **Clock plot** selects too, whatever this setting says: a click on a
point, or a box dragged over tips, changes the same selection, and its
**Deselect all** clears it.

Every change of the selection, from the node menu or from the clock plot,
dispatches a `selected_nodes_changed_event` on `document`, so the embedding
application can read the selection then, or whenever it wants from its own
button. Nothing announces "the user is done selecting".
