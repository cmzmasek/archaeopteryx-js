// Type definitions for archaeopteryx (archaeopteryx.js)
// The public embedding surface only. The tree-object shape is the phyloXML
// model as produced by the bundled parsers; it is deliberately typed loosely
// (every element is optional, extra fields allowed) because trees round-trip
// through several formats.

/** A node of the phylogeny (the phyloXML-shaped tree model). The tree handed
 * to launch() is the "super-root": an object whose children array holds the
 * real root. Every parser in this package returns that shape. */
export interface PhylogenyNode {
    name?: string;
    branch_length?: number;
    children?: PhylogenyNode[];
    parent?: PhylogenyNode;
    confidences?: Array<{ type?: string; value?: number; stddev?: number }>;
    taxonomies?: Array<Record<string, unknown>>;
    sequences?: Array<Record<string, unknown>>;
    properties?: Array<{ ref: string; value: string; datatype?: string; applies_to?: string }>;
    date?: { value?: number; minimum?: number; maximum?: number; unit?: string; desc?: string };
    [key: string]: unknown;
}

/** A parsed phylogeny: the super-root. Also a PhylogenyNode structurally. */
export interface Phylogeny extends PhylogenyNode {
    children: PhylogenyNode[];
    rooted?: boolean;
    description?: string;
}

export type Layout = 'rectangular' | 'circular' | 'unrooted';

/** The ONE config object. Every key is optional; an unknown or removed key
 * makes launch() throw (deliberately -- a config entry that quietly does
 * nothing is the bug that costs an afternoon). */
export interface ArchaeopteryxConfig {
    collapseControlPanel?: boolean;
    displayHeight?: number;
    displayWidth?: number;
    /** The domain tracks' E-value threshold at launch, as an exponent: -20 to 3. */
    domainEvalueExponent?: number;
    domainGlow?: boolean;
    domainLabels?: 'none' | 'domains' | 'legend';
    enableAccessToDatabases?: boolean;
    enableDownloads?: boolean;
    enableDynamicSizing?: boolean;
    enableFillWindow?: boolean;
    enableManualNodeSelection?: boolean;
    enableSubtreeDeletion?: boolean;
    enableVisualizations?: boolean;
    /** The family the gene track's rows line up on: 'auto' (the family
     * single-copy in the most genomes), 'none' (left-aligned rows), or a
     * family ref such as 'pgfam:PGF_00019355'. */
    geneAnchor?: string;
    /** The annotation namespace that colours the genes and anchors the rows:
     * 'auto' (the one most genes carry) or a prefix such as 'pgfam'. */
    geneFamily?: string;
    /** Where gene symbols go: on the arrows, in a legend of the families, or nowhere. */
    geneLabels?: 'none' | 'genes' | 'legend';
    /** The taxonomic rank the clades are cut at (Clades by rank): 'auto'
     * (among the ranks naming 2 to 20 taxa the one naming the most, the
     * finer of two that tie; else the one naming the most)
     * or a rank such as 'genus', 'subtype' or a file's own 'H5Clade'
     * (spelling folds: 'Sub-Type' is subtype). A rank the tree places no
     * tip at warns and falls back to 'auto'. */
    cladeRank?: string;
    /** Open with the branches of every clade at that rank painted in its
     * taxon's colour. Default false. */
    colorizeByRank?: boolean;
    /** The Color-by field paints the branches too: a branch wears the colour
     * of its node's own value, else of the one value everything below it
     * shares. Default true. */
    colorBranches?: boolean;
    /** Open with every clade at that rank marked beside the tips (a bar and
     * the taxon's name; an arc in circular; the name at the wedge's mouth in
     * unrooted). Default false. */
    annotateByRank?: boolean;
    /** How Annotate clades marks a clade: 'bars' (default) or 'boxes', a
     * translucent box under the tree from the clade's root to the tips (a
     * sector in the radial layouts). */
    cladeMarkStyle?: 'bars' | 'boxes';
    initialVisualization?: string | null;
    ladderizeTree?: boolean;
    layout?: Layout;
    /** @deprecated Use internalNumericLabels. Still read, with a warning. */
    nhConfidenceValuesAsInternalNames?: boolean;
    /** @deprecated Ignored, with a warning. */
    nhConfidenceValuesInBrackets?: boolean;
    nhExportWriteConfidences?: boolean;
    /** Called once per settled redraw when the view changed: the state as
     * getViewState() returns it, and its hash-ready string. */
    onViewChange?: ((state: ViewState, encoded: string) => void) | null;
    /** 'compact' tightens the control panel's spacing and narrows it (the
     * tree's left margin follows). The same controls, nothing hidden. */
    panelDensity?: 'comfortable' | 'compact';
    /** The PNG resolution the Download section starts on, snapped to its
     * 2x, 4x or 8x. */
    pngExportScale?: number;
    rootOffset?: number;
    searchAinitialValue?: string | null;
    searchBinitialValue?: string | null;
    /** How the heat map's columns are ordered. The clustered modes also draw
     * the dendrogram above the matrix. Default: a clustered order with the
     * distance chosen from the values — Bray–Curtis where the matrix has zeros
     * to ignore and nothing negative, Euclidean otherwise. An explicit value
     * always wins and is never re-derived. */
    heatmapColumnOrder?: 'document' | 'clustered' | 'clustered-presence' | 'alphabetical' | 'frequency' | 'manual' | null;
    /** The heat map's columns in your own order, as property refs. Only read
     * while heatmapColumnOrder is 'manual'. A ref the tree has not got is
     * ignored; a column this does not name follows the ones it does. */
    heatmapManualOrder?: string[] | null;
    /** The domain tracks. Default: on when any tip carries a domain architecture. */
    showDomainArchitectures?: boolean;
    /** The gene track (genome regions). Default: on when any tip carries two
     * or more located genes. */
    showGenes?: boolean;
    /** Open with the heat map shown. Off unless this or the file's figure
     * (columns drawn as a matrix) says on: it is offered whenever the tree
     * has two or more numeric per-tip fields, which is most annotated trees,
     * so it waits to be asked for. */
    showHeatmap?: boolean;
    /** Open with the alignment track shown. Off unless this or the file's
     * figure (show.SHOW_MSA=) says on; the Alignment checkbox is offered
     * whenever the tree carries an aligned mol_seq. */
    showMsa?: boolean;
    /** Summarize the alignment as a sequence logo instead of a conservation
     * bar: each column a stack of letters as tall as its information content,
     * over the tips currently on screen. Only drawn with the track shown;
     * true opens the track too, unless showMsa is false. */
    showMsaLogo?: boolean;
    /** The nodes' property values in their labels (the desktop's "Properties"). */
    showProperties?: boolean;
    /** Which properties the label shows, in order; null for all but the heat map's columns. */
    labelProperties?: string[] | null;
    /** Newick / Nexus parsing in launchArchaeopteryx: how a bare numeric
     * internal label is read. 'auto' (the default) reads them as confidence
     * values only when every internal label looks like support, 'confidence'
     * reads every numeric one as a confidence, 'label' keeps them as names.
     * A tree parsed beforehand (parseTree, parseTrees) takes it there. */
    internalNumericLabels?: InternalNumericLabels;
    /** The scale axis under a phylogram: the time axis on a time tree whose
     * branches show time, a distance axis on any other. Default: on for a
     * time tree, off otherwise. */
    showScaleAxis?: boolean;
    /** The scale bar of a phylogram; on unless false. */
    showScaleBar?: boolean;
    /** Grid lines (rings, in circular) at the scale axis's ticks. */
    showScaleGrid?: boolean;
    showSupportDots?: boolean;
    /** @deprecated renamed showScaleAxis; still read, with a warning. */
    showTimeAxis?: boolean;
    supportDotMinimum?: number;
    /** @deprecated renamed showScaleGrid; still read, with a warning. */
    timeAxisGrid?: boolean;
    /** Open straight into a view (getViewState / decodeViewState). */
    view?: ViewState | null;
    visualizationsLegendXpos?: number;
    visualizationsLegendYpos?: number;
    zoomToFitUponWindowResize?: boolean;
}

/** One search box in a view: the field by its menu label, the mode, the
 * value (and the range's second value). */
export interface ViewSearch {
    field?: string;
    mode?: string;
    value: string;
    value2?: string;
}

/** A view of a tree as the control panel left it: what getViewState()
 * returns, what the config's view key and applyViewState() take, and what
 * encodeViewState() / decodeViewState() turn into a URL-hash string and
 * back. Every key is optional; a key left out keeps its current value,
 * except searchA / searchB, which an absent key clears. Nodes (subtree,
 * collapsed) are named by their launch-time preorder index. */
export interface ViewState {
    /** Which tree of a multi-tree launch (0-based). */
    tree?: number;
    layout?: Layout;
    display?: 'phylogram' | 'aligned' | 'cladogram';
    /** The ladderize direction applied. */
    order?: 'asc' | 'desc';
    /** Re-rooted: at the midpoint, by minimal ancestor deviation, or at the
     * best clock root. */
    root?: 'midpoint' | 'mad' | 'clock';
    /** What the branches of a tree with both show: time or divergence. */
    scale?: 'time' | 'divergence';
    subtree?: number;
    collapsed?: number[];
    /** A visualization id (as the Color-by menu values them), or 'none'. */
    colorBy?: string;
    shapeBy?: string;
    /** The panel's checked boxes: name, taxonomy, sequence, properties, confidence,
     * madValues, branchLength, external, internal, nodeEvents, branchEvents,
     * supportDots, shortNames, autoHide, visualizations, visualStyles. (A
     * custom:<key> flag from a 3.24.0 hash is read and ignored.) */
    show?: string[];
    font?: number;
    node?: number;
    branch?: number;
    /** Radial rotation in button presses (pi/32 each). */
    rotation?: number;
    horizontalLabels?: boolean;
    msa?: boolean;
    /** The alignment summarized as a sequence logo. */
    msaLogo?: boolean;
    heatmap?: boolean;
    heatmapOrder?: 'document' | 'clustered' | 'clustered-presence' | 'alphabetical' | 'frequency' | 'manual';
    heatmapManual?: string[];
    /** The properties the label shows, in order (labelProperties). */
    labelFields?: string[];
    domains?: boolean;
    domainLabels?: 'none' | 'domains' | 'legend';
    domainGlow?: boolean;
    domainEvalue?: number;
    genes?: boolean;
    /** The anchor family in effect: a ref, or 'none'. */
    geneAnchor?: string;
    /** The family namespace in effect. */
    geneFamily?: string;
    geneLabels?: 'none' | 'genes' | 'legend';
    /** The rank in effect for Clades by rank, such as 'genus'. */
    rank?: string;
    /** Colorize subtrees by that rank. */
    rankColor?: boolean;
    /** The Color-by field paints the branches (Color Branches). */
    branchColors?: boolean;
    /** Annotate clades by that rank. */
    rankMarks?: boolean;
    /** The marks' style: bars, or shaded boxes. */
    rankStyle?: 'bars' | 'boxes';
    scaleAxis?: boolean;
    scaleGrid?: boolean;
    scaleBar?: boolean;
    /** @deprecated the name of scaleAxis in older links; still read. */
    timeAxis?: boolean;
    /** @deprecated the name of scaleGrid in older links; still read. */
    timeGrid?: boolean;
    searchA?: ViewSearch;
    searchB?: ViewSearch;
    combine?: 'and' | 'or';
    matchCase?: boolean;
    inverse?: boolean;
    /** Show Only Matches: the tips that are not search hits are taken out
     * of the picture. */
    onlyMatches?: boolean;
}

/** What launch() returns: the per-viewer surface an embedder needs after
 * launching. */
export interface ViewerHandle {
    /** Resolved once the tree is drawn: launch() returns at once and only
     * the draw is deferred, so wait for this before reading the SVG. */
    ready: Promise<void>;
    /** The nodes the user has selected via the node menu (when
     * enableManualNodeSelection is on). */
    getSelectedNodes(): PhylogenyNode[];
    /** How many trees the launch holds: one, or every tree the file held
     * (launch() with the array parseTrees returns). */
    getTreeCount(): number;
    /** Which of them is shown (0-based). */
    getTreeIndex(): number;
    /** Shows another tree of the launch in the same container under the
     * same config: as you left it, or -- a tree not opened yet -- on its own
     * presets in the current layout and sizes. Returns the handle for the
     * new viewer. */
    showTree(index: number): ViewerHandle;
    /** The view as the panel left it (see ViewState). */
    getViewState(): ViewState;
    /** Opens a view on the running viewer; a view of another tree of the
     * launch relaunches into that tree. */
    applyViewState(state: ViewState): void;
    /** Unmounts the viewer completely: the DOM inside the container, the
     * body-level pieces, the window resize listener and every page-level
     * key/wheel handler. A later launch() works normally. */
    destroy(): void;
}

/** How bare numeric internal labels of a Newick / Nexus tree are read:
 * 'auto' decides per tree, 'confidence' takes every one as a support
 * value, 'label' keeps them as names. */
export type InternalNumericLabels = 'auto' | 'confidence' | 'label';

/** One library's row in the diagnostics report. `status`: 'ok'; 'absent'
 * (not loaded, and that is no fault: an optional library, or d3 outside a
 * page); 'note' (stated, not flagged); 'problem' (lights the dot). */
export interface DoctorLibrary {
    name: 'forester.js' | 'd3' | 'phyloxml' | 'sax' | 'canvg' | 'jspdf' | 'svg2pdf.js' | string;
    role: 'required' | 'optional';
    loaded: boolean;
    /** Only d3 (its script build), jsPDF and forester state one. */
    version: string | null;
    status: 'ok' | 'absent' | 'note' | 'problem';
    detail: string;
}

/** What the user gets or does not get, with the reason when it is off. */
export interface DoctorFunction {
    name: 'Read and save phyloXML' | 'PNG export' | 'Copy PNG' | 'PDF export' | string;
    available: boolean;
    detail: string;
}

/** The tree on view. A config value is given as passed when it is a
 * string, a number, a boolean or null, and otherwise as its kind:
 * '(function)', '(list of 3)', '(object)'. */
export interface DoctorLaunch {
    config: Record<string, string | number | boolean | null>;
    tips: number | null;
    /** 1-based, of `trees`. */
    tree: number;
    trees: number;
    container: { width: number; height: number } | null;
}

/** archaeopteryx.doctor(): the state of the program on this page. */
export interface DoctorReport {
    program: string;
    version: string;
    /** false when something is wrong that nobody chooses. */
    ok: boolean;
    /** 'nothing to report', or '2 things to check'. */
    summary: string;
    problems: string[];
    notes: string[];
    libraries: DoctorLibrary[];
    functions: DoctorFunction[];
    /** null while no tree is on view. */
    launch: DoctorLaunch | null;
    environment: { userAgent: string | null; secureContext: boolean | null };
    /** The whole report as plain text, for pasting into an issue. */
    text: string;
}

export interface Archaeopteryx {
    /** Launch the viewer into a container (a CSS selector or the element
     * itself; an unresolvable container throws). Exactly three arguments.
     * A tree, or every tree of a file (parseTrees): the first is shown and
     * the control panel gets a picker for the others. */
    launch(container: string | Element, tree: Phylogeny | Phylogeny[], config?: ArchaeopteryxConfig): ViewerHandle;

    /** Parse-and-launch in one step. Fetch the file content yourself; the
     * fileName picks the parser (extension; content is sniffed too).
     * Exactly four arguments. */
    launchArchaeopteryx(container: string | Element, fileName: string, data: string,
        config?: ArchaeopteryxConfig): ViewerHandle;

    /** Parse tree data, auto-detecting the format from content and fileName:
     * Nexus (#NEXUS / .nex / .nexus), Auspice/Nextstrain v2 JSON ({ / .json),
     * phyloXML (*xml), otherwise New Hampshire (Newick). The FIRST tree the
     * data holds; parseTrees returns them all. */
    parseTree(fileName: string, data: string,
        internalNumericLabels?: InternalNumericLabels): Phylogeny;
    /** Every tree the data holds, in file order: a Nexus TREES block, a
     * Newick text with one tree per ';', a phyloXML with several
     * phylogenies (an Auspice dataset is one tree). Hand the array to
     * launch(). */
    parseTrees(fileName: string, data: string,
        internalNumericLabels?: InternalNumericLabels): Phylogeny[];

    parsePhyloXML(data: string): Phylogeny;
    parseNewHampshire(data: string,
        internalNumericLabels?: InternalNumericLabels): Phylogeny;
    /** A Nexus file can hold several trees; the FIRST is returned
     * (parseTrees returns them all). */
    parseNexus(data: string,
        internalNumericLabels?: InternalNumericLabels): Phylogeny;
    parseAuspiceJson(data: string | object): Phylogeny;

    /** Module-level twin of the handle's getSelectedNodes. */
    getSelectedNodes(): PhylogenyNode[];

    /** The state of the program on this page: the libraries, the functions
     * they switch off, what the launch on view warned about. Works before a
     * launch, after one that threw, and in Node; never throws. */
    doctor(): DoctorReport;

    /** Show the viewer's own "working" card in a container (a CSS selector
     * or the element; one that is not found throws), for a wait the library
     * cannot cover itself, such as your own fetch or parse before launch().
     * With `work`: the card is painted, work() runs on the next frame and the
     * card is removed when it returns. Without: the card stays until the
     * returned function is called. */
    busy(container: string | Element, text?: string, sub?: string, work?: () => void): () => void;

    /** A view as a "key=value&..." string for a URL hash, and back. decode
     * accepts a leading '#', ignores what it does not know, and returns
     * null for nothing. */
    encodeViewState(state: ViewState): string;
    decodeViewState(text: string | null | undefined): ViewState | null;
}

export const archaeopteryx: Archaeopteryx;

declare global {
    interface Window {
        /** Set by the script-tag and AMD loading paths. */
        archaeopteryx: Archaeopteryx;
    }
}
