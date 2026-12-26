# Changelog

All notable changes to Archaeopteryx.js. Entries accumulate under `Unreleased`
as work lands on `master`; a release turns that section into its GitHub Release
body. The demo site (`docs/`, served from `master`) updates on every push; npm
users see a change only when a version is cut.

## Unreleased

## 3.31.0 — 2026-12-25

### Added
- **Show only one legend row's tips.** A click on a row's count in a Color or
  Shape legend asks Search A for exactly that row's tips and turns Show Only
  Matches on; the chip brings the rest back. A row is a group of spellings
  ("human" and "Homo sapiens" under Human), so the search names every spelling
  the tree holds for it, whole value. For metadata fields; a taxonomy or
  sequence field's legend and the "no value" row do not offer it.
  While Show Only Matches is on, the rows it took out stay in the legend,
  dimmed, with the count they have in the whole view, so that one click goes
  from one value to the next; a file lists only what its picture shows.
- **Date sliders.** On a tree with a numeric date field (a metadata field
  named `num_date`, as an Auspice or TreeTime tree carries) the Search &
  Filter section has two sliders, From and To, with the range read out as
  days. A move sets Search B to a range of that field and turns Show Only
  Matches on; the whole range clears what the sliders set, and a range typed
  into Search B moves them. A tree dated only by its tip names has none.
  `forester.decimalYearToIsoDate` is new.
  Both shortcuts, the legend click and the sliders, show only what they name:
  Inverse is unticked, and where the other search box holds a search too,
  Combine is set to "A AND B" (from "independent" or "A OR B") so that the
  two narrow each other.
- **A real Nextstrain build as a demo, by link.** The landing page has a card
  that opens Nextstrain's current Zika build through the open page, fetched
  from nextstrain.org in the reader's browser; no copy of it is kept here.
- **A demo for the Auspice mutations reader**: "Nextstrain mutations (branch
  events)", the synthetic Nextstrain tree with mutations on the branches that
  found its clades (`docs/data/nextstrain-mutations.json`, written by
  `test/make_auspice_mutations_demo.js`).

### Changed
- The domain tracks start at a fifth of the viewer's width (was a quarter).
- Every tooltip is in sentence case.
- Tooltips (and so the control-panel cheat sheet) shortened and brought in
  line with the program's own words: "subtree view" and "whole tree", a
  shorter phylogram, Node Name, Auto-hide Labels, Sequence Logo, Heat Map,
  Rank and Anchor.
- **The legends move off the tree where they can.** When a tree, a subtree
  view or a layout is first fitted, the legend column stays at the top-left
  unless it would cover part of the drawing there and the bottom-left or the
  bottom-right is completely clear; then it goes to that corner. A tree laid
  out again (other labels, a track turned on) is decided again. A position set by the config, dragged
  to, or brought by a shared view is kept. The legends are never put over a
  track right of the names or over the overview, stay inside the part of the
  viewer the window shows, and in a bottom corner grow upward.
- A branch events label longer than its branch, near the root, starts at the
  tree's left edge (rectangular layouts); it used to begin left of the tree,
  under the control panel.
- On a tree with branch events a field named `mutations` is kept out of Color by
  only where it holds text (the events' source); one holding numbers, a count
  of mutations, is offered like any other measurement.
- The open page, a tree by its address: a link to a file's page on GitHub
  (`github.com/…/blob/…` or `/raw/…`) is fetched from its raw address, and the
  status line says so.
- Show Only Matches: `X_confidence` and `X_entropy` on an ancestor are read as
  companions of `X`, like `X_set` and `X.prob`: they claim no tip that states
  `X` itself.
- **The search field menu has a row to itself**, so a field's name is read in
  full ("Branch Events", most metadata fields); the match menu moved up beside
  the "Search A" / "Search B" label. The panel is no taller.

### Fixed
- In the circular layout, Ext. Labels on with every label field off drew
  the dashed lines from the tips to the label ring with no label at their
  end.
- **A search that finds very many nodes no longer holds the page.** On a
  250,000-tip tree a search matching every tip blocked the page for close to
  two minutes, and clearing it for as long again; now about 7 s and 1.5 s.
  Older than 3.30.0. Trees of a few thousand tips never showed it.

## 3.30.0 — 2026-12-23

### Added
- **Mutations are read as branch events.** The mutations a file states for
  a branch are now drawn on that branch, under the Branch Events switch,
  where they were kept as one text field (TreeTime) or dropped (Auspice):
  an Auspice / Nextstrain JSON's `branch_attrs.mutations` become one event
  each, the gene lists first (`S:D614G`), the nucleotides last
  (`nuc:A123G`); a Nexus annotation `mutations="A123G,G468A"` (TreeTime)
  becomes `A123G`, `G468A`, written as the file states them (it does not
  say whether they are nucleotide or amino-acid changes), and its text
  field stays as it was.
  A saved phyloXML carries them as `aptx:branch_event` properties. The rule
  is agreed with Archaeopteryx for the desktop.
- **A branch shows three of its events, then "+N more".** A branch with
  many events (a backbone branch of a Nextstrain build carries dozens of
  mutations) had them all written along it. The label now holds the first
  three and the number of the rest, and the hover readout the first ten;
  Display Node Data and a saved file hold every one. An event without a text no longer adds a comma.
- **A search finds branch events.** A mutation (or any event a tree states
  on a branch) could not be searched for: on an Auspice / Nextstrain tree
  nothing found one. "Branch Events" is now a search field
  (`forester.searchFields.branchEvents`), offered when the tree has any,
  and Any Text reads it. Under Show Only Matches an event on an internal
  branch stands for the whole clade below it: searching `S:D614G` shows
  every tip under the branch the change is on. A change further down that
  undoes it is not looked for.
- **A TreeTime tree no longer opens coloured by its mutation lists.** The
  Nexus `mutations` annotation is kept as a text field beside the branch
  events read from it; it was the only Color-by field on such a tree, and
  the tree opened with a legend holding a row per node. On a tree that
  states events on its branches, a field with the local name `mutations`
  (any case, any namespace) is no longer offered for Color-by. It is still
  a label field and a search field, and stays in files; on a tree without
  events the name is a field like any other.
- **A tree at a web address** on the open page: `open.html?url=<address>` opens the
  tree there, with the view in the link's hash, and the landing card has a field for
  an address. While such a tree is open the address bar is a link to it. The browser
  fetches the file itself (no cookies, no referrer); the address must be https
  (as the published page is; a page served over http reads http as well) and its server must allow other pages to read the file.
- **Create tree from the tips shown.** A button under the Show Only Matches
  switch cuts the tips the filter is showing out into a tree of their own,
  which joins the tree menu and opens, as Select Representative Tips does
  with the tips it keeps: named `<parent>_40tips`, its description naming
  the search it came from, a clade left with one branch having its lengths
  summed into the branch above. The tree it came from is left as it is. New
  `forester.filteredTreeName`, `forester.filteredTreeDescription` and
  `forester.searchSpecText`.
- **Show Only Matches: the search as a filter.** A new checkbox under the
  search boxes takes every tip that is not a hit out of the picture and lays
  the tree out on the rest; a tip speaks for itself and an ancestor only
  for the tips that say nothing (a clade found by its name, taxonomy or a
  number of its own is shown whole; a host or region found on an ancestor
  shows only the tips below that state none; new `forester.searchTips`), a clade left with
  one branch is drawn straight through with its lengths as they are, and a
  search without a hit hides nothing. A chip, "40 of 13,246 tips shown",
  heads the legends (in downloaded pictures too) and its × brings the rest
  back. Legends, alignment and heat map describe the tips shown. The tree is
  not changed: tree files hold every tip, and a search or a re-rooting acts
  on the whole tree. View key `onlyMatches`.
- **The Color-by field colours the branches.** A branch now wears the colour
  of what it leads to: its node's own value where the node carries one (a
  tip, or an internal node with an inferred value), else the one value
  everything below it shares. A clade of mixed values, or one holding a tip
  without a value, keeps the default ink, so a coloured branch always means
  "everything below is this"; under a gradient each tip's branch has its own
  colour. On by default; **Color Branches** under Display Data > Options
  turns it off (config `colorBranches`, view key `branchColors`). Colorize
  subtrees, while on, paints the branches instead, and the file's own branch
  colours wait while the field paints them. Downloads carry the colours.
- **Best clock root.** On a tree whose tips carry dates and whose branch
  lengths are divergence — the tree a root-to-tip plot is run on before
  dating — the re-root button offers **Best clock root**, which puts the root
  where the clock plot's own least-squares line fits its tips best. Only a
  root the line rises at counts, since a root where divergence falls with
  time is no clock root; where the tree is at that root already the viewer
  says so and changes nothing. Every branch is solved exactly, so the answer
  does not depend on where the tree is rooted now, and the search takes time
  proportional to the number of tips. Re-rooting stays barred in a subtree
  view, as it always was.

### Changed
- **A tree that states events on its branches is not re-rooted.** A branch
  event (a mutation, a gain of a gene) is stated from the root outward, and
  a new root would turn some branches around: what could be read as a
  mutation might be turned, the rest would stand the wrong way round in the
  saved file. For such a tree Reroot, MAD, midpoint and the best clock root
  are greyed and say why, as for a time tree. This includes every tree
  whose mutations are read from a TreeTime or Auspice file; a file without
  the events is re-rootable as before. `forester.hasBranchEvents(tree)` is
  the test. The same in Archaeopteryx for the desktop.
- **Show Only Matches says when nothing matches.** A search that speaks for no tip of
  the view hides nothing, as before; a note in the chip's place now says so ("No tip
  matches: all 17 shown"), with the control that turns the switch off. It is the
  screen's: a downloaded picture does not carry it.
- The control panel's **Search** section is named **Search & Filter**: it holds Show
  Only Matches and Create tree from the tips shown as well. A fold remembered under
  the old name still counts.
- **The scale bar floats.** Under a rectangular tree the bar sits under the
  last row, below the root, while that place is in the window, and is held
  at the window's bottom, left or right edge once it is not, so it is in
  sight however far the tree is zoomed or panned; where the control panel
  would cover it, it is held to the panel's right. (The scale axis floats up
  and down only: it has to stay under the tree it measures.) A downloaded
  figure has the bar under the tree, as before. The circular and
  unrooted layouts keep it below the tree, moving with it.
- **A very large tree pans and zooms far faster.** In the rectangular
  layout, where the tips stand twenty or more to a pixel row, a subtree
  thinner than one pixel row is drawn on screen as one line from its root to
  its deepest point, in place of every branch in it; the overview miniature
  does the same at its own scale. A subtree holding a branch of another
  colour or width keeps every branch, a tree shown less densely is drawn
  branch by branch as before, zooming in brings every branch back, and every
  download (SVG, PNG, PDF) holds every branch. Measured on a synthetic tree of
  250,000 tips: a pan frame 17 ms where it took about 200, a zoom step 0.9 s
  where it took 1.3, and under half the memory.
- **And stays fast when zoomed in.** Once a large tree is zoomed in far
  enough that every branch is drawn again, the rectangular layout leaves the
  branches, node dots and node shapes that lie outside the window (and a
  margin around it) out of what it draws, and draws them as a pan brings them
  near. Trees with fewer than 20,000 branches and dots are drawn whole as
  before, and every download holds everything. Measured on the 250,000-tip
  tree zoomed in: a pan frame 17 ms where it took about 110.
- **Clade names readable at any font size.** The names that **Annotate
  clades** draws beside its bars, arcs and shaded boxes are now two pixels
  larger than the tip labels and never smaller than 11 px; they followed
  the tip labels down to 2 px before. A name is drawn only where its clade
  gives it room at that size, in every layout (only the rectangular bars
  asked before; arcs and wedges put small neighbours' names on top of each
  other), and in the unrooted layout never on another name or swatch;
  elsewhere a bar, an arc or a swatch keeps the name as its tooltip.
- **The way back from a subtree view, in the node menu.** On the root of a
  subtree view the node menu now offers **Return to Whole Tree** and **Move
  Up One Level** (to the clade one node further toward the root; left out
  where that is the whole tree), the same as the two buttons of View &
  Tools. They take the place of "Switch to Subtree", which there only
  re-entered the view already shown, and "Collapse/Uncollapse" is no longer
  offered there: it folded the whole view into one wedge. The whole tree's
  root offers neither, as before. On a tip straight under the root shown,
  a view's or the whole tree's, "Switch to Subtree" is greyed: it showed
  the clade already on view, or did nothing (the desktop greys it too).
- **Clades by rank moved below View & Tools** in the control panel.
- **One legend where the clades' card would only repeat the Color-by's.**
  With Colorize subtrees or the clade marks on, the "Genus clades" card (or
  whichever rank is chosen) is no longer drawn, on screen or in a downloaded
  figure, where it would say exactly what the Color-by card above it says:
  the same taxa, each in the same colour with the same count, and the same
  "no value" row, as when the Color-by and the clades are on the same rank.
  The one card then keys both: a clade wears the Color-by's colour of a taxon
  the Color-by also shows, so a colour picked there recolours the clades
  too. Where anything differs both cards stay: another field, a gradient, a
  colour picked on the clades' card other than the Color-by's, a tip the
  clades place by an ancestor's taxon where the Color-by finds no value. The
  desktop's rule since its 0.11.214.
- **No clades card in a view without a clade.** A subtree view where the
  chosen rank places no tip used to show the clades card with a lone "no
  value" row; it now shows none, even where the view's tips sit inside a
  clade's mark (the desktop draws none there either). In a subtree view
  only that subtree's annotations and clades are shown.
- **Collapsing a clade changes only the drawing** (the rule both programs
  now follow). Every legend keeps its rows, counts, colours and order when
  you collapse a clade: the Color-by and Shape-by cards, a numeric field's
  range, the clades card, the Protein domains and Gene families cards. They
  used to count only the tips still on screen, so a fold moved counts, lost
  rows and could stretch a gradient. A value that only the collapsed
  clades' tips carry keeps its row, dimmed, with its full count; hovering
  it says "only in collapsed clades", and a click still changes its colour.
  A card stays even when all its rows are dimmed. The alignment's
  conservation bar, consensus and sequence logo are likewise taken over all
  the tips of the tree or subtree shown, and the caption says how many are
  collapsed (`n = 16, 4 in collapsed clades`; where the band is too narrow
  for that, the collapsed part is left out first, then the count); the
  alignment rows drawn are still the tips on screen. A subtree view still describes its own tips
  only.
- **In a subtree view the heat map is the subtree's.** Only the columns its
  tips carry are drawn, on a scale over its own values, ordered and
  clustered over its tips; a column no tip of the subtree has a value in is
  left out, where it used to stand as a column of empty boxes, and the scale
  no longer spans the whole tree, where a subtree's few values all came out
  near one end of it (a subtree whose cells all hold one value keeps the
  whole tree's scale, so that value keeps its colour). A colour now means
  the same number within a view, not across views. An order of your own arranged while a subtree is on view
  keeps the other columns where they were in the whole tree. Whether the
  heat map is offered is still decided on the whole tree, and a collapsed
  subtree changes nothing.

### Fixed
- **The type declarations** lacked `viewer.ready`, the view's `root: 'clock'`
  and `scale`, and the `properties` label flag; `heatmapColumnOrder` takes
  `null`; the two deprecated Newick keys are marked so.
- **The cheat sheet states no live value**: the Auto-hide Labels row said what
  was hidden at that moment, and the tree menu's row which tree was on view.
  The tree menu has a name there now ("Tree").
- **Tooltips** spell "color" as the labels do; the Color by tooltip names the
  branches; the Scale tooltip no longer places the floating bar "at the bottom
  left".
- **The keyboard list** says that the unrooted layout rotates as the circular
  one does, and that Home does what Esc does.
- **The open page** added "The tree could not be read as ..." to messages that
  were not about reading a tree (an empty box, an unreadable file, a metadata
  table). Its descriptions of three demos were wrong and are corrected.
- **A tip table joined back no longer damages a tip's branch events.** The
  downloaded tip table has a column with each tip's branch events. Opened
  again as a metadata table, that text was written over the tip's first
  event, which became an ordinary field: one event was gone from the
  branch. A table now leaves alone what a tip states of its branch, and a
  column named `aptx:branch_event` adds nothing; `joinMetadataTable`
  reports the cells left alone as `onBranch`.
  The open page says so after a join ("2 cells of branch data left as they
  were"; hovering names the columns) and counts only the columns that
  wrote something.
- **The root's branch events are drawn inside the tree.** The label of the
  events stated on the root (an Auspice root states its own mutations) was
  centred on the root, so its left half lay outside the tree, under the
  control panel. In the rectangular layout it now starts just right of the
  root.
- **Deleting or pruning keeps the mutations of the path.** When Delete
  Subtree, Create tree from the tips shown or the representatives copy
  left a node with one child, the child took the node's branch length and
  lost its branch events: a path with two mutations was saved with one.
  The child now takes them, ahead of its own. The rule is agreed with
  Archaeopteryx for the desktop.
- **Per-branch data moves with its branch on re-rooting.** A property with
  `applies_to="parent_branch"` stayed on its node when the tree was
  re-rooted, so a branch the new root turned showed another branch's data.
  It now moves with its branch, as support does. Where the old root is
  taken out, the branch that is left keeps its own and takes the other's
  only where it has none of that kind.
- **Re-rooting leaves no support on a branch that had none.** A node on
  the path between the new root and the old one takes the support, width
  and colour of the branch it now hangs under. Where that branch had none,
  the node kept its own, so a support value (or a width, or a colour) sat
  on a branch it never belonged to: in 64 of 626 re-rootings of random trees
  with support on half their branches. Such a node now ends with none. A
  support on the root itself, which has no branch, no longer lands on a
  branch either. Archaeopteryx for the desktop had the mirror case and is
  fixed the same way.
- **The TypeScript declarations know `internalNumericLabels` and `busy()`.**
  The config key was missing from the config object's type and the function
  from the module's, so TypeScript refused both although they work.
- **The clade marks' tooltips show.** A bar, arc or swatch of **Annotate
  clades** carried its clade's name and row count as a tooltip that never
  appeared: the marks let the pointer through to the tree. They answer it
  now; a shaded box, which lies under the tree, still lets it through.

## 3.29.0 — 2026-12-08

### Added
- **Fill the browser window.** Where a host page gives the viewer only a
  part of its window (BV-BRC's test users: about half of it), the panel
  header has a new button, two arrows pointing apart, that puts the viewer
  over the whole browser window, on top of the page around it; the same
  button, or Esc, puts it back. It is the same viewer, not a copy or a new tab: the
  tree, the selection and every setting stay as they are, and the tree is
  fitted to the room it now has. Nothing
  is asked of the host page, and everything the viewer changes on it (its
  container's style, the stacking of the panes around it) is put back
  exactly. On a page the viewer already fills, the button is not there, and
  a host that does not want it leaves it out with the new config key
  `enableFillWindow: false` (default `true`). Where
  an element around the viewer makes it impossible (a `transform`), the
  viewer stays put and the diagnostics say why.
  A demo page shows it: `docs/embedded.html`, the viewer in one pane of a host's
  layout (linked from the demo index).
- **Open PDB in the node menu.** A node that names a structure in the
  Protein Data Bank gets an "Open PDB [1JM7]" entry opening its RCSB PDB page
  in a new tab; one naming several gets "Open PDB…", which lists them to
  choose from. A node names an entry by a sequence accession or
  cross-reference whose source is PDB, or in a metadata field named for PDB
  identifiers (`pdb_ids` and its kin, in any namespace); an identifier-shaped
  value under another name is not guessed at. The rules are the desktop's
  (its 0.11.202) and its two demo trees are the acceptance test here. The
  node-data dialog now lists a sequence's cross-references too.
  `enableAccessToDatabases` governs both links. The desktop's demo tree for
  it, six real records, joins the demos as "Node data links (Open PDB)".
- **A saved figure's switches are honoured.** The desktop's figure setting
  (`aptx:figure`) names what a tree was saved showing, and the tree now opens
  that way here rather than as the viewer's load-time guesses would have it:
  the display type (`displaytype=`: cladogram, phylogram or aligned
  phylogram; a tree without branch lengths still opens as a cladogram), the
  layout (`layout=`), the radial layouts' label direction
  (`labeldirection=`), and the switches Confidence, Node Events, Visual
  Styles, Domains, Alignment, Ext. and Int. Labels (`show.…=`; `true` is on,
  any other value off). Branch widths are no switch here and are always
  drawn. A `layout`, `showMsa` or `showDomainArchitectures` in the config
  wins over the file; in a file of several trees, a tree's own figure wins
  over the geometry carried from the tree before it. The desktop's own rule since its 0.11.199; its demo
  pair (`saved-figure.xml` and its figure-less twin) is the acceptance test.
- **A saved figure's Color-by is honoured.** The desktop's figure setting
  (`aptx:figure`) names the field it coloured by (`colorby=vipr:Genus`): the
  tree opens coloured by it when it offers that field, else warns and takes
  the automatic choice. Saved while Color by was off (`colorby=`), the tree
  opens uncoloured and stays so; a figure without the key leaves the choice
  to the viewer, as before. An `initialVisualization` in the config wins over
  the file. The desktop's own rule since its 0.11.198.
- **Clades by rank: Colorize subtrees and Annotate clades.** The desktop's
  two Tools (Colorize Subtrees via Taxonomic Rank, Annotate Clades by Rank),
  on the file's own annotations and nothing else. A new **Clades by rank**
  section of the panel, shown when the tree names a rank anywhere, holds a
  **Rank** chooser and two switches, both off until asked for. *Colorize
  subtrees* paints the branches of every clade of one taxon at the chosen
  rank in that taxon's colour (the branch into the clade's root included; a
  tip the file does not place keeps its branch grey), independent of the
  Color-by on the labels and dots, so genus branches under host-coloured
  tips is one figure. *Annotate clades* marks every clade: a bar just past
  the labels with the taxon's name in the rectangular layout, an arc just
  outside the labels in the circular one, the name at the mouth of the
  clade's wedge in the unrooted one (the marks stand 16 px past the labels
  as drawn, a collapsed clade's included, not past the layout's label
  estimate, and the tree keeps the room that estimate leaves); or, as the **Marks** choice says, the desktop's shaded
  boxes: a translucent box under the tree from the clade's root to the
  tips, a sector in the radial layouts. Either brings up a legend card of the Color-by's kind,
  with counts over the tips on screen, a "no value" row and clickable
  swatches. The marks and branches draw from a palette of their own, the
  desktop's ten rank colours dealt in name order, apart from the Color-by's,
  so a genus box and a host dot no longer come out in one and the same
  colour; a taxon the Color-by legend also names wears that colour, so one
  genus never wears two. A tip's taxon at a rank is its own `<taxonomy>` at that rank, else a
  property named for the rank in any namespace (`vipr:Genus`,
  `repseq:family`, `BVBRC:species`, `ncbi:genus`), else the nearest
  ancestor's annotation (an internal node's own annotation reaches only the
  tips below it that name nothing themselves; a tip that names another taxon
  keeps it, and the contradiction is said once in the console and in the
  diagnostics report, never corrected); a clade is a maximal subtree whose
  placed tips all name one taxon, a tip the file does not place does not
  vote, and a taxon scattered over the tree is several clades. The ranks
  are the Linnaean ones down to species and, below it, the terms viruses
  and microbes are grouped by (subspecies, variety, forma specialis,
  cultivar, biovar, serovar, pathovar, serotype, genogroup, genotype,
  subtype, clade, subclade, lineage, sublineage, variant and more), plus any
  clade or lineage naming scheme of the file's own (`ird:H5Clade`,
  `vipr:PANGO_Lineage_L1`), offered under the file's spelling; spellings
  fold (`Sub-Species`, `sub_species`, `ssp.` are one rank); strain,
  substrain and isolate are not ranks. The ranks offered are those
  that place a tip and whose taxa repeat (at most three taxa per five placed
  tips); the automatic choice, among the ranks naming 2 to 20 taxa, is the
  one naming the most, listed or not, a tie going to the listed rank (the
  desktop opens on the same rank). Config
  `cladeRank`, `colorizeByRank`, `annotateByRank`, `cladeMarkStyle`; the
  view carries `rank`, `rankColor`, `rankMarks`, `rankStyle`; the marks and
  the card are in every export. New
  in `forester`: `TAXONOMIC_RANKS`, `rankKey`, `rankLabel`, `ownRankTaxon`,
  `tipRankTaxon`, `rankCoverage`, `defaultRank`, `rankClades`,
  `compareRanks`.
- **A control reference for documentation writers.** `docs/control-panel/`
  lists every control of the panel as the cheat sheet would, section by
  section, taken from the running viewer over the demo trees (which together
  show every control there is), with the panel's icons beside it as SVG and
  PNG files: `control-panel.rst` has one row per wording and a column saying
  which demos show it; `archaeopteryx.rst` is a user-facing page, one row per
  control with every wording and every icon it can wear, and no demo
  mentioned. The Download section ends with the formats of the Download…
  menu, each with the sentence the menu shows for it, and both documents end
  with the keyboard shortcuts, read from the viewer's own list, and the node
  menu, its entries read off the menu as it opens on the demo trees.
  `node test/make_control_reference.js` regenerates both.
  Each panel icon now names its kind in a `data-glyph` attribute, which the
  generator names the icon files by.
- The README's shortcut table lists ⌘I / Ctrl+I (Tree properties and
  statistics), which the viewer's own list had and the table lacked.
- **A second way to the About box.** It was reached by a click on the program
  name alone, and a name does not look like a button to everyone. The **Tree
  properties** dialog (the ⓘ button, ⌘I / Ctrl+I) now ends in a strip with an
  "About Archaeopteryx.js" link, which stays in view while the dialog's body
  scrolls, and the button's tooltip says so: "Tree properties and statistics
  (⌘I), and About Archaeopteryx.js".

### Changed
- **A gene's BV-BRC link needs a feature id.** Under a BV-BRC or PATRIC
  source a click on a gene arrow opened BV-BRC's feature page for any
  accession, also one that page cannot show; now only a feature id
  (`fig|genome.version.type.number`) links there, as in the desktop
  Archaeopteryx, and any other value has no link. The source is compared whole (`BV-BRC`,
  `bvbrc`, `bv_brc`, `PATRIC`, case aside). A `fig|…` value under another
  source, or none, links as before.
- **A gene with a UniProt accession opens UniProt.** A click on a gene arrow
  whose accession names UniProt as its source (UniProtKB, Swiss-Prot and
  TrEMBL too) opened NCBI's protein page, which carries the Swiss-Prot entries
  only; it now opens the UniProt entry, as the desktop Archaeopteryx and this
  viewer's own "Open Sequence DB" do, and the hover readout says so.
- **A saved figure's gene-track settings are honoured.** The desktop
  Archaeopteryx saves the gene track's state in a tree's figure, in this
  viewer's config words: `show.SHOW_GENES`, `geneanchor`, `genefamily` and
  `genelabels`. They were read past; the tree now opens as the figure says.
  `showGenes`, `geneAnchor`, `geneFamily` and `geneLabels` in the config win
  over the file (a config anchor keeps the namespace it is of), and a
  namespace or a family the tree's genes do not carry is noted in the
  diagnostics and yields to the automatic choice.
- **The gene track keeps its scale and its anchor's place while names thin
  out.** A region is drawn with its tip's name, and through 3.28.0 the scale
  and the anchor column were worked out over the named tips only, so both
  jumped when the crowding rule took names (zooming out, a short pane). They
  are now worked out over every tip shown, as the desktop Archaeopteryx does;
  with every name on, nothing changes.
- **A gene with two families in one namespace gets the smallest.** In the
  gene track a gene's family (its colour, its row's anchor) was the first
  annotation with the namespace's prefix in the file's order; of several it is
  now the smallest by code unit, wherever the file lists it, as the desktop
  Archaeopteryx takes it (it keeps a sequence's annotations sorted). A gene
  with one family per namespace, as BV-BRC writes them, is drawn as before.
- **A phyloXML file whose `<sequence>` elements are out of the schema's order
  is refused** (phyloxml 1.1.9; his decision 2026-12-04). The order is
  `symbol`, `accession`, `name`, `gene_name`, `location`, `mol_seq`, `uri`,
  `annotation`, `cross_references`, `domain_architecture`. Through 3.28.0 any
  order was read, so the same file was a tree here and an error in the desktop
  Archaeopteryx, whose reader validates. The error names the two elements and
  the line: `phyloXML: <symbol> must come before <accession> in <sequence>
  (line 22); the order is …`. Only the order is judged (an element repeated
  where the schema allows one is still read), and nothing outside a
  `<sequence>`. The
  diagnostics name a phyloxml older than 1.1.9 that still reads such a file.
- **A tree with a sequence alignment opens without it.** A phyloXML or Nexus
  tree whose tips carry aligned sequences used to open with the alignment
  track shown beside it; it now opens with the tree alone, the Alignment
  checkbox under Display Data offered and unticked. The track takes most of
  the width and the tree is what a reader comes for (asked for by BV-BRC's
  test users). `showMsa: true` in the config, or a saved figure's
  `show.SHOW_MSA=true`, still opens it shown; the demo page passes
  `showMsa: true`, so its alignments still open shown. The desktop is to
  follow.
- **The node menu's database link is "Open Sequence DB [accession]"**, the
  desktop's words ("Access DB" before): the entry names what happens, a
  page opens. The config key `enableAccessToDatabases` is unchanged.
- **A legend reads at the small tree font: 11 to 16 px.** Every legend (the
  Color-by, Shape-by and Clades-by-rank cards, the Protein domains card, the
  Gene families card) reads at the font the support values and branch lengths
  draw in, two px under the labels, never under 11 px and never over 16; a
  card's title stays one px over its rows, in bold. The desktop's rule since its
  0.11.197. Before, a legend read at the label size itself with no cap, so at
  the Font slider's top an 11-row card was 222 x 400 px and covered the tree;
  it is now 154 x 280. Nothing changes at the default font size.
- **A node's hover and click target grows with the node size, and never falls under
  4 px on screen.** The pointer finds the nearest node centre within a disc of 5
  tree units (5 px in the rectangular layout), as before, or of the node size plus
  2 once the Node size slider is past 3, whether or not a dot is drawn at the node
  (as on the desktop): a dot is a target across all of it, where its rim used to
  answer nothing. In the circular and unrooted layouts, which the fit scales down,
  the disc keeps 4 px on screen. Where discs overlap the nearest centre wins, as it
  did. And the hover readout names the node a click there opens: a label hovered
  anywhere along its length is its node's, as a click on it has been. The desktop's
  rule since its 0.11.196 (a square there, a disc here).
- **Two priorities in the Color-by order: a taxonomic rank above species leads.** A
  property named for a rank above species — its local name in any namespace, folded
  as a rank is: Genus, Subgenus, Subfamily, Family, Order, … up to Domain — now sorts
  before every other candidate in the Color and Shape menus, so a tree that carries
  one opens coloured by it even when a Host or Country field scores higher. Species
  and everything below it (subspecies, strain, serotype, variety), a file's own clade
  or lineage scheme (`ird:H5Clade`, `clade_membership`) and the taxonomy element
  slots are not such ranks, nor are six botanical rank names (superdivision, division,
  subdivision, infradivision, section, subsection: a Nextstrain build's `division` is a
  state or province); a rank field that is sparse (under two thirds of the tips),
  near-unique, or numeric (a column of taxon ids is a measurement, not a rank)
  stays where the old rules put it. Inside each priority the order is
  unchanged (tier, then score), and so is what opens the tree: the first candidate
  that is not wide, so a Genus with more than 20 values leads the menu and does not
  open. Each candidate carries a new `high` flag; the joint fixtures gain a `high`
  column (`vis-trees.tsv`, five new trees) and a `PRIORITIZED` verdict
  (`vis-contract.tsv`, 25 new rows; `vipr:Genus` and `tol:Domain` move to it). The
  desktop has the same rule.
- **The node menu's "Select/Deselect All Ext Nodes" is "Select/Deselect Tips".** The same
  action under the desktop's word for it (its node menu of 0.11.191 says Tips);
  offered, as before, only when the host page enables manual node selection.
- **A time axis only on a time tree.** The geologic or calendar axis, and
  its default, now need a tree whose ancestors are mostly dated (at least
  two and more than half of the internal nodes: the rule the viewer and
  the desktop already shared for re-rooting); the dates' unit alone no
  longer draws one. A divergence tree in substitutions per site whose tips
  carry their sampling dates (the BV-BRC and vfam_trees family trees, the
  desktop's root-to-tip demo) opened under a calendar ruler with years
  read off substitutions whenever its unit was not spelled exactly
  `subs/site`, and a gene-family tree with two calibration ages under
  Mississippian stages. Such a tree now opens with its scale bar, its
  Scale Axis draws the distance ruler, and its dates still feed the Clock
  plot and the Tree properties (which now say "a time tree" where they
  said "a dated tree"). `forester.timeAxisInfo` gains `dateUnit`, what the
  dates mean on any tree, beside `type`, the axis a time tree gets;
  `dated` is the time-tree rule. The desktop is making the same change.
- **A date field is offered as a Color-by only as numbers.** A field whose
  name has the word "date" or "month" (BV-BRC's Collection Date and Year
  Month, Nextstrain's `date`, `date_added`, `date_submitted`) is no longer in
  the Color and Shape menus unless every value is a number, when it is a
  measurement like Year and is offered as a gradient (Nextstrain's `num_date`
  decimal year stays). Database dates mix `2016`, `Jan-2006` and `14-Jun-2013`
  and are missing on a third of the tips, so a colour per spelling said
  nothing; on one Nextstrain build the day a sequence was added to the build
  opened the tree. The field is still a label field and a search field. A
  rule of the joint visualization contract, pinned in both fixtures
  (`vis-contract.tsv`, `vis-trees.tsv`).

### Removed
- **`nodeLabels` is removed: passing it makes `launch()` throw, naming what
  replaces it.** Retired in 3.25.0 (accepted with a console warning, no
  effect). The Metadata checkbox and its "Metadata fields…" chooser offer
  exactly the fields the tree carries, and `labelProperties` sets the starting
  fields where the automatic choice is not wanted. BV-BRC's 3.x pages stopped
  passing it before this release. A link made by 3.24.0 or earlier that
  carries a `custom:` label flag still opens; the flag is ignored. The
  `NodeLabelSpec` type is gone from `archaeopteryx.d.ts` with the key.

### Fixed
- **Every button in the panel header lights up under the pointer.** Only the
  theme and the hide button did; the tree properties, the cheat sheet and
  the fill-window button now answer the pointer the same way (a greyed
  fill-window button stays grey).
- **The genome-regions demo file is valid phyloXML.** Each gene's `<sequence>`
  had its `<accession>` before its `<symbol>`; the schema's order is the other
  way, and a validating reader (the desktop Archaeopteryx's) refused the file.
  The demo and its test fixture are written in the schema's order now, and
  the README's example with them. Nothing changes in what the viewer draws.
- **A launch that is refused leaves the viewer on the page as it was.** A
  page can call `launch()` again while a viewer is showing; a call refused
  for its config or its container threw, but only after it had changed
  things: the view remembered for each tree of a file was forgotten; a bad
  layout or setting value (`pngExportScale`, `initialVisualization`) left the
  viewer holding the refused call's trees and config, so its tree picker
  then threw the refused call's error; a bad state value
  (`cladeMarkStyle`, `domainLabels`, `labelProperties` …) cleared the page
  before throwing, and on a big tree threw a frame later, where no caller
  could catch it. The trees the refused call was given came back marked as
  read. Now every check runs before anything changes, and every bad value
  is reported by `launch()` itself, before it looks for the container.
- **A protein domain without an E-value is no fault.** phyloXML makes a
  domain's `confidence` optional, and the desktop saves a domain without one
  as `-1.0`. The viewer counted such a domain as malformed and never drew
  it, printed "E=-1" for the desktop's sentinel, and phyloxml saved a domain
  without an E-value as `confidence="0"`, the best possible score, so one
  round trip turned "unknown" into "certain". Now a missing or negative
  confidence means "no E-value": the domain is drawn whatever the threshold
  (the desktop's rule since its 0.11.195), counted by the legend, and
  neither readout names an E-value for it; the ignored count covers
  positions only. phyloxml 1.1.8 saves it as `-1`, the desktop's own
  sentinel, so the file round-trips through either program; an empty or
  unreadable value still refuses the file, as the desktop application's
  schema-validating parser does. The diagnostics' phyloxml probe now carries
  such a domain and names a 1.1.5 to 1.1.7 copy as a problem.
- **A full-size export of a circular or unrooted tree is bounded at 6,000 px
  across.** The drawing grew by 1.4x while each step freed a few more
  crowded names, and on a fan whose names keep parting a little at every
  size (bcl2 in the unrooted layout) it reached 45,000 px: the PNG could
  only be painted at 0.43x, where the branches and names vanish and the
  shaded clade boxes alone remain. Now the drawing stops at the bound,
  names still crowded there are left out as on screen, and the PNG paints
  at the chosen scale. "As shown" exports were never affected.
- **Expand vertically after a vertical zoom no longer loses the tree.** The
  expand button ("fit and center tree, expand vertically") reset the zoom
  scale but kept the pan a few Y+ presses had left, so the expanded tree sat
  above the display and had to be scrolled to. It is now placed as the fit
  button places it: the root at its offset, the top at the top border; in the
  circular and unrooted layouts, fitted to the window.
- **The hover readout's values are in one column.** Each row laid itself out,
  its label 96 px or wider: a label wider than that pushed its own value to
  the right of the others ("Confidence [SH_like]" by 15 px, "Confidence
  [posterior probability]" by 82), and "Distance to parent", at 96.6 px, kept
  its value half a pixel off the rows around it. The readout is one grid now,
  for a node, a heat map cell, an alignment column, a domain, a gene and a
  clock-plot point alike: the label column is as wide as its widest label and
  every value starts on one x. A label wider than 190 px wraps (a long
  metadata name used to take the line and leave its value a sliver). A
  readout of short labels alone is what it was.

## 3.28.0 — 2026-10-11

### Fixed
- **A host page's stylesheet no longer restyles the viewer.** The viewer is
  drawn inside somebody else's page, and a rule of that page's won wherever
  the viewer's own stylesheet said nothing. On the BV-BRC website,
  `.Phylogeny svg { background: #FFFFFF }`, written when the tree was the only
  svg in that box, put a white square behind every icon of the control panel:
  over the two selected ones in the light theme (a white icon on white), over
  all of them in the dark theme; and `body.patric :focus { outline: 0 }` took
  the keyboard focus ring off every button. Measured on other pages after
  that: a page set in capitals, centred or in a serif face set the dialogs,
  the menus and the tooltip that way; under `* { box-sizing: border-box }`,
  which most pages have, the tooltip was 22 px narrower and every dialog 2 px;
  Bootstrap 3 made the panel's labels bold and clipped them; `svg { fill:
  currentColor }` turned three icons into blots; and a page whose only svgs
  were icons, with `svg { width: 24px; height: 24px }`, drew the tree 24 px
  square. The viewer's stylesheet now opens by saying what it left unsaid:
  everything the viewer puts on a page (panel, dialogs, menus, tooltip,
  "working" card, alignment bar) starts from the browser's own defaults,
  whatever the page says with element names alone and whichever stylesheet
  comes first; what a page hands down by inheritance stops there; the icons
  state their paint, and a rule for a bare `svg` inside a container of the
  page's no longer reaches them; the tree's svg states its size and its font
  inline; and the browser's focus ring is given back to every control that
  does not draw its own. In a page that says nothing, nothing changes: every
  state compared is pixel for pixel what 3.27.0 drew, with the one exception
  below. **Still not possible from inside the host's document:** a rule that
  names a class of the page's and an element (`.content button { ... }`)
  still reaches the viewer's buttons, labels and fields where the viewer does
  not state the same property itself (for a shape of the tree it takes two
  classes); where a shape is and how large is still in its attributes, so
  `rect { width: 100% }` still resizes the viewer's rectangles; and nothing
  outranks a rule scoped by an `id` or marked `!important`. See "The host
  page's stylesheet" in the README.
- **A page's rules for bare shapes no longer repaint the tree.** A chart's
  stylesheet written for a page with one chart on it, as the d3 examples have
  theirs (`path { fill: none; stroke: #000 }`, `circle { fill: steelblue }`,
  `text { font: 10px sans-serif; text-anchor: middle }`), repainted the
  viewer's branches, labels, legends and tracks: under such rules 89 of the
  197 elements of a small tree changed their paint. An svg *attribute* gives
  way to any rule of the page, and that is how the drawing code stated a
  shape's fill, stroke, opacity and a label's alignment in 173 places. They
  are inline styles now, and the viewer's stylesheet says of every shape of
  its svgs, for those properties, "as a page that says nothing has it": what
  a shape does not state it has from its parent, not from the page, whether
  the page's rule is for a bare `rect`, for `rect:hover`, or for `.chart
  rect`. A page-wide `* { transition: all .3s }` no longer makes the tree
  ease behind its own redraws. The same holds for the panel's icons, the
  About box's logo and the clock plot. On screen nothing
  changes (123 states of the 26 demo trees compared pixel for pixel: the
  rectangular, circular and unrooted layouts, every display option on, both
  themes, every dialog, a search, a selection, a collapsed clade); the PNG
  exports are the same files as before and the PDF exports draw the same
  pages (16 of each compared). Drawing
  takes as long as it did in four of six cases measured; a heat map of 1,100
  cells takes 37 ms where it took 32, and an alignment of 18,000 shapes 247
  ms where it took 234.
- **An exported SVG no longer comes out with black slabs in Inkscape.** The
  file carried two paints that SVG 1.1 does not have, and a program that
  knows neither draws them black. `transparent`: the invisible surfaces with
  which the alignment, the heat map and each row of a legend listen to the
  pointer. A colour with an alpha (`rgba(70, 130, 220, 0.35)`): the
  translucent bars of a node's age interval, a sampling date's uncertainty
  and a fossil's range. A browser draws both as meant. Inkscape 1.1.2, with
  a file from 3.27.0, draws a black rectangle over the whole alignment (100 %
  of it measured black) and over the heat map, one over each row of a legend,
  and the interval bars solid black; MuPDF does the same. In a file,
  `transparent` is now `none`, and a colour with an alpha is the colour and a
  `fill-opacity`, `stroke-opacity` or `stop-opacity` (times the opacity the
  shape already has). Not on a group, whose opacity would reach the shapes in
  it; no group is painted that way today. The PNG export is the same files as
  before and the PDF export draws the same pages (16 of each compared; the
  PDFs' bytes differ).
- **A branch whose file gives it a width or a colour that is none** (phyloXML
  `<width>-1</width>`) is drawn as the tree's default, as it was: an inline
  style ignores such a value where an attribute fell back, and the paths that
  draw the branches are kept from one drawing to the next.
- **The alignment strip's ruler numbers and caption, and the heat map
  strip's scale numbers and caption, were drawn in the host page's font**, in
  boxes measured for the viewer's own: in a page with a serif default they
  came out in Times, the alignment caption's box too wide for it; and in an
  exported file they were drawn in whatever font the program opening it
  chose. The tree's svg states the tree's font now, in the page and in the
  file. (A full-size export of an alignment tree can be a pixel wider or
  narrower for it.)

### Changed
- The tree's svg carries the class `aptx-tree`, so that a page can style it
  without also reaching the panel's icons (`.my-page svg.aptx-tree { ... }`),
  and it is `box-sizing: border-box`: a border given to it fits inside its
  size. Exported files do not carry the class.
- **A page can no longer restyle a shape's colours and strokes by CSS.**
  Through 3.27.0 a rule such as `#tree path { stroke-width: 2px }` or
  `.my-page svg path { stroke: #333 }` did, because that paint was an
  attribute. It is an inline style now, which gives way to nothing but
  `!important`. Colours, widths and fonts are set through the configuration
  and the control panel; a page rule that must override them says
  `!important`. (The tree's svg itself can still be given a border or a
  shadow, and the panel and dialogs restyled, by naming their classes.)
- **An exported SVG file states all of its shapes' paint as attributes**
  (`fill="..."`, `stroke="..."`, `stroke-opacity="..."`, `text-anchor="..."`).
  Through 3.27.0 the file was a mix: more than half of its fill colours, and
  most opacities, were in `style` attributes, the rest in attributes of their
  own. On the page all of it is a style now (above); a file has no page to
  hold its ground against, and not every program reads a style as well as it
  reads an attribute, so the copy that becomes a file is written the plainest
  way. Fonts and `paint-order` stay in `style`, as they were, and a colour
  that was written `#909090` may now read `rgb(144, 144, 144)`. Sixteen
  exported trees were drawn with five programs that are not a browser, from
  the files as they were and as they are. LibreOffice and librsvg: pixel for
  pixel the same. Quick Look: the same but for a rounding of 1 in 255 on one
  tree's translucent bars. Inkscape 1.1.2 and MuPDF: thirteen of the sixteen
  differ, each nearer to what the others draw (the black slabs above; and
  MuPDF reads an opacity from an attribute and not from a style). The file's
  svg also states the tree's `font-family`.

### Tests
- `test/browser/host_css.html`, eight cases: the viewer launched under the
  BV-BRC website's stylesheet (light and dark), Bootstrap 3, Bootstrap 5,
  Tailwind's reset and a sheet of single rules of kinds found on real pages,
  each added after the viewer's own (where it wins every tie), and compared
  with a launch in a clean page in thirteen states (the panel and the tree,
  two controls holding the focus, six dialogs, the colour picker, a menu, the
  search suggestions, the tooltip); and, for what only they put on a page, a
  dated tree (the clock plot) and a tree with an alignment (the alignment
  bar). Any difference in what an element computes to, or in where it sits,
  fails. The stylesheets are saved copies in `test/data/host_css/`. Not
  measured: the "working" card, which is on the page only while a large tree
  is drawn.
- `test/visualization_test.js` holds the drawing code to it: no shape's paint
  is set as an attribute (an attribute for one of those properties no longer
  paints anything, in any page). `host_css.html` asks the same of the page:
  with the stylesheet's "as a page that says nothing has it" rules taken out
  of a clean page, nothing may change; and under rules for every kind of
  shape, at the weight of `rect:hover`, setting every property the viewer
  takes charge of, nothing of the tree, the icons, the logo or the clock plot
  may either.
- `test/browser/branch_paint.html`: a branch's paint is a style, and a path
  kept between drawings wears nothing of the batch it drew before.
- `test/browser/exports.html` asks of the SVG file what `host_css.html` asks
  of the page, the other way round: no shape of the file states its paint in
  a style, each states as an attribute exactly what the window's shape states
  as a style (every shape of the svg, one for one), a gradient is named as an
  attribute names it, and the window is left as it was. `?paints=1` does it
  on trees that draw what SVG 1.1 has no word for (a heat map, node ages
  with intervals, fossil ranges, rectangular and circular): no paint of the
  file is `transparent` or a colour with an alpha, and each such paint of the
  window is `none`, or its colour at the alpha times the shape's opacity.
- The browser runner pins the page's colour scheme to light. It was the
  machine's, and a machine that changes its appearance at sunset ran the same
  case light in the afternoon and dark in the evening.

## 3.27.0 — 2026-10-09

### Added
- **Diagnostics: `archaeopteryx.doctor()`, and a dot on the program name when
  something is wrong.** The viewer checks its dependencies when they are used,
  never at load, so it runs half-equipped without a word: on a site it had no
  PDF or PNG export, a retired config key and an overruled
  `initialVisualization` for weeks, each said only in the console.
  `archaeopteryx.doctor()` returns the state of the program on the page: the
  seven libraries (with a version where the library states one), which
  functions that switches off and why, what the last `launch()` warned about,
  the config keys it was given, and all of it as plain text. It works before a
  launch, after one that threw, and in Node, and never throws. The About box
  has a **Diagnostics** row that opens the same report, with **Copy report**.
  While the report holds a *problem* — half of the jspdf / svg2pdf.js pair, a
  library under its 2.x-era global, a d3 that is not 7, `forester.js` from
  another release, a phyloxml older than 1.1.7 (one that drops something when
  saving, or writes a node's style as the earlier releases did), or any
  warning about the config — a small neutral dot follows the program name in
  the panel header. An optional library that is simply not loaded is stated
  ("PDF export: off"), never flagged; an export the browser refused and a
  phyloxml that merely lays its file out differently are notes. The warnings
  belong to the tree on view. README "Diagnostics"; typed in
  `archaeopteryx.d.ts` (`DoctorReport`).
- **`forester.VERSION`**: forester.js now states its release, so a page that
  pairs it with an `archaeopteryx.js` from another one can be told.

### Changed
- Warnings and errors are printed exactly as before (same console method, same
  words) and are now also kept for the diagnostics report.

## 3.26.0 — 2026-10-08

Two answers to BV-BRC users: the scale bar prints the tree's unit and can be
hidden with a "Scale" switch, and a file's own colours no longer mix with an
active Color visualization -- the desktop's precedence, for every node.

### Added
- **Scale switch.** Display Data > Options gains "Scale", the desktop's name for
  the same switch, on by default (the desktop's is off), so the bar at the
  bottom left of a phylogram can be hidden (config
  `showScaleBar`, view key `scaleBar`). It is disabled where there is nothing to
  switch: in a cladogram, and while the scale axis has taken the bar's place.
  A BV-BRC user asked (2026-10-08).

### Fixed
- **A file's style colours no longer mix with an active Color visualization.**
  A node without a value for the chosen field took the file's `style:` colour
  on its dot and outline, so a tree whose tips all carry a `style:font_color`
  (BV-BRC's, coloured by genus by its pipeline) showed two palettes under
  Color by Host, and the legend described neither. Now, as on the desktop, the
  style colours are not consulted for any node while a Color visualization is
  active, on the label, the dot, its outline, the hover glow and the clock
  plot's points: a node without a value draws no dot and takes the default
  label colour. Clearing the Color menu brings the file's colours back;
  shapes, font styles and branch colours are unaffected.

### Changed
- **The scale bar prints the tree's unit.** After its number, the unit the
  file states (`branch_length_unit`, e.g. `0.05 subs/site`), as the distance
  axis already did at its end; nothing when the file states none, so a tree
  that does not say what its lengths measure gets no guess.

## 3.25.0 — 2026-10-08

The first days of testing on BV-BRC: the colour picker placed where any page
can show it, a classic-script canvg build so a bundled page can export PNG,
a console warning when an embedder forces a visualization the viewer would
not have chosen, the retirement of `nodeLabels`, and the README's list of the
forester functions 3.0.0 removed.

### Added
- **A classic-script build of canvg, `docs/lib/canvg.global.js`.** canvg 4
  publishes ES modules only, so a page had to bridge it with a module script
  of its own before the viewer offered PNG export and Copy PNG, and a site that
  concatenates its scripts into one classic bundle could not carry it at all:
  BV-BRC's 3.x page offered neither. The new file is the module build wrapped
  for a plain `<script src>` or a bundle; it defines `window.Canvg` itself.
  The demo pages load it instead of a module bridge, and so does the exports
  harness, which saves and decodes a PNG through it. Generated by
  `test/make_canvg_global.js` (which refuses a module it cannot wrap and
  parses its output as a classic script), pinned byte for byte by a unit
  test. Load it before `launch()`: the Copy PNG button and the PNG-scale row
  are built with the panel.

### Changed
- **A forced `initialVisualization` is still honoured, but no longer in silence.**
  When the name is a field the automatic choice would not have opened with --
  more than 20 distinct values, or a value on fewer than two thirds of the tips
  -- the console warns and names the field the viewer would have chosen, with
  its value count. On BV-BRC a site-wide `Host` coloured family trees by 39 to
  168 hosts while Genus sat in the file, and nothing said so. A clean field
  that merely ranks below the automatic pick warns nothing.
- **README: the twelve `forester` exports removed in 3.0.0 are listed in the
  migration section with what to use instead.** The one an embedding is likely
  to have called is `collectPropertyRefs` (BV-BRC's 2.x pages built their label
  checkboxes from it); on 3.x the call throws inside the page's own parse step.

### Deprecated
- **`nodeLabels` is retired: accepted with a console warning, no effect; removed
  in a later release.** The custom label checkboxes it declared, a fixed list
  of metadata fields with one panel checkbox each, predate the Metadata
  checkbox and its "Metadata fields…" chooser, which offer exactly the fields
  the tree carries. On BV-BRC the list, written for influenza, put eight
  checkboxes on every virus tree, six of them for fields the tree did not
  have. `labelProperties` sets the starting fields where the automatic choice
  is not wanted. A view hash that still carries a `custom:<key>` flag is read
  without complaint and the flag ignored.

### Fixed
- **The colour picker opens beside the legend on any page.** A click on a
  legend swatch opens a modeless dialog, and a dialog appended to the page
  body sits at the end of the document until it is moved; the picker moved
  itself only when that spot overlapped the legend card. On the demo page the
  end of the body is the top of the window, so it looked placed; in a page
  that flows, such as BV-BRC's, it opened below everything, off the bottom of
  the window. It is now placed outright on opening, viewport-fixed, beside the
  card and inside the window, and moves afterwards only when the card grows
  under it.

## 3.24.0 — 2026-10-07

The clock plot's second kind of tree: the root-to-tip plot of a divergence
tree whose tips are dated, by the file or by their names, run before dating;
and the node popup no longer carries its 2.x class name, which let a host
page's old stylesheet restyle it.

### Added
- **Clock plot on a divergence tree with dated tips** — the root-to-tip plot
  of TempEst, run *before* dating. A tree whose branch lengths are its
  divergence and whose tips alone carry a date (a phyloXML `<date>`, a
  `num_date` annotation) is now offered the **Clock plot**: a tip's
  divergence is the sum of the branch lengths from the root, the plot has
  tips only (**Internal nodes** is not offered), **Root date, in the tree**
  says `none`, since the tree states no root date, and **Rate** is in the
  tree's own branch length unit, where it states one. Every tip must be dated
  — by the file, or by the date in its **name**, read as TempEst reads it:
  the rightmost date in the label, a year alone taken as mid-year — and
  every branch must state a length. The swine H1 demo (`?tree=swh1`), whose
  strain names carry their years, has the plot. `forester.clockPlotKind`
  answers `'root-to-tip'` for such a tree; `forester.clockPlotData` gains
  `divUnit` (the divergence's unit, or `null`), `calendar`, `fromNames` and
  `ambiguousNames`, and its `root.date` is `null` there.

### Changed
- **The node popup no longer carries the 2.x class name `node_mouseover_tooltip`.**
  A host page's old stylesheet could restyle the 3.x popup through it, since
  `div.node_mouseover_tooltip` outranks `.aptx-tip`: BV-BRC's page CSS,
  written for 2.x, centred every value of the popup and painted it grey. Rules
  written against that class no longer reach the popup; the viewer's own
  `.aptx-tip` styles are what a host page sees unless it targets them itself.
- Development dependencies: `brace-expansion` 1.1.21 (Dependabot alert 44;
  the published package carries none of it).

## 3.23.0 — 2026-10-02

The clock plot: on a tree that states both time and divergence, a panel
plots each tip's date against its divergence from the root with a regression
line through the tips, linked to the tree in both directions. The plot is
new; its design may still change as people use it.

### Added
- **Clock plot.** On a tree offered **Time | Div**, a **Clock plot** button
  beside the switch opens a panel plotting each tip's date against its
  divergence from the root (the internal nodes too, when **Internal nodes**
  is ticked), with a least-squares line through the tips. Under the plot:
  the **rate** (the slope, substitutions per site per year), the root date
  the line gives over the one the tree states, R² and the number of tips.
  The line is fitted to the tips only and is not forced through the root.
- **The panel is linked to the tree.** It is modeless and can be dragged by
  its title. A point wears its node's colour; pointing at a point lights its
  node, and pointing at a node rings its point; a click selects the node, a
  dragged box selects the tips in it; in a subtree view the plot and the
  line are the clade's own. Tips drawn on one spot (one date, one
  divergence) are one dot that answers for all of them: named, lit and
  selected together.
- **Where it is offered.** Where the line can be drawn: three tips or more,
  not all on one date. On a BEAST clock-model tree the panel says that the
  divergence is the model's (time × rate).
- `forester.clockPlotKind`, `forester.clockPlotData`,
  `forester.clockRegression`, `forester.calendarTickMonths`.

### Fixed
- **An open modeless dialog follows the light/dark switch.** The control-panel
  cheat sheet (and now the clock plot) kept the theme it was opened in.
- **README: a selection does announce itself.** "Node selection" said no
  event exists; `selected_nodes_changed_event` is dispatched on `document`
  at every change, and always was from the node menu.

## 3.22.0 — 2026-10-02

Genome regions: a tree whose tips are genomes draws each genome's genes as
arrows beside its tip, the rows lined up on one gene family so gene order
compares down the tree. The track is new and has so far been drawn on
synthetic data only; its defaults — the automatic anchor above all — may
change as people who work with genome displays report on it.

### Added
- **Genome regions: a gene track beside the tips.** A tree whose tips are
  genomes can carry (part of) each genome as phyloXML `<sequence>` elements,
  one per gene with a `<location>` (`contig:start-end(+)`) and its family in
  an `<annotation ref="pgfam:…">`, plus a `<sequence type="dna">` record per
  contig — nothing the schema has not got. The viewer draws an arrow per gene
  on a backbone per genome, pointing by strand, coloured by family (grey when
  unique to one genome), the rows **anchored** on one family so gene order
  compares across genomes, a mirrored row for a genome carrying the anchor on
  the other strand, two lanes for overlapping genes, a bar at a contig end, a
  kb bar under the rows. The **Genes** checkbox under Display Data and the
  **Genome regions** section (track width, Anchor, Family, Labels); hovering
  an arrow reads the gene out, clicking opens its BV-BRC or NCBI page; a
  families legend; the circular and unrooted layouts; the view link; config
  `showGenes`, `geneAnchor`, `geneFamily`, `geneLabels`. The node-data dialog
  lists a sequence's annotations and the tree statistics count the regions.
  A synthetic demo (twelve genomes, one row per rule). On such a tree the tips
  are labelled by node name, not by their first sequence.
- The TypeScript declarations now list the domain track's config keys
  (`showDomainArchitectures`, `domainLabels`, `domainGlow`,
  `domainEvalueExponent`), which they had left out.

## 3.21.0 — 2026-10-01

"Properties" is "Metadata" wherever a user sees it, in step with the desktop
Archaeopteryx, and the Metadata fields chooser works as its cursor promised.

### Changed
- **"Properties" is now "Metadata"** wherever a user sees it — the Labels
  checkbox, the **Metadata fields…** chooser, the node-data and
  tree-statistics headings, the download and Color-by tooltips, the README.
  "Properties" is phyloXML's word; "metadata" is what the tools these fields
  come from call them. Config, view and figure keys are unchanged
  (`showProperties`, `labelProperties`, `properties`, `labelprops`). The
  desktop Archaeopteryx renames at the same time.

### Fixed
- **The Metadata fields… chooser's rows showed a grab cursor but could not be
  dragged**; they drag now, as the heat map's Reorder columns rows do (one
  shared drag). **All** closed the dialog at once; it now ticks every field
  and stays open, and **None** unticks them.

## 3.20.0 — 2026-09-30

One phyloXML file can now carry a whole figure: the desktop Archaeopteryx's
figure setting opens the heat map and chooses the labels, and node properties
(a species, a host) can be shown in the labels at all. Heat-map cells get
borders. And saved phyloXML loses nothing it read and is laid out byte for byte
as the desktop's (phyloxml 1.1.3 to 1.1.7).

### Added
- **A phyloXML file can open straight into its heat map.** The desktop
  Archaeopteryx's figure setting — `<property ref="aptx:figure"
  applies_to="phylogeny">` directly under `<phylogeny>` — is read: its
  `MATRIX` columns open as the heat map, only those, in the file's order. So a
  pipeline can write one file that opens as tree plus matrix. An `aptx:figure`
  on a clade (where desktops 0.11.117 to 0.11.172 wrote it) is ignored and not
  saved; the phylogeny's own is saved back unchanged. Config settings win.
- **Node properties in the label**, as on the desktop: **Properties** under
  Display Data adds the nodes' property values (a species, a host…) to their
  labels, values only, joined by ` | ` (values often contain commas
  themselves); **Label fields…** chooses which, and in what order. Off by
  default; with nothing chosen, every property but the heat
  map's columns. A file's figure setting can choose for itself — `labelprops`,
  `show.SHOW_PROPERTIES`, `show.SHOW_NODE_NAMES` — so a BV-BRC tree named by
  accession can open labelled by species. Config `showProperties`,
  `labelProperties`; shared view `properties`, `labelFields`.
- **Heat-map cells have borders**: where a cell is at least 5 px on screen,
  each is outlined in its own hue, darker, 0.75 px at any zoom, so a block
  still reads as a block and each cell can be counted. Smaller cells, or a
  matrix of more than 60,000, stay merged into runs.

### Fixed
- **Faint lines came and went between heat-map cells with the zoom** — seams
  of background between cells at a fractional scale. Borders cover them, and
  merged runs are stroked in their own colour.
- **A heat-map column with one value on every tip was left out** — a
  single-copy core gene (1 in every genome) had no column. Colour-by still
  has nothing to show in such a field; the matrix now keeps it.
- **Saving as phyloXML dropped the properties of `<phylogeny>`** (the figure
  setting among them). phyloxml 1.1.3 writes them back after the clades, as
  the desktop does.
- **Saving as phyloXML dropped protein domain architectures** — and sequence
  annotations, cross-references and URIs, taxonomy URIs, distributions,
  references, and the phylogeny's id and confidence. phyloxml 1.1.5 writes
  every element it reads, as the desktop writes it.
- **Saved phyloXML is laid out as the desktop lays it out** (phyloxml 1.1.4):
  two spaces per level from `<phylogeny>` at the margin, and no newline after
  `</phyloxml>`. With 1.1.7, which writes a node's style as the desktop does
  (its colours lower-case `#rrggbb`, its properties after the clade's others in
  the desktop's order), all 22 demo files save byte for byte as the desktop's
  0.11.173 saves them, numbers aside.

## 3.19.0 — 2026-09-30

The desktop Archaeopteryx's Scale Axis and Scale Grid, on every phylogram,
as one switch pair with the time axis; and a shared view that remembers
whether the tree was shown in Time or Div.

### Added
- **Scale Axis and Scale Grid, on every phylogram** — the desktop's Scale
  Axis and Scale Grid Lines. The time axis's two checkboxes are now one pair
  for any tree with branch lengths: on a time tree they draw the time axis as
  before; on any other phylogram — or a time tree flipped to **Div** — a
  labelled distance ruler from 0 at the root to the deepest tip, in the tree's
  units, with its unit at the end, and grid lines at its ticks. Rectangular
  and circular (the ruler in the gap, the grid as rings); none in unrooted or
  a cladogram. Off by default unless the tree opens shown in time. The scale
  bar gives way while the axis is on.
- **A shared view carries the Time | Div choice** (`scale=time` or
  `scale=divergence` in the hash, and in `getViewState` / `applyViewState`),
  on a tree that has both layouts. A link to a tree shown in Div opened in
  Time.

### Changed
- **Config: `showTimeAxis` is now `showScaleAxis`, `timeAxisGrid` is now
  `showScaleGrid`**; the old names still work, with a console warning. In a
  shared view, `scaleAxis` / `scaleGrid` replace `timeAxis` / `timeGrid`,
  which older links still carry and are still read.

### Fixed
- **The time axis drew a second, faint line above its ruler** (the strip's
  top edge), and its numbers in the browser's serif font; both gone, on the
  new distance axis too.

## 3.18.0 — 2026-09-30

Time trees: the time axis in the circular layout, and the Time | Div switch
made one rule with the desktop Archaeopteryx — when it is offered, what Time
gives back, a span that runs backwards, a node deleted meanwhile, and what a
saved file says its lengths measure. Saved phyloXML is now byte for byte what
the desktop writes.

### Added
- **The time axis in the circular layout.** Node-age bars run along each
  node's spoke, and on through the centre where a range reaches back past
  the root's own age (as on the desktop); the ruler runs out from the root
  along the gap between the last tip and the first, turning with the tree;
  **Time Grid** draws rings; a geologic axis lays its intervals down as
  coloured rings.
- **Time | Div on BEAST clock-model trees.** Their branch lengths are time and
  each branch states its clock `rate`, so divergence is length × rate
  (substitutions per site), whether the node ages were placed in calendar
  time or are still heights. Switching back to Time restores the lengths the
  file stated, exactly. A rate is a plain decimal number: `0.01abc` is not one.

### Changed
The rules of the Time | Div switch, now shared with the desktop.
- **Offered whenever both layouts can state every branch and each has some
  depth.** Every node dated, every branch stating a length, and every node
  recording its divergence or every branch stating a rate. A stated zero or
  negative value is stated; where a value is missing the switch is not
  offered, rather than a branch drawn at length 0. A tree whose divergence is
  0 everywhere, or whose tips all carry the root's date, is not offered it.
- **No longer asked: whether the two pictures differ** (the 2% test). A
  strict-clock tree is offered the switch.
- **A tree with neither a recorded divergence nor clock rates is never
  offered the switch**; its branch lengths used to be taken for its
  divergence. None of 784 trees tested was offered it that way.
- **Back in Time a tree has the lengths it arrived with**, not lengths worked
  out again from its dates.
- **A time span that runs backwards keeps its sign.** A child dated before its
  parent is negative in Time (it was clamped to 0), in a Nextstrain build as it
  opens and after the switch; 42 branches in 4 of 11 real builds. It is drawn
  at length 0, as before, so no picture moves.
- **A Nextstrain build opens in the metric it states completely**: time when
  every node has a date, else divergence when every node records one, else
  as before.
- `forester.applyTimeBranchLengths` and `forester.applyDivergenceBranchLengths`
  answer `true` or `false`, and leave the tree as it was when their layout
  cannot state every branch. The time layout follows the direction the
  tree's dates run, so a tree dated in ages is laid out too.
- **A recorded divergence (`nextstrain:div`) is a plain decimal number**, as
  a clock rate is: `0.005d`, `0x10` and `1,5` are not one. A negative one is a
  value, and its branch draws at 0.
- **Saved phyloXML, byte for byte as the desktop writes it** (phyloxml 1.1.2):
  the attributes of `<phylogeny>` in the order `rooted`, `branch_length_unit`,
  `type`, `rerootable`, and a date without a unit written `<date>`, not
  `<date unit="">`. Nine files written by the two programs for three trees
  are now identical.
- Depends on `phyloxml ^1.1.2`.
- **The tree states what its branch lengths measure** (phyloXML's
  `branch_length_unit`): `subs/site` in Div; in Time the unit of its dates, or
  `time`. A Nextstrain build states `year`, or `subs/site` when it opens in
  divergence. Saved phyloXML carries it. As the desktop writes it.
- In the circular layout a node-age bar under a pixel long is drawn one pixel
  from its inner end outward, as in the rectangular layout and on the desktop
  (it was centred).
- The panel's **Zoom** section is **View & Tools**: it holds the zoom row and
  the tool row (ladderize, whole tree, up one level, uncollapse all, re-root,
  representative tips), and its name said only half.
- The Time and Div buttons say what they do.

### Fixed
- **Div and back is lossless on time trees that state negative lengths.** On
  Nextstrain `*_timetree.nexus` files the stated negative lengths came back as
  0 (37, 29, 7 and 3 of them on four real files).
- **A node deleted while the tree has two layouts.** The branch that takes
  the place of the removed node's now spans, in time, what both spanned, so
  every node that is left stays on its own date after switching to Div and
  back; it came back short by the removed node's length. Its divergence is
  the sum over its pieces, each at the rate its node stated (with the
  desktop). Deleting the one tip without a clock rate now makes the switch
  appear. Two branches of length 0 merge into one of length 0, not into a
  missing length, and a negative span keeps its sign through a merge.
- **A Nextstrain build that opens in divergence** (a node without a date,
  divergence on every node) no longer draws the calendar time axis over its
  substitution-scaled branches.
- **A subtree saved as phyloXML** carries the tree's own attributes, its
  `branch_length_unit` among them, so a part saved from Div opens again
  showing divergence.
- Pressing the switch inside a subtree view measures the clade on view, not
  the whole tree.
- **A BEAST clock-model tree saved from the Div view opens again showing
  divergence.** It came back labelled Time, its divergence taken for its time,
  and Div then drew rate × divergence. It is known by the unit it states.
- A node missing its recorded divergence (`nextstrain:div`) no longer borrows
  a number measured in years: a tree that records divergence states it that
  way and no other.

## 3.17.0 — 2026-09-28

Downloads, rebuilt: full-size graphics, a menu that says what each file keeps,
a TSV of every tip, Copy Newick and Copy PNG. Support dots and branch values
no longer float off their branch inside a subtree.

### Added
- **Full-size graphics.** The Download section's *Graphics* choice is **As
  shown** (the window) or **Full size** (the default): the whole tree,
  re-laid-out off-screen large enough that no tip name is hidden, cropped to
  the drawing, with every legend stacked beside the tree. The window is left
  as it was. Unrooted fans grow only while that still frees names.
- **A Download menu that says what each format keeps**, grouped as Graphics,
  Tree and Tip data (replacing the native select). The Nexus entry says in
  advance whether the alignment fits in the file, and why not when it doesn't.
- **PNG at 2× / 4× / 8×** (default 4×). A PNG larger than the browser can
  paint comes out at the largest scale it can, with a warning, instead of blank.
- **An editable file name**; each format adds its extension, and a typed one
  is not doubled.
- **Copy Newick** and **Copy PNG** (paste straight into Word or PowerPoint).
- **TSV of every tip**: the node menu's *Download Ext. Node Data* for the
  whole tree.
- **Subtree downloads say so** ("Tree: subtree, 19 of 50 tips"), and phyloXML
  and Nexus files keep the tree's name, marked "(subtree)". Whole-tree files
  are unchanged byte for byte.

### Changed
- **`pngExportScale` is narrowed to 2, 4 or 8**: any other value snaps to the
  nearest, with a console warning.
- Download is a section of its own, folded by default.
- A full-size PDF past the 200-inch page limit is scaled onto the largest page
  (jsPDF would silently cut it off).
- SVG files are typed `image/svg+xml`.

### Fixed
- **Support dots, confidence and branch-length values floated off their
  branch in a subtree**, worse in a subtree of a subtree (rectangular and
  circular). They are now placed from the branch actually drawn.
- The Download button's label ran into its right edge.

## 3.16.0 — 2026-09-28

Crowded radial trees become readable, and the panel gains a cheat sheet.

### Added
- **The circular layout hides tip labels that would overprint**, instead of
  the rectangular every-k-th rule; the **unrooted layout** now hides them too
  (it never did). Found tips are always drawn. As on the desktop.
- **A control-panel cheat sheet** (card button in the panel header): every
  control the panel shows, with its glyph and its tooltip. Modeless, beside
  the panel.
- **Browser tests in the repository, run in CI** (`npm run test:browser`).
- `forester.orientedOccupancy`: first-come space-keeping for rotated boxes.

### Changed
- Every panel control carries a description; menus and the title carry
  accessible names.
- Each radial layout greys out the display type it cannot show: circular
  greys the unaligned phylogram, unrooted the aligned one.
- `forester.labelOccupancy` gained `occupy` (record a box unconditionally).

### Fixed
- **Branch numbers no longer print through tip or clade names**: names reserve
  their space first, and a number in the way is the one left out.
- No domain architecture for a tip whose name the crowding rule hid.
- The Auto-hide Labels toggle lights up in the unrooted layout too.
- The panel header no longer overflows its edge.
- A rotated name reserves a run of short boxes, not one oversized box.

## 3.15.0 — 2026-09-25

### Added
- **Hover a protein domain** for its name, E-value, span and tip; **click** it
  for the Pfam entry (or an InterPro search when there is no accession).
- `forester.domainReference`, `forester.domainEvalueText`.

### Changed
- **Auto-hide Labels thins crowded branch data** — support values, branch
  lengths and support symbols — in all three layouts, root first, so the same
  tree drops the same marks. A joint rule with the desktop.
- A branch event no longer prints through a branch length.
- Auto-hide Labels is no longer greyed out in the unrooted view.
- New `forester.rotatedLabelBox`, `forester.labelOccupancy`,
  `forester.preorderOf`; standing checks tie the sequence logo to the
  conservation bar.

## 3.14.0 — 2026-09-23

### Added
- **Tree properties** (ⓘ button, ⌘I / Ctrl+I): what the tree is, its
  structure, branch-length and per-kind support spreads (n, min, median, max,
  mean), what it carries as "n of m tips" (including every property `ref`),
  and its dates. Follows re-roots, tree switches and subtrees.
- `forester.treeStatistics`, `forester.describeValues`.

### Fixed
- The tree-properties button showed the theme glyph.
- Dialogs get the frosted-glass blur, so text no longer sits straight on the tree.

## 3.13.0 — 2026-09-23

The Nexus contract with the desktop, byte for byte.

### Added
- **Molecular sequences travel in Nexus both ways**, byte-identical with the
  desktop: `DataType` from the residues, a row per taxon (`?` for a tip
  without a sequence), and a bracketed comment instead of a matrix when the
  sequences are of unequal length.
- Standing round-trip tests: phyloXML → Nexus → phyloXML and back.

### Changed
- **One label chain for Newick and Nexus**: name, taxonomy, sequence
  name/symbol/gene, accession, then `node<N>`. **Unlabelled tips are now
  written `node1`, `node2`, …**, as on the desktop.
- Newick and Nexus downloads carry support by default (now pinned by a test).
- `forester.toNexus` no longer mutates its tree.
- **Nexus residues are normalised the desktop's way**: upper case, `.` as a
  gap, unknown symbols as `X` (protein) or `N` (nucleotide).
- Search B is always shown; the section fold is the only hiding.

### Fixed
- Two tips sharing a label no longer get merged sequences in a Nexus file.
- The sequence-type guess tests F, P and V too; `DataType` is decided by every
  sequence, and protein wins a disagreement.
- `Missing=` and `Gap=` symbols are read from the block; `*` is a residue.
- **Zero is a value**: zero branch lengths and zero support are drawn and
  shown, and survive a phyloXML write (phyloxml 1.1.1).
- A branch with several confidences keeps its support in Newick/Nexus.
- An all-missing matrix row is absence of data, not a sequence.
- The panel refits when the window is resized, and the fit rule keeps the
  last section open.

## 3.12.0 — 2026-09-22

### Added
- **A sequence logo under the alignment** (Sequence Logo checkbox,
  `showMsaLogo`): information content in bits, scaled by occupancy, over the
  tips on screen. Rides in a shared view.
- An operator-motif demo.

### Fixed
- A shared link carries the heat map and the logo (a test ties the URL codec
  to `getViewState`).

## 3.11.0 — 2026-09-22

### Added
- **A heat map beside the tree** (Heat Map checkbox, `showHeatmap`): one
  column per numeric tip field, on one shared scale; unassessed cells are
  outlined, never read as zero; hover for the value. Data from phyloXML
  properties or a metadata table.
- **Column clustering** drawn as a dendrogram: complete linkage on Euclidean
  distance or Bray–Curtis ("ignoring shared absence"), matching R's `hclust`
  and `vegan`. The default is chosen from the values; `heatmapColumnOrder`
  overrides.
- **Order columns** (input, alphabetical, frequency, clustered, manual via
  **Reorder columns…**); a manual order rides in a shared view
  (`heatmapManualOrder`).
- The heat map as rings in the circular layout (none in unrooted).
- A clustergram demo.

### Fixed
- Hover readouts sit beside the pointer instead of ~95 px away.
- No seams between heat-map rings.
- A property ref repeated on a node exports all its values, joined with `; `.

## 3.10.0 — 2026-09-17

### Added
- **A Time / Div switch** for trees that state both dates and divergence
  (e.g. Nextstrain builds): redraws from either, losslessly, with the calendar
  axis only in the time view. Offered only where the two pictures differ;
  Shift+X.

### Fixed
- A converted BEAST tree's dates could sit a few days off.

## 3.9.0 — 2026-09-17

### Changed
- **A BEAST tree opens on the calendar axis its tip labels imply**, when a
  clear majority of tips carry dates that agree on the date of height 0.
  Otherwise nothing changes. A joint rule with the desktop.
- **A time axis comes from a unit only**; the magnitude-based geologic guess
  is gone.

### Fixed
- phyloXML saves keep every node date (phyloxml 1.1.0).
- Float-noise bound pairs are no longer drawn as ranges.

## 3.8.0 — 2026-09-17

### Added
- **`panelDensity: 'compact'`**: a tighter, narrower control panel.
- FigTree taxon colours (TAXLABELS `!color`) are read as label colours.

### Changed
- **Every tree of a multi-tree file keeps its own view**; a tree not opened
  yet inherits only the geometry.
- **A more compact panel**: adjustment sections arrive folded, open/closed is
  remembered across reloads, and the panel folds the oldest section to stay
  on one screen.
- **TreeTime output opens as a time tree** (`date=` becomes a date when the
  dates reproduce the branch lengths); `auspice_tree.json` opens; TreeTime
  annotations get the `treetime:` namespace.
- Tip date uncertainty is kept and drawn on calendar axes.
- **Auspice's Nexus export opens like its JSON** (`num_date`, `num_date_CI`,
  `div`), on trees that are actually time-scaled.
- NHX tags are read the desktop's way (quotes are not part of a value).
- FigTree `!` directives, `mutations` and `mcc` annotations are always text.

### Fixed
- Hex-looking values (`0x1A`) are no longer read as 0.
- FigTree colours written as signed integers are read.
- An apostrophe inside an annotation value no longer breaks the file.

## 3.7.0 — 2026-09-15

### Added
- **Representative tips** (the desktop's Tools → Select Representative Tips):
  one tip per group of close tips, by cutoff or target count; **Create tree**
  cuts them into a new tree. New `forester.selectRepresentativeTips`,
  `hasUsableBranchLengths`, `copyTreeKeepingTips`, `representativeTreeName`,
  `representativeTreeDescription`, `stripShortExtension`.

## 3.6.1 — 2026-09-14

### Fixed
- PDF legend titles set in Helvetica Bold, not Times; "≤" spelled "<=".
- No white band under a full-window tree.

## 3.6.0 — 2026-09-14

Big trees drawn as a handful of paths: a 50,000-node tree opens in a third of
a second and pans at 60 fps.

**For embedders:** the SVG is structured differently — no `path.link` per
branch or `circle.nodeCircle` per node, and a `g.node` only for nodes that
draw a label, value or collapsed clade. Panel redraws run one frame later on
every tree; `viewer.ready` still marks the first draw.

### Changed
- Branches, dots and shapes are batched paths; hover and click find the
  nearest node.
- The "Redrawing" card appears only when the last redraw took 300 ms or more;
  every redraw coalesces into one per frame; the opening card starts at 5,000
  nodes.
- Domain architectures redraw about 3× faster, and their exports are smaller.
- The rarer colour draws on top; halos stop pulsing past 1,000 hits.

## 3.5.1 — 2026-09-14

### Fixed
- MAD rooting no longer picks a different root on each run for trees with
  near-zero branches.

## 3.5.0 — 2026-09-14

### Added
- **MAD rooting** (Tria et al. 2017) beside midpoint; `forester.madRoot`,
  `forester.removeMadConfidences`.
- **MAD values** (MAD Values checkbox), never counted as support.
- A warning before a re-root changes clades whose internal nodes carry data.
- **Tips around** in the unrooted layout of an unrooted tree.
- A Flavivirus mature-peptides demo (ten trees).

### Changed
- Greyed re-root controls say why.
- **Time trees can no longer be re-rooted** (`forester.isTimeTree`);
  `rerootable="false"` is honoured everywhere.
- Newick/Nexus never write a MAD value as support.
- `forester.reRoot(phy, node, 0)` puts the root at the node.

## 3.4.1 — 2026-09-14

### Changed
- A collapsed clade's wedge shows its nearest and farthest tips.
- Search, the hit navigator, the overview and selection all account for hits
  inside collapsed clades.
- Switching trees clears collapsing.
- **Download Ext. Node Data writes a headed `.tsv`**, one row per tip, the
  desktop's column names; it reopens as a metadata table.

### Fixed
- Collapsed-clade labels line up with tip labels; circular scales to the
  farthest collapsed tip.
- Midpoint re-rooting no longer turns a collapsed clade inside out.
- Legends recount on collapse; a collapsed clade keeps its colour.
- Searching the Molecular Sequence field finds sequences again.

## 3.4.0 — 2026-09-13

### Added
- **Metadata tables** (TSV/CSV) joined onto the tips as properties
  (`forester.joinMetadataTable`).
- **A scale bar** for phylograms (`forester.scaleBarLength`).
- **Collapsing clades** (node menu, a tool-row button, Esc to open all).
- **Every tree of a multi-tree file**: `archaeopteryx.parseTrees()`,
  `getTreeCount()`, `getTreeIndex()`, `showTree(i)`;
  `forester.parseNewHampshireTrees()`, `forester.splitNewHampshire()`.
- **Shareable views**: `getViewState()` / `applyViewState()`,
  `encodeViewState()` / `decodeViewState()`, config `view` and
  `onViewChange`; demo pages keep the view in the URL hash.
- **Keyboard shortcuts** (⌘/Ctrl): fit, zoom, layout, display type, time
  axis, ladderize, uncollapse, search, hit navigation, tree switching, `/` for
  the list.
- A stub branch into the root; the Auto-hide Labels item lights up while
  hiding.

### Changed
- Search suggestions are an in-page list that follows the match mode and
  Match case.
- The unrooted layout draws no root branch; domain-track width works in
  radial layouts.
- `forester.parseNewHampshire` on several trees returns the first.

### Fixed
- The search box turns red while typing an invalid regex or number.
- Cladogram and subtree root spacing; the root's stray hollow circle.

## 3.3.0 — 2026-09-12

### Added
- **Protein domain architectures** beside the tips, with a Domain
  Architectures panel section (width, E-value threshold, labels, glow) and a
  legend. Config `showDomainArchitectures`, `domainLabels`, `domainGlow`,
  `domainEvalueExponent`.
- Domains in the node-data dialog.
- **Shared visualization-selection fixtures** with the desktop
  (`test/fixtures/vis-contract.tsv`, `vis-trees.tsv`).

### Changed
- **Color-by and Shape candidacy is defined here and followed by the
  desktop**: record-keeping fields never offered; In/Out-Group demoted;
  sparse fields last; numeric fields never refused as unique; a subtree
  never re-classifies; a tree opens on the first non-wide candidate.
- Double-click no longer zooms; the big-tree card starts at 3,000 nodes.
- Depends on `phyloxml ^1.0.2`.

### Fixed
- The overview miniature (built from the model now).
- A one-node Newick tree keeps its name; three demo trees are schema-valid.

### Removed
- Twelve unused `forester` exports and the `_children` collapse model.
- The 2.x search-field codes (`NN`, `TS`, `GN` …).

### Performance
- Redrawing the 18,512-node demo tree: about 4.2 s → 1.9 s.

## 3.2.1 — 2026-09-10

### Fixed
- The program reports its version correctly (3.2.0 said 3.1.0). `npm test`
  now checks that all four version strings agree.

## 3.2.0 — 2026-09-10

Tree I/O, designed and verified with the desktop.

### Fixed
- **Saving no longer damages tip names**: labels are quoted instead of
  having special characters replaced by `_`.
- A Nexus tree no longer comes back with duplicated tips (numeric tips are
  indices only when every tip is one).
- Doubled apostrophes in quoted labels are un-doubled; an unquoted apostrophe
  no longer swallows a TAXLABELS line.
- phyloXML files with foreign-namespace extensions open.

### Changed
- Label shortening strips a prefix shared by 95% of tips, not all of them.
- Written labels are quoted per the desktop's rule.
- `forester.toNewHampshire`'s `replaceChars` argument is retired (ignored).

### Maintenance
- All Dependabot alerts resolved (a stale lock file); the phyloXML fixtures
  are schema-valid.

## 3.1.0 — 2026-09-09

### Added
- **Floating (sticky) time axes and alignment strips**; exports anchor them
  to the tree.
- A dashed guide from each tip to its alignment row.
- **An alignment navigation bar**: page buttons, jump-to-column, readout.
- The hover glow takes the node's own colour.
- The geologic axis bands Series over Stage for narrow windows.
- **Click a legend colour to change it** (an in-page picker; `[reset colors]`).

### Changed
- The overview pane is about 20% larger.
- **`nhConfidenceValuesInBrackets` is retired** (still accepted, with a
  warning): bracketed values are always confidences.
- **Support values in Newick/Nexus are recognised automatically.**
  `nhConfidenceValuesAsInternalNames` is replaced by
  `internalNumericLabels`: `'auto'` (default), `'confidence'` or `'label'`.
  **`nhConfidenceValuesAsInternalNames: true` corresponds to `'confidence'`,
  not `'auto'`.** A numeric root label is kept as a name.

### Performance
- Zoom bursts and control changes coalesce into one redraw per frame.
- Big trees: `launch()` returns at once behind a "Drawing N nodes" card;
  `viewer.ready` and `archaeopteryx.busy()` are new.
- Optional per-node elements are created only when shown (−58% elements).

### Fixed
- Search A is visible in the dark theme.
- Node data shows a proper PROPERTIES section in one consistent order.
- Taxon identifiers are never offered as a visualization.
- Trees with branch lengths no longer open as cladograms.

### Demos
- A 150 × 30,000 genome alignment, a Late Cretaceous time tree, and the
  13,246-tip H5N1 tree.

### Also since 3.0.0
- `open.html` (visualize your own tree, with an Expert options panel); a
  draggable toolbar; phyloXML recognized by content; the dormant "Submit
  Selected" button removed.
