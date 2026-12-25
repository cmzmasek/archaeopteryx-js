// Generates the DATA half of the joint visualization contract: small phyloXML
// trees, one per rule, plus vis-trees.tsv with what the classifier must say
// about each property on each tree -- offered or not, which tier, every flag.
//
// The name fixture (vis-contract.tsv) can only see the NAME rules. Every
// divergence found on 2026-09-11/12 -- sparse, all-distinct numeric,
// applies_to="clade", the wide-repeat demotion -- was in DATA-driven candidacy,
// invisible to it. These trees make those rules diffable.
//
// Real phyloXML on purpose: both programs run them through their own parser,
// so the whole pipeline is under test rather than one function. Expectations
// are derived by RUNNING forester.js. Regenerate deliberately when a rule
// changes (node test/fixtures/gen-vis-trees.js), never to make the test pass.
//
// Tiers: 0 clean categorical, 1 every numeric, 2 wide, 3 deprioritized,
// 4 sparse, 5 near-unique. The FIRST CANDIDATE THAT IS NOT WIDE opens the
// tree, so 0, 1, 3 and 4 can open one (each only when nothing above it
// exists) and 2 and 5 never do.
//
// Candidacy is decided on the tree; a view (subtree) never re-decides it. The
// trees here are static on purpose -- the view rule is pinned by the summary
// tests in visualization_test.js, not by a fixture.

'use strict';

const fs = require('fs');
const path = require('path');
const forester = require('../../forester').forester;
const px = require('../lib/phyloxml').phyloXml;

const OUT = path.join(__dirname, 'vis-trees');

function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// tips: array of {name, props:[{ref, value, applies_to}]}
function phyloxml(tips) {
    let x = '<?xml version="1.0" encoding="UTF-8"?>\n'
        + '<phyloxml xmlns="http://www.phyloxml.org">\n  <phylogeny rooted="true">\n    <clade>\n';
    tips.forEach(function (t) {
        x += '      <clade>\n        <name>' + esc(t.name) + '</name>\n';
        if (t.tax) {   // the one element slot a fixture tree carries: before the properties, as the schema orders
            x += '        <taxonomy>\n          <scientific_name>' + esc(t.tax) + '</scientific_name>\n        </taxonomy>\n';
        }
        t.props.forEach(function (p) {
            x += '        <property ref="' + esc(p.ref) + '" datatype="xsd:string" applies_to="'
                + (p.applies_to || 'node') + '">' + esc(p.value) + '</property>\n';
        });
        x += '      </clade>\n';
    });
    return x + '    </clade>\n  </phylogeny>\n</phyloxml>\n';
}

// fields: {ref: fn(i) -> value | null (absent) | [v1, v2] (carried twice)};
// the ref 'tax:scientific_name' is not a property but the tip's <taxonomy>
// (the element slot of that id), so a tree can pin that a slot is never high
function tree(n, fields, appliesTo) {
    const tips = [];
    for (let i = 0; i < n; ++i) {
        const props = [];
        let tax = null;
        Object.keys(fields).forEach(function (ref) {
            const v = fields[ref](i);
            if (v === null || v === undefined) { return; }
            if (ref === 'tax:scientific_name') { tax = v; return; }
            (Array.isArray(v) ? v : [v]).forEach(function (one) {
                props.push({ref: ref, value: one, applies_to: (appliesTo && appliesTo[ref]) || 'node'});
            });
        });
        tips.push({name: 't' + i, props: props, tax: tax});
    }
    return tips;
}

const AB = i => (i % 2) ? 'A' : 'B';
const seq = (k, pre) => i => (pre || 'v') + (i % k);

// one tree per rule; the comment is the rule it pins
const TREES = {
    // --- section 2: the data rules --------------------------------------
    multi_valued:            {n: 30, f: {'x:F': i => i === 0 ? ['A', 'B'] : AB(i)}},          // (a) refused
    single_value:            {n: 30, f: {'x:F': () => 'A'}},                                  // (b) refused
    sparse_at_bar_20_of_30:  {n: 30, f: {'x:F': i => i < 20 ? AB(i) : null}},                  // (c) NOT sparse
    sparse_under_19_of_30:   {n: 30, f: {'x:F': i => i < 19 ? AB(i) : null}},                  // (c) sparse, tier 4
    all_distinct_categorical:{n: 30, f: {'x:F': seq(30, 's')}},                               // (d) refused
    all_distinct_numeric:    {n: 30, f: {'x:F': i => String(i * 7 + 3)}},                     // numbers: kept, range
    numeric_discrete_10:     {n: 30, f: {'x:F': i => String(i % 10)}},                        // (g) discrete colours
    numeric_range_11:        {n: 33, f: {'x:F': i => String(i % 11)}},                        // (g) gradient
    category_limit_20:       {n: 22, f: {'x:F': i => 'v' + (i < 20 ? i : 0)}},                 // 20: clean, tier 0
    wide_21_of_35:           {n: 35, f: {'x:F': seq(21)}},                                    // (e) 3/5 exactly: wide, tier 2
    near_unique_21_of_34:    {n: 34, f: {'x:F': seq(21)}},                                    // (e) 0.617: wide + nearUnique, tier 5
    shape_7:                 {n: 14, f: {'x:F': seq(7)}},                                     // (h) shape
    shape_8:                 {n: 16, f: {'x:F': seq(8)}},                                     // (h) no shape
    // --- section 4: the tiers, all on one tree --------------------------
    tier_order: {n: 40, f: {
        'x:Clean':    i => (i % 4 === 0) ? 'P' : 'Q',                 // tier 0, deliberately LOW score (25/75)
        'x:Numeric':  i => String(i % 8),                             // tier 1, high score
        'x:Wide':     i => 'w' + (i % 22),                            // tier 2 (22/40 = 0.55 <= 3/5)
        'x:In-Group': i => (i % 2) ? 'in' : 'out',                    // tier 3, perfect score
        'x:Sparse':   i => i < 24 ? AB(i) : null,                     // tier 4 (24/40 = 0.6 < 2/3)
        'x:Barely':   i => 'b' + (i % 30)                             // tier 5 (30/40 = 0.75 > 3/5)
    }},
    // --- section 5: the two priorities (decided 2026-10-27) ---------------
    // A property named for a rank above species (local name, any namespace,
    // folded as a rank) sorts before every other candidate -- unless the data
    // make it sparse or near-unique; inside each priority the tiers as above.
    // Six botanical rank names are not such a rank here (superdivision,
    // division, subdivision, infradivision, section, subsection: Nextstrain's
    // "division" is a state or province); a rank-named field of NUMBERS is a
    // measurement, not high (a rank is names).
    // What opens the tree is unchanged: the first candidate that is not wide.
    rank_priority: {n: 30, f: {                                        // a rank beats a higher-scoring field
        'x:Genus':   i => i < 20 ? 'Alphavirus' : (i < 25 ? 'Betavirus' : 'Gammavirus'),   // 20/5/5, high, opens
        'x:Country': i => 'c' + (i % 10),                                  // 10 x 3, score 1.0, low
        'x:Year':    i => String(1990 + i)                                 // numeric, low
    }},
    rank_priority_sparse: {n: 30, f: {                                 // a sparse rank is low, as today
        'x:Genus':   i => i < 10 ? ((i % 2 === 0) ? 'Alphavirus' : 'Betavirus') : null,   // 10 of 30: sparse
        'x:Country': i => 'c' + (i % 10)                                   // opens
    }},
    rank_priority_wide: {n: 35, f: {                                   // a wide rank leads and never opens
        'x:Genus': i => 'g' + (i % 21),                                    // 21 of 35: wide, not near-unique, high
        'x:Host':  i => (i % 2 === 0) ? 'Human' : 'Bat'                    // opens
    }},
    rank_priority_near_unique: {n: 34, f: {                            // a near-unique rank is low
        'x:Genus': i => 'g' + (i % 21),                                    // 21 of 34: near-unique
        'x:Host':  i => (i % 2 === 0) ? 'Human' : 'Bat'                    // opens
    }},
    rank_priority_numeric: {n: 30, f: {                                // a rank is names: a column of ids is not high
        'x:Genus': i => String(694002 + i),                                // 30 distinct numbers: numeric, tier 1, low
        'x:Host':  i => (i % 2) ? 'Bat' : 'Human'                          // opens
    }},
    rank_priority_boundary: {n: 30, f: {                               // which names are above species
        'x:Subfamily':        i => i < 15 ? 'Alphaherpesvirinae' : 'Betaherpesvirinae',   // high, 1.0
        'x:Subgenus':         i => i < 15 ? 'Sarbecovirus' : 'Embecovirus',               // high, 1.0: after Subfamily by label
        'x:Country':          i => 'c' + (i % 10),                                        // low, 1.0: first of the low
        'x:Division':         i => i < 20 ? 'California' : 'Oregon',                      // a botanical rank word left out: low, 0.918 (no tie with Country)
        'x:Species':          i => i < 20 ? 'v1' : (i < 25 ? 'v2' : 'v3'),                 // species is not above species
        'x:Strain':           i => i < 20 ? 'v1' : (i < 25 ? 'v2' : 'v3'),                 // below species
        'x:clade_membership': i => i < 20 ? 'v1' : (i < 25 ? 'v2' : 'v3'),                 // a scheme of the file's own
        'tax:scientific_name': i => i < 20 ? 'v1' : (i < 25 ? 'v2' : 'v3')                // an element slot, never high
    }},
    // --- applies_to ------------------------------------------------------
    applies_to: {n: 30, f: {
        'x:OnNode':   AB, 'x:OnClade': AB, 'x:OnBranch': AB
    }, a: {'x:OnNode': 'node', 'x:OnClade': 'clade', 'x:OnBranch': 'parent_branch'}},
    // --- what opens the tree ---------------------------------------------
    opens_uncoloured_wide_only: {n: 35, f: {'x:F': seq(21)}},          // sole candidate is wide: nothing opens
    opens_by_sparse_when_alone: {n: 30, f: {'x:F': i => i < 18 ? AB(i) : null}},  // sparse alone DOES open
    opens_past_wide: {n: 36, f: {                                      // a wide field precedes the In-Group in
        'x:Wide': seq(21), 'x:In-Group': i => (i % 2) ? 'in' : 'out'   // the menu but does not stop it opening
    }},
    // --- numeric grammar and folding ------------------------------------
    numeric_grammar: {n: 20, f: {
        'x:Fold':  i => ['1', '1.0', '2', '+2', '3'][i % 5],           // 1/1.0 and 2/+2 fold: 3 distinct, numeric
        'x:Hex':   i => (i % 4) ? String(i % 4) : '0x1A',             // "0x1A" is not a number here: categorical
        'x:Inf':   i => (i % 4) ? String(i % 4) : 'Infinity',         // nor is Infinity
        'x:Forms': i => ['+5', '.5', '5.', '1e3', '7'][i % 5]         // every decimal spelling is; +5 and 5. fold
    }},
    // --- a value that folds to nothing is no value (decided 2026-09-12) ---
    fold_to_empty: {n: 30, f: {
        'x:Clean':  AB,                                                // opens the tree
        'x:Blanks': i => (i % 5 < 2) ? ['_', '___'][i % 2] : AB(i),    // 12 of 30 are only underscores: covered 18/30 -> sparse
        'x:Host':   i => (i % 5 < 2) ? '; cell culture' : AB(i),       // host cuts at ";": nothing before it -> no value -> sparse
        'x:Void':   () => '_'                                          // every value folds to nothing: not a candidate
    }},
    // --- names, as a cross-check that the two halves agree ---------------
    name_rules: {n: 30, f: {
        'x:Host': AB, 'x:genome_id': AB, 'x:Abbr_Authors': AB, 'x:Out-Group': AB, 'x:Plasmid': AB
    }},
    // --- a date is a measurement or nothing (decided 2026-10-20) ---------
    // The one name rule that reads the VALUES: the word "date" or "month" in
    // the menu name refuses the field as text, however well it repeats, and
    // lets it through as a numeric field when every value is a number.
    date_rule: {n: 30, f: {
        'x:Collection_Date': i => ['2016', 'Jan-2006', '14-Jun-2013', '2012-12-2'][i % 4],  // four spellings, evenly: refused
        'x:Year_Month':      i => '2020_0' + (1 + (i % 6)),                // a date at month resolution, evenly: refused
        'x:Month':           i => String(1 + (i % 12)),                    // every value a number: numeric, offered
        'x:Date_Added':      AB,                                       // a record date, a perfect split: refused
        'x:Sampling_Date':   i => String(2000 + (i % 6)),               // every value a year: numeric, offered
        'nextstrain:num_date': i => (2020 + (i % 30) / 30).toFixed(3),  // decimal years, all distinct: numeric, offered
        'x:Mixed_Date':      i => i ? String(2000 + (i % 6)) : 'Jan-2006', // one spelling spoils the numbers: refused
        'x:Updated':         AB                                        // "date" inside a word is not the word: offered
    }},

    // The field the branch events were read from: on a tree that states
    // events on its branches, a property with the local name "mutations"
    // (any case, any namespace) is refused, however well it repeats.
    events_source: {n: 30, a: {'aptx:branch_event': 'parent_branch'}, f: {
        'aptx:branch_event':   i => (i % 5) ? null : 'A' + (i + 1) + 'G',   // an event on six tips' branches (never a candidate)
        'treetime:mutations':  seq(3, 'A1G,C2T;'),                        // three values, evenly: refused all the same
        'x:Mutations':         AB,                                        // another namespace, another case: refused
        'x:Mutations_Count':   seq(4, 'n'),                               // the name is longer: offered
        'y:MUTATIONS':         i => String(i % 4),                        // the name, holding NUMBERS (a count): offered (2026-12-25)
        'x:Host':              AB                                         // any other field: offered
    }},
    // ... and without events the same names are fields like any other
    events_source_none: {n: 30, f: {
        'treetime:mutations':  seq(3, 'A1G,C2T;'),
        'x:Mutations':         AB
    }},
    // an event without a text is no event (as for the re-rooting refusal)
    events_source_empty: {n: 30, a: {'aptx:branch_event': 'parent_branch'}, f: {
        'aptx:branch_event':   i => (i % 5) ? null : ' ',
        'treetime:mutations':  seq(3, 'A1G,C2T;')
    }}
};

function tierOf(c) {
    if (c.nearUnique) { return 5; }
    if (c.sparse) { return 4; }
    if (c.deprioritized) { return 3; }
    if (c.numeric) { return 1; }
    return c.wide ? 2 : 0;
}

if (!fs.existsSync(OUT)) { fs.mkdirSync(OUT); }
const rows = [];
Object.keys(TREES).forEach(function (name) {
    const spec = TREES[name];
    const xml = phyloxml(tree(spec.n, spec.f, spec.a));
    fs.writeFileSync(path.join(OUT, name + '.xml'), xml);
    const phy = px.parse(xml, {trim: true, normalize: true})[0];
    const cands = forester.visualizationCandidates(phy);
    const byRef = Object.create(null);
    cands.forEach(function (c, i) { byRef[c.ref || c.id] = {c: c, rank: i}; });
    const first = forester.openingVisualization(cands);
    const opens = first ? (first.ref || first.id) : '-';
    Object.keys(spec.f).forEach(function (ref) {
        const hit = byRef[ref];
        if (!hit) {
            rows.push([name, ref, 'refused', '-', '-', '-', '-', '-', '-', '-', '-', '-', opens, '-', '-'].join('\t'));
            return;
        }
        const c = hit.c;
        rows.push([name, ref, 'offered', tierOf(c), hit.rank, c.numeric ? 1 : 0, c.wide ? 1 : 0,
                   c.nearUnique ? 1 : 0, c.sparse ? 1 : 0, c.deprioritized ? 1 : 0,
                   c.colorMode, c.shape ? 1 : 0, opens, c.values.length, c.high ? 1 : 0].join('\t'));
    });
    // a candidate the spec did not declare would be a bug in this generator
    cands.forEach(function (c) {
        if (!((c.ref || c.id) in spec.f)) { throw new Error(name + ': unexpected candidate ' + (c.ref || c.id)); }
    });
});

const header = [
    '# archaeopteryx-js visualization contract, DATA half -- generated by',
    '# test/fixtures/gen-vis-trees.js from forester.js by RUNNING it. Do not edit;',
    '# regenerate deliberately when a rule changes, never to make a test pass.',
    '# tree <TAB> ref <TAB> verdict <TAB> tier <TAB> rank <TAB> numeric <TAB> wide <TAB> nearUnique',
    '#   <TAB> sparse <TAB> deprioritized <TAB> colorMode <TAB> shape <TAB> opens <TAB> distinct <TAB> high',
    '# tier: 0 clean categorical, 1 numeric, 2 wide, 3 deprioritized, 4 sparse, 5 near-unique',
    '# high: 1 = a rank above species (local name, any namespace; never a clade/lineage scheme or an',
    '#   element slot; not superdivision/division/subdivision/infradivision/section/subsection) whose',
    '#   values are not all numbers and that is neither sparse nor near-unique: sorts before every',
    '#   other candidate',
    '# rank: the position in the full order (every high candidate before every low one, then the tiers)',
    '# opens: the ref the viewer colours the tree with on load -- the first candidate that',
    '#   is not wide ("-" = uncoloured)',
    '# distinct: distinct values AFTER grouping (case folds for categories; spellings of one',
    '#   number fold for numerics: "1" and "1.0" are one value)'
];
fs.writeFileSync(path.join(__dirname, 'vis-trees.tsv'), header.join('\n') + '\n' + rows.join('\n') + '\n');
console.log(Object.keys(TREES).length + ' trees, ' + rows.length + ' expectation rows written');
