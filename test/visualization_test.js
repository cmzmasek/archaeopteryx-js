/**
 *  Copyright (C) 2026 Christian M. Zmasek
 *  All rights reserved
 *
 *  This library is free software; you can redistribute it and/or
 *  modify it under the terms of the GNU Lesser General Public
 *  License as published by the Free Software Foundation; either
 *  version 2.1 of the License, or (at your option) any later version.
 *
 *  This library is distributed in the hope that it will be useful,
 *  but WITHOUT ANY WARRANTY; without even the implied warranty of
 *  MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the GNU
 *  Lesser General Public License for more details.
 *
 *  You should have received a copy of the GNU Lesser General Public
 *  License along with this library; if not, write to the Free Software
 *  Foundation, Inc., 51 Franklin Street, Fifth Floor, Boston, MA 02110-1301, USA
 *
 */

// Tests for forester.visualizationCandidates, the classifier that decides --
// from the tree alone -- which elements are offered as Color, Color-range,
// or Shape visualizations.
//
// The ten trees under docs/data are the executable spec: they are the live
// demos, and five of them are real ViPR / BV-BRC virus phylogenies whose
// patchy, identifier-ridden annotations are exactly what the rules were
// tuned against. If a rule changes, these expectations change with it --
// deliberately, and visibly.

"use strict";

var fs = require('fs');
var pth = require('path');

var forester = require('../forester').forester;
var px = require('./lib/phyloxml').phyloXml;

if (!forester) {
    throw new Error("no forester.js");
}

var _testFailures = 0;

function runTest(label, fn) {
    var ok;
    try {
        ok = fn() === true;
    } catch (e) {
        ok = false;
        console.log(label + ": threw " + (e && e.stack ? e.stack : e));
    }
    if (!ok) {
        _testFailures++;
    }
    console.log(label + (ok ? "pass" : "FAIL"));
}

// Parses a docs/data tree exactly the way archaeopteryx.parsePhyloXML does
// (trim + normalize -- normalize matters: property values in the real files
// are line-wrapped, and without it "North\n America" and "North America"
// would count as different values).
function loadTree(basename) {
    var file = pth.join(__dirname, '..', 'docs', 'data', basename + '.xml');
    return px.parse(fs.readFileSync(file, 'utf8'), {trim: true, normalize: true})[0];
}

// One line per candidate: "id mode" or "id mode+shape", in the classifier's
// own order: best first (categorical ahead of ranges, then by score --
// coverage x balance -- then alphabetically). The first entry is what the
// viewer auto-applies on load.
function summarize(candidates) {
    return candidates.map(function (c) {
        return c.id + ' ' + c.colorMode + (c.shape ? '+shape' : '')
            + (c.switchable ? ' [switch]' : '') + (c.wide ? ' [wide]' : '');
    });
}

function expectExactly(basename, expected) {
    var got = summarize(forester.visualizationCandidates(loadTree(basename)));
    if (got.length === expected.length && got.every(function (g, i) { return g === expected[i]; })) {
        return true;
    }
    console.log('    expected: ' + JSON.stringify(expected));
    console.log('    got     : ' + JSON.stringify(got));
    return false;
}

// A star tree with one external node per entry of `values`; null means the
// node carries no property at all. Returns the (super-rooted) phylogeny.
function starTree(values, ref) {
    ref = ref || 'x:F';
    var names = values.map(function (_, i) { return 'T' + i; });
    var phy = forester.parseNewHampshire('(' + names.join(',') + ')R;');
    var i = 0;
    forester.preOrderTraversalAll(phy, function (n) {
        if (n.children || n._children) {
            return;
        }
        var v = values[i++];
        if (v !== null) {
            n.properties = (Array.isArray(v) ? v : [v]).map(function (one) {
                return {ref: ref, value: one, datatype: 'xsd:string', applies_to: 'node'};
            });
        }
    });
    return phy;
}

function only(phy) {
    var cands = forester.visualizationCandidates(phy);
    return cands.length === 1 ? cands[0] : null;
}

// --------------------------------------------------------------
// The ten demo trees
// --------------------------------------------------------------

// vipr:Genus (307/321, 4 genera) survives 14 missing nodes; vipr:Year
// (219/321 = 68.2%) sits just above the 2/3 coverage line -- the reason
// that line is 2/3 and not 70%. Host (125 distinct), Species (234),
// Strain (228), the sequence names (253) and the scientific names (234)
// are all beyond 20 categories. Collection_Date (151 spellings, "Oct-2010"
// beside "1958") is a date as text and is refused since 2026-10-20.
function testAdenoviridae() {
    // Host: 125 hosts over 273 covered nodes (repeat ratio 0.46) -- wide,
    // offered last, never auto-applied.
    return expectExactly('Adenoviridae', [
        'prop:vipr:Genus category+shape',
        'prop:vipr:Year range',
        'prop:vipr:Host category [wide]',
        // barely-repeating (> 20 values, distinct/covered > 3/5): offered at the
        // very bottom since 2026-09-12 rather than refused
        'seq:name category [wide]',
        'tax:scientific_name category [wide]',
        'prop:vipr:Species category [wide]',
        'prop:vipr:Strain category [wide]'
    ]);
}

// Genus has 10 values here: colour yes, shape no (7 is the shape limit).
function testCaliciviridae100() {
    // Year at 29 distinct values: over the 20-colour line, so a range with
    // no switch to individual colours.
    // Host squeaks past the wide guard at 47/89 = 0.528 -- the reason the
    // repeat line is 0.6 and not 0.5.
    return expectExactly('Caliciviridae_100', [
        'prop:vipr:Genus category',
        'prop:vipr:Year range',
        'prop:vipr:Host category [wide]',
        // barely-repeating (> 20 values, distinct/covered > 3/5): offered at the
        // very bottom since 2026-09-12 rather than refused
        'seq:name category [wide]',
        'tax:scientific_name category [wide]',
        'prop:vipr:Species category [wide]',
        'prop:vipr:Strain category [wide]'
    ]);
}

// Same family at a different sample size must give the SAME menu -- the
// instability of the old distinct<=50 cliff is what this pair guards against.
function testCaliciviridae500() {
    // Scientific Name and Species carry the same 82 values (the file
    // duplicates its taxonomy into a property) -- both honestly admitted.
    return expectExactly('Caliciviridae_500', [
        'prop:vipr:Genus category',
        'prop:vipr:Year range',
        'tax:scientific_name category [wide]',
        'prop:vipr:Species category [wide]',
        'prop:vipr:Host category [wide]',
        // barely-repeating (> 20 values, distinct/covered > 3/5): offered at the
        // very bottom since 2026-09-12 rather than refused
        'seq:name category [wide]',
        'prop:vipr:Strain category [wide]'
    ]);
}

// No properties at all: the taxonomy codes (17 distinct over 31 tips) are
// the tree's one natural colouring. 17 also pins the category limit of 20 --
// at 16 or lower this tree would have no visualization whatsoever.
function testApaf() {
    return expectExactly('apaf', [
        'tax:code category'
    ]);
}

// Taxonomy-rich, property-free. common_name is on 107 of 108 nodes -- under
// the old present-everywhere rule that one node would have killed it.
function testBcl2() {
    return expectExactly('bcl2', [
        'tax:common_name category',
        'tax:scientific_name category',
        'tax:code category'
    ]);
}

// vipr:Mutation is multi-valued (a node can carry several mutations) and is
// therefore not offered at all. Region is 7 distinct AFTER whitespace
// normalization (the raw file wraps values across lines) -- so it just
// fits the 7-shape limit. Year is numeric with two values: a two-point
// ramp, plus shapes, which for two years is genuinely readable.
// The ranking puts the 14 well-spread PANGO lineages first and the two
// heavily skewed 2-value fields (Host, L0) near the bottom -- balance, not
// just presence, decides the order.
function testBranchEvents() {
    return expectExactly('branch_events', [
        'prop:vipr:PANGO_Lineage category',
        'prop:vipr:Region category+shape',
        'prop:vipr:PANGO_Lineage_L1 category',
        'prop:vipr:Country category',
        // Year_Month ("2020_03", 8 values): a date at month resolution, as
        // text, refused since 2026-10-20 (his "Year_Month should go too!!")
        'prop:vipr:Host category+shape',
        'prop:vipr:PANGO_Lineage_L0 category+shape',
        // numeric: tier 1, so after every clean categorical however it scores
        'prop:vipr:Year category+shape [switch]'
    ]);
}

// Seven of this tree's ten property fields are single-valued across all 42
// nodes (Country and Region among them: every strain is North American) --
// each would paint the whole tree one colour. The distinct >= 2 rule drops
// every one of them.
function testConfidences() {
    return expectExactly('confidences', [
        'prop:ird:FluSeason category+shape',
        'prop:ird:GlobalH1Clade category+shape',
        'prop:ird:Year category+shape [switch]'   // numeric: tier 1, last of the three
    ]);
}

// 354 strains, five fields: subtype (5 values) is the only candidate.
// species is single-valued, genome_id is 354 unique "numbers", genome_name
// and strain are 346 distinct -- identifiers, all correctly refused.
function testFluH5() {
    return expectExactly('flu_h5', [
        'prop:BVBRC:subtype category+shape',
        // barely-repeating (> 20 values, distinct/covered > 3/5): offered at the
        // very bottom since 2026-09-12 rather than refused
        'prop:BVBRC:genome_name category [wide]',
        'prop:BVBRC:strain category [wide]'
    ]);
}

// The showcase: 13 BV-BRC fields, five candidates. host_group and
// host_common_name are on 149/201 nodes (74%) -- the fields the 2/3
// coverage line exists to keep. product (201 x one value), four identifier
// fields (201 unique each), state_province (9% coverage) and strain/
// genome_name (near-unique) are all refused.
function testHerpesDnapol() {
    // geographic_group first: 90% coverage over six well-spread continents.
    // host_group is LAST of the categoricals -- 92% of its nodes say
    // "Nonhuman Mammal", and the balance term knows it.
    // collection_year has 48 distinct values: a range with no switch.
    return expectExactly('herpes_dnapol', [
        'prop:BVBRC:geographic_group category+shape',
        'prop:BVBRC:isolation_country category',
        'prop:BVBRC:host_common_name category',
        'prop:BVBRC:host_group category+shape',
        'prop:BVBRC:collection_year range',
        // 9% coverage: offered since 2026-09-11, ranked last as sparse rather
        // than refused outright
        'prop:BVBRC:state_province category',
        // barely-repeating (> 20 values, distinct/covered > 3/5): offered at the
        // very bottom since 2026-09-12 rather than refused
        'prop:BVBRC:genome_name category [wide]',
        'prop:BVBRC:strain category [wide]'
    ]);
}

// Six tips. FluSeason is on 2 of 6 (below 2/3), so it is SPARSE -- offered,
// ranked last, and never the tree's opening colour. Year has 5 distinct values
// over 6 covered nodes; there is no uniqueness refusal for numbers any more,
// so it is simply a numeric candidate in tier 1.
function testInfluenza() {
    // HA and NA are subtype CODES that happen to be digits: two distinct
    // numbers get two colours, not a two-point gradient. Country still edges
    // Year for the auto-choice on the alphabetical tiebreak at equal score.
    return expectExactly('influenza', [
        'prop:ird:Country category+shape',
        'prop:ird:Host category+shape',
        'prop:ird:Subtype category+shape',
        'prop:ird:Region category+shape',
        'prop:ird:H5Clade category+shape',
        // the three numerics are tier 1: after every categorical, in score order
        'prop:ird:Year category+shape [switch]',
        'prop:ird:NA category+shape [switch]',
        'prop:ird:HA category+shape [switch]',
        // 2 of 6 tips: sparse, so it sorts below everything above it
        'prop:ird:FluSeason category+shape'
    ]);
}

// The refusals that matter most, named explicitly so the intent survives
// even if the exact-list tests above are ever loosened.
function testRefusals() {
    var herpes = summarize(forester.visualizationCandidates(loadTree('herpes_dnapol'))).join('\n');
    var flu = summarize(forester.visualizationCandidates(loadTree('flu_h5'))).join('\n');
    var refused = [
        [herpes, 'prop:BVBRC:product'],          // one value on every node
        [herpes, 'prop:BVBRC:genome_id'],        // numeric identifier
        [herpes, 'prop:BVBRC:patric_id'],        // identifier
        [herpes, 'prop:BVBRC:accession'],        // identifier
        [flu, 'prop:BVBRC:species'],             // one value on every node
        [flu, 'prop:BVBRC:genome_id'],           // numeric identifier
        // a date as text (2016 beside Jan-2006 and 14-Jun-2013), on every
        // ViPR / BV-BRC family tree: refused since 2026-10-20
        [summarize(forester.visualizationCandidates(loadTree('Adenoviridae'))).join('\n'),
            'prop:vipr:Collection_Date'],
        [summarize(forester.visualizationCandidates(loadTree('Caliciviridae_500'))).join('\n'),
            'prop:vipr:Collection_Date'],
        // a date at month resolution ("2020_03"), as text: refused too
        [summarize(forester.visualizationCandidates(loadTree('branch_events'))).join('\n'),
            'prop:vipr:Year_Month']
    ];
    // genome_name and strain barely repeat (346/354, 183/199). They used to be
    // refused by the wide guard; since 2026-09-12 they are offered at the very
    // bottom, wide and near-unique, so they can never open a tree. Asserted
    // positively rather than dropped, so the case stays under test.
    var fluC = forester.visualizationCandidates(loadTree('flu_h5'));
    var last = fluC[fluC.length - 1];
    if (!last || last.ref !== 'BVBRC:strain' || !last.wide || !last.nearUnique) {
        console.log('    flu strain should be offered, wide, near-unique and LAST; got '
            + (last ? last.ref + ' wide=' + last.wide + ' nearUnique=' + last.nearUnique : 'nothing'));
        return false;
    }
    // state_province used to be in that list at 9% coverage. It is now OFFERED
    // and flagged sparse -- so it is asserted here rather than dropped, which
    // keeps the case under test instead of quietly losing it.
    var hp = forester.visualizationCandidates(loadTree('herpes_dnapol'));
    var sp = hp.filter(function (c) { return c.ref === 'BVBRC:state_province'; })[0];
    if (!sp || !sp.sparse) {
        console.log('    state_province should be offered AND sparse, got '
            + (sp ? 'sparse=' + sp.sparse : 'not offered'));
        return false;
    }
    // sparse is tier 4; only the near-unique tail (tier 5) may follow it
    var spIdx = hp.map(function (c) { return c.ref; }).indexOf('BVBRC:state_province');
    var tail = hp.slice(spIdx + 1);
    if (tail.length === 0 || !tail.every(function (c) { return c.nearUnique; })) {
        console.log('    only near-unique fields may sort below sparse state_province; got '
            + tail.map(function (c) { return c.ref; }).join(', '));
        return false;
    }

    return refused.every(function (r) {
        if (r[0].indexOf(r[1]) >= 0) {
            console.log('    should have been refused: ' + r[1]);
            return false;
        }
        return true;
    });
}

// Stats on the descriptor must be trustworthy -- the legend will print them.
function testDescriptorStats() {
    var cands = forester.visualizationCandidates(loadTree('herpes_dnapol'));
    var byId = {};
    cands.forEach(function (c) { byId[c.id] = c; });
    var hg = byId['prop:BVBRC:host_group'];
    if (!hg || hg.coverage !== 149 || hg.total !== 201 || hg.values.length !== 4) return false;
    if (hg.numeric !== false || hg.kind !== 'property' || hg.ref !== 'BVBRC:host_group') return false;
    if (hg.label !== 'Host Group') return false;
    // counts must sum to the coverage, and the score must be a sane fraction
    var sum = 0;
    hg.values.forEach(function (v) { sum += hg.counts[v]; });
    if (sum !== hg.coverage) return false;
    if (!(hg.score > 0 && hg.score < 1)) return false;
    var cy = byId['prop:BVBRC:collection_year'];
    if (!cy || cy.numeric !== true || cy.coverage !== 164 || cy.values.length !== 48) return false;
    // numeric values are sorted numerically
    var nums = cy.values.map(Number);
    for (var i = 1; i < nums.length; ++i) {
        if (nums[i - 1] >= nums[i]) return false;
    }
    return true;
}

// --------------------------------------------------------------
// Rule boundaries, on synthetic trees
// --------------------------------------------------------------

// style: is the desktop's reserved rendering namespace, never data.
function testStyleNamespaceExcluded() {
    var phy = starTree(['#ff0000', '#00ff00', '#ff0000'], 'style:font_color');
    return forester.visualizationCandidates(phy).length === 0;
}

// A ref carried twice by one node is not a candidate, even with a value
// balance that would otherwise be ideal.
function testMultiValuedExcluded() {
    var phy = starTree([['a', 'b'], 'a', 'b'], 'x:F');
    return forester.visualizationCandidates(phy).length === 0;
}

// distinct = 1 paints the whole tree alike; distinct = 2 is the minimum.
function testDistinctLowerBound() {
    if (forester.visualizationCandidates(starTree(['a', 'a', 'a'])).length !== 0) return false;
    var c = only(starTree(['a', 'a', 'b']));
    return c !== null && c.colorMode === 'category' && c.shape === true;
}

// All-unique categorical values are identifiers.
function testAllUniqueExcluded() {
    return forester.visualizationCandidates(starTree(['a', 'b', 'c'])).length === 0;
}

// Coverage: 4 of 6 is exactly 2/3 and passes; 3 of 6 does not.
// 2/3 coverage is no longer a REFUSAL -- it is the line between an ordinary
// candidate and a sparse one, which is offered but sorts last and so never
// opens a tree that has anything better. Changed 2026-09-11 to match the
// desktop, which has ranked rather than refused since 0.11.133; the hard
// refusal had been dropping Country and Region from the flagship BV-BRC tree,
// both at 61%.
function testCoverageBoundary() {
    var atTwoThirds = starTree(['a', 'a', 'b', 'b', null, null]);
    var below = starTree(['a', 'a', 'b', null, null, null]);

    var at = only(atTwoThirds);
    if (at === null || at.sparse) {
        return false;   // 4/6 is exactly the bar: a candidate, and NOT sparse
    }
    var under = forester.visualizationCandidates(below);
    if (under.length !== 1) {
        return false;   // 3/6 is still offered ...
    }
    return under[0].sparse === true;   // ... but flagged sparse
}

// 20 categories colour cleanly; 21 is wide. (22 tips, one duplicated value
// keeps distinct below the node count.)
function testCategoryLimit() {
    function catTree(distinct) {
        var vals = [];
        for (var i = 0; i < distinct; ++i) vals.push('v' + i);
        vals.push('v0');
        vals.push('v0');
        return starTree(vals);
    }
    var atLimit = only(catTree(20));
    if (atLimit === null || atLimit.colorMode !== 'category' || atLimit.wide) return false;
    // 21 distinct over 23 tips barely repeats (21/23 > 3/5): no longer refused,
    // it is offered wide and at the very bottom
    var over = only(catTree(21));
    return over !== null && over.wide === true && over.nearUnique === true;
}

// 7 distinct values get shapes, 8 do not (d3 v7 has 7 distinct fill symbols).
function testShapeLimit() {
    function catTree(distinct) {
        var vals = [];
        for (var i = 0; i < distinct; ++i) vals.push('v' + i);
        vals.push('v0');
        return starTree(vals);
    }
    var seven = only(catTree(7));
    var eight = only(catTree(8));
    return seven !== null && seven.shape === true
        && eight !== null && eight.shape === false;
}

// Numeric values come back sorted numerically, not lexicographically --
// whatever mode they default to.
function testNumericValuesSortNumerically() {
    var c = only(starTree(['2', '10', '2', '10', '5', '5']));
    return c !== null && c.numeric === true && c.colorMode === 'category'
        && c.switchable === true && c.shape === true
        && c.values.join(',') === '2,5,10';
}

// The three numeric bands: up to 10 distinct numbers default to colours
// (switchable), 11-20 default to a range (switchable), above 20 a range
// with no switch. Each tree repeats one value so the identifier guard and
// the distinct<total rule stay out of the way.
function testNumericBands() {
    function numTree(distinct) {
        var vals = [];
        for (var i = 1; i <= distinct; ++i) vals.push(String(i));
        vals.push('1');
        vals.push('1');
        vals.push('1');   // ratio distinct/(distinct+3) stays under 0.9 for 21
        return starTree(vals);
    }
    var ten = only(numTree(10));
    if (!ten || ten.colorMode !== 'category' || ten.switchable !== true) return false;
    var eleven = only(numTree(11));
    if (!eleven || eleven.colorMode !== 'range' || eleven.switchable !== true) return false;
    var twenty = only(numTree(20));
    if (!twenty || twenty.colorMode !== 'range' || twenty.switchable !== true) return false;
    var twentyone = only(numTree(21));
    if (!twentyone || twentyone.colorMode !== 'range' || twentyone.switchable !== false) return false;
    // string categories are never switchable
    var cat = only(starTree(['a', 'a', 'b']));
    return cat !== null && cat.switchable === false;
}

// The wide band: 21+ distinct categorical values are wide when they repeat
// (distinct/covered <= 0.6) and wide AND near-unique when they barely do --
// offered either way, never leading, the near-unique ones at the very bottom.
function testWideBand() {
    function wideTree(distinct, covered) {
        var vals = [];
        for (var i = 0; i < covered; ++i) vals.push('v' + (i % distinct));
        return starTree(vals);
    }
    var atLimit = only(wideTree(21, 35));         // 21/35 = 0.6 exactly
    if (!atLimit || atLimit.wide !== true || atLimit.colorMode !== 'category') return false;
    if (atLimit.switchable !== false || atLimit.shape !== false) return false;
    var barely = only(wideTree(21, 34));   // 0.617: barely repeats -> offered, wide, at the bottom
    if (!barely || barely.wide !== true || barely.nearUnique !== true) return false;
    if (atLimit.nearUnique) return false;   // 0.6 exactly is the ordinary wide band
    // tier: a low-scoring clean categorical still outranks a high-scoring wide
    var phy = wideTree(25, 60);
    var i = 0;
    forester.preOrderTraversalAll(phy, function (n) {
        if (n.children || n._children) return;
        n.properties.push({ref: 'x:Clean', value: (i++ < 55) ? 'a' : 'b', datatype: 'xsd:string', applies_to: 'node'});
    });
    var cands = forester.visualizationCandidates(phy);
    return cands.length === 2 && cands[0].ref === 'x:Clean' && cands[1].wide === true
        && cands[1].score > cands[0].score;
}

// The identifier guard: 9 distinct numbers on 10 nodes (ratio 0.9) is still
// a measurement; 10 on 10 is an id column.
// Numbers are never refused for being unique. The 0.9 guard this replaces
// could not tell a numeric identifier from a MEASUREMENT -- a read count, a
// viral load, a year is one value per sample by nature -- and on the desktop
// gallery it refused exactly those on nine trees. Identifiers are caught by
// NAME now (genome_id, patric_id, accession). Two things to pin: the
// all-distinct numeric is OFFERED, and being tier 1 it never opens a tree
// over a real category, however well it scores.
function testNumericNeverRefusedForUniqueness() {
    var ten = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'];
    var c = only(starTree(ten));
    if (c === null) {
        console.log('    10 distinct numbers over 10 tips were refused');
        return false;
    }
    if (!c.numeric) {
        console.log('    offered, but not as numeric');
        return false;
    }

    // a two-value category beside a perfectly spread measurement: the
    // measurement scores 1.0, the category less, and the category must still
    // lead -- tiering by colour MODE put small numerics in tier 0 and let
    // Viral Load open a tree instead of Segment
    var phy = starTree(ten);
    var i = 0;
    forester.preOrderTraversalAll(phy, function (n) {
        if (n.properties) {
            n.properties.push({ref: 'x:Cat', datatype: 'xsd:string', applies_to: 'node',
                               value: (i++ < 7) ? 'A' : 'B'});   // 7/3 split: scores ~0.88
        }
    });
    var cands = forester.visualizationCandidates(phy);
    if (cands.length !== 2) {
        console.log('    expected 2 candidates, got ' + cands.length);
        return false;
    }
    if (cands[0].ref !== 'x:Cat') {
        console.log('    the measurement led the category: ' + cands.map(function (x) {
            return x.ref + '(' + x.score.toFixed(2) + ')';
        }).join(', '));
        return false;
    }
    return cands[1].numeric === true;
}

// applies_to other than 'node' is not node data.
function testAppliesToFiltered() {
    var phy = starTree(['a', 'a', 'b']);
    forester.preOrderTraversalAll(phy, function (n) {
        if (n.properties) {
            n.properties.forEach(function (p) { p.applies_to = 'parent_branch'; });
        }
    });
    return forester.visualizationCandidates(phy).length === 0;
}

// Taxonomy and sequence sub-elements are candidates in their own right.
function testTaxonomyAndSequenceSlots() {
    var phy = starTree([null, null, null, null]);
    var i = 0;
    forester.preOrderTraversalAll(phy, function (n) {
        if (n.children || n._children) return;
        n.taxonomies = [{code: (i < 2) ? 'HUMAN' : 'MOUSE'}];
        n.sequences = [{gene_name: (i % 2 === 0) ? 'APAF1' : 'BCL2'}];
        i++;
    });
    var got = summarize(forester.visualizationCandidates(phy));
    return got.length === 2
        && got[0] === 'seq:gene_name category+shape'
        && got[1] === 'tax:code category+shape';
}

// Two namespaces with the same suffix cannot share a menu label: both fall
// back to their full ref.
function testLabelCollision() {
    var phy = starTree(['a', 'a', 'b', 'b'], 'vipr:Host');
    forester.preOrderTraversalAll(phy, function (n) {
        if (n.properties) {
            n.properties.push({ref: 'BVBRC:Host', value: n.properties[0].value === 'a' ? 'x' : 'y', datatype: 'xsd:string', applies_to: 'node'});
        }
    });
    var labels = forester.visualizationCandidates(phy).map(function (c) { return c.label; });
    return labels.length === 2
        && labels.indexOf('BVBRC:Host') >= 0
        && labels.indexOf('vipr:Host') >= 0;
}

// Categorical candidates outrank numeric ranges even when the range scores
// higher: on the 97-strain Caliciviridae tree Year's score beats Genus's,
// and Genus still comes first.
function testCategoricalTierFirst() {
    var cands = forester.visualizationCandidates(loadTree('Caliciviridae_100'));
    if (cands.length < 3) return false;    // Genus, Year, wide Host, then the near-unique tail
    var genus = cands[0], year = cands[1];
    return genus.id === 'prop:vipr:Genus' && year.id === 'prop:vipr:Year'
        && year.score > genus.score;
}

// Balance, not just coverage: full coverage with a 90/10 split ranks below
// full coverage with an even split.
function testBalanceRanksEvenFirst() {
    var skewed = [];
    for (var i = 0; i < 9; ++i) skewed.push('a');
    skewed.push('b');
    var phyS = starTree(skewed, 'x:Skewed');
    var even = ['a', 'a', 'a', 'a', 'a', 'b', 'b', 'b', 'b', 'b'];
    // merge the two fields onto ONE tree
    var i2 = 0;
    forester.preOrderTraversalAll(phyS, function (n) {
        if (n.children || n._children) return;
        n.properties.push({ref: 'x:Even', value: even[i2++], datatype: 'xsd:string', applies_to: 'node'});
    });
    var cands = forester.visualizationCandidates(phyS);
    return cands.length === 2
        && cands[0].ref === 'x:Even'
        && cands[1].ref === 'x:Skewed'
        && cands[0].score > cands[1].score;
}

// --------------------------------------------------------------
// The readable-name inference (forester.nodeLabelProperty)
// --------------------------------------------------------------

// Exactly the two BV-BRC trees whose tips are PATRIC / genome identifiers
// get their genome_name property as the display label; every other demo
// tree keeps its own names.
function testLabelPropertyFixtures() {
    var expected = {
        Adenoviridae: null, Caliciviridae_100: null, Caliciviridae_500: null,
        apaf: null, bcl2: null, branch_events: null, confidences: null,
        flu_h5: 'BVBRC:genome_name', herpes_dnapol: 'BVBRC:genome_name',
        influenza: null
    };
    return Object.keys(expected).every(function (k) {
        var got = forester.nodeLabelProperty(loadTree(k));
        if (got !== expected[k]) {
            console.log('    ' + k + ': expected ' + expected[k] + ', got ' + got);
            return false;
        }
        return true;
    });
}

// Readable node names are never overridden, however good the name property.
function testLabelReadableNamesStand() {
    var phy = starTree(['x', 'x', 'y'], 'x:genome_name');
    var i = 0;
    forester.preOrderTraversalAll(phy, function (n) {
        if (n.children || n._children) return;
        n.name = 'Homo sapiens strain ' + (i++);   // wordy names
        n.properties = [{ref: 'x:genome_name', value: 'Readable name ' + i, datatype: 'xsd:string', applies_to: 'node'}];
    });
    return forester.nodeLabelProperty(phy) === null;
}

// A name-suffixed field of terse codes (strain-like) does not qualify: the
// values must be mostly wordy.
function testLabelWordyGate() {
    var phy = starTree(['KOS1', 'C27', 'F123'], 'x:genome_name');
    forester.preOrderTraversalAll(phy, function (n) {
        if (n.children || n._children) return;
        n.name = 'PATRIC.' + Math.abs(n.name ? n.name.length : 1) + '.123';
    });
    return forester.nodeLabelProperty(phy) === null;
}

// Only fields that say they are names qualify -- a wordy Host field must not
// become the tip label.
function testLabelSuffixGate() {
    var phy = starTree(['Sea Mammal one', 'Sea Mammal two', 'Lab strain three'], 'x:Host');
    var i = 0;
    forester.preOrderTraversalAll(phy, function (n) {
        if (n.children || n._children) return;
        n.name = 'ID.' + (i++) + '.456';
    });
    return forester.nodeLabelProperty(phy) === null;
}

// Menu labels are prettified from the property refs: underscores to
// spaces, camelCase split, lowercase words capitalized -- and words that
// already carry capitals (PANGO, HA, H5N1) left exactly as written.
function testPrettyLabels() {
    function labels(tree) {
        var out = {};
        forester.visualizationCandidates(loadTree(tree)).forEach(function (c) { out[c.id] = c.label; });
        return out;
    }
    var h = labels('herpes_dnapol');
    if (h['prop:BVBRC:geographic_group'] !== 'Geographic Group') return false;
    if (h['prop:BVBRC:collection_year'] !== 'Collection Year') return false;
    var b = labels('branch_events');
    if (b['prop:vipr:PANGO_Lineage_L0'] !== 'PANGO Lineage L0') return false;
    if (b['prop:vipr:PANGO_Lineage_L1'] !== 'PANGO Lineage L1') return false;
    // Year_Month is no candidate since 2026-10-20 (a date as text), but its
    // menu name is what the date rule reads, so the prettifier still owes it
    if (forester.propertyDisplayName('vipr:Year_Month') !== 'Year Month') return false;
    var c = labels('confidences');
    if (c['prop:ird:FluSeason'] !== 'Flu Season') return false;
    if (c['prop:ird:GlobalH1Clade'] !== 'Global H1 Clade') return false;
    var i = labels('influenza');
    if (i['prop:ird:H5Clade'] !== 'H5 Clade') return false;
    if (i['prop:ird:HA'] !== 'HA') return false;
    return true;
}

// --------------------------------------------------------------
// Display normalization (spelling fold, qualifier cut, dictionary)
// --------------------------------------------------------------

// The motivating case: Caliciviridae-97's Host drops from 47 raw spellings
// to 35 display groups, with the domestic-animal dictionary collecting the
// scattered cows (cow / bovine / calf / cattle / Bos taurus (cattle)) into
// one row, and every node's folded value landing inside the group list.
function testNormalizationFixture() {
    var phy = loadTree('Caliciviridae_100');
    var host = null;
    forester.visualizationCandidates(phy).forEach(function (c) {
        if (c.id === 'prop:vipr:Host') host = c;
    });
    if (!host || host.values.length !== 35) return false;
    if (host.counts['Human'] !== 22) return false;
    if (host.counts['Cow'] !== 13) return false;
    if (host.counts['Pig'] !== 8) return false;
    if (host.counts['Chicken'] !== 4) return false;
    var alien = 0;
    forester.preOrderTraversalAll(phy, function (n) {
        if (n.children || n._children) return;
        var v = forester.visualizationNodeValue(n, host);
        if (v !== null && host.values.indexOf(v) < 0) alien++;
    });
    return alien === 0;
}

// Dictionary folds are WHOLE-VALUE only (after trying a trailing
// parenthetical stripped): a ferret badger is not a ferret, and a
// 42-day-old pig keeps its own row.
function testDictionaryRules() {
    var phy = starTree(['bovine', 'calf', 'cattle', 'Bos taurus (cattle)', 'cow',
        'ferret badger', 'ferret badger', '42-day-old pig', '42-day-old pig',
        'human', 'Homo sapiens', 'ferret badger'], 'x:Host');
    var c = only(phy);
    if (!c) return false;
    if (c.counts['Cow'] !== 5) return false;
    if (c.counts['Human'] !== 2) return false;
    if (c.counts['Ferret badger'] !== 3) return false;      // capitalized, unfolded
    if (c.counts['42-day-old pig'] !== 2) return false;
    if ('Ferret' in c.counts || 'Pig' in c.counts) return false;
    return c.values.length === 4;
}

// The host qualifier cut (';'), with the dangling-parenthesis fix; and the
// cut applies ONLY to refs literally named host / country -- host_group
// keeps its semicolons.
function testQualifierCut() {
    var phy = starTree([
        'Homo sapiens; sex: M; age: 4 months', 'human',
        'Saimiri boliviensis (squirrel monkey; voucher: SBB04)',
        'Saimiri boliviensis (squirrel monkey; voucher: SBB09)'
    ], 'vipr:Host');
    var c = only(phy);
    if (!c || c.counts['Human'] !== 2) return false;
    if (c.counts['Saimiri boliviensis'] !== 2) return false;
    var phy2 = starTree(['USA:CA', 'USA:IL', 'Mexico'], 'vipr:Country');
    var c2 = only(phy2);
    if (!c2 || c2.counts['USA'] !== 2 || c2.counts['Mexico'] !== 1) return false;
    var phy3 = starTree(['A; B', 'A; B', 'C; D'], 'x:host_group');
    var c3 = only(phy3);
    return c3 !== null && c3.counts['A; B'] === 2 && c3.counts['C; D'] === 1;
}

// Non-dictionary groups display their most frequent spelling, capitalized;
// taxonomy / sequence elements stay verbatim -- 'human' as a taxonomy
// common name is curated text and is NOT folded.
function testRepresentativeAndSlots() {
    var phy = starTree(['north field', 'North Field', 'north field', 'south field'], 'x:Site');
    var c = only(phy);
    if (!c || c.values.length !== 2 || c.counts['North field'] !== 3) return false;
    if (c.counts['South field'] !== 1) return false;
    var phy2 = starTree([null, null, null]);
    var i = 0;
    forester.preOrderTraversalAll(phy2, function (n) {
        if (n.children || n._children) return;
        n.taxonomies = [{common_name: (i++ < 2) ? 'human' : 'mouse'}];
    });
    var c2 = only(phy2);
    return c2 !== null && c2.counts['human'] === 2 && c2.counts['mouse'] === 1
        && !('Human' in c2.counts);
}

// --------------------------------------------------------------
// The style: reader (forester.nodeVisualStyle)
// --------------------------------------------------------------

// Every Adenoviridae tip carries a style:font_color from ViPR; reading them
// back must find exactly the externals, each with a colour value.
function testNodeStyleFixture() {
    var phy = loadTree('Adenoviridae');
    var styled = 0, bad = 0;
    forester.preOrderTraversalAll(phy, function (n) {
        if (n.children || n._children) return;
        var s = forester.nodeVisualStyle(n);
        if (s) {
            styled++;
            if (!s.fontColor || s.fontColor.charAt(0) !== '#') bad++;
        }
    });
    return styled === 321 && bad === 0;
}

// The five honoured refs parse (rectangle becomes our square, size clamps),
// everything else in and out of the namespace is ignored.
function testNodeStyleParsing() {
    var n = {properties: [
        {ref: 'style:font_color', value: '#ce1616', applies_to: 'node'},
        {ref: 'style:node_color', value: '#1660ce', applies_to: 'node'},
        {ref: 'style:node_shape', value: 'rectangle', applies_to: 'node'},
        {ref: 'style:font_size', value: '200', applies_to: 'node'},
        {ref: 'style:font_style', value: 'bold_italic', applies_to: 'node'},
        {ref: 'style:node_transparency', value: '0.5', applies_to: 'node'},
        {ref: 'vipr:Host', value: 'Human', applies_to: 'node'}
    ]};
    var s = forester.nodeVisualStyle(n);
    if (!s) return false;
    if (s.fontColor !== '#ce1616' || s.nodeColor !== '#1660ce') return false;
    if (s.shape !== 'square') return false;
    if (s.fontSize !== 48) return false;               // clamped
    if (s.fontStyle !== 'bold_italic') return false;
    if ('node_transparency' in s || 'nodeTransparency' in s) return false;
    // wrong applies_to, and no style at all, both answer null
    if (forester.nodeVisualStyle({properties: [{ref: 'style:font_color', value: '#fff', applies_to: 'parent_branch'}]}) !== null) return false;
    if (forester.nodeVisualStyle({properties: [{ref: 'x:y', value: 'z', applies_to: 'node'}]}) !== null) return false;
    return true;
}

// --------------------------------------------------------------
// The shared-prefix detector (forester.commonNamePrefix)
// --------------------------------------------------------------

// Every flu genome name starts "Influenza A virus" (four of them say
// "Virus" -- the comparison is case-insensitive); the herpes names share
// nothing. The prefix ends at a clean word boundary even though some names
// continue with "(" and others with " ".
function testPrefixFixtures() {
    var flu = loadTree('flu_h5');
    var herpes = loadTree('herpes_dnapol');
    // The trailing space arrived with the majority-prefix rule (64ac6f3): at a
    // strict LCP one tip diverges immediately after "virus" and holds the
    // prefix back, and at 0.95 that tip no longer gets a veto. Nothing changes
    // on screen -- the shortener strips leading separators after cutting the
    // prefix -- but the returned string is one character longer.
    return forester.commonNamePrefix(flu, 'BVBRC:genome_name') === 'Influenza A virus '
        && forester.commonNamePrefix(herpes, 'BVBRC:genome_name') === ''
        && forester.commonNamePrefix(loadTree('bcl2'), null) === '';
}

// A prefix that would split a word is cut back to the last separator -- and
// if what is left is too short to matter, there is no prefix at all.
function testPrefixWordBoundary() {
    function namedTree(names) {
        var phy = starTree(names.map(function () { return null; }));
        var i = 0;
        forester.preOrderTraversalAll(phy, function (n) {
            if (n.children || n._children) return;
            n.name = names[i++];
        });
        return phy;
    }
    // "ABC_ho" splits house/horse; trimming leaves "ABC_" (4 chars): too short
    if (forester.commonNamePrefix(namedTree(['ABC_house', 'ABC_horse', 'ABC_hound']), null) !== '') return false;
    // clean boundary at a space survives
    if (forester.commonNamePrefix(namedTree(['Sample no 12', 'Sample no 47', 'Sample no 99']), null) !== 'Sample no ') return false;
    // case-insensitive, reported in first-seen casing
    if (forester.commonNamePrefix(namedTree(['Virus alpha X1', 'virus alpha Y2', 'Virus alpha Z3']), null) !== 'Virus alpha ') return false;
    // a single name is no evidence of anything shared
    if (forester.commonNamePrefix(namedTree(['Only one tip here']), null) !== '') return false;
    return true;
}

// The value accessor must agree with the classifier: every value the
// classifier counted must be readable back off its node, and a node
// without one answers null.
function testNodeValueAgreesWithClassifier() {
    var phy = loadTree('herpes_dnapol');
    var cands = forester.visualizationCandidates(phy);
    var hg = null;
    cands.forEach(function (c) { if (c.id === 'prop:BVBRC:host_group') hg = c; });
    if (!hg) return false;
    var seen = 0, missing = 0, alien = 0;
    forester.preOrderTraversalAll(phy, function (n) {
        if (n.children || n._children) return;
        var v = forester.visualizationNodeValue(n, hg);
        if (v === null) { missing++; return; }
        seen++;
        if (hg.values.indexOf(v) < 0) alien++;
    });
    return seen === hg.coverage && missing === hg.total - hg.coverage && alien === 0;
}

// ... and for the taxonomy / sequence slots too.
function testNodeValueElementSlots() {
    var phy = loadTree('bcl2');
    var cands = forester.visualizationCandidates(phy);
    var code = null;
    cands.forEach(function (c) { if (c.id === 'tax:code') code = c; });
    if (!code) return false;
    var ok = true, seen = 0;
    forester.preOrderTraversalAll(phy, function (n) {
        if (n.children || n._children) return;
        var v = forester.visualizationNodeValue(n, code);
        if (v !== null) {
            seen++;
            if (code.values.indexOf(v) < 0) ok = false;
        }
    });
    return ok && seen === code.coverage;
}

// The classifier accepts the phylogeny wrapper (super-root) or the real
// root alike, and answers identically.
function testWrapperTolerated() {
    var phy = starTree(['a', 'a', 'b']);
    var real = forester.getTreeRoot(phy);
    var again = {name: 'wrapper of a wrapper', children: [phy]};
    var a = summarize(forester.visualizationCandidates(phy)).join(';');
    var b = summarize(forester.visualizationCandidates(real)).join(';');
    var c = summarize(forester.visualizationCandidates(again)).join(';');
    return a.length > 0 && a === b && b === c;
}

// --------------------------------------------------------------

// --------------------------------------------------------------
// 2026-09-12 audit: the numeric grammar, numeric key folding, what opens a
// tree, and the two rules for a changing tree -- a VIEW (subtree) never
// re-decides candidacy, it re-summarizes; an EDIT re-derives candidacy but
// keeps what the user had chosen while it still has a value.
// --------------------------------------------------------------

// rows: one object per tip, {ref: value | null}; a rooted tree with one tip each
function propTree(rows) {
    return {children: [{children: rows.map(function (r, i) {
        var props = [];
        Object.keys(r).forEach(function (ref) {
            if (r[ref] === null || r[ref] === undefined) { return; }
            props.push({ref: ref, value: r[ref], applies_to: 'node', datatype: 'xsd:string'});
        });
        return {name: 't' + i, properties: props};
    })}]};
}

function byRef(cands, ref) {
    return cands.filter(function (c) { return c.ref === ref; })[0] || null;
}

// "numeric" is a pinned decimal grammar, not the host language's Number():
// hex, binary, Infinity and NaN are words here, every decimal spelling is a
// number, and a locale comma is not.
function testNumericGrammar() {
    function cls(values) {
        var rows = values.map(function (v) { return {'x:F': v}; });
        var c = byRef(forester.visualizationCandidates(propTree(rows.concat(rows))), 'x:F');
        return c ? (c.numeric ? 'numeric' : 'category') : 'refused';
    }
    var cases = [
        [['0x1A', '1', '2'], 'category'], [['0b101', '1', '2'], 'category'],
        [['Infinity', '1', '2'], 'category'], [['NaN', '1', '2'], 'category'],
        [['1,5', '1', '2'], 'category'], [['1_000', '1', '2'], 'category'],
        [['+5', '.5', '5.', '1e3', '-2E-1', '7'], 'numeric'], [['2009', '2010', '2011'], 'numeric']
    ];
    for (var i = 0; i < cases.length; ++i) {
        var got = cls(cases[i][0]);
        if (got !== cases[i][1]) {
            console.log('    ' + JSON.stringify(cases[i][0]) + ': ' + got + ', want ' + cases[i][1]);
            return false;
        }
    }
    return true;
}

// Spellings of one number are one value: "1", "1.0" and "1.00" fold, the
// shortest spelling represents them, and a node carrying "1.0" reads as "1"
// so it gets the same colour and legend row. The summary agrees.
function testNumericKeyFolding() {
    var rows = ['1', '1.0', '1.00', '2', '+2', '3', '3'].map(function (v) { return {'x:F': v}; });
    var phy = propTree(rows);
    var c = byRef(forester.visualizationCandidates(phy), 'x:F');
    if (!c || !c.numeric) { console.log('    not numeric'); return false; }
    if (c.values.join(',') !== '1,2,3') { console.log('    values ' + c.values.join(',')); return false; }
    if (c.counts['1'] !== 3 || c.counts['2'] !== 2 || c.counts['3'] !== 2) { console.log('    counts ' + JSON.stringify(c.counts)); return false; }
    var read = forester.getAllExternalNodes(phy).map(function (n) { return forester.visualizationNodeValue(n, c); }).sort().join(',');
    if (read !== '1,1,1,2,2,3,3') { console.log('    node values ' + read); return false; }
    var s = forester.visualizationSummary(c, phy);
    if (s.values.join(',') !== '1,2,3' || s.counts['1'] !== 3 || s.distinct !== 3) { console.log('    summary ' + JSON.stringify(s)); return false; }
    // folding can leave one value, which is then refused like any other
    var one = ['1', '1.0', '+1', '1e0'].map(function (v) { return {'x:F': v}; });
    return byRef(forester.visualizationCandidates(propTree(one)), 'x:F') === null;
}

// The tree opens with the first candidate that is NOT wide: a wide field
// precedes an In-Group in the menu and does not stop it opening the tree.
function testOpeningRule() {
    var rows = [];
    for (var i = 0; i < 36; ++i) { rows.push({'x:Wide': 'w' + (i % 21), 'x:In-Group': (i % 2) ? 'in' : 'out'}); }
    var cands = forester.visualizationCandidates(propTree(rows));
    if (cands.length !== 2 || cands[0].ref !== 'x:Wide' || !cands[0].wide || cands[1].ref !== 'x:In-Group') {
        console.log('    order ' + summarize(cands).join(';'));
        return false;
    }
    var open = forester.openingVisualization(cands);
    if (!open || open.ref !== 'x:In-Group') { console.log('    opens ' + (open && open.ref)); return false; }
    var wideOnly = forester.visualizationCandidates(propTree(rows.map(function (r) { return {'x:Wide': r['x:Wide']}; })));
    return wideOnly.length === 1 && forester.openingVisualization(wideOnly) === null
        && forester.openingVisualization([]) === null;
}

// Two priorities (Christian, 2026-10-27; the desktop has the same rule): a
// property named for a taxonomic rank ABOVE species -- local name, any
// namespace, folded as a rank -- sorts before every other candidate, unless
// the data make it sparse or near-unique; inside each priority the order is
// the old one (tier, score, label). What opens the tree is unchanged.
function testRankPriority() {
    function rows(n, fields) {
        var out = [];
        for (var i = 0; i < n; ++i) {
            var r = {};
            Object.keys(fields).forEach(function (ref) {
                var v = fields[ref](i);
                if (v !== null) { r[ref] = v; }
            });
            out.push(r);
        }
        return out;
    }
    function order(cands) { return cands.map(function (c) { return (c.ref || c.id) + (c.high ? '*' : ''); }).join(' '); }
    var fails = [];
    function expect(name, cands, want, opens) {
        var got = order(cands);
        if (got !== want) { fails.push(name + ': ' + got + ' (want ' + want + ')'); }
        var o = forester.openingVisualization(cands);
        if ((o ? o.ref : '-') !== opens) { fails.push(name + ' opens ' + (o ? o.ref : '-') + ' (want ' + opens + ')'); }
    }
    // a rank beats a higher-scoring field, numeric fields included
    var c1 = forester.visualizationCandidates(propTree(rows(30, {
        'x:Genus': function (i) { return i < 20 ? 'Alphavirus' : (i < 25 ? 'Betavirus' : 'Gammavirus'); },
        'x:Country': function (i) { return 'c' + (i % 10); },
        'x:Year': function (i) { return String(1990 + i); }
    })));
    expect('rank first', c1, 'x:Genus* x:Country x:Year', 'x:Genus');
    if (c1[0].score >= c1[1].score) { fails.push('the fixture does not test a lower score'); }
    // a sparse rank is low (and opens only when nothing better exists)
    expect('sparse rank', forester.visualizationCandidates(propTree(rows(30, {
        'x:Genus': function (i) { return i < 10 ? ((i % 2) ? 'A' : 'B') : null; },
        'x:Country': function (i) { return 'c' + (i % 10); }
    }))), 'x:Country x:Genus', 'x:Country');
    // a wide rank leads the menu and never opens; a near-unique one is low
    expect('wide rank', forester.visualizationCandidates(propTree(rows(35, {
        'x:Genus': function (i) { return 'g' + (i % 21); },
        'x:Host': function (i) { return (i % 2) ? 'Human' : 'Bat'; }
    }))), 'x:Genus* x:Host', 'x:Host');
    expect('near-unique rank', forester.visualizationCandidates(propTree(rows(34, {
        'x:Genus': function (i) { return 'g' + (i % 21); },
        'x:Host': function (i) { return (i % 2) ? 'Human' : 'Bat'; }
    }))), 'x:Host x:Genus', 'x:Host');
    // inside the high group the old order: a 1.0-score Subfamily before a 20/5/5 Genus;
    // a rank-named field of NUMBERS is not high (a rank is names): it stays a tier-1
    // measurement in the low group, after the clean Host
    expect('within high', forester.visualizationCandidates(propTree(rows(30, {
        'x:Genus': function (i) { return i < 20 ? 'Alphavirus' : (i < 25 ? 'Betavirus' : 'Gammavirus'); },
        'x:Subfamily': function (i) { return i < 15 ? 'Alphaherpesvirinae' : 'Betaherpesvirinae'; },
        'ncbi:order': function (i) { return String(1 + (i % 4)); },
        'x:Host': function (i) { return (i % 2) ? 'Human' : 'Bat'; }
    }))), 'x:Subfamily* x:Genus* x:Host ncbi:order', 'x:Subfamily');
    // a column of tax ids under a rank name never opens the tree as a gradient
    expect('numeric rank', forester.visualizationCandidates(propTree(rows(30, {
        'x:Genus': function (i) { return String(694002 + i); },
        'x:Host': function (i) { return (i % 2) ? 'Bat' : 'Human'; }
    }))), 'x:Host x:Genus', 'x:Host');
    // which names are a rank above species: folded, any namespace; species and
    // below, a clade/lineage scheme and a word that merely contains a rank are not
    var high = ['x:Genus', 'x:Sub-Genus', 'x:sub_family', 'x:Superspecies', 'x:Kingdom', 'tol:Domain',
        'BVBRC:family', 'ncbi:order', 'gtdb:phylum', 'repseq:class'];
    // the six botanical names are not prioritized (Nextstrain's division is a state)
    var low = ['x:Species', 'x:Subspecies', 'x:ssp', 'x:Strain', 'x:Serotype', 'x:Variety', 'x:Forma_specialis',
        'x:clade_membership', 'ird:H5Clade', 'vipr:PANGO_Lineage', 'x:host_genus', 'x:Genus_name', 'x:Host',
        'nextstrain:division', 'x:Division', 'x:Superdivision', 'x:Subdivision', 'x:Infradivision', 'x:Section',
        'x:Subsection'];
    high.concat(low).forEach(function (ref) {
        var f = {};
        f[ref] = function (i) { return (i % 2) ? 'A' : 'B'; };
        var c = forester.visualizationCandidates(propTree(rows(30, f)))[0];
        var want = high.indexOf(ref) >= 0;
        if (!c || !!c.high !== want) { fails.push(ref + ': high ' + (c ? c.high : 'refused') + ' (want ' + want + ')'); }
    });
    // an element slot is never high, whatever its values look like
    var phy = propTree(rows(30, {'x:Host': function (i) { return (i % 2) ? 'Human' : 'Bat'; }}));
    var k = 0;
    forester.preOrderTraversalAll(phy, function (n) {
        if (n.children) { return; }
        n.taxonomies = [{scientific_name: (k++ % 3) ? 'Alphavirus' : 'Betavirus'}];
    });
    var cs = forester.visualizationCandidates(phy);
    var slot = byRef(cs, 'tax:scientific_name') || cs.filter(function (c) { return c.id === 'tax:scientific_name'; })[0];
    if (!slot || slot.high) { fails.push('slot: ' + (slot ? 'high' : 'missing')); }
    if (fails.length) { fails.forEach(function (f) { console.log('    ' + f); }); return false; }
    return true;
}

// A VIEW re-summarizes, it never re-classifies. Adenoviridae opens by Genus;
// inside an all-Aviadenovirus clade the classifier refuses Genus (one value)
// -- which is exactly why the viewer must not ask it -- while the summary
// says: one value, on every tip, and it is one of the tree's values, so it
// keeps its colour. A numeric field's band follows the view: Year is a
// gradient on the tree and individual colours inside a clade of few years.
function testViewSummaryNotReclassified() {
    var phy = loadTree('Adenoviridae');
    var cands = forester.visualizationCandidates(phy);
    var genus = byRef(cands, 'vipr:Genus');
    if (!genus || forester.openingVisualization(cands) !== genus) { console.log('    Genus does not open'); return false; }
    var clade = null, cladeTips = 0;
    forester.preOrderTraversalAll(phy, function (n) {
        if (!n.children) { return; }
        var tips = forester.getAllExternalNodes(n);
        if (tips.length < 4) { return; }
        var vals = {};
        tips.forEach(function (t) { vals[String(forester.visualizationNodeValue(t, genus))] = true; });
        var keys = Object.keys(vals);
        if (keys.length === 1 && keys[0] !== 'null' && (!clade || tips.length < cladeTips)) { clade = n; cladeTips = tips.length; }
    });
    if (!clade || cladeTips > 10) { console.log('    no small one-genus clade'); return false; }
    var view = {children: [clade]};   // exactly how the viewer roots a subtree
    if (byRef(forester.visualizationCandidates(view), 'vipr:Genus') !== null) { console.log('    classifier offered Genus inside the clade'); return false; }
    var s = forester.visualizationSummary(genus, view);
    if (s.values.length !== 1 || s.total !== cladeTips || s.coverage !== cladeTips || s.counts[s.values[0]] !== cladeTips) {
        console.log('    summary ' + JSON.stringify(s));
        return false;
    }
    if (genus.values.indexOf(s.values[0]) < 0) { console.log('    value not in the tree domain'); return false; }
    if (s.colorMode !== undefined) { console.log('    a category got a band'); return false; }
    var year = byRef(cands, 'vipr:Year');
    if (!year || !year.numeric || year.colorMode !== 'range') { console.log('    Year on the tree: ' + (year && year.colorMode)); return false; }
    var ys = forester.visualizationSummary(year, view);
    if (!(ys.distinct >= 1 && ys.distinct <= 10 && ys.colorMode === 'category' && ys.switchable === true)) {
        console.log('    Year in the clade: ' + JSON.stringify(ys));
        return false;
    }
    // a field ABSENT from the view: an empty summary, never an error
    var host = byRef(cands, 'vipr:Host');
    var tips = forester.getAllExternalNodes(clade);
    tips.forEach(function (t) { t.properties = t.properties.filter(function (p) { return p.ref !== 'vipr:Host'; }); });
    var hs = forester.visualizationSummary(host, view);
    return hs.values.length === 0 && hs.coverage === 0 && hs.total === cladeTips;
}

// An EDIT re-derives the candidates but keeps a chosen field while it still
// has a value: colour by F, delete every B, and F -- now one value, refused
// by the rules -- stays, appended and flagged, with the tree's summary. A
// chosen field that is still offered is not duplicated; one with no value
// left anywhere is dropped.
function testEditKeepsValuedChoice() {
    var phy = propTree([
        {'x:F': 'A', 'x:G': 'p'}, {'x:F': 'A', 'x:G': 'q'}, {'x:F': 'A', 'x:G': 'p'},
        {'x:F': 'B', 'x:G': 'p'}, {'x:F': 'B', 'x:G': 'q'}, {'x:F': 'B', 'x:G': 'q'}
    ]);
    var f = byRef(forester.visualizationCandidates(phy), 'x:F');
    if (!f) { return false; }
    var root = phy.children[0];
    root.children = root.children.filter(function (n) { return n.properties[0].value !== 'B'; });
    var after = forester.visualizationCandidatesKeeping(phy, [f, null]);
    var kept = byRef(after, 'x:F');
    if (kept !== f || !kept.kept || kept.values.join() !== 'A' || kept.coverage !== 3 || kept.total !== 3 || kept.counts.A !== 3) {
        console.log('    kept: ' + JSON.stringify(kept && {values: kept.values, coverage: kept.coverage, total: kept.total, kept: kept.kept}));
        return false;
    }
    var g = byRef(after, 'x:G');
    if (!g || g.kept || after[after.length - 1] !== f || after.length !== 2) { console.log('    order/offered: ' + summarize(after).join(';')); return false; }
    var again = forester.visualizationCandidatesKeeping(phy, [g]);
    if (again.length !== 1 || again[0].ref !== 'x:G' || again[0].kept) { console.log('    duplicated or flagged'); return false; }
    root.children.forEach(function (n) { n.properties = n.properties.filter(function (p) { return p.ref !== 'x:F'; }); });
    return byRef(forester.visualizationCandidatesKeeping(phy, [f]), 'x:F') === null;
}

// A value that normalizes to nothing ("_", a host that is only its ";"
// qualifier) is NO VALUE everywhere -- decided 2026-09-12 after the desktop
// port found the divergence: the classifier counted such a tip as covered
// while making no group for it, so the legend carried a row with an empty
// label. Now: not covered, no group, no legend row, not "carried twice", and
// a field with nothing but such values is not a candidate at all.
function testFoldToEmptyIsNoValue() {
    function tree(rows) {
        var tips = [];
        for (var i = 0; i < rows.length; ++i) { tips.push('t' + i); }
        var phy = forester.parseNewHampshire('(' + tips.join(',') + ');', true, false);
        var nodes = forester.getAllExternalNodes(phy);
        nodes.sort(function (a, b) { return a.name < b.name ? -1 : 1; });
        nodes.forEach(function (n, i) {
            n.properties = rows[i].map(function (v) {
                return {ref: 'x:F', datatype: 'xsd:string', applies_to: 'node', value: v};
            });
        });
        return phy;
    }
    // red, red, blue, "_", nothing: 3 of 5 covered, two values, no "" anywhere
    var phy = tree([['red'], ['red'], ['blue'], ['_'], []]);
    var f = byRef(forester.visualizationCandidates(phy), 'x:F');
    if (!f || f.coverage !== 3 || f.total !== 5 || f.values.join() !== 'Blue,Red') {
        console.log('    classifier: ' + JSON.stringify(f && {coverage: f.coverage, total: f.total, values: f.values}));
        return false;
    }
    var nodes = forester.getAllExternalNodes(phy);
    nodes.sort(function (a, b) { return a.name < b.name ? -1 : 1; });
    if (forester.visualizationNodeValue(nodes[3], f) !== null || forester.visualizationNodeValue(nodes[4], f) !== null
        || forester.visualizationNodeValue(nodes[0], f) !== 'Red') {
        console.log('    node value: ' + JSON.stringify([nodes[0], nodes[3], nodes[4]].map(function (n) { return forester.visualizationNodeValue(n, f); })));
        return false;
    }
    var s = forester.visualizationSummary(f, phy);
    if (s.values.join() !== 'Blue,Red' || s.coverage !== 3 || s.total !== 5 || s.distinct !== 2 || ('' in s.counts)) {
        console.log('    summary: ' + JSON.stringify(s));
        return false;
    }
    // "_" beside a real value on one tip is not "carried twice"; the real value reads
    var twice = byRef(forester.visualizationCandidates(tree([['_', 'red'], ['red'], ['blue'], ['blue']])), 'x:F');
    if (!twice || twice.coverage !== 4 || twice.counts.Red !== 2) {
        console.log('    beside a value: ' + JSON.stringify(twice && {coverage: twice.coverage, counts: twice.counts}));
        return false;
    }
    // a host that is only its qualifier
    var host = forester.parseNewHampshire('(a,b,c,d);', true, false);
    forester.getAllExternalNodes(host).forEach(function (n, i) {
        n.properties = [{ref: 'x:Host', datatype: 'xsd:string', applies_to: 'node',
                         value: i === 0 ? '; cell culture' : ((i % 2) ? 'Human' : 'Avian')}];
    });
    var h = byRef(forester.visualizationCandidates(host), 'x:Host');
    if (!h || h.coverage !== 3 || h.values.join() !== 'Avian,Human') {
        console.log('    host qualifier only: ' + JSON.stringify(h && {coverage: h.coverage, values: h.values}));
        return false;
    }
    // every value folds to nothing: not a candidate
    return byRef(forester.visualizationCandidates(tree([['_'], ['___'], ['_ _']])), 'x:F') === null;
}

// --------------------------------------------------------------

console.log("\nvisualization candidate classifier\n");

runTest("Adenoviridae               : ", testAdenoviridae);
runTest("Caliciviridae 97           : ", testCaliciviridae100);
runTest("Caliciviridae 186          : ", testCaliciviridae500);
runTest("apaf                       : ", testApaf);
runTest("bcl2                       : ", testBcl2);
runTest("branch events              : ", testBranchEvents);
runTest("confidences                : ", testConfidences);
runTest("influenza H5Nx             : ", testFluH5);
runTest("herpes DNA polymerase      : ", testHerpesDnapol);
runTest("influenza (small)          : ", testInfluenza);
runTest("named refusals             : ", testRefusals);
runTest("descriptor stats           : ", testDescriptorStats);
runTest("style: excluded            : ", testStyleNamespaceExcluded);
runTest("multi-valued excluded      : ", testMultiValuedExcluded);
runTest("distinct lower bound       : ", testDistinctLowerBound);
runTest("all-unique excluded        : ", testAllUniqueExcluded);
runTest("coverage boundary 2/3      : ", testCoverageBoundary);
runTest("category limit 20          : ", testCategoryLimit);
runTest("shape limit 7              : ", testShapeLimit);
runTest("numeric bands              : ", testNumericBands);
runTest("wide band + tier           : ", testWideBand);
runTest("numeric values sort as nums: ", testNumericValuesSortNumerically);
runTest("numeric never refused     : ", testNumericNeverRefusedForUniqueness);
runTest("clade-scoped properties   : ", testCladeScopedPropertiesOffered);
runTest("unique vs barely-repeating: ", testUniqueVersusBarelyRepeating);
runTest("applies_to filtered        : ", testAppliesToFiltered);
runTest("taxonomy / sequence slots  : ", testTaxonomyAndSequenceSlots);
runTest("label collision            : ", testLabelCollision);
runTest("categorical tier first     : ", testCategoricalTierFirst);
runTest("balance ranks even first   : ", testBalanceRanksEvenFirst);
runTest("label property, fixtures   : ", testLabelPropertyFixtures);
runTest("label: readable names stand: ", testLabelReadableNamesStand);
runTest("label: wordy gate          : ", testLabelWordyGate);
runTest("label: suffix gate         : ", testLabelSuffixGate);
runTest("pretty menu labels         : ", testPrettyLabels);
runTest("normalization, fixture     : ", testNormalizationFixture);
runTest("dictionary rules           : ", testDictionaryRules);
runTest("qualifier cut              : ", testQualifierCut);
runTest("representative + slots     : ", testRepresentativeAndSlots);
runTest("style: fixture             : ", testNodeStyleFixture);
runTest("style: parsing             : ", testNodeStyleParsing);
runTest("prefix, fixtures           : ", testPrefixFixtures);
runTest("prefix, word boundary      : ", testPrefixWordBoundary);
runTest("node value vs classifier   : ", testNodeValueAgreesWithClassifier);
runTest("node value, element slots  : ", testNodeValueElementSlots);
runTest("wrapper tolerated          : ", testWrapperTolerated);
runTest("numeric grammar            : ", testNumericGrammar);
runTest("numeric key folding        : ", testNumericKeyFolding);
runTest("opening rule               : ", testOpeningRule);
runTest("rank priority              : ", testRankPriority);
runTest("view: summarize, not reclassify: ", testViewSummaryNotReclassified);
runTest("edit: keep a valued choice : ", testEditKeepsValuedChoice);
runTest("fold-to-empty is no value  : ", testFoldToEmptyIsNoValue);

// --------------------------------------------------------------
// forester.suggestLabelFields: which of the three label checkboxes
// (node name, taxonomy, sequence) start checked for a loaded tree.
// --------------------------------------------------------------

function suggestLeafTree(leaves) {
    return {
        name: 'r',
        children: leaves.map(function (l) {
            var n = {name: l.name || null};
            if (l.tax) {
                n.taxonomies = [{scientific_name: l.tax}];
            }
            if (l.seq) {
                n.sequences = [{name: l.seq}];
            }
            return n;
        })
    };
}

function runSuggest(root) {
    return forester.suggestLabelFields(root, {
        name: function (n) {
            return n.name || null;
        },
        taxonomy: function (n) {
            return (n.taxonomies && n.taxonomies[0]) ? n.taxonomies[0].scientific_name : null;
        },
        sequence: function (n) {
            return (n.sequences && n.sequences[0]) ? n.sequences[0].name : null;
        }
    });
}

function suggestSig(r) {
    return (r.showNodeName ? 'N' : '') + (r.showTaxonomy ? 'T' : '') + (r.showSequence ? 'S' : '');
}

// Runs the suggestion on a docs/data fixture with the same taxonomy /
// sequence subfield cascade the viewer applies (one good identifier each).
function suggestForFixture(basename) {
    var root = forester.getTreeRoot(loadTree(basename));
    var fields = {};
    forester.getAllExternalNodes(root).forEach(function (n) {
        if (n.taxonomies && n.taxonomies[0]) {
            var t = n.taxonomies[0];
            if (t.code) { fields.TC = true; }
            if (t.scientific_name) { fields.TS = true; }
            if (t.common_name) { fields.TN = true; }
        }
        if (n.sequences && n.sequences[0]) {
            var q = n.sequences[0];
            if (q.symbol) { fields.SS = true; }
            if (q.name) { fields.SN = true; }
            if (q.gene_name) { fields.GN = true; }
            if (q.accession && q.accession.value) { fields.SA = true; }
        }
    });
    var showTC = !!fields.TC, showTS = !!fields.TS, showTN = fields.TN && !fields.TS;
    var showSN = !!fields.SN, showGN = fields.GN && !fields.SN;
    var showSS = fields.SS && !fields.SN && !fields.GN;
    var showSA = fields.SA && !fields.SN && !fields.GN && !fields.SS;
    var joinFrag = function (a, b) {
        return (b && String(b).length > 0) ? (a ? a + ' | ' + b : String(b)) : a;
    };
    return forester.suggestLabelFields(root, {
        name: function (n) {
            return n.name || null;
        },
        taxonomy: function (n) {
            if (!n.taxonomies || !n.taxonomies[0]) { return null; }
            var t = n.taxonomies[0];
            var l = '';
            if (showTC) { l = joinFrag(l, t.code); }
            if (showTS) { l = joinFrag(l, t.scientific_name); }
            if (showTN) { l = joinFrag(l, t.common_name); }
            return l || null;
        },
        sequence: function (n) {
            if (!n.sequences || !n.sequences[0]) { return null; }
            var q = n.sequences[0];
            var l = '';
            if (showSS) { l = joinFrag(l, q.symbol); }
            if (showSN) { l = joinFrag(l, q.name); }
            if (showGN) { l = joinFrag(l, q.gene_name); }
            if (showSA && q.accession) { l = joinFrag(l, q.accession.value); }
            return l || null;
        }
    });
}

function testSuggestKeepsAllWhenShortAndDistinct() {
    var r = runSuggest(suggestLeafTree([
        {name: 'n1', tax: 'Alpha', seq: 'q1'},
        {name: 'n2', tax: 'Beta', seq: 'q2'},
        {name: 'n3', tax: 'Gamma', seq: 'q3'}
    ]));
    return suggestSig(r) === 'NTS';
}

function testSuggestContainmentDropsRedundant() {
    // the taxonomy's text sits inside every name (underscore vs space must
    // not matter), so it adds nothing
    var r = runSuggest(suggestLeafTree([
        {name: 'Feline_calicivirus|A1', tax: 'Feline calicivirus'},
        {name: 'Feline_calicivirus|B2', tax: 'Feline calicivirus'},
        {name: 'Feline_calicivirus|C3', tax: 'Feline calicivirus'}
    ]));
    return suggestSig(r) === 'N';
}

function testSuggestMutualContainmentKeepsName() {
    var r = runSuggest(suggestLeafTree([
        {name: 'Alpha x', tax: 'Alpha x'},
        {name: 'Beta y', tax: 'Beta y'}
    ]));
    return suggestSig(r) === 'N';
}

function testSuggestBudgetKeepsMostIdentifying() {
    // identical names, unique long sequences: over the budget the sequence's
    // distinct ratio wins
    var mk = function (i) {
        return {name: 'isolate', seq: 'unique sequence identifier number ' + i + ' padded to be quite long indeed'};
    };
    var r = runSuggest(suggestLeafTree([mk(1), mk(2), mk(3), mk(4)]));
    return suggestSig(r) === 'S';
}

function testSuggestBudgetTieFavorsName() {
    // both unique and the sequence only slightly shorter: the name's
    // priority holds within the tie window
    var mk = function (i) {
        return {
            name: 'name number ' + i + ' is this long avec padding xxxxxxx',
            seq: 'sequence identifier ' + i + ' also long padding xx'
        };
    };
    var r = runSuggest(suggestLeafTree([mk(1), mk(2), mk(3)]));
    return suggestSig(r) === 'N';
}

function testSuggestBudgetEconomyDisplaces() {
    // equally identifying but the sequence is under 60% of the name's
    // length: economy displaces priority
    var mk = function (i) {
        return {
            name: 'an unbearably long node name identifier variant number ' + i + ' with plenty of padding',
            seq: 'seq-' + i
        };
    };
    var r = runSuggest(suggestLeafTree([mk(1), mk(2), mk(3)]));
    return suggestSig(r) === 'S';
}

function testSuggestAbsentFieldStaysOff() {
    var r = runSuggest(suggestLeafTree([
        {name: 'n1', tax: 'Alpha'},
        {name: 'n2', tax: 'Beta'}
    ]));
    return suggestSig(r) === 'NT';
}

function testSuggestContainmentNeedsTwoPairs() {
    // only one leaf carries both fields: too little evidence to call the
    // taxonomy redundant
    var r = runSuggest(suggestLeafTree([
        {name: 'Alpha virus|x1', tax: 'Alpha virus'},
        {name: 'n2'},
        {name: 'n3'}
    ]));
    return suggestSig(r) === 'NT';
}

function testSuggestCalici500() {
    return suggestSig(suggestForFixture('Caliciviridae_500')) === 'N';
}

function testSuggestCalici100() {
    return suggestSig(suggestForFixture('Caliciviridae_100')) === 'N';
}

function testSuggestApaf() {
    return suggestSig(suggestForFixture('apaf')) === 'N';
}

function testSuggestBcl2() {
    return suggestSig(suggestForFixture('bcl2')) === 'NT';
}

function testSuggestInfluenza() {
    return suggestSig(suggestForFixture('influenza')) === 'NS';
}

console.log("\nlabel-field suggestion\n");

runTest("labels: all kept           : ", testSuggestKeepsAllWhenShortAndDistinct);
runTest("labels: containment drop   : ", testSuggestContainmentDropsRedundant);
runTest("labels: mutual keeps name  : ", testSuggestMutualContainmentKeepsName);
runTest("labels: budget identifying : ", testSuggestBudgetKeepsMostIdentifying);
runTest("labels: budget tie -> name : ", testSuggestBudgetTieFavorsName);
runTest("labels: economy displaces  : ", testSuggestBudgetEconomyDisplaces);
runTest("labels: absent stays off   : ", testSuggestAbsentFieldStaysOff);
runTest("labels: one pair no verdict: ", testSuggestContainmentNeedsTwoPairs);
runTest("labels: Caliciviridae 186  : ", testSuggestCalici500);
runTest("labels: Caliciviridae 97   : ", testSuggestCalici100);
runTest("labels: apaf               : ", testSuggestApaf);
runTest("labels: bcl2               : ", testSuggestBcl2);
runTest("labels: influenza          : ", testSuggestInfluenza);

// --------------------------------------------------------------
// forester.equalAngleLayout: the unrooted (equal-angle) layout
// --------------------------------------------------------------

function testEqualAngleWedges() {
    // (a,(b,c)): a (1 tip) gets 1/3 of the circle, (b,c) gets 2/3, split
    // evenly between b and c; every node sits at its wedge's mid-angle.
    var A = {name: 'a'}, B = {name: 'b'}, C = {name: 'c'};
    var inner = {name: 'i', children: [B, C]};
    var root = {name: 'r', children: [A, inner]};
    var s0 = -Math.PI / 2;
    var r = forester.equalAngleLayout(root, s0, function () {
        return 10;
    });
    var eps = 1e-9;
    var ok = Math.abs(A.uangle - (s0 + (Math.PI / 3))) < eps;
    ok = ok && Math.abs(inner.uangle - (s0 + (4 * Math.PI / 3))) < eps;
    ok = ok && Math.abs(B.uangle - (s0 + Math.PI)) < eps;
    ok = ok && Math.abs(C.uangle - (s0 + (5 * Math.PI / 3))) < eps;
    ok = ok && root.ux === 0 && root.uy === 0;
    ok = ok && Math.abs(Math.hypot(A.ux, A.uy) - 10) < eps;
    ok = ok && Math.abs(Math.hypot(B.ux - inner.ux, B.uy - inner.uy) - 10) < eps;
    var expectedMax = Math.max(Math.hypot(B.ux, B.uy), Math.hypot(C.ux, C.uy), 10);
    ok = ok && Math.abs(r.maxRad - expectedMax) < eps;
    return ok;
}

function testEqualAngleLengths() {
    // two tips split the circle in half; each sits at its own spoke length
    var A = {name: 'a'}, B = {name: 'b'};
    var root = {name: 'r', children: [A, B]};
    var L = {a: 5, b: 20};
    forester.equalAngleLayout(root, 0, function (n) {
        return L[n.name];
    });
    var eps = 1e-9;
    // a's wedge [0, pi), mid pi/2 -> (0, +5); b's [pi, 2pi), mid 3pi/2 -> (0, -20)
    return Math.abs(A.ux) < eps && Math.abs(A.uy - 5) < eps
        && Math.abs(B.ux) < eps && Math.abs(B.uy + 20) < eps;
}

function testEqualAngleFixture() {
    // a real tree, checked against an INDEPENDENT recomputation of the
    // equal-angle rule (an earlier version of this test asserted only that
    // positions matched the angles the code itself chose -- which any layout
    // satisfies): each child's expected mid-angle is low + sum(prev tip
    // shares) + half its own share of the parent's wedge.
    var root = forester.getTreeRoot(loadTree('apaf'));
    var r = forester.equalAngleLayout(root, -Math.PI / 2, function () {
        return 7;
    });
    var eps = 1e-9;
    var tipsOf = function (n) {
        if (!n.children || n.children.length < 1) { return 1; }
        var c = 0;
        for (var i = 0; i < n.children.length; ++i) { c += tipsOf(n.children[i]); }
        return c;
    };
    var ok = r.maxRad > 0;
    var check = function (n, low, high) {
        if (!n.children || !ok) { return; }
        var total = tipsOf(n);
        var current = low;
        for (var i = 0; i < n.children.length; ++i) {
            var d = n.children[i];
            var arc = (tipsOf(d) / total) * (high - low);
            var expectedMid = current + (arc / 2);
            if (Math.abs(d.uangle - expectedMid) > eps) { ok = false; }
            var dx = d.ux - n.ux, dy = d.uy - n.uy;
            if (Math.abs(Math.hypot(dx, dy) - 7) > eps) { ok = false; }
            check(d, current, current + arc);
            current += arc;
        }
        if (Math.abs(current - high) > 1e-9) { ok = false; } // wedges tile exactly
    };
    check(root, -Math.PI / 2, -Math.PI / 2 + (2 * Math.PI));
    return ok;
}

console.log("\nunrooted (equal-angle) layout\n");

runTest("unrooted: wedge shares     : ", testEqualAngleWedges);
runTest("unrooted: spoke lengths    : ", testEqualAngleLengths);
runTest("unrooted: fixture geometry : ", testEqualAngleFixture);

// --------------------------------------------------------------
// MSA helpers (the alignment track's pure pieces)
// --------------------------------------------------------------

function testMsaColorsAndGaps() {
    var ok = forester.msaResidueRgb('-', false) === null;      // gap chars have no fill
    ok = ok && forester.msaResidueRgb('.', false) === null;
    ok = ok && forester.msaResidueRgb('~', true) === null;
    ok = ok && forester.msaResidueRgb('L', false).join(',') === '240,170,170';  // aliphatic
    ok = ok && forester.msaResidueRgb('k', false).join(',') === '120,130,240';  // case-blind
    ok = ok && forester.msaResidueRgb('X', false).join(',') === '205,205,205';  // ambiguity
    ok = ok && forester.msaResidueRgb('G', true).join(',') === '230,185,80';    // base G
    ok = ok && forester.msaResidueRgb('U', true).join(',') === forester.msaResidueRgb('T', true).join(',');
    ok = ok && forester.msaLetterInk([120, 130, 240]) === '#ffffff';  // dark bg -> white ink
    ok = ok && forester.msaLetterInk([240, 190, 90]) === '#000000';   // light bg -> black ink
    return ok;
}

function testMsaNucleotideGuess() {
    return forester.msaIsNucleotide('ACGT-ACGTNNAC') === true
        && forester.msaIsNucleotide('MKTAYIAKQR-QISFVKSHFSRQ') === false
        && forester.msaIsNucleotide('----') === false;
}

function testMsaConservationIdentity() {
    // column 0: A,A,A -> 1.0; column 1: A,C,C -> 2/3, consensus C;
    // column 2: A,A,- -> 2/3 (gaps stay in the denominator), consensus A;
    // column 3 exists only in row 0 (short rows read as gaps): 1/3
    var r = forester.msaConservation(['AAAA', 'ACA', 'AC-'], 4, 'identity', true);
    var eps = 1e-9;
    return Math.abs(r.scores[0] - 1) < eps && r.consensus[0] === 'A'
        && Math.abs(r.scores[1] - (2 / 3)) < eps && r.consensus[1] === 'C'
        && Math.abs(r.scores[2] - (2 / 3)) < eps && r.consensus[2] === 'A'
        && Math.abs(r.scores[3] - (1 / 3)) < eps && r.consensus[3] === 'A';
}

function testMsaConservationInformation() {
    // a fully conserved, fully occupied nucleotide column carries maximum
    // information (1.0); an even split over ALL FOUR bases carries none
    var r = forester.msaConservation(['AA', 'AC', 'AG', 'AT'], 2, 'information', true);
    var eps = 1e-9;
    // THE SCORE IS NORMALISED BY THE ALPHABET, and the intuition that fits
    // nucleotides does not fit protein. An even TWO-way split leaves H = 1 bit,
    // so the score is 1 - 1/log2(K): a half for 4 bases, but 0.768622 for 20
    // amino acids, because one bit of uncertainty is a smaller share of a
    // bigger alphabet. Hand-derived, not read back from our own formula -- an
    // expectation computed the way the code computes it agrees by
    // construction, and an alphabet-size error would survive it. (The desktop
    // hit exactly this: a "half the band" check that was true only for
    // nucleotides.)
    // THE SAME COLUMN, SCORED BOTH WAYS. One fixture under two alphabets, so
    // an error on the path they share -- a hard-wired K, a dropped
    // normalisation -- collapses the two answers into one and is caught by the
    // comparison alone, before any constant is consulted.
    var same = ['A', 'A', 'C', 'C'];
    var ntTwo = forester.msaConservation(same, 1, 'information', true);
    var aaTwo = forester.msaConservation(same, 1, 'information', false);
    var aaMax = forester.msaConservation(['W', 'W', 'W'], 1, 'information', false);
    return Math.abs(r.scores[0] - 1) < eps && Math.abs(r.scores[1] - 0) < eps
        && ntTwo.scores[0] < aaTwo.scores[0]
        // and then the LITERALS, not only the formula: an expectation written
        // as 1 - 1/log2(K) agrees with a wrong K by construction, because it
        // is the code's own rule restated. Derived by running, checked against
        // the desktop's independent implementation, which answers the same
        // digits.
        && Math.abs(ntTwo.scores[0] - 0.5) < eps
        && Math.abs(aaTwo.scores[0] - 0.768621786840) < 1e-11
        && Math.abs(aaTwo.scores[0] - (1 - (1 / (Math.log(20) / Math.LN2)))) < eps
        && Math.abs(aaMax.scores[0] - 1) < eps;
}

function testMsaLogoStackHeights() {
    // The two anchors of the measure, on nucleotides where log2(4) = 2 bits:
    // a fully conserved column carries the maximum, an even split over all
    // four bases carries none. The letters of a flat column still come back --
    // at zero height each -- so a caller can say "four bases, equally" rather
    // than "nothing here".
    var r = forester.msaLogo(['AAAA', 'ACAA', 'AGAA', 'ATAA'], 4, true);
    var eps = 1e-9;
    var flat = r.columns[1];
    return Math.abs(r.maxBits - 2) < eps
        && Math.abs(r.columns[0].bits - 2) < eps
        && r.columns[0].letters.length === 1 && r.columns[0].letters[0].ch === 'A'
        && Math.abs(r.columns[0].letters[0].h - 2) < eps
        && Math.abs(flat.bits - 0) < eps
        && flat.letters.length === 4
        && flat.letters.every(function (l) { return Math.abs(l.h) < eps; });
}

function testMsaLogoHalfAndHalf() {
    // Two bases at 50/50 out of four possible: H = 1 bit, so the stack is
    // 2 - 1 = 1 bit, split equally between them. Checked by hand rather than
    // against our own formula, because a stack height that is merely
    // self-consistent is what a wrong constant looks like.
    var r = forester.msaLogo(['A', 'A', 'C', 'C'], 1, true);
    var eps = 1e-9;
    var col = r.columns[0];
    return Math.abs(col.bits - 1) < eps
        && col.letters.length === 2
        && Math.abs(col.letters[0].h - 0.5) < eps
        && Math.abs(col.letters[1].h - 0.5) < eps
        && Math.abs(col.letters[0].p - 0.5) < eps;
}

function testMsaLogoGapsAreNotALetter() {
    // A column two thirds gap, its residues unanimous: the frequencies are
    // taken over the residues (so it is "conserved"), and the stack is then
    // scaled by occupancy, so it draws a third as tall. Reading the gap as a
    // letter instead would make the column look VARIABLE, which is the
    // opposite of what the data says.
    var r = forester.msaLogo(['A', '-', '-'], 1, true);
    var eps = 1e-9;
    var col = r.columns[0];
    // a row that simply ends counts as a gap too, the same way it does
    // everywhere else in the track
    var short = forester.msaLogo(['AA', 'A', 'A'], 2, true).columns[1];
    return Math.abs(col.bits - 2) < eps
        && Math.abs(col.occupancy - (1 / 3)) < eps
        && Math.abs(col.height - (2 / 3)) < eps
        && col.letters.length === 1 && Math.abs(col.letters[0].h - (2 / 3)) < eps
        && Math.abs(short.occupancy - (1 / 3)) < eps
        && Math.abs(forester.msaLogo(['-', '-'], 1, true).columns[0].height) < eps;
}

function testMsaLogoOrderIsReproducible() {
    // Most frequent first, and a tie broken alphabetically rather than by
    // whatever order the counts happened to be keyed in -- a logo whose
    // letters swap places between two runs of the same data is not a figure.
    var r = forester.msaLogo(['TTGCA', 'TTGCA', 'TAGCA', 'TACCA'], 5, true);
    var col1 = r.columns[1].letters.map(function (l) { return l.ch; }).join('');
    // four bases once each: nothing to choose between them but the alphabet
    var tie = forester.msaLogo(['T', 'G', 'C', 'A'], 1, true).columns[0].letters
        .map(function (l) { return l.ch; }).join('');
    // and the stack is ordered by height, tallest first, in every column
    var ordered = r.columns.every(function (c) {
        for (var i = 1; i < c.letters.length; ++i) {
            if (c.letters[i].h > c.letters[i - 1].h + 1e-12) {
                return false;
            }
        }
        return true;
    });
    return col1 === 'AT' && tie === 'ACGT' && ordered;
}

function testMsaLogoSmallSampleIsNotCorrected() {
    // The decision this display rests on: three tips that agree draw a
    // full-height letter. Schneider's small-sample correction would subtract
    // (K-1)/(2 ln2 n) = 4.57 bits from a protein maximum of 4.32 and leave
    // nothing on screen for a three-tip clade, which is exactly the view a
    // reader entered a clade to get.
    var prot = forester.msaLogo(['W', 'W', 'W'], 1, false);
    var eps = 1e-9;
    // maxBits as a LITERAL as well as a formula. Comparing the column against
    // maxBits and maxBits against log2(20) is two statements of the same rule:
    // a wrong alphabet size satisfies both. 4.321928094887363 is what log2(20)
    // is, independently of what this code thinks it is.
    return Math.abs(prot.maxBits - 4.321928094887363) < 1e-14
        && Math.abs(prot.maxBits - (Math.log(20) / Math.LN2)) < eps
        && Math.abs(prot.columns[0].bits - prot.maxBits) < eps
        && Math.abs(prot.columns[0].letters[0].h - prot.maxBits) < eps;
}

// THE STACK MUST SUM TO THE COLUMN. Every letter's height is that letter's
// share of the column's height, so the parts add up to the whole -- and the
// bar the same data draws in the same band is that same height. This holds by
// construction here, which is exactly what it did on the desktop until a
// counting bug broke it: they counted every OCCURRENCE of a non-ASCII residue
// as its own symbol, so a column reporting 2.736966 bits drew a stack summing
// to 0.912322, a third of the bar beside it. An internal contradiction, not a
// divergence, and no per-column expected value would have caught it -- only
// the relation between the two numbers.
//
// A SYMBOL IS A CHARACTER, case folded. Two identical residues are one symbol
// however they are written; counting them apart inflates the entropy and
// deflates the stack in one move.
function testMsaLogoStackSumsToTheColumn() {
    var eps = 1e-9;
    var cases = [
        forester.msaLogo(['TTGCA', 'TTGCA', 'TAGCA', 'TACCA'], 5, true),
        forester.msaLogo(['A', '-', '-'], 1, true),
        forester.msaLogo(['-', '-'], 1, true),
        forester.msaLogo(['MKTW', 'MRTW', 'MKSW', 'MKT-'], 4, false),
        // a corrupt alignment: the residue outside ASCII is still one symbol
        forester.msaLogo(['AA\u03a9', 'AA\u03a9', 'AAA'], 3, false),
        // and case is not a symbol
        forester.msaLogo(['acgt', 'ACGT', 'AcGt'], 4, true)
    ];
    for (var i = 0; i < cases.length; ++i) {
        var cols = cases[i].columns;
        for (var c = 0; c < cols.length; ++c) {
            var sum = cols[c].letters.reduce(function (t, l) { return t + l.h; }, 0);
            if (Math.abs(sum - cols[c].height) > eps) {
                console.log('    case ' + i + ' column ' + c + ': stack sums to ' + sum
                    + ', column height ' + cols[c].height);
                return false;
            }
            var ps = cols[c].letters.reduce(function (t, l) { return t + l.p; }, 0);
            if (cols[c].letters.length > 0 && Math.abs(ps - 1) > eps) {
                console.log('    case ' + i + ' column ' + c + ': frequencies sum to ' + ps);
                return false;
            }
            // NO RESIDUE TWICE. The half a sum cannot see: a symbol counted
            // under two identities inflates the letters while the heights
            // still add to the whole, so the stack stays self-consistent and
            // draws one residue as two. (Sums and identity each catch what the
            // other misses; the desktop's copy of this bug broke the sum, ours
            // would not have.)
            var seen = {};
            for (var li = 0; li < cols[c].letters.length; ++li) {
                var ch = cols[c].letters[li].ch;
                if (seen[ch]) {
                    console.log('    case ' + i + ' column ' + c + ': "' + ch
                        + '" appears twice in one stack: '
                        + cols[c].letters.map(function (l) { return l.ch; }).join(','));
                    return false;
                }
                seen[ch] = true;
            }
        }
    }
    // The case that broke on the desktop, spelled out: two identical non-ASCII
    // residues are ONE symbol at p = 2/3, not two at p = 1/3 each.
    var odd = cases[4].columns[2];
    if (odd.letters.length !== 2 || odd.letters[0].ch !== '\u03a9'
            || Math.abs(odd.letters[0].p - (2 / 3)) > eps) {
        console.log('    a repeated non-ASCII residue was not one symbol: '
            + JSON.stringify(odd.letters));
        return false;
    }
    // Case folding, likewise: four columns each unanimous, so each is full height.
    var folded = cases[5].columns;
    for (var f = 0; f < folded.length; ++f) {
        if (folded[f].letters.length !== 1 || Math.abs(folded[f].bits - 2) > eps) {
            console.log('    case folding failed at column ' + f + ': '
                + JSON.stringify(folded[f]));
            return false;
        }
    }
    return true;
}

// THE BAR AND THE LOGO ARE THE SAME NUMBER. The conservation track's
// information score and the logo's stack height are one quantity in two units:
// the score is normalised to [0, 1], the height is in bits, and
// score * maxBits === height, column for column, occupancy included.
//
// Pinned because we compute them in two SEPARATE copies of the same counting
// loop (forester.msaConservation and forester.msaLogo), so nothing but this
// test stops them drifting. The desktop has one entropy feeding both and still
// managed to draw a stack a third of the height of the bar beside it, from a
// counting bug that moved only one of them -- which is the failure this
// catches, one level up from where it happens.
function testMsaBarAndLogoAgree() {
    var eps = 1e-9;
    var cases = [
        {rows: ['TTGCA-', 'TTGCA-', 'TAGCAW', 'TACCA-'], len: 6, nt: true},
        {rows: ['A', '-', '-'], len: 1, nt: true},
        // protein, a ragged row, and a residue outside ASCII
        {rows: ['MKTW', 'MRTW', 'MKSW', 'MKT-', 'AA\u03a9-'], len: 4, nt: false},
        {rows: ['-', '-'], len: 1, nt: true}
    ];
    for (var i = 0; i < cases.length; ++i) {
        var k = cases[i];
        var bar = forester.msaConservation(k.rows, k.len, 'information', k.nt);
        var logo = forester.msaLogo(k.rows, k.len, k.nt);
        for (var c = 0; c < k.len; ++c) {
            var fromBar = bar.scores[c] * logo.maxBits;
            if (Math.abs(fromBar - logo.columns[c].height) > eps) {
                console.log('    case ' + i + ' column ' + c + ': the bar says '
                    + fromBar + ' bits, the logo draws ' + logo.columns[c].height);
                return false;
            }
        }
    }
    return true;
}

function testMsaUngappedPosition() {
    return forester.msaUngappedPosition('MK-TA', 0) === 1
        && forester.msaUngappedPosition('MK-TA', 2) === null   // the gap itself
        && forester.msaUngappedPosition('MK-TA', 3) === 3      // gap skipped
        && forester.msaUngappedPosition('MK-TA', 9) === null;
}

function testMsaResidueInfo() {
    var w = forester.msaResidueInfo('W', false);
    var a = forester.msaResidueInfo('a', true);
    return w.name === 'Tryptophan' && w.clazz === 'aromatic' && w.hydropathy === -0.9
        && a.name === 'Adenine' && forester.msaResidueInfo('-', false) === null;
}

console.log("\nMSA helpers\n");

runTest("msa: colors and gaps       : ", testMsaColorsAndGaps);
runTest("msa: nucleotide guess      : ", testMsaNucleotideGuess);
runTest("msa: identity conservation : ", testMsaConservationIdentity);
runTest("msa: information content   : ", testMsaConservationInformation);
runTest("msa: logo stack heights    : ", testMsaLogoStackHeights);
runTest("msa: logo half and half    : ", testMsaLogoHalfAndHalf);
runTest("msa: logo gaps not a letter: ", testMsaLogoGapsAreNotALetter);
runTest("msa: logo order reproduces : ", testMsaLogoOrderIsReproducible);
runTest("msa: logo, small n uncorrec: ", testMsaLogoSmallSampleIsNotCorrected);
runTest("msa: logo stack sums to col: ", testMsaLogoStackSumsToTheColumn);
runTest("msa: bar and logo agree    : ", testMsaBarAndLogoAgree);
runTest("msa: ungapped position     : ", testMsaUngappedPosition);
runTest("msa: residue info          : ", testMsaResidueInfo);

// --------------------------------------------------------------
// Geologic time scale + time-tree detection
// --------------------------------------------------------------

function testGeoBandRanks() {
    function ranks(y, o) { return forester.geoBandRanks(y, o).join('/'); }
    var cases = [
        // [young, old, expected]  -- the coarse ladder, unchanged for wide windows
        [0, 66, 'period/epoch'],        // seven Cenozoic series: too many for stages
        [0, 538.8, 'period/epoch'],     // epochs cover to 538.8
        [0, 1000, 'era/period'],
        [0, 3000, 'eon/era'],
        // the finer rung: one or two Series band Series over STAGE
        [66, 100, 'epoch/age'],         // Late Cretaceous only -> its six stages
        [66, 143.1, 'epoch/age'],       // Late + Early Cretaceous: two series
        [66, 145, 'period/epoch'],      // ... plus a sliver of Late Jurassic: three
        [0, 2.58, 'epoch/age'],         // Holocene + Pleistocene
        [419.62, 422.7, 'epoch/age'],   // exactly the Pridoli window
        [540, 600, 'era/period'],       // older than any epoch: the ladder, not stages
        [66, 66, 'epoch/age']           // a point query still finds its one series
    ];
    for (var i = 0; i < cases.length; ++i) {
        var got = ranks(cases[i][0], cases[i][1]);
        if (got !== cases[i][2]) {
            console.log('    [' + cases[i][0] + ', ' + cases[i][1] + '] -> ' + got + ' expected ' + cases[i][2]);
            return false;
        }
    }
    // the stage row itself: gapless, Phanerozoic, Pridoli standing in
    var ages = forester.geoIntervals('age');
    if (ages.length !== 102) {
        console.log('    ' + ages.length + ' stage rows, expected 102 (101 stages + Pridoli)');
        return false;
    }
    for (i = 1; i < ages.length; ++i) {
        if (ages[i].young !== ages[i - 1].old) {
            console.log('    gap in the stage row after ' + ages[i - 1].name);
            return false;
        }
    }
    var stages = forester.geoOverlapping('age', 66, 100.5).map(function (a) { return a.name; });
    if (stages.join(',') !== 'Maastrichtian,Campanian,Santonian,Coniacian,Turonian,Cenomanian') {
        console.log('    Late Cretaceous stages: ' + stages.join(','));
        return false;
    }
    return true;
}

function testGeoQueries() {
    var cret = forester.geoAt('period', 100);
    var atBoundary = forester.geoAt('period', 66); // young <= age < old -> Cretaceous
    var over = forester.geoOverlapping('era', 0, 70).map(function (iv) {
        return iv.name;
    }).join('/');
    return cret && cret.name === 'Cretaceous' && cret.color === '#7FC64E'
        && atBoundary && atBoundary.name === 'Cretaceous'
        && over === 'Cenozoic/Mesozoic'
        && forester.geoCoverage('epoch') === 538.8
        && forester.geoAt('epoch', 150).name === 'Late Jurassic';
}

function testTimeAxisDetection() {
    // The root and one inner node dated -- 2 of 2 ancestors, a time tree --
    // the rest tips: vals[0] is the root's date, vals[1] the inner node's,
    // the first two tips sit under the inner node. Until 2026-10-24 this
    // fixture was a star (one ancestor), which no rule could call a time
    // tree once the tips stopped counting. Parent links are set, as a parsed
    // tree has them: the rule is asked of the whole tree from any root.
    var mk = function (unit, vals) {
        var tips = vals.slice(2).map(function (v, i) {
            return {name: 't' + i, date: {unit: unit, value: v}};
        });
        var inner = {name: 'i', date: {unit: unit, value: vals[1]}, children: tips.slice(0, 2)};
        var root = {name: 'r', date: {unit: unit, value: vals[0]}, children: [inner].concat(tips.slice(2))};
        root.parent = {children: [root]};
        forester.preOrderTraversalAll(root, function (n) {
            (n.children || []).forEach(function (c) { c.parent = n; });
        });
        return root;
    };
    var geo = forester.timeAxisInfo(mk('mya', [250, 100, 0, 66, 10]));
    var cal = forester.timeAxisInfo(mk('year', [2019.9, 2020.5, 2021, 2022, 2020]));
    // A UNITLESS tree gets NO axis, and that is the point of this test.
    // Guessing from magnitude read every tip-dated BEAST tree as geologic --
    // BEAST states a node's age as a unitless `height`, so 12 years of
    // influenza banded as 12 Ma under tips labelled 1993..2005 -- and the
    // [1500, 2200] year rule decided nothing any tree we ship relies on.
    // Both are gone: Christian, 2026-09-17, and the desktop dropped the same
    // rule in their e9ac62ec. A dated tree with no unit is still `dated`; it
    // just has no axis to draw.
    var magGeo = forester.timeAxisInfo(mk(null, [250, 100, 1, 66, 3]));
    var magCal = forester.timeAxisInfo(mk(null, [2019, 2020, 2021, 2022]));
    var none = forester.timeAxisInfo({name: 'r', children: [{name: 'a'}, {name: 'b'}]});
    // Tip dates alone put no axis on a tree (Christian, 2026-10-24, on the
    // desktop: "all these trees open with a year scale by default" -- his
    // family trees, substitutions per site with every tip dated, banded in
    // calendar years read off substitutions). The unit still says what the
    // dates MEAN (dateUnit: the clock plot, the tree properties); the axis
    // (type) says nothing, and the tree is no time tree (dated).
    var tipsOnly = mk('year', [2019.9, 2020.5, 2021, 2022, 2020]);
    delete tipsOnly.date;
    delete tipsOnly.children[0].date;
    var tipDated = forester.timeAxisInfo(tipsOnly);
    // two calibration ages among four ancestors: no majority, no axis
    var calib = mk('mya', [250, 100, 0, 66, 10]);
    calib.children.push({name: 'j', parent: calib, children: [{name: 'u'}, {name: 'v'}]});
    calib.children.push({name: 'k', parent: calib, children: [{name: 'w'}, {name: 'x'}]});
    var calibrated = forester.timeAxisInfo(calib);
    // a subtree view hands the viewer's fake root over a clade: the axis is
    // still the TREE's (a cherry of a time tree keeps it), the calibration
    // the clade's own
    var whole = mk('mya', [250, 100, 0, 66, 10]);
    var cherry = forester.timeAxisInfo({children: [whole.children[0]]});
    var ok = geo.type === 'geologic' && geo.dateUnit === 'geologic' && geo.rootAge === 250 && geo.dated === true
        && cal.type === 'calendar' && cal.dateUnit === 'calendar' && cal.presentDate === 2022 && cal.dated === true
        && magGeo.type === null && magCal.type === null && magGeo.dateUnit === null && magCal.dateUnit === null
        && magGeo.dated === true && magCal.dated === true
        && magGeo.rootAge === 0 && magCal.presentDate === 0
        && none.type === null && none.dateUnit === null && none.dated === false
        && tipDated.type === null && tipDated.dateUnit === 'calendar' && tipDated.dated === false
        && tipDated.presentDate === 2022 && tipDated.rootAge === 0
        && calibrated.type === null && calibrated.dateUnit === 'geologic' && calibrated.dated === false
        && calibrated.rootAge === 250
        && cherry.type === 'geologic' && cherry.dated === true && cherry.rootAge === 100;
    if (!ok) {
        console.log('    ' + JSON.stringify({geo: geo, cal: cal, magGeo: magGeo, magCal: magCal, none: none,
            tipDated: tipDated, calibrated: calibrated, cherry: cherry}));
    }
    return ok;
}

// TreeAnnotator prints an exactly dated tip's HPD as {9.0,9.000000000000004}:
// one number twice, through binary floating point. Read as a width it drew a
// fossil-range bracket on 686 of influenza.tree's 687 tips. Both programs had
// the gap, and on two paths each. Christian, 2026-09-17.
function testDateIntervalNoise() {
    var cases = [
        [{minimum: 9.0, maximum: 9.000000000000004}, false, 'TreeAnnotator noise'],
        [{minimum: 12.059999999999942, maximum: 12.059999999999949}, false, 'influenza.tree tip'],
        [{minimum: 2000, maximum: 2000}, false, 'dated to the day: one value twice'],
        [{minimum: 1993, maximum: 1994}, true, 'a year of sampling uncertainty'],
        [{minimum: 2000, maximum: 2000.0027}, true, 'one day, the narrowest real width'],
        [{minimum: 66, maximum: 72}, true, 'a fossil range'],
        // the scale floor: a node AT age 0 (every BEAST tip is height 0) carries
        // noise too, and without max(..., 1) the tolerance would be a fraction of
        // nothing and let it through
        [{minimum: 0, maximum: 4.9e-16}, false, 'noise on a node at age 0'],
        [{minimum: 0, maximum: 0}, false, 'a node dated exactly at 0'],
        [{minimum: 0, maximum: 0.5}, true, 'half a unit at age 0 is real'],
        // bounds in the wrong order still state a width, as on the desktop
        [{minimum: 5, maximum: 4}, true, 'inverted bounds'],
        [{minimum: 9.000000000000004, maximum: 9.0}, false, 'inverted noise is still noise'],
        [{minimum: 1, maximum: Infinity}, false, 'non-finite'],
        [{minimum: 1}, false, 'no maximum'],
        [null, false, 'no date at all']
    ];
    for (var i = 0; i < cases.length; ++i) {
        if (forester.isGenuineDateInterval(cases[i][0]) !== cases[i][1]) {
            console.log('    ' + cases[i][2] + ': expected ' + cases[i][1]);
            return false;
        }
    }
    // and on a real BEAST-shaped tree: noise on the tips, genuine HPDs inside
    var nex = '#NEXUS\nbegin trees;\n'
        + 'tree TREE1 = [&R] ((A[&height=9.0,height_95%_HPD={9.0,9.000000000000004}]:1.0,'
        + 'B[&height=9.0,height_95%_HPD={9.0,9.0}]:1.0)[&height=10.0,height_95%_HPD={9.5,11.25}]:2.0,'
        + 'C[&height=8.0,height_95%_HPD={8.0,8.000000000000002}]:3.0)'
        + '[&height=12.0,height_95%_HPD={11.0,13.5}];\nend;\n';
    var info = forester.timeAxisInfo(forester.getTreeRoot(forester.parseNexus(nex)[0]));
    if (info.hasExternalIntervals) {
        console.log('    a tip\'s float noise still counts as an interval');
        return false;
    }
    if (!info.hasInternalIntervals) {
        console.log('    a genuine internal HPD was thrown away with the noise');
        return false;
    }
    // unitless heights: no axis, and so no geologic bands over a 12-year tree
    if (info.type !== null) {
        console.log('    unitless BEAST heights got a ' + info.type + ' axis');
        return false;
    }
    // ... and the same tree with ONE tip widened must report a tip interval,
    // so this can never pass on a fixture that misses the predicate entirely
    var widened = nex.replace('height_95%_HPD={9.0,9.000000000000004}', 'height_95%_HPD={8.5,9.5}');
    var info2 = forester.timeAxisInfo(forester.getTreeRoot(forester.parseNexus(widened)[0]));
    if (!info2.hasExternalIntervals || !info2.hasInternalIntervals) {
        console.log('    a genuinely widened tip did not register as an interval');
        return false;
    }
    return true;
}

function testTimeAxisTicks() {
    var ma = forester.maAxisTickValues(250).join(',');
    var yrs = forester.calendarTickYears(2019.4, 2022.6).join(',');
    return ma === '0,50,100,150,200,250'
        && yrs === '2020,2021,2022'
        && forester.niceAxisStep(0.03) === 0.05
        && forester.niceAxisStep(31.25) === 50;
}

// The distance axis's ticks: 0 at the root to the deepest tip, in nice
// steps, clean decimals (i * step, never an accumulated sum: 0.1 + 0.2 + 0.1
// is 0.30000000000000004 by the third tick), and the tip itself when it
// falls on a step.
function testDistanceAxisTicks() {
    var cases = [
        [0.4, '0,0.05,0.1,0.15,0.2,0.25,0.3,0.35,0.4'],
        [0.7, '0,0.1,0.2,0.3,0.4,0.5,0.6,0.7'],
        [3.1, '0,0.5,1,1.5,2,2.5,3'],
        [0.00037, '0,0.00005,0.0001,0.00015,0.0002,0.00025,0.0003,0.00035'],
        [1234, '0,200,400,600,800,1000,1200']
    ];
    var ok = true;
    cases.forEach(function (c) {
        var got = forester.distanceAxisTickValues(c[0]).join(',');
        if (got !== c[1]) {
            console.log('    ' + c[0] + ': ' + got);
            ok = false;
        }
    });
    return ok && forester.distanceAxisTickValues(0).length === 0
        && forester.distanceAxisTickValues(-1).length === 0
        && forester.distanceAxisTickValues(NaN).length === 0
        && forester.distanceAxisTickValues(Infinity).length === 0;
}

console.log("\ngeologic time scale\n");

runTest("time: band rank pairs      : ", testGeoBandRanks);
runTest("time: interval queries     : ", testGeoQueries);
runTest("time: axis-type detection  : ", testTimeAxisDetection);
runTest("time: interval vs noise    : ", testDateIntervalNoise);
runTest("time: tick mathematics     : ", testTimeAxisTicks);
runTest("distance axis ticks        : ", testDistanceAxisTicks);

// --------------------------------------------------------------
// audit regressions (2026-09-03 code audit)
// --------------------------------------------------------------

function testAuditInfinityDates() {
    // 1e400 parses to Infinity; it must be ignored, and the tick generators
    // must never loop on a non-finite bound (this once hung the browser)
    var root = {name: 'r', date: {unit: 'mya', value: Infinity}, children: [
        {name: 'a', date: {unit: 'mya', value: 250}},
        {name: 'b', date: {unit: 'mya', value: 0}}
    ]};
    var info = forester.timeAxisInfo(root);
    return info.rootAge === 250
        && forester.maAxisTickValues(Infinity).length === 0
        && forester.calendarTickYears(2020, Infinity).length === 0
        && forester.niceAxisStep(31.25) === 50;
}

function testAuditSparseFieldNeverWins() {
    // a field carried by 2 of 100 tips must not win the label budget and
    // leave 98 tips unlabelled: identifying power is judged over ALL tips
    var leaves = [];
    for (var i = 0; i < 100; ++i) {
        var l = {name: 'a rather long node name that repeats every other tip number ' + (i % 50)};
        if (i < 2) {
            l.sequences = [{name: 'utterly unique sequence identifier number ' + i}];
        }
        leaves.push(l);
    }
    var r = forester.suggestLabelFields({name: 'r', children: leaves}, {
        name: function (n) { return n.name || null; },
        taxonomy: function () { return null; },
        sequence: function (n) {
            return (n.sequences && n.sequences[0]) ? n.sequences[0].name : null;
        }
    });
    return r.showNodeName === true && r.showSequence === false;
}

function testAuditMsaGuards() {
    var ink = forester.msaLetterInk(null) === '#404040';
    var neg = forester.msaUngappedPosition('MK-TA', -1) === null;
    var frozen = true;
    var rgb = forester.msaResidueRgb('L', false);
    try { rgb[0] = 0; } catch { /* frozen throws in strict mode */ }
    frozen = forester.msaResidueRgb('V', false)[0] === 240;
    return ink && neg && frozen;
}

function testAuditResidueInfoParity() {
    var u = forester.msaResidueInfo('U', false);
    var d = forester.msaResidueInfo('D', false);
    var c = forester.msaResidueInfo('C', false);
    var x = forester.msaResidueInfo('X', false);
    var g = forester.msaResidueInfo('g', true);
    var t = forester.msaResidueInfo('T', true);
    return u.name === 'Selenocysteine' && d.name === 'Aspartic acid'
        && c.clazz === 'cysteine (disulphide-forming)'
        && x.name === 'Any amino acid' && x.clazz === 'non-standard / ambiguity code'
        && g.clazz === 'purine' && t.clazz === 'pyrimidine';
}

function testAuditConservationDetails() {
    // alphabetical consensus tie-break, and the information measure's
    // gap-occupancy factor (half-empty conserved column carries half the bits)
    var tie = forester.msaConservation(['AC', 'CA'], 2, 'identity', true);
    var inf = forester.msaConservation(['AA', 'A-', 'AA', 'A-'], 2, 'information', true);
    var eps = 1e-9;
    return tie.consensus[0] === 'A' && tie.consensus[1] === 'A'
        && Math.abs(inf.scores[0] - 1) < eps
        && Math.abs(inf.scores[1] - 0.5) < eps;
}

function testAuditGeoWindows() {
    // a reversed window normalizes; a zero-width window is a point query
    var rev = forester.geoOverlapping('era', 70, 0).map(function (iv) { return iv.name; }).join('/');
    var pt = forester.geoOverlapping('period', 100, 100).map(function (iv) { return iv.name; }).join('/');
    return rev === 'Cenozoic/Mesozoic' && pt === 'Cretaceous';
}


// A value that is ALL underscores (e.g. "_") must fold to EMPTY and be
// dropped -- not to a lone space, which would (a) survive the caller's
// empty-string check as its own spurious group and (b) keep a leading or
// trailing underscore ("_alpha_") from folding all the way down to the same
// display form as "alpha", so the two never merge. Cross-session bug report
// (found while the desktop side was doing Color-by parity work against this
// exact fold): the underscore->space replacement ran AFTER the leading
// trim, so a leading/trailing underscore survived as a bare space.
function testAuditUnderscoreFold() {
    var phy = starTree(['alpha', '_alpha_', 'beta', 'beta', '_'], 'x:F');
    var c = only(phy);
    return !!c && c.values.length === 2
        && c.values.indexOf('Alpha') > -1 && c.values.indexOf('Beta') > -1
        && c.counts['Alpha'] === 2 && c.counts['Beta'] === 2;
}


// The old caller-supplied nodeVisualizations dictionaries -- with their
// per-visualization regex matching -- are gone FOR GOOD: the tree itself is
// the only source of visualizations. This test pins every route a caller
// could try to hand one back in (the launch argument, the config key, the
// related removed keys), so the mechanism cannot be resurrected by accident
// without a test failing. launch() validates its arguments before touching
// d3 or the DOM, which is what makes these rejections testable here in Node
// (with stub globals standing in for the browser).
function testNodeVisualizationsStayRemoved() {
    global.d3 = global.d3 || {};
    global.forester = global.forester || forester;
    global.phyloXml = global.phyloXml || px;
    var aptx = require('../archaeopteryx').archaeopteryx;
    var tree = {children: [{}]};
    var oldStyleDict = {
        Country: {label: 'Country', regex: /vipr:Country=(.+)$/, shapes: ['square'], colors: 'category50'}
    };
    function thrown(fn) {
        try { fn(); return null; } catch (e) { return e.message || String(e); }
    }
    var m1 = thrown(function () { aptx.launch('#x', tree, {}, null, oldStyleDict); });
    if (!m1 || m1.indexOf('nodeVisualizations') < 0 || m1.indexOf('removed') < 0) {
        console.log('    launch-arg rejection missing: ' + m1);
        return false;
    }
    var m2 = thrown(function () { aptx.launch('#x', tree, {nodeVisualizations: oldStyleDict}); });
    if (!m2 || m2.indexOf('nodeVisualizations') < 0 || m2.indexOf('removed') < 0) {
        console.log('    config-key rejection missing: ' + m2);
        return false;
    }
    var m3 = thrown(function () { aptx.launch('#x', tree, {}, null, null, null, {x: 1}); });
    if (!m3 || m3.indexOf('specialVisualizations') < 0 || m3.indexOf('removed') < 0) {
        console.log('    specialVisualizations rejection missing: ' + m3);
        return false;
    }
    var m4 = thrown(function () { aptx.launch('#x', tree, {dynamicallyAddNodeVisualizations: true}); });
    if (!m4 || m4.indexOf('dynamicallyAddNodeVisualizations') < 0) {
        console.log('    dynamicallyAddNodeVisualizations rejection missing: ' + m4);
        return false;
    }
    return true;
}


// The 3.0 launch surface: exactly (container, tree, config) -- any old
// trailing argument is rejected by COUNT with a message mapping where each
// one went; a missing/unusable dependency and an unresolvable container
// throw by NAME; and the module require()s cleanly in Node with no browser,
// where the parsers work with no d3 at all.
function testLaunchApiValidation() {
    global.d3 = global.d3 || {};
    global.forester = global.forester || forester;
    global.phyloXml = global.phyloXml || px;
    var aptx = require('../archaeopteryx').archaeopteryx;
    var tree = {children: [{}]};
    function thrown(fn) {
        try { fn(); return null; } catch (e) { return e.message || String(e); }
    }
    var m = thrown(function () { aptx.launch('#x', tree, {}, null); });
    if (!m || m.indexOf('takes exactly') < 0) {
        console.log('    arity(launch): ' + m);
        return false;
    }
    m = thrown(function () { aptx.launchArchaeopteryx('#x', 'a.nh', '(a,b);', {}, null); });
    if (!m || m.indexOf('takes exactly') < 0) {
        console.log('    arity(launchArchaeopteryx): ' + m);
        return false;
    }
    // an unusable d3 is named, never exploded on
    delete global.d3.zoom;
    delete global.d3.cluster;
    m = thrown(function () { aptx.launch('#x', tree, {}); });
    if (!m || m.indexOf('version 7') < 0) {
        console.log('    d3 guard: ' + m);
        return false;
    }
    // with a usable d3, an unresolvable container throws by name
    global.d3.zoom = function () {};
    global.d3.cluster = function () {};
    m = thrown(function () { aptx.launch('#x', tree, {}); });
    if (!m || m.indexOf('container not found') < 0) {
        console.log('    container: ' + m);
        return false;
    }
    // the new config keys route through readConfig (reaching the container
    // check means the keys were accepted)
    m = thrown(function () {
        aptx.launch('#x', tree, {internalNumericLabels: 'auto', nhConfidenceValuesInBrackets: false});
    });
    if (!m || m.indexOf('container not found') < 0) {
        console.log('    new config keys: ' + m);
        return false;
    }
    // no browser, no d3: the parsers still work
    var phy = aptx.parseNexus('#NEXUS\nBegin Trees;\n Tree t=(a:1,b:2);\nEnd;\n');
    return !!phy && forester.getAllExternalNodes(phy).length === 2;
}


// parseTree picks the parser from the filename's extension OR the content.
// The content alone must be enough for every format, because pasted trees
// have no filename: #NEXUS -> Nexus, { -> Auspice JSON, < -> phyloXML (this
// last one used to be extension-only, so pasted phyloXML fell through to the
// Newick parser), anything else -> New Hampshire.

// The phylogram-vs-cladogram default. Reported 2026-09-09: a BV-BRC influenza
// phyloXML with every internal branch measured opened as a CLADOGRAM, because
// the old rule counted every branch uniformly and the exporter had omitted
// branch_length on the tips where it would have been zero (0.40 of all
// branches, under the 0.5 threshold). Two things are asserted here: the
// counters exclude the ROOT (a branch length belongs to the branch above a
// node, and the root has none), and "measured" includes an explicit ZERO,
// which is a real measurement rather than a missing one.

// Bare numeric internal labels read as confidence values. The rule is SHARED
// with the desktop Java Archaeopteryx (agreed 2026-09-08) -- if one of these
// expectations changes, it changes on both sides or not at all.
// A taxon identifier is never a visualization, whatever its distribution.
// It repeats like a category and passes every statistical rule, but a colour
// can carry nothing the species name beside it does not, and "11320" in a
// legend tells the reader nothing. Learned on the 13,246-tip H5N1 tree.
// The node-data dialog names a property the way the Color-by menu does.
// nhConfidenceValuesInBrackets is retired: accepted, warned about, ignored.
// Bracketed values are always read as confidences, in every call shape.
function testBracketsFlagRetired() {
    global.d3 = global.d3 || {};
    global.forester = global.forester || forester;
    global.phyloXml = global.phyloXml || px;
    var aptx = require('../archaeopteryx').archaeopteryx;
    var nh = '((A:1,B:1)[95]:0.5,(C:1,D:1)[80]:0.5);';

    function confs(phy) {
        var root = forester.getTreeRoot(phy);
        return forester.getAllNodes(phy).filter(function (n) {
            return (n.children || n._children) && n !== root && n.confidences && n.confidences.length;
        }).map(function (n) { return n.confidences[0].value; }).sort(function (a, b) { return a - b; }).join(',');
    }
    // the new three-argument shape, and the retired four-argument one
    var cases = [
        aptx.parseTree('t.nwk', nh),
        aptx.parseTree('t.nwk', nh, 'auto'),
        aptx.parseTree('t.nwk', nh, true, 'auto'),    // retired flag in place
        aptx.parseTree('t.nwk', nh, false, 'auto'),   // ... even set false
        aptx.parseNewHampshire(nh),
        aptx.parseNewHampshire(nh, 'auto'),
        aptx.parseNewHampshire(nh, false, 'auto')
    ];
    for (var i = 0; i < cases.length; ++i) {
        if (confs(cases[i]) !== '80,95') {
            console.log('    call shape ' + i + ' gave confidences "' + confs(cases[i]) + '", expected "80,95"');
            return false;
        }
    }
    // the mode still arrives in both shapes
    var never = aptx.parseTree('t.nwk', '((A,B)100,(C,D)56);', 'label');
    var neverLegacy = aptx.parseTree('t.nwk', '((A,B)100,(C,D)56);', true, 'label');
    if (confs(never) !== '' || confs(neverLegacy) !== '') {
        console.log('    "never" not honoured in one of the call shapes');
        return false;
    }
    // as a config key it is accepted, warned about, and does not throw
    var warned = [];
    var realWarn = console.warn;
    console.warn = function (m) { warned.push(String(m)); };
    try {
        aptx.parseTree('t.nwk', nh);   // parse is unaffected either way
        var cfg = {nhConfidenceValuesInBrackets: false};
        var threw = false;
        try {
            aptx.launch('#no-such-container', forester.parseNewHampshire(nh, true, false), cfg);
        } catch (e) {
            // the container is what fails, not the retired key
            threw = /container/.test(e.message);
        }
        if (!threw) {
            console.log('    expected the container error, not a config error');
            return false;
        }
    } finally {
        console.warn = realWarn;
    }
    if (!warned.some(function (m) { return /nhConfidenceValuesInBrackets/.test(m) && /retired/.test(m); })) {
        console.log('    no retirement warning: ' + JSON.stringify(warned));
        return false;
    }
    return true;
}

// nodeLabels was retired in 3.25.0 (accepted with a warning, no effect) and
// is REMOVED now: launch() throws with the tombstone, whatever the value, and
// says nothing else first. Pinned so the key can neither quietly work again
// nor slip back to a warning.
function testNodeLabelsRemoved() {
    global.d3 = global.d3 || {};
    global.forester = global.forester || forester;
    global.phyloXml = global.phyloXml || px;
    var aptx = require('../archaeopteryx').archaeopteryx;
    var tree = forester.parseNewHampshire('((A:1,B:1):0.5,(C:1,D:1):0.5);', true, false);
    var values = [{Host: {label: 'Host', description: 'the host', propertyRef: 'vipr:Host', showButton: true, selected: true}},
        [{label: 'Name', showButton: true, selected: true}], [], null, undefined];   // present at all is enough, as for every removed key
    var ok = true;
    values.forEach(function (v) {
        var warned = [];
        var realWarn = console.warn;
        console.warn = function (m) { warned.push(String(m)); };
        var msg = null;
        try {
            aptx.launch('#no-such-container', tree, {nodeLabels: v});
        } catch (e) {
            msg = e.message;
        } finally {
            console.warn = realWarn;
        }
        // the key is what fails, before the container is looked for
        if (!msg || !/removed config key\(s\) passed to launch: "nodeLabels" -- the Metadata checkbox/.test(msg)
            || !/labelProperties sets the starting fields/.test(msg)) {
            console.log('    nodeLabels: ' + JSON.stringify(v) + ': expected the removed-key error, got ' + JSON.stringify(msg));
            ok = false;
        }
        if (warned.some(function (m) { return /nodeLabels/.test(m); })) {
            console.log('    nodeLabels: ' + JSON.stringify(v) + ': a warning as well: ' + JSON.stringify(warned));
            ok = false;
        }
    });
    return ok;
}

// A refused launch touches nothing (2026-12-03): every check -- the config's
// keys, every state and setting value, the container -- runs before the
// trees are read or the viewer's memory is reset. In Node the container is
// what a valid config fails on, so a value error naming itself proves it
// was checked first; and the trees the refused call was given come back as
// they were (before, captureDivergence had already marked them).
// test/browser/rejected_relaunch.html checks the viewer on the page.
function testRefusedLaunchTouchesNothing() {
    global.d3 = global.d3 || {};
    // a usable d3, so that a valid config gets as far as the container
    // whatever ran before this test
    global.d3.zoom = global.d3.zoom || function () {};
    global.d3.cluster = global.d3.cluster || function () {};
    global.forester = global.forester || forester;
    global.phyloXml = global.phyloXml || px;
    var aptx = require('../archaeopteryx').archaeopteryx;
    var snapshot = function (t) {
        return JSON.stringify(t, function (k, v) { return k === 'parent' ? undefined : v; });
    };
    var cases = [
        [{nodeLabels: []}, /removed config key\(s\) passed to launch: "nodeLabels"/],
        [{noSuchKey: 1}, /unknown config key\(s\) passed to launch: "noSuchKey"/],
        [{layout: 'radial'}, /"layout" must be/],
        [{cladeMarkStyle: 'bricks'}, /"cladeMarkStyle" must be "bars" or "boxes"/],
        [{labelProperties: 'vipr:Host'}, /"labelProperties" must be an array/],
        [{domainEvalueExponent: 1.5}, /"domainEvalueExponent" must be an integer/],
        [{pngExportScale: -1}, /pngExportScale must be a positive number/],
        [{initialVisualization: 5}, /initialVisualization must be a string/],
        [{panelDensity: 'tiny'}, /"panelDensity" must be/],
        [{}, /container not found/]
    ];
    var ok = true;
    cases.forEach(function (c) {
        var tree = forester.parseNewHampshire('((A:1,B:1):0.5,(C:1,D:1):0.5);', true, false);
        var before = snapshot(tree);
        var realWarn = console.warn;
        console.warn = function () {};
        var msg = null;
        try {
            aptx.launch('#no-such-container', tree, c[0]);
        } catch (e) {
            msg = e.message;
        } finally {
            console.warn = realWarn;
        }
        if (!msg || !c[1].test(msg)) {
            console.log('    ' + JSON.stringify(c[0]) + ': expected ' + c[1] + ', got ' + JSON.stringify(msg));
            ok = false;
        }
        if (snapshot(tree) !== before) {
            console.log('    ' + JSON.stringify(c[0]) + ': the refused call changed its tree');
            ok = false;
        }
    });
    return ok;
}

function testPropertyDisplayName() {
    var cases = [
        ['BVBRC:host_group', 'Host Group'],
        ['vipr:NCBI_Taxon_Id', 'NCBI Taxon Id'],
        ['x:FluSeason', 'Flu Season'],
        ['PANGO_Lineage_L0', 'PANGO Lineage L0'],
        ['plain', 'Plain']
    ];
    for (var i = 0; i < cases.length; ++i) {
        var got = forester.propertyDisplayName(cases[i][0]);
        if (got !== cases[i][1]) {
            console.log('    ' + cases[i][0] + ' -> ' + JSON.stringify(got) + ' expected ' + JSON.stringify(cases[i][1]));
            return false;
        }
    }
    return true;
}

function testTaxonIdNeverOffered() {
    var phy = forester.parseNewHampshire('((a,b,c,d),(e,f,g,h));', true, false);
    var tips = forester.getAllExternalNodes(phy);
    tips.forEach(function (n, i) {
        var first = i < 4;
        n.properties = [
            {ref: 'vipr:NCBI_Taxon_Id', datatype: 'xsd:string', applies_to: 'node', value: first ? '11320' : '11520'},
            {ref: 'bvbrc:taxon_id',     datatype: 'xsd:string', applies_to: 'node', value: first ? '1' : '2'},
            {ref: 'x:taxonomy_id',      datatype: 'xsd:string', applies_to: 'node', value: first ? '1' : '2'},
            {ref: 'x:TaxId',            datatype: 'xsd:string', applies_to: 'node', value: first ? '1' : '2'},
            // controls: same distribution, must still be offered
            {ref: 'vipr:Species',       datatype: 'xsd:string', applies_to: 'node', value: first ? 'Influenza A' : 'Influenza B'},
            {ref: 'x:Host',             datatype: 'xsd:string', applies_to: 'node', value: (i % 2) ? 'Human' : 'Avian'}
        ];
    });
    var refs = forester.visualizationCandidates(phy).map(function (c) { return c.ref || c.id; });
    var leaked = refs.filter(function (r) { return /tax/i.test(r); });
    if (leaked.length) {
        console.log('    taxon id offered as a visualization: ' + leaked.join(', '));
        return false;
    }
    if (refs.indexOf('vipr:Species') < 0 || refs.indexOf('x:Host') < 0) {
        console.log('    controls lost: ' + refs.join(', '));
        return false;
    }
    return true;
}

// Record-keeping properties are never offered as a visualization: who
// deposited the record, which collection it belongs to, what may be done with
// it, and what a database calls it. They repeat like categories and so pass
// every statistical test, but a colour spent on one says nothing about the
// tree. The controls matter as much as the exclusions here -- the rule is
// separator-aware precisely so that "Authority" and "Dataset" survive it.
// A date is a measurement or nothing (Christian, 2026-10-20: Collection_Date
// "should never be offered for visualization" -- its values mix "2016",
// "Jan-2006" and "14-Jun-2013" and are missing on a third of the tips; the
// rule generalised to every date-named field on his choice; then "Year_Month
// should go too!!", a date at month resolution). The word "date" or "month"
// in the MENU name refuses the field as text however well it repeats, and
// lets it through as a numeric field when every value is a number: a year,
// a month 1..12, or the num_date decimal year the Nextstrain and BEAST
// readers write for Color-by on purpose. Anchored as words, so Updated,
// Candidate and Monthly survive, and Year alone is never a date word.
function testDateIsAMeasurementOrNothing() {
    function candidatesFor(ref, valueOf) {
        var phy = forester.parseNewHampshire('((a,b,c,d,e,f),(g,h,i,j,k,l));', true, false);
        forester.getAllExternalNodes(phy).forEach(function (n, i) {
            n.properties = [{ref: ref, datatype: 'xsd:string', applies_to: 'node', value: valueOf(i)}];
        });
        return forester.visualizationCandidates(phy);
    }
    var AB = function (i) { return (i % 2) ? 'Alpha' : 'Beta'; };
    var refusedAsText = [
        'vipr:Collection_Date', 'repseq:collection_date', 'x:collectionDate', 'x:Collection Date',
        'x:COLLECTION_DATE', 'meta:Collection_Date',
        'nextstrain:date', 'nextstrain:date_added', 'nextstrain:date_submitted',
        'nextstrain:date_released', 'nextstrain:date_updated',
        'x:Date', 'x:Dates', 'x:Sampling_Date', 'x:Release-Date', 'x:date of collection',
        'nextstrain:num_date',  // the name alone does not spare it: its NUMBERS do
        'vipr:Year_Month', 'x:Year-Month', 'x:yearMonth', 'x:YEAR_MONTH', 'x:Month', 'x:Months',
        'x:Collection_Month', 'x:month of sampling'
    ];
    var leaked = refusedAsText.filter(function (r) { return candidatesFor(r, AB).length !== 0; });
    if (leaked.length) {
        console.log('    a date as text was offered: ' + leaked.join(', '));
        return false;
    }
    // a date is refused however well it repeats: four spellings, evenly, is
    // the shape of a clean category and is still refused
    var spellings = ['2016', 'Jan-2006', '14-Jun-2013', '2012-12-2'];
    if (candidatesFor('vipr:Collection_Date', function (i) { return spellings[i % 4]; }).length !== 0) {
        console.log('    a well-repeating date as text was offered');
        return false;
    }
    if (candidatesFor('vipr:Year_Month', function (i) { return '2020_0' + (1 + (i % 4)); }).length !== 0) {
        console.log('    a well-repeating year-month as text was offered');
        return false;
    }
    // "date" or "month" inside a word is not the word; a year or a season is
    // neither
    var kept = ['x:Updated', 'x:Dated', 'x:Candidate', 'x:Datetime', 'x:Validated', 'x:Year',
        'BVBRC:collection_year', 'x:Monthly', 'x:Years', 'ird:FluSeason', 'x:Host'];
    var lost = kept.filter(function (r) { return candidatesFor(r, AB).length !== 1; });
    if (lost.length) {
        console.log('    wrongly refused: ' + lost.join(', '));
        return false;
    }
    // every value a number: a measurement, offered as one
    var years = candidatesFor('vipr:Collection_Date', function (i) { return String(2010 + (i % 4)); });
    if (years.length !== 1 || !years[0].numeric || years[0].colorMode !== 'category') {
        console.log('    a date of plain years should be a numeric candidate: '
            + (years.length ? years[0].numeric + ' ' + years[0].colorMode : 'refused'));
        return false;
    }
    var months = candidatesFor('x:Month', function (i) { return String(1 + (i % 12)); });
    if (months.length !== 1 || !months[0].numeric) {
        console.log('    a month of plain numbers should be a numeric candidate: '
            + (months.length ? months[0].numeric : 'refused'));
        return false;
    }
    var decimal = candidatesFor('nextstrain:num_date', function (i) { return (2020 + i / 12).toFixed(4); });
    if (decimal.length !== 1 || !decimal[0].numeric || decimal[0].values.length !== 12) {
        console.log('    num_date decimal years, all distinct, should be a numeric candidate: '
            + (decimal.length ? decimal[0].numeric + ' ' + decimal[0].values.length : 'refused'));
        return false;
    }
    // one spelling that is not a number spoils the measurement: refused, not
    // offered as a category of twelve
    var mixed = candidatesFor('x:Sampling_Date', function (i) { return i ? String(2010 + (i % 4)) : 'Jan-2006'; });
    if (mixed.length !== 0) {
        console.log('    a date with one non-numeric spelling was offered as ' + mixed[0].colorMode);
        return false;
    }
    // the rule reads the menu name, so the camelCase ref is seen split
    if (forester.propertyDisplayName('x:collectionDate') !== 'Collection Date') {
        console.log('    display name no longer splits camelCase: ' + forester.propertyDisplayName('x:collectionDate'));
        return false;
    }
    // and it is a Color-by rule only: the field is still a label field
    var phy = forester.parseNewHampshire('((a,b),(c,d));', true, false);
    forester.getAllExternalNodes(phy).forEach(function (n, i) {
        n.properties = [{ref: 'vipr:Collection_Date', datatype: 'xsd:string', applies_to: 'node',
            value: spellings[i]}];
    });
    var labels = forester.labelPropertyRefs(phy);
    if (!labels || labels.indexOf('vipr:Collection_Date') < 0) {
        console.log('    Collection_Date should still be a label field: ' + JSON.stringify(labels));
        return false;
    }
    return true;
}

function testRecordKeepingNeverOffered() {
    var excluded = [
        'x:Author', 'x:Authors', 'x:Author(s)', 'x:Abbr Authors', 'x:abbr_authors',
        'x:Submitting-Author', 'x:AUTHOR',
        'x:Set', 'x:Region Set', 'x:region_set', 'x:Region-Set',
        'x:Data use', 'x:Data-Use Terms', 'x:data_use_terms', 'x:DATA USE',
        'x:Accession', 'x:Genbank Accession', 'x:genbank_accession', 'x:Accessions',
        'x:Identifier', 'x:Strain Identifier', 'x:strain-identifier', 'x:Identifiers',
        // a data-use embargo date (BV-BRC restricted_until), in every spelling
        'x:Restricted Until', 'x:restricted_until', 'x:restricted-until', 'x:restrictedUntil',
        'x:RestrictedUntil', 'x:RESTRICTED_UNTIL', 'x:restricteduntil', 'BVBRC:restricted_until',
        // camelCase reaches the user already split -- the ref dataUseTerms is
        // shown as "Data Use Terms" -- so the rule has to see it split too.
        // Matching the raw ref instead is exactly how "Data Use Terms" got
        // offered after the first version of this rule shipped.
        'x:dataUseTerms', 'x:DataUseTerms', 'x:DataUse',
        'x:AbbrAuthors', 'x:abbrAuthors', 'x:submittingAuthor',
        'x:RegionSet', 'x:regionSet',
        'x:GBAccession', 'x:gbAccession', 'x:strainIdentifier'
    ];
    var kept = [
        'x:Authority',      // contains "author", not as a word
        'x:Dataset',        // contains "set", not as a word
        'x:Subset',
        'x:Settings',
        'x:Data usage',     // not the phrase "data use"
        'x:Restricted',     // not the phrase "restricted until"
        'x:Unrestricted', 'x:Restriction',
        'x:Metadata',
        'x:Host', 'x:Country', 'x:Species'
    ];

    // Two values, evenly split: a distribution that is a perfectly good
    // candidate, so anything dropped is dropped by NAME and nothing else.
    function candidatesFor(refs) {
        var phy = forester.parseNewHampshire('((a,b,c,d),(e,f,g,h));', true, false);
        forester.getAllExternalNodes(phy).forEach(function (n, i) {
            n.properties = refs.map(function (r) {
                return {ref: r, datatype: 'xsd:string', applies_to: 'node',
                        value: (i < 4) ? 'Alpha' : 'Beta'};
            });
        });
        return forester.visualizationCandidates(phy).map(function (c) {
            return c.ref || c.id;
        });
    }

    var leaked = candidatesFor(excluded);
    if (leaked.length) {
        console.log('    offered but should not be: ' + leaked.join(', '));
        return false;
    }
    var offered = candidatesFor(kept);
    var lost = kept.filter(function (r) { return offered.indexOf(r) < 0; });
    if (lost.length) {
        console.log('    wrongly excluded: ' + lost.join(', '));
        return false;
    }

    // The rule reads the name the MENU shows, so these must agree. If
    // prettifyVisLabel ever stops splitting camelCase, the exclusions above
    // go quiet rather than wrong, and this line is what says so.
    if (forester.propertyDisplayName('x:dataUseTerms') !== 'Data Use Terms'
        || forester.propertyDisplayName('x:AbbrAuthors') !== 'Abbr Authors') {
        console.log('    display name no longer splits camelCase: '
            + forester.propertyDisplayName('x:dataUseTerms'));
        return false;
    }
    return true;
}

// "In-Group" is offered but never leads. The viewer applies candidates[0] on
// load (archaeopteryx.js: _vis.autoColorId = _vis.candidates[0].id, guarded
// only against a WIDE field), so "never first" and "never auto-applied" are
// the same statement about ordering -- which is why this tests the order.
function testInGroupOfferedButNotFirst() {
    function candidatesFor(refs) {
        var phy = forester.parseNewHampshire('((a,b,c,d),(e,f,g,h));', true, false);
        forester.getAllExternalNodes(phy).forEach(function (n, i) {
            n.properties = refs.map(function (r) {
                return {ref: r, datatype: 'xsd:string', applies_to: 'node',
                        value: (i < 4) ? 'Alpha' : 'Beta'};
            });
        });
        return forester.visualizationCandidates(phy);
    }

    var spellings = ['x:In-Group', 'x:InGroup', 'x:In Group', 'x:in_group',
                     'x:ingroup', 'x:Ingroup', 'x:IN-GROUP',
                     'x:Out-Group', 'x:OutGroup', 'x:Out Group', 'x:out_group',
                     'x:outgroup', 'x:Outgroup', 'x:OUT-GROUP',
                     'x:In-Groups', 'x:Outgroups'];

    for (var i = 0; i < spellings.length; ++i) {
        var ig = spellings[i];
        // Alongside an ordinary field of the SAME distribution: still offered,
        // but must not lead. The companion is "Zone" on purpose -- scores tie,
        // so the comparator falls through to the label, and "in group" sorts
        // BEFORE "zone". Only the tier can put Zone first, so this fails if the
        // tier is removed. (A first version paired it with "Host", which wins
        // the alphabetical tie-break on its own and passed with the tier gone.)
        var cands = candidatesFor([ig, 'x:Zone']);
        var refs = cands.map(function (c) { return c.ref; });
        if (refs.indexOf(ig) < 0) {
            console.log('    ' + ig + ' not offered at all');
            return false;
        }
        if (cands[0].ref !== 'x:Zone') {
            console.log('    ' + ig + ' led the list: ' + refs.join(', '));
            return false;
        }

        // alone, it is all there is -- so it leads, and must be applicable
        // (the viewer declines only a wide field)
        var only = candidatesFor([ig]);
        if (only.length !== 1 || only[0].ref !== ig) {
            console.log('    ' + ig + ' alone did not produce itself: ' + only.length);
            return false;
        }
        if (only[0].wide) {
            console.log('    ' + ig + ' alone reads as wide, so it would not be applied');
            return false;
        }
    }

    // controls: neither word alone is enough
    var ctl = candidatesFor(['x:Group', 'x:Host']);
    if (ctl[0].ref !== 'x:Group') {
        console.log('    plain "Group" was deprioritized: ' + ctl.map(function (c) { return c.ref; }).join(', '));
        return false;
    }
    // and neither half is enough on its own, nor a word that merely starts
    // with one of them
    // "Within Group" is the one that matters: it CONTAINS the substring
    // "in group", so it passes an unanchored rule and fails a word-anchored
    // one. Without it, dropping the anchors left this test green.
    var singles = ['x:In', 'x:Out', 'x:Outcome', 'x:Grouping', 'x:Output',
                   'x:Ingredient', 'x:Within Group', 'x:Within-Group'];
    for (var j = 0; j < singles.length; ++j) {
        var lead = candidatesFor([singles[j], 'x:Zone'])[0].ref;
        if (lead !== singles[j]) {
            console.log('    ' + singles[j] + ' was wrongly demoted');
            return false;
        }
    }
    return true;
}

function testInternalLabelsAsConfidence() {
    function promoted(nh, mode) {
        var phy = forester.parseNewHampshire(nh, true, false);
        var n = forester.promoteInternalLabelsToConfidence(phy, mode);
        return {n: n, phy: phy};
    }
    var cases = [
        // nh, mode, promoted
        ['((A,B)100,(C,D)56);',        'auto',   2],  // ordinary bootstrap
        ['((A,B)0.98,(C,D)0.72);',     'auto',   2],  // posteriors
        ['((A,B)1000,(C,D)870);',      'auto',   2],  // 0-1000 scale (MrBayes)
        ['((A,B)Clade_I,(C,D)100);',   'auto',   0],  // MIXED: all-or-nothing refuses
        ['((A,B)Clade_I,(C,D)100);',   'confidence', 1],  // ... but Always is per-node
        ['((A,B)Mammalia,(C,D)Aves);', 'auto',   0],  // real clade names
        ['((A,B)Mammalia,(C,D)Aves);', 'confidence', 0],  // Always is numeric-only: still safe
        ['((A,B)9606,(C,D)10090);',    'auto',   0],  // taxids: outside [0,1000]
        ['((A,B)9606,(C,D)10090);',    'confidence', 2],  // ... Always is unbounded, by design
        ['((A,B)1,((C,D)2,(E,F)3));',  'auto',   0],  // clade NUMBERING 1..N, not support
        ['((A,B)100,C);',              'auto',   0],  // a lone label is not enough
        ['((A,B)[100],(C,D)95);',      'auto',   1],  // ... unless corroborated by a real confidence
        ['((A,B)100,(C,D)56);',        'label',  0]
    ];
    for (var i = 0; i < cases.length; ++i) {
        var c = cases[i];
        var r = promoted(c[0], c[1]);
        if (r.n !== c[2]) {
            console.log('    ' + c[0] + ' [' + c[1] + '] promoted ' + r.n + ' expected ' + c[2]);
            return false;
        }
    }
    // The ROOT is never promoted: a confidence belongs to the branch above a
    // node and the root has none, so ")99;" is the tree's name, not support.
    var rooted = promoted('((A,B)100,(C,D)56)99;', 'auto');
    var root = forester.getTreeRoot(rooted.phy);
    if (rooted.n !== 2 || root.name !== '99' || (root.confidences && root.confidences.length)) {
        console.log('    root promoted: n=' + rooted.n + ' name=' + root.name);
        return false;
    }
    // Promotion MOVES -- the label is cleared, or the value draws twice.
    var inner = forester.getAllNodes(rooted.phy).filter(function (n) {
        return (n.children || n._children) && n !== root;
    });
    for (var j = 0; j < inner.length; ++j) {
        if (inner[j].name !== '' || !inner[j].confidences || inner[j].confidences.length !== 1) {
            console.log('    promotion did not move the label: ' + JSON.stringify(inner[j].name));
            return false;
        }
        if (inner[j].confidences[0].type !== '') {
            // unset on purpose: the value cannot tell bootstrap from posterior
            // from aLRT, and a wrong type in a published figure is worse.
            console.log('    confidence type should be unset, got ' + inner[j].confidences[0].type);
            return false;
        }
    }
    return true;
}

// The promotion has to sit where EVERY entry point passes through it --
// parseTree dispatches by calling parseNewHampshire / parseNexus by name, and
// docs/open.html calls parseTree directly rather than launchArchaeopteryx.
function testInternalLabelsWiring() {
    global.d3 = global.d3 || {};
    global.forester = global.forester || forester;
    global.phyloXml = global.phyloXml || px;
    var aptx = require('../archaeopteryx').archaeopteryx;

    function internalNames(phy) {
        var root = forester.getTreeRoot(phy);
        return forester.getAllNodes(phy).filter(function (n) {
            return (n.children || n._children) && n !== root;
        }).map(function (n) { return n.name; }).sort().join(',');
    }
    // Newick, through the wrapper: promoted by default.
    var phy = aptx.parseNewHampshire('((A,B)100,(C,D)56);');
    if (internalNames(phy) !== ',' || phy.confidencesFromInternalLabels !== 2) {
        console.log('    newick wrapper: names="' + internalNames(phy)
            + '" marker=' + phy.confidencesFromInternalLabels);
        return false;
    }
    // Nexus: its tree statement IS Newick, so it has always had the same bug.
    phy = aptx.parseTree('', '#NEXUS\nBegin Trees;\n Tree t=((A,B)100,(C,D)56);\nEnd;\n');
    if (phy.confidencesFromInternalLabels !== 2) {
        console.log('    nexus not promoted: ' + phy.confidencesFromInternalLabels);
        return false;
    }
    // 'label' turns it off through the same door.
    phy = aptx.parseTree('t.nwk', '((A,B)100,(C,D)56);', true, 'label');
    if (internalNames(phy) !== '100,56' || phy.confidencesFromInternalLabels !== undefined) {
        console.log('    never still promoted: ' + internalNames(phy));
        return false;
    }
    // The retired positional boolean maps to 'confidence', NOT to 'auto' -- a
    // caller who had true and silently landed on auto would lose promotions
    // on a mixed tree.
    phy = aptx.parseTree('t.nwk', '((A,B)Clade_I,(C,D)100);', true, true);
    if (phy.confidencesFromInternalLabels !== 1) {
        console.log('    legacy true did not map to always: ' + phy.confidencesFromInternalLabels);
        return false;
    }
    // phyloXML carries real confidences: promoting there would corrupt, not fix.
    phy = aptx.parseTree('', '<phyloxml xmlns="http://www.phyloxml.org"><phylogeny rooted="true">'
        + '<clade><clade><name>7</name><clade><name>a</name></clade>'
        + '<clade><name>b</name></clade></clade></clade></phylogeny></phyloxml>');
    if (phy.confidencesFromInternalLabels !== undefined) {
        console.log('    phyloXML should not be promoted');
        return false;
    }
    // The two mutually-exclusive parse flags no longer throw (forester-Java
    // never had that guard, so it was never part of the shared contract).
    forester.parseNewHampshire('((A,B)100,(C,D)56);', true, true);
    return true;
}

function testPhylogramBranchCounts() {
    // Mirrors the decision in archaeopteryx.js (search PHYLOGRAM_MIN_BRANCH_FRACTION).
    // If that expression changes, change this with it -- deliberately.
    function decide(b) {
        var scaleBearing = b.internalBranchCount > 0;
        var measured = scaleBearing ? b.internalBranchesWithLength : b.branchesWithLength;
        var denom = scaleBearing ? b.internalBranchCount : b.branchCount;
        return b.branchLengths === true && denom > 0 && (measured / denom) > 0.5;
    }
    function props(nh) {
        return forester.collectBasicTreeProperties(forester.parseNewHampshire(nh, true, false));
    }
    var cases = [
        // nh, branchCount, withLength, internalCount, internalWithLength, phylogram
        ['((A:1,B:1)x:1,(C:1,D:1)y:1);', 6, 6, 2, 2, true],   // fully measured
        ['((A,B)x:1,(C,D)y:1);',         6, 2, 2, 2, true],   // THE REPORTED SHAPE: bare tips, measured internals
        ['((A:1,B:1)x,(C:1,D:1)y);',     6, 4, 2, 0, false],  // measured tips, bare internals -> no scale
        ['((A:1,B:1)x:0,(C:1,D:1)y:0);', 6, 6, 2, 2, true],   // explicit ZERO internals are measured
        ['((A,B)x,(C,D)y);',             6, 0, 2, 0, false],  // true cladogram
        ['(A:1,B:1,C:1);',               3, 3, 0, 0, true],   // star tree: no internals, judge the tips
        ['((A:1,B:1)x:1,(C:1,D:1)y:1):5;', 6, 6, 2, 2, true]  // a length ON THE ROOT is not counted
    ];
    for (var i = 0; i < cases.length; ++i) {
        var c = cases[i];
        var b = props(c[0]);
        var got = [b.branchCount, b.branchesWithLength, b.internalBranchCount, b.internalBranchesWithLength];
        var want = [c[1], c[2], c[3], c[4]];
        if (got.join(',') !== want.join(',')) {
            console.log('    ' + c[0] + ' counts ' + got.join(',') + ' expected ' + want.join(','));
            return false;
        }
        if (decide(b) !== c[5]) {
            console.log('    ' + c[0] + ' phylogram=' + decide(b) + ' expected ' + c[5]);
            return false;
        }
    }
    // An explicit zero is a MEASUREMENT, which is the distinction the old
    // numerator missed: it counted only positive lengths, so a tree writing its
    // polytomies as zero-length internal branches opened as a cladogram. The
    // table above covers the shape; this pins the decision itself, since that
    // is the behaviour anyone changing the counting would break.
    var z = props('((A:1,B:1)x:0,(C:1,D:1)y:0);');
    if (z.internalBranchesWithLength !== 2 || z.branchesWithLength !== 6) {
        console.log('    zero-length internals: internal measured=' + z.internalBranchesWithLength
            + ' all measured=' + z.branchesWithLength + ' (expected 2 / 6)');
        return false;
    }
    if (decide(z) !== true) {
        console.log('    a tree of zero-length internal branches is still a phylogram');
        return false;
    }
    return true;
}

function testParseTreeContentSniffing() {
    global.d3 = global.d3 || {};
    global.forester = global.forester || forester;
    global.phyloXml = global.phyloXml || px;
    var aptx = require('../archaeopteryx').archaeopteryx;
    var xml = '\n  <phyloxml xmlns="http://www.phyloxml.org">'
        + '<phylogeny rooted="true"><clade>'
        + '<clade><name>a</name></clade><clade><name>b</name></clade>'
        + '</clade></phylogeny></phyloxml>';
    var phy = aptx.parseTree('', xml);
    var ext = forester.getAllExternalNodes(phy);
    if (ext.length !== 2) {
        console.log('    pasted phyloXML: ' + ext.length + ' external nodes');
        return false;
    }
    var names = ext.map(function (n) { return n.name; }).sort().join(',');
    if (names !== 'a,b') {
        console.log('    pasted phyloXML names: ' + names);
        return false;
    }
    phy = aptx.parseTree('', '#NEXUS\nBegin Trees;\n Tree t=(a:1,b:2);\nEnd;\n');
    if (forester.getAllExternalNodes(phy).length !== 2) {
        console.log('    pasted Nexus misrouted');
        return false;
    }
    // routing proof for JSON: an invalid doc must fail in the AUSPICE parser
    var m;
    try { aptx.parseTree('', '{"x": 1}'); m = null; } catch (e) { m = e.message || String(e); }
    if (!m || m.indexOf('Auspice') < 0) {
        console.log('    pasted JSON routing: ' + m);
        return false;
    }
    phy = aptx.parseTree('', '(a,b);');
    return forester.getAllExternalNodes(phy).length === 2;
}


// Property VALUES named after Object.prototype members ("toString",
// "__proto__", "constructor") crashed visualizationCandidates -- and with it
// launch() -- through plain-object lookup maps returning inherited members.
// They are ordinary category values now (and "__proto__" folds to "Proto"
// via the underscore fold). Nothing may leak onto Object.prototype either.
function testAuditPrototypeValueNames() {
    var phy = starTree(['toString', 'toString', '__proto__', '__proto__', 'constructor', 'valueOf'], 'x:Host');
    var cands = forester.visualizationCandidates(phy);
    if (cands.length !== 1) {
        console.log('    candidates: ' + cands.length);
        return false;
    }
    var vals = cands[0].values.slice().sort().join(',');
    if (vals !== 'Constructor,Proto,ToString,ValueOf') {
        console.log('    values: ' + vals);
        return false;
    }
    return ({}).nodes === undefined && ({}).count === undefined && ({}).spellings === undefined;
}

// parseTrees returns EVERY tree the data holds -- a Nexus TREES block, a
// New Hampshire text with several ';'-terminated trees, a phyloXML with
// several phylogenies -- and parseTree the first of them, so a file that
// used to show only its first (or, for Newick, its LAST) tree now offers
// all of them. The internal-label promotion and the parent links reach
// every tree of the list, not just the first.
function testParseTrees() {
    global.d3 = global.d3 || {};
    global.forester = global.forester || forester;
    global.phyloXml = global.phyloXml || px;
    var aptx = require('../archaeopteryx').archaeopteryx;
    var tips = function (phy) {
        return forester.getAllExternalNodes(phy).map(function (n) { return n.name; }).sort().join(',');
    };
    // four tips each: the 'auto' promotion wants more than one labelled node
    var nex = '#NEXUS\nBegin Trees;\n Tree first=((a,b)95,(c,d)90);\n Tree second=((e,f)80,(g,h)70);\nEnd;\n';
    var nexTrees = aptx.parseTrees('t.nex', nex);
    if (nexTrees.length !== 2 || nexTrees[0].name !== 'first' || nexTrees[1].name !== 'second' || tips(nexTrees[1]) !== 'e,f,g,h') {
        console.log('    nexus: ' + nexTrees.length + ' trees');
        return false;
    }
    if (!nexTrees[1].confidencesFromInternalLabels) {
        console.log('    the promotion skipped tree 2 of the Nexus');
        return false;
    }
    var nh = aptx.parseTrees('t.nwk', '((a,b)90,(c,d)80);\n((e,f)70,(g,h)60);\n((i,j),k);');
    if (nh.length !== 3 || tips(nh[0]) !== 'a,b,c,d' || tips(nh[2]) !== 'i,j,k' || !nh[1].confidencesFromInternalLabels) {
        console.log('    newick: ' + nh.length + ' trees');
        return false;
    }
    if (tips(aptx.parseTree('t.nwk', '((a,b),c);\n((d,e),f);')) !== 'a,b,c') {
        console.log('    parseTree did not return the first tree');
        return false;
    }
    var xml = '<phyloxml xmlns="http://www.phyloxml.org">'
        + '<phylogeny rooted="true"><name>T1</name><clade><clade><name>a</name></clade><clade><name>b</name></clade></clade></phylogeny>'
        + '<phylogeny rooted="true"><name>T2</name><clade><clade><name>c</name></clade><clade><name>d</name></clade></clade></phylogeny>'
        + '</phyloxml>';
    var xmlTrees = aptx.parseTrees('', xml);
    if (xmlTrees.length !== 2 || xmlTrees[1].name !== 'T2' || tips(xmlTrees[1]) !== 'c,d') {
        console.log('    phyloxml: ' + xmlTrees.length + ' trees');
        return false;
    }
    if (!xmlTrees[1].children[0].parent) {
        console.log('    parents not added on phylogeny 2');
        return false;
    }
    return aptx.parseTree('', xml).name === 'T1';
}

// launch() takes a tree or a list of trees: an empty list and a broken
// member are refused by name (the member by its position), the single-tree
// wording is unchanged, and a list of good trees gets exactly as far as a
// single tree does here (to the d3 / container checks).
function testLaunchTreeList() {
    global.d3 = global.d3 || {};
    global.forester = global.forester || forester;
    global.phyloXml = global.phyloXml || px;
    var aptx = require('../archaeopteryx').archaeopteryx;
    var tree = {children: [{}]};
    function thrown(fn) {
        try { fn(); return null; } catch (e) { return e.message || String(e); }
    }
    var m = thrown(function () { aptx.launch('#x', [], {}); });
    if (!m || m.indexOf('list is empty') < 0) {
        console.log('    empty list: ' + m);
        return false;
    }
    m = thrown(function () { aptx.launch('#x', [tree, {}], {}); });
    if (!m || m.indexOf('tree 2 of 2 is empty') < 0) {
        console.log('    broken member: ' + m);
        return false;
    }
    m = thrown(function () { aptx.launch('#x', {}, {}); });
    if (!m || m.indexOf('input tree is empty') < 0) {
        console.log('    single wording: ' + m);
        return false;
    }
    var single = thrown(function () { aptx.launch('#x', tree, {}); });
    var list = thrown(function () { aptx.launch('#x', [tree, tree], {}); });
    if (single === null || single !== list) {
        console.log('    single: ' + single + ' / list: ' + list);
        return false;
    }
    return true;
}

// A view survives its hash form: every key, a value with spaces, '&', '='
// and a non-ASCII letter, an empty show list (a fact, not an omission);
// refs keep their ':' and lists their ',' readable; junk decodes to
// nothing rather than to garbage, and a key the decoder does not know is
// dropped.
// Every key getViewState can write has to be one the hash codec knows. The
// two halves drifted apart in silence: the heat map's four keys and the
// alignment logo survived getViewState/applyViewState -- what an embedder
// uses -- and were dropped from the URL hash, which is what "Copy link to
// this view" produces and what the README promised reproduced the figure.
// A round trip cannot catch that on its own, because the test's own sample
// state goes stale the same way; this reads the writer and asks the codec.
function testEveryViewKeyIsInTheCodec() {
    var src = fs.readFileSync(pth.join(__dirname, '..', 'archaeopteryx.js'), 'utf8');
    var start = src.indexOf('function getViewState()');
    if (start < 0) {
        console.log('    getViewState not found -- has it been renamed?');
        return false;
    }
    // to the next top-level function declaration at the same indent
    var end = src.indexOf('\n    function ', start + 10);
    var body = src.substring(start, end > 0 ? end : src.length);
    var written = {};
    var re = /\bs\.([A-Za-z][A-Za-z0-9]*)\s*=[^=]/g;
    var m;
    while ((m = re.exec(body)) !== null) {
        written[m[1]] = true;
    }
    if (Object.keys(written).length < 10) {
        console.log('    only found ' + Object.keys(written).length + ' keys -- the scan is broken, not the code');
        return false;
    }
    var lists = ['VIEW_TEXT_KEYS', 'VIEW_INT_KEYS', 'VIEW_NUMBER_KEYS', 'VIEW_BOOL_KEYS', 'VIEW_LIST_KEYS'];
    var known = {show: true, collapsed: true, searchA: true, searchB: true};   // handled by name
    lists.forEach(function (name) {
        var i = src.indexOf('const ' + name + ' =');
        if (i < 0) {
            return;
        }
        var decl = src.substring(i, src.indexOf(';', i));
        (decl.match(/'[^']+'/g) || []).forEach(function (q) {
            known[q.replace(/'/g, '')] = true;
        });
    });
    var missing = Object.keys(written).filter(function (k) { return !known[k]; });
    if (missing.length > 0) {
        console.log('    getViewState writes keys the hash codec drops: ' + missing.join(', '));
        return false;
    }
    return true;
}

function testViewStateCodec() {
    global.d3 = global.d3 || {};
    global.forester = global.forester || forester;
    global.phyloXml = global.phyloXml || px;
    var aptx = require('../archaeopteryx').archaeopteryx;
    var canon = function (o) {
        return JSON.stringify(o, function (k, v) {
            if (v && typeof v === 'object' && !Array.isArray(v)) {
                var out = {};
                Object.keys(v).sort().forEach(function (key) { out[key] = v[key]; });
                return out;
            }
            return v;
        });
    };
    var state = {tree: 2, layout: 'circular', display: 'cladogram', order: 'desc', root: 'midpoint',
        subtree: 17, collapsed: [3, 44, 128], colorBy: 'tax:common_name', shapeBy: 'meta:Host',
        show: ['name', 'external', 'custom:x'], font: 9.5, node: 3, branch: 1.5, rotation: -3,
        horizontalLabels: true, msa: false, domains: true, domainLabels: 'legend', domainGlow: false,
        domainEvalue: -3, timeAxis: true, timeGrid: false, scale: 'divergence',
        msaLogo: true, heatmap: true, heatmapOrder: 'clustered-presence',
        heatmapManual: ['meta:recA', 'meta:gyrA'],
        searchA: {field: 'Any Text', mode: 'regex', value: 'a b&c=d \u00e9'},
        searchB: {field: 'meta:Score', mode: 'range', value: '1', value2: '2.5'},
        combine: 'and', matchCase: true, inverse: false};
    var enc = aptx.encodeViewState(state);
    if (enc.indexOf('#') >= 0 || enc.indexOf(' ') >= 0 || enc.indexOf('colorBy=tax:common_name') < 0
        || enc.indexOf('collapsed=3,44,128') < 0 || enc.indexOf('a=a+b%26c%3Dd+%C3%A9') < 0
        || enc.indexOf('af=Any+Text') < 0 || enc.indexOf('msa=0') < 0
        || enc.indexOf('heatmapManual=meta:recA,meta:gyrA') < 0 || enc.indexOf('scale=divergence') < 0) {
        console.log('    encoded: ' + enc);
        return false;
    }
    var back = aptx.decodeViewState('#' + enc);
    if (canon(back) !== canon(state)) {
        console.log('    round trip differs:\n    ' + canon(back) + '\n    ' + canon(state));
        return false;
    }
    var none = aptx.decodeViewState(aptx.encodeViewState({show: []}));
    if (!none || !Array.isArray(none.show) || none.show.length !== 0) {
        console.log('    empty show list lost: ' + JSON.stringify(none));
        return false;
    }
    if (aptx.decodeViewState('') !== null || aptx.decodeViewState('#') !== null || aptx.decodeViewState(null) !== null
        || aptx.decodeViewState('garbage') !== null || aptx.decodeViewState('font=abc&tree=x&layout=') !== null) {
        console.log('    junk decoded to something');
        return false;
    }
    var partial = aptx.decodeViewState('foo=1&layout=unrooted&%E0%A4%A=1');
    if (!partial || partial.layout !== 'unrooted' || Object.keys(partial).length !== 1) {
        console.log('    unknown keys: ' + JSON.stringify(partial));
        return false;
    }
    // a MAD root and the MAD Values checkbox ride along like the rest
    var mad = aptx.decodeViewState('#' + aptx.encodeViewState({root: 'mad', show: ['madValues', 'confidence']}));
    if (!mad || mad.root !== 'mad' || mad.show.join() !== 'madValues,confidence') {
        console.log('    MAD view: ' + JSON.stringify(mad));
        return false;
    }
    return aptx.encodeViewState(null) === '' && aptx.encodeViewState({}) === '';
}

// The two view config keys are validated like the rest: a wrong type is
// refused by name, a good one reaches the container check as any launch
// does here.
function testViewConfigKeys() {
    global.d3 = global.d3 || {};
    global.forester = global.forester || forester;
    global.phyloXml = global.phyloXml || px;
    var aptx = require('../archaeopteryx').archaeopteryx;
    var tree = {children: [{}]};
    function thrown(fn) {
        try { fn(); return null; } catch (e) { return e.message || String(e); }
    }
    var m = thrown(function () { aptx.launch('#x', tree, {view: 'circular'}); });
    if (!m || m.indexOf('"view"') < 0) {
        console.log('    view as a string: ' + m);
        return false;
    }
    m = thrown(function () { aptx.launch('#x', tree, {onViewChange: 'x'}); });
    if (!m || m.indexOf('"onViewChange"') < 0) {
        console.log('    onViewChange as a string: ' + m);
        return false;
    }
    var plain = thrown(function () { aptx.launch('#x', tree, {}); });
    var withView = thrown(function () {
        aptx.launch('#x', tree, {view: {layout: 'circular', show: []}, onViewChange: function () {}});
    });
    if (plain === null || plain !== withView) {
        console.log('    plain: ' + plain + ' / with view: ' + withView);
        return false;
    }
    return true;
}

// panelDensity is checked at the call like the view keys, so an embedder's
// typo fails where they can see it: a bad value is refused BY NAME, and both
// good ones reach the container check as any launch does here.
function testPanelDensityConfig() {
    global.d3 = global.d3 || {};
    global.forester = global.forester || forester;
    global.phyloXml = global.phyloXml || px;
    var aptx = require('../archaeopteryx').archaeopteryx;
    var tree = {children: [{}]};
    function thrown(fn) {
        try { fn(); return null; } catch (e) { return e.message || String(e); }
    }
    var m = thrown(function () { aptx.launch('#x', tree, {panelDensity: 'tiny'}); });
    if (!m || m.indexOf('"panelDensity"') < 0) {
        console.log('    a bad density: ' + m);
        return false;
    }
    var plain = thrown(function () { aptx.launch('#x', tree, {}); });
    var compact = thrown(function () { aptx.launch('#x', tree, {panelDensity: 'compact'}); });
    var roomy = thrown(function () { aptx.launch('#x', tree, {panelDensity: 'comfortable'}); });
    if (plain === null || plain !== compact || plain !== roomy) {
        console.log('    plain: ' + plain + ' / compact: ' + compact + ' / comfortable: ' + roomy);
        return false;
    }
    return true;
}

console.log("\naudit regressions\n");

runTest("audit: Infinity dates      : ", testAuditInfinityDates);
runTest("audit: sparse field budget : ", testAuditSparseFieldNeverWins);
runTest("audit: msa guards + freeze : ", testAuditMsaGuards);
runTest("audit: residue info parity : ", testAuditResidueInfoParity);
runTest("audit: conservation detail : ", testAuditConservationDetails);
runTest("audit: geo window queries  : ", testAuditGeoWindows);
runTest("audit: underscore fold     : ", testAuditUnderscoreFold);
runTest("audit: nodeVis stays dead  : ", testNodeVisualizationsStayRemoved);
runTest("audit: launch API guards   : ", testLaunchApiValidation);
runTest("brackets flag retired   : ", testBracketsFlagRetired);
runTest("nodeLabels removed       : ", testNodeLabelsRemoved);
runTest("refused launch: no trace : ", testRefusedLaunchTouchesNothing);
runTest("property display name    : ", testPropertyDisplayName);
runTest("taxon id never offered   : ", testTaxonIdNeverOffered);
runTest("record-keeping refs never offered: ", testRecordKeepingNeverOffered);
runTest("a date is a measurement or nothing: ", testDateIsAMeasurementOrNothing);
runTest("in-group offered, never first : ", testInGroupOfferedButNotFirst);
runTest("sparse ranked, not refused  : ", testSparseFieldsRankedNotRefused);
runTest("joint contract fixture    : ", testJointContractFixture);
runTest("joint contract, data half : ", testJointContractTrees);
runTest("joint contract, pangenome : ", testPangenomeJointContract);
runTest("multi-value refusal edges : ", testMultiValueRefusalEdges);
runTest("internal labels as conf : ", testInternalLabelsAsConfidence);
runTest("internal labels wiring  : ", testInternalLabelsWiring);
runTest("phylogram branch counts : ", testPhylogramBranchCounts);
runTest("parseTree content sniff    : ", testParseTreeContentSniffing);
runTest("parseTrees: every tree     : ", testParseTrees);
runTest("launch: a list of trees    : ", testLaunchTreeList);
runTest("view state <-> hash string : ", testViewStateCodec);
runTest("every view key in the codec: ", testEveryViewKeyIsInTheCodec);
runTest("view config keys           : ", testViewConfigKeys);
runTest("panelDensity config key    : ", testPanelDensityConfig);
runTest("audit: proto-named values  : ", testAuditPrototypeValueNames);
runTest("a download carries support: ", testDownloadsCarrySupportByDefault);
runTest("zero is a value, not absent: ", testZeroIsAValueNotAbsence);
runTest("alignedMolSeqs needs a length: ", testAlignedFlagIsNeverReadAlone);
runTest("versions agree           : ", testVersionsAgree);
runTest("a shape's paint is inline : ", testShapePaintIsNeverAnAttribute);
runTest("a file's paint is attributes : ", testFilePaintIsAttributes);

if (_testFailures > 0) {
    console.log("\n" + _testFailures + " test(s) FAILED");
    process.exit(1);
} else {
    console.log("\nAll tests passed");
}

// The version appears in FIVE places and they must agree: package.json, the
// VERSION constant the About box and the control-panel button display, the
// header comment of each library file, and forester.VERSION (2026-10-09: what
// archaeopteryx.doctor compares the viewer's own against, so a forester.js
// left one release behind would light the diagnostics dot on every page). 3.2.0 shipped to npm with VERSION
// still reading '3.1.0' because the release bumped the headers and missed the
// constant, and nothing failed. This is that check.
function testVersionsAgree() {
    var fs = require('fs');
    var pth = require('path');
    var root = pth.join(__dirname, '..');
    var expected = JSON.parse(fs.readFileSync(pth.join(root, 'package.json'), 'utf8')).version;

    var apx = fs.readFileSync(pth.join(root, 'archaeopteryx.js'), 'utf8');
    var m = apx.match(/const VERSION = '([^']+)'/);
    if (!m) {
        console.log('    no VERSION constant found in archaeopteryx.js');
        return false;
    }
    if (m[1] !== expected) {
        console.log('    archaeopteryx.js VERSION is ' + m[1] + ', package.json says ' + expected);
        return false;
    }
    var fv = fs.readFileSync(pth.join(root, 'forester.js'), 'utf8').match(/^ {4}forester\.VERSION = '([^']+)';$/m);
    if (!fv) {
        console.log('    no forester.VERSION assignment found in forester.js');
        return false;
    }
    if (fv[1] !== expected) {
        console.log('    forester.VERSION is ' + fv[1] + ', package.json says ' + expected);
        return false;
    }
    var files = ['archaeopteryx.js', 'forester.js'];
    for (var i = 0; i < files.length; ++i) {
        var txt = fs.readFileSync(pth.join(root, files[i]), 'utf8');
        var h = txt.match(/^\/\/ v ([0-9][^\s]*)$/m);
        if (!h) {
            console.log('    no "// v X.Y.Z" header in ' + files[i]);
            return false;
        }
        if (h[1] !== expected) {
            console.log('    ' + files[i] + ' header is ' + h[1] + ', package.json says ' + expected);
            return false;
        }
    }
    return true;
}

// A field covering less than 2/3 of the tips used to be REFUSED outright. It
// is ranked last instead, matching the desktop, which has done it that way
// since 0.11.133 for the reason that turns out to be measurable: someone
// hand-annotates a subset precisely because it is worth marking.
//
// The refusal cost real data. On the 13,246-tip BV-BRC flu tree, Country
// (8,031 covered, 28 values) and Region (8,030, 13 values) both sit at 61%
// and were missing from the menu entirely -- the two fields a phylogeography
// user reaches for first, gone from our own flagship demo, invisibly.
function testSparseFieldsRankedNotRefused() {
    // 30 tips. "Dense" covers all of them but is 28/30 one value, so it scores
    // badly (~0.2); "Sparse" covers 18 (60%, under the bar) but splits evenly,
    // so it scores ~0.6. The sparse field therefore OUTSCORES the dense one,
    // and only the tier can put it last -- which is the point. A first version
    // of this fixture had the sparse field scoring lower, so it sorted last
    // whether or not the tier existed, and removing the tier left the test
    // green.
    function build() {
        var tips = [];
        for (var i = 0; i < 30; ++i) { tips.push('t' + i); }
        var phy = forester.parseNewHampshire('(' + tips.join(',') + ');', true, false);
        forester.getAllExternalNodes(phy).forEach(function (n, i) {
            n.properties = [{ref: 'x:Dense', datatype: 'xsd:string', applies_to: 'node',
                             value: (i < 28) ? 'A' : 'B'}];
            if (i < 18) {
                n.properties.push({ref: 'x:Sparse', datatype: 'xsd:string', applies_to: 'node',
                                   value: (i % 2) ? 'P' : 'Q'});
            }
        });
        return phy;
    }

    var cands = forester.visualizationCandidates(build());
    var refs = cands.map(function (c) { return c.ref; });

    if (refs.indexOf('x:Sparse') < 0) {
        console.log('    a 60%-covered field was refused: ' + refs.join(', '));
        return false;
    }
    if (cands[0].ref !== 'x:Dense') {
        console.log('    the sparse field led the list: ' + refs.join(', '));
        return false;
    }
    if (refs[refs.length - 1] !== 'x:Sparse') {
        console.log('    the sparse field did not sort last: ' + refs.join(', '));
        return false;
    }
    if (!cands[cands.length - 1].sparse) {
        console.log('    the sparse field is not flagged sparse');
        return false;
    }

    // alone, it is all there is -- offered AND applicable, since the legend
    // carries a "no value" row for the tips it does not cover
    var tips2 = [];
    for (var j = 0; j < 30; ++j) { tips2.push('u' + j); }
    var only = forester.parseNewHampshire('(' + tips2.join(',') + ');', true, false);
    forester.getAllExternalNodes(only).forEach(function (n, i) {
        n.properties = (i < 18)
            ? [{ref: 'x:Sparse', datatype: 'xsd:string', applies_to: 'node', value: (i % 2) ? 'P' : 'Q'}]
            : [];
    });
    var alone = forester.visualizationCandidates(only);
    if (alone.length !== 1 || alone[0].ref !== 'x:Sparse') {
        console.log('    alone, the sparse field produced ' + alone.length + ' candidates');
        return false;
    }
    if (alone[0].wide) {
        console.log('    alone, it reads as wide, so the viewer would decline to apply it');
        return false;
    }

    // and the bar itself is unchanged: 20/30 is not sparse, 19/30 is
    function sparseAt(k) {
        var t = [];
        for (var m = 0; m < 30; ++m) { t.push('v' + m); }
        var phy = forester.parseNewHampshire('(' + t.join(',') + ');', true, false);
        forester.getAllExternalNodes(phy).forEach(function (n, i) {
            n.properties = (i < k)
                ? [{ref: 'x:F', datatype: 'xsd:string', applies_to: 'node', value: (i % 2) ? 'A' : 'B'}]
                : [];
        });
        var c = forester.visualizationCandidates(phy)[0];
        return c ? !!c.sparse : null;
    }
    if (sparseAt(20) !== false || sparseAt(19) !== true) {
        console.log('    the 2/3 boundary moved: 20/30 sparse=' + sparseAt(20)
            + ', 19/30 sparse=' + sparseAt(19));
        return false;
    }
    return true;
}

// The shared contract with desktop Archaeopteryx, as a flat file both
// implementations can be run over and diffed. Reading each other's prose is
// not enough: the desktop's first port of the prettifier split camelCase as
// ([a-z0-9])([A-Z]), which turns H5N1 into "H5 N1" -- every flu subtype in the
// data mangled, caught only because the spec carried worked examples.
//
// This test keeps the file honest on OUR side, so a diff against theirs means
// something. Regenerate it deliberately, never to make this pass.
function testJointContractFixture() {
    var fs2 = require('fs');
    var file = pth.join(__dirname, 'fixtures', 'vis-contract.tsv');
    var lines = fs2.readFileSync(file, 'utf8').split('\n')
        .filter(function (l) { return l.length > 0 && l.charAt(0) !== '#'; });
    if (lines.length < 100) {
        console.log('    fixture looks truncated: ' + lines.length + ' rows');
        return false;
    }
    var bad = [];
    lines.forEach(function (line) {
        var f2 = line.split('\t');
        var ref = f2[0], wantVerdict = f2[1], wantLabel = f2[2];

        var tips = [];
        for (var i = 0; i < 30; ++i) { tips.push('t' + i); }
        var phy = forester.parseNewHampshire('(' + tips.join(',') + ');', true, false);
        forester.getAllExternalNodes(phy).forEach(function (n, i) {
            n.properties = [{ref: ref, datatype: 'xsd:string', applies_to: 'node',
                             value: (i % 2) ? 'A' : 'B'}];
        });
        var c = forester.visualizationCandidates(phy)[0];
        // PRIORITIZED = offered AND high: a rank above species (a two-value field
        // on every tip is never sparse or near-unique, so the name alone decides here)
        var gotVerdict = !c ? 'EXCLUDED' : (c.high ? 'PRIORITIZED' : (c.deprioritized ? 'DEPRIORITIZED' : 'offered'));
        var gotLabel = forester.propertyDisplayName(ref);

        if (gotVerdict !== wantVerdict) {
            bad.push(ref + ': verdict ' + gotVerdict + ', fixture says ' + wantVerdict);
        }
        if (gotLabel !== wantLabel) {
            bad.push(ref + ': label "' + gotLabel + '", fixture says "' + wantLabel + '"');
        }
    });
    if (bad.length) {
        bad.slice(0, 6).forEach(function (b) { console.log('    ' + b); });
        if (bad.length > 6) { console.log('    ... and ' + (bad.length - 6) + ' more'); }
        return false;
    }
    return true;
}

// applies_to="clade" is node data at a tip: the clade rooted at an external
// node IS that node. The repseq pipeline writes clade for every field, and
// until 2026-09-12 the classifier accepted only node -- so a repseq tree with
// country, host, subtype and year on every tip offered NOTHING, four of the
// thirteen trees in test_trees among them. parent_branch stays out: that is
// the branch above the node, not the node.
function testCladeScopedPropertiesOffered() {
    function tree(applies) {
        var tips = [];
        for (var i = 0; i < 30; ++i) { tips.push('t' + i); }
        var phy = forester.parseNewHampshire('(' + tips.join(',') + ');', true, false);
        forester.getAllExternalNodes(phy).forEach(function (n, i) {
            n.properties = [{ref: 'x:Host', datatype: 'xsd:string', applies_to: applies,
                             value: (i % 2) ? 'Human' : 'Avian'}];
        });
        return phy;
    }
    var clade = forester.visualizationCandidates(tree('clade'));
    if (clade.length !== 1 || clade[0].ref !== 'x:Host') {
        console.log('    a clade-scoped property was not offered');
        return false;
    }
    // and its VALUES must read back, or it is offered and colours nothing
    if (clade[0].values.slice().sort().join(',') !== 'Avian,Human') {
        console.log('    offered, but the values did not read back: ' + clade[0].values.join(','));
        return false;
    }
    if (forester.visualizationCandidates(tree('node')).length !== 1) {
        console.log('    node-scoped regressed');
        return false;
    }
    if (forester.visualizationCandidates(tree('parent_branch')).length !== 0) {
        console.log('    a parent_branch property was offered as node data');
        return false;
    }
    return true;
}

// Christian's three-way rule, 2026-09-12, which the JS side owns and the
// desktop follows: a categorical field where EVERY tip has its own value is
// an identifier and is refused; a numeric one is a measurement and is kept;
// a categorical with more than 20 values that barely repeat -- but DO repeat
// -- goes to the very bottom of the menu, below sparse, and never opens a
// tree. Refusals cannot be seen failing; ranks can.
function testUniqueVersusBarelyRepeating() {
    function tree(vals, extra) {
        var tips = [];
        for (var i = 0; i < vals.length; ++i) { tips.push('t' + i); }
        var phy = forester.parseNewHampshire('(' + tips.join(',') + ');', true, false);
        forester.getAllExternalNodes(phy).forEach(function (n, i) {
            n.properties = [{ref: 'x:F', datatype: 'xsd:string', applies_to: 'node', value: vals[i]}];
            if (extra && extra[i] !== null) {
                n.properties.push({ref: 'x:Sparse', datatype: 'xsd:string', applies_to: 'node', value: extra[i]});
            }
        });
        return phy;
    }
    var allDistinct = [];
    for (var a = 0; a < 30; ++a) { allDistinct.push('s' + a); }
    if (forester.visualizationCandidates(tree(allDistinct)).length !== 0) {
        console.log('    an all-distinct categorical was offered');
        return false;
    }
    var barely = [];
    for (var b = 0; b < 30; ++b) { barely.push('s' + (b % 25)); }   // 25 distinct / 30: repeats, barely
    var c = forester.visualizationCandidates(tree(barely));
    if (c.length !== 1 || !c[0].wide || !c[0].nearUnique) {
        console.log('    a barely-repeating categorical was not offered wide + near-unique');
        return false;
    }
    if (c[0].values.length !== 25) {
        console.log('    offered, but the values did not read back: ' + c[0].values.length);
        return false;
    }
    // below SPARSE: a half-annotated two-value field still outranks it
    var sparse = [];
    for (var d = 0; d < 30; ++d) { sparse.push(d < 18 ? ((d % 2) ? 'P' : 'Q') : null); }
    var both = forester.visualizationCandidates(tree(barely, sparse));
    if (both.length !== 2 || both[0].ref !== 'x:Sparse' || !both[1].nearUnique) {
        console.log('    near-unique did not sort below sparse: ' + both.map(function (x) { return x.ref; }).join(', '));
        return false;
    }
    return true;
}

// The DATA half of the joint contract: real phyloXML trees, one per rule,
// with every verdict, tier, rank and flag the classifier must produce, and
// what the viewer would open the tree with. The name fixture above cannot
// see any of this -- every divergence found on 2026-09-11/12 (sparse, the
// all-distinct numeric, applies_to="clade", the wide-repeat demotion) was in
// data-driven candidacy, and "163/163" only ever meant we agreed on spelling.
// Generated by test/fixtures/gen-vis-trees.js; regenerate deliberately.
function testJointContractTrees() {
    var dir = pth.join(__dirname, 'fixtures', 'vis-trees');
    var rows = fs.readFileSync(pth.join(__dirname, 'fixtures', 'vis-trees.tsv'), 'utf8')
        .split('\n').filter(function (l) { return l.length > 0 && l.charAt(0) !== '#'; })
        .map(function (l) { return l.split('\t'); });
    if (rows.length < 25) {
        console.log('    fixture looks truncated: ' + rows.length + ' rows');
        return false;
    }
    function tierOf(c) {
        if (c.nearUnique) { return 5; }
        if (c.sparse) { return 4; }
        if (c.deprioritized) { return 3; }
        if (c.numeric) { return 1; }
        return c.wide ? 2 : 0;
    }
    var cache = {};
    function candidatesOf(tree) {
        if (!cache[tree]) {
            var xml = fs.readFileSync(pth.join(dir, tree + '.xml'), 'utf8');
            var phy = px.parse(xml, {trim: true, normalize: true})[0];
            cache[tree] = forester.visualizationCandidates(phy);
        }
        return cache[tree];
    }
    var bad = [];
    var declared = {};
    rows.forEach(function (r) {
        var tree = r[0], ref = r[1];
        declared[tree] = declared[tree] || {};
        declared[tree][ref] = true;
        var cands = candidatesOf(tree);
        var idx = -1;
        cands.forEach(function (c, i) { if ((c.ref || c.id) === ref) { idx = i; } });
        var first = forester.openingVisualization(cands);
        var opens = first ? (first.ref || first.id) : '-';
        if (opens !== r[12]) {
            bad.push(tree + ': opens ' + opens + ', fixture says ' + r[12]);
        }
        if (r[2] === 'refused') {
            if (idx >= 0) { bad.push(tree + ' ' + ref + ': offered, fixture says refused'); }
            return;
        }
        if (idx < 0) { bad.push(tree + ' ' + ref + ': refused, fixture says offered'); return; }
        var c = cands[idx];
        var got = [tierOf(c), idx, c.numeric ? 1 : 0, c.wide ? 1 : 0, c.nearUnique ? 1 : 0,
                   c.sparse ? 1 : 0, c.deprioritized ? 1 : 0, c.colorMode, c.shape ? 1 : 0].join('\t');
        var want = r.slice(3, 12).join('\t');
        if (got !== want) {
            bad.push(tree + ' ' + ref + ': [tier rank num wide nu sp dep mode shape] '
                + got.replace(/\t/g, ' ') + ', fixture says ' + want.replace(/\t/g, ' '));
        }
        if (String(c.values.length) !== r[13]) {
            bad.push(tree + ' ' + ref + ': ' + c.values.length + ' distinct values, fixture says ' + r[13]);
        }
        if ((c.high ? '1' : '0') !== r[14]) {
            bad.push(tree + ' ' + ref + ': high ' + (c.high ? 1 : 0) + ', fixture says ' + r[14]);
        }
    });
    // and nothing is offered that the fixture does not declare
    Object.keys(declared).forEach(function (tree) {
        candidatesOf(tree).forEach(function (c) {
            if (!declared[tree][c.ref || c.id]) {
                bad.push(tree + ': offers undeclared ' + (c.ref || c.id));
            }
        });
    });
    if (bad.length) {
        bad.slice(0, 6).forEach(function (b) { console.log('    ' + b); });
        if (bad.length > 6) { console.log('    ... and ' + (bad.length - 6) + ' more'); }
        return false;
    }
    return true;
}

// The joint contract measured against the desktop's OWN candidate table, on a
// seeded pangenome: 100 strains x 40 genes, values 0-4 as evidence strength
// emitted from a hidden binary truth, ~4.2% of cells deliberately missing.
// Generated on the desktop side 2026-09-17 and pinned here byte-for-byte; the
// same three files are pinned there, checksums stated in both repos so a drift
// between the two copies is detectable rather than silent:
//   pangenome_matrix.tsv    9574 B  sha256 5b1ad1c191830a68...
//   pangenome_tree.nwk      3431 B  sha256 1069ac2e88be4538...
//   desktop_candidates.tsv  1518 B  sha256 d05d0defe79c5cd3...
// The generator is NOT pinned and must not be: it draws random.random() per
// element while iterating list(set_of_strings), so its output is hash-seed
// dependent and does not reproduce run to run even on one interpreter -- the
// desktop cannot regenerate these bytes either. The artifact is authoritative.
//
// Why it earns its place beside the vis-trees fixture: that one is synthetic,
// one field per rule, and every score in it ties. Here 40 fields carry 40
// DISTINCT scores off non-uniform real-shaped data, so this is the first test
// where the score itself -- not the alphabetical tiebreak -- decides the order.
// Entering through the TSV + Newick join rather than phyloXML also exercises
// the import path a user actually takes.
//
// What this fixture CANNOT test, precisely because all 40 scores differ: the
// alphabetical tiebreak is never reached, so replacing the display-label key
// with the raw ref passes here. Sabotage confirmed it (9 mutations, 8 caught,
// that one MISSED by design) and confirmed the bcl2 test catches it instead.
// Do not "strengthen" this test by introducing ties -- ties are what the
// vis-trees fixture is for, and score dominance is what this one is for.
function testPangenomeJointContract() {
    var dir = pth.join(__dirname, 'fixtures', 'pangenome');
    var expected = fs.readFileSync(pth.join(dir, 'desktop_candidates.tsv'), 'utf8')
        .split('\n').filter(function (l) { return l.length > 0 && l.charAt(0) !== '#'; })
        .slice(1)
        .map(function (l) {
            var c = l.split('\t');
            return {rank: parseInt(c[0], 10), ref: c[1], label: c[2], score: parseFloat(c[4])};
        });

    var tree = forester.parseNewHampshire(
        fs.readFileSync(pth.join(dir, 'pangenome_tree.nwk'), 'utf8'), true, false);
    var report = forester.joinMetadataTable(
        tree, fs.readFileSync(pth.join(dir, 'pangenome_matrix.tsv'), 'utf8'));
    var tips = forester.getAllExternalNodes(tree);
    var joined = tips.reduce(function (s, n) { return s + (n.properties || []).length; }, 0);

    // Preconditions. A fixture that quietly fails one of these reads exactly
    // like a pass: a truncated table, a join that matched nothing, or an
    // expected order that is merely alphabetical would all "agree" for the
    // wrong reason.
    var pre = [];
    if (expected.length !== 40) { pre.push('expected table has ' + expected.length + ' rows, want 40'); }
    if (tips.length !== 100) { pre.push(tips.length + ' tips parsed, want 100'); }
    if (report.unmatchedRows && report.unmatchedRows.length > 0) {
        pre.push(report.unmatchedRows.length + ' table rows matched no tip');
    }
    if (joined !== 3831) {
        pre.push(joined + ' properties joined, want 3831 (169 of 4000 cells are missing and must'
            + ' stay missing, not become zeros)');
    }
    var wantRefs = expected.map(function (e) { return e.ref; });
    var alpha = wantRefs.slice().sort();
    if (JSON.stringify(wantRefs) === JSON.stringify(alpha)) {
        pre.push('the expected order is alphabetical, so this fixture cannot tell score from tiebreak');
    }
    var scores = {};
    expected.forEach(function (e) { scores[e.score.toFixed(6)] = true; });
    if (Object.keys(scores).length !== 40) {
        pre.push('only ' + Object.keys(scores).length + ' distinct scores among 40, want 40'
            + ' -- ties would let the alphabetical tiebreak decide instead of the score');
    }
    if (pre.length) {
        pre.forEach(function (p) { console.log('    precondition: ' + p); });
        return false;
    }

    var got = forester.visualizationCandidates(tree);
    var bad = [];
    var n = Math.max(expected.length, got.length);
    for (var i = 0; i < n; ++i) {
        var e = expected[i], c = got[i];
        if (!e || !c) {
            bad.push('rank ' + i + ': ' + (e ? 'desktop offers ' + e.ref + ', we do not'
                : 'we offer ' + (c.ref || c.id) + ', the desktop does not'));
            continue;
        }
        if ((c.ref || c.id) !== e.ref) {
            bad.push('rank ' + i + ': we offer ' + (c.ref || c.id) + ', the desktop ' + e.ref);
            continue;
        }
        if (c.label !== e.label) {
            bad.push(e.ref + ': label "' + c.label + '", the desktop "' + e.label + '"');
        }
        if (Math.abs(c.score - e.score) >= 1e-6) {
            bad.push(e.ref + ': score ' + c.score.toFixed(6) + ', the desktop ' + e.score.toFixed(6));
        }
    }
    if (bad.length) {
        bad.slice(0, 6).forEach(function (b) { console.log('    ' + b); });
        if (bad.length > 6) { console.log('    ... and ' + (bad.length - 6) + ' more'); }
        return false;
    }
    return true;
}


// The multi-value refusal, at its edges. The contract states the rule as "a
// ref carried more than once by any external node is not a candidate" -- by
// OCCURRENCE, not by distinct value -- because a node cannot be two colours
// and picking one silently is worse than not offering the field.
//
// The PLAIN case is pinned jointly and always was: vis-trees/multi_valued.xml
// gives t0 two values for x:F and vis-trees.tsv declares it refused. (An
// earlier version of this comment claimed no fixture had a repeated ref at
// all. That was asserted, not measured, and it was wrong -- corrected once
// the directory was actually counted. The desktop confirmed the same wrong
// claim from their side, so it went unchallenged in both repos for an hour.)
// All four rows below are ALSO pinned on the desktop, in
// PropertyColorSchemeTest -- verified here by reading their source, after
// three wrong claims in a row about what was pinned where, none of which came
// from reading any code. Row 3 sits at :1360 under the comment "the SAME value
// twice is still carried twice", asserting {A,A} refused; row 4 is
// testFoldToEmptyIsNoValue, x:Beside at coverage 30, failing with '"_" beside
// "Human" on one tip must not make the ref carried twice'. So these rows were
// unpinned on OUR side until this test, not on either side. The pangenome
// fixture speaks to none of it: 3831 properties across 40 refs, never twice on
// a tip.
//
// Rows 1 and 2 are deliberately RESTATED here, not re-pinned: row 1 is the
// control that proves this tree shape offers the field at all, without which
// "refused" below could be refused for an unrelated reason, and row 2 makes
// the occurrence-vs-value distinction legible beside row 3. The authority for
// row 2 is vis-trees/multi_valued.xml with vis-trees.tsv, which is the JOINT
// pin; testMultiValuedExcluded states it a second time. If this test and that
// fixture ever disagree, the fixture is right and this one is the bug -- a
// rule pinned in several places can drift, and saying which one wins is
// cheaper than discovering later that nobody knew. Rows 3 and 4 were pinned
// nowhere on this side until this test, and that is the reason it exists.
//
// A wording scare worth remembering: the desktop first described their guard
// as "_multi when a node shows more than one VALUE for a ref", which would
// have kept the field in row 3 and split the two programs. Their CODE counts
// occurrences -- displays is an ArrayList, not a Set -- so the two agree on
// all four rows. The divergence was in the description, never in the
// behaviour. Candidacy is JS-authoritative, so this test states our side; if
// it has to move, it moves on Christian's word and not to make anything pass.
function testMultiValueRefusalEdges() {
    function treeWith(firstTipProps) {
        var xml = '<?xml version="1.0"?><phyloxml xmlns="http://www.phyloxml.org">'
            + '<phylogeny rooted="true"><clade>';
        for (var i = 0; i < 6; ++i) {
            xml += '<clade><name>t' + i + '</name>';
            var ps = (i === 0) ? firstTipProps : [['meta:g', i % 2 ? 'X' : 'Y']];
            ps.forEach(function (p) {
                xml += '<property ref="' + p[0] + '" datatype="xsd:string" applies_to="node">'
                    + p[1] + '</property>';
            });
            xml += '</clade>';
        }
        return px.parse(xml + '</clade></phylogeny></phyloxml>', {trim: true, normalize: true})[0];
    }
    function offers(props) {
        return forester.visualizationCandidates(treeWith(props))
            .some(function (c) { return c.ref === 'meta:g'; });
    }
    var cases = [
        ['one value per tip: offered', [['meta:g', 'X']], true],
        ['carried twice, different values: refused', [['meta:g', 'X'], ['meta:g', 'Y']], false],
        // by OCCURRENCE: the duplicate is refused even though it says the same
        // thing twice. A reader who "fixes" this to compare values is changing
        // the contract, not tidying the test.
        ['carried twice, SAME value: refused', [['meta:g', 'X'], ['meta:g', 'X']], false],
        // an empty value is NO value, so this tip carries the ref once
        ['carried twice, second empty: offered', [['meta:g', 'X'], ['meta:g', '']], true]
    ];
    var bad = [];
    cases.forEach(function (c) {
        var got = offers(c[1]);
        if (got !== c[2]) {
            bad.push(c[0] + ': ' + (got ? 'offered' : 'refused') + ', want ' + (c[2] ? 'offered' : 'refused'));
        }
    });
    if (bad.length) {
        bad.forEach(function (b) { console.log('    ' + b); });
        return false;
    }
    return true;
}


// A Newick or Nexus DOWNLOAD carries support values unless the host turns
// them off. This is a joint-contract default, not a preference: the desktop
// Archaeopteryx shipped with its support style defaulting to NONE, so the same
// tree saved by the two programs differed, and its Save As Nexus dropped the
// support silently. They changed theirs to match ours on 2026-09-23. Nothing
// here pinned OURS, so a flip in either direction would have passed unnoticed
// — which is the hole their session found on their side and sent over.
//
// Read out of the source, in the manner of testEveryViewKeyIsInTheCodec: the
// default lives inside a closure in archaeopteryx.js with no accessor, and a
// test that cannot see it is worth less than one that reads it and says so.
// It refuses to pass when it cannot find what it is looking for, so a rename
// reads as a failure rather than as a clean bill of health.
function testDownloadsCarrySupportByDefault() {
    var src = fs.readFileSync(pth.join(__dirname, '..', 'archaeopteryx.js'), 'utf8');
    var key = 'nhExportWriteConfidences';

    // 1. the default itself
    var decl = new RegExp('if \\(_settings\\.' + key + ' === undefined\\) \\{\\s*'
        + '_settings\\.' + key + ' = (true|false);');
    var m = decl.exec(src);
    if (!m) {
        console.log('    the ' + key + ' default block was not found -- renamed?');
        return false;
    }
    if (m[1] !== 'true') {
        console.log('    ' + key + ' defaults to ' + m[1] + ': a default download would '
            + 'drop support values, and the desktop would no longer agree with us');
        return false;
    }

    // 2. both download paths have to HONOUR it. A literal, or an omitted
    // argument, would leave the default above true and meaningless.
    var paths = [['downloadAsNH', 'forester.toNewHampshire'],
        ['downloadAsNexus', 'forester.toNexus']];
    for (var i = 0; i < paths.length; ++i) {
        var fnStart = src.indexOf('function ' + paths[i][0] + '(');
        if (fnStart < 0) {
            console.log('    ' + paths[i][0] + ' not found -- renamed?');
            return false;
        }
        var body = src.substring(fnStart, src.indexOf('\n    }', fnStart));
        var call = body.indexOf(paths[i][1] + '(');
        if (call < 0) {
            console.log('    ' + paths[i][0] + ' no longer calls ' + paths[i][1]);
            return false;
        }
        var args = body.substring(call, body.indexOf(')', call));
        if (args.indexOf('_settings.' + key) < 0) {
            console.log('    ' + paths[i][0] + ' does not pass ' + key + ': ' + args);
            return false;
        }
    }

    // 3. and the README has to say the same thing, since that is where a host
    // reads it before deciding whether to set it
    var readme = fs.readFileSync(pth.join(__dirname, '..', 'README.md'), 'utf8');
    var row = new RegExp('\\|\\s*`' + key + '`\\s*\\|\\s*`(true|false)`\\s*\\|').exec(readme);
    if (!row) {
        console.log('    the README has no ' + key + ' row');
        return false;
    }
    if (row[1] !== 'true') {
        console.log('    the README documents a default of ' + row[1] + ', the code uses true');
        return false;
    }

    // 4. the library honours the flag at all -- the source scan above says
    // what is PASSED, this says what happens when it is
    var phy = forester.parseNewHampshire('((a:1,b:1)x:1[95],c:1);', true, false);
    if (forester.toNexus(phy, 9, true).indexOf('[95]') < 0) {
        console.log('    toNexus(..., true) did not write the support value');
        return false;
    }
    if (forester.toNexus(phy, 9, false).indexOf('[95]') > -1) {
        console.log('    toNexus(..., false) wrote a support value anyway');
        return false;
    }
    return true;
}


// Zero is a VALUE. A branch length of 0 is a zero-length branch, not a
// missing one; a support of 0 is a support value, and the most telling one a
// branch can carry. Testing such a number for truthiness reads it as absent,
// and this codebase made that mistake in four places at once, found in one
// afternoon: the phyloXML writer dropped every branch length of 0 (fixed in
// phyloxml 1.1.1 — 33 of them in bunya_glyco.xml), the branch-length label
// skipped them, the confidence label skipped a support of 0, and the node
// data box omitted "Distance to parent: 0".
//
// The desktop cannot make this mistake: it marks an absent branch length with
// a sentinel (-1024) rather than with zero, so 0 is ordinary there. We mark it
// with undefined/null, which is better — a sentinel loses a real -1024 — but
// only as long as nobody reaches for truthiness again. Hence this guard.
//
// Source-read, like testDownloadsCarrySupportByDefault: these are closures in
// archaeopteryx.js with no accessor. The rendered behaviour is checked in the
// browser (test_trees/zero_labels.html); this is what CI can see.
function testZeroIsAValueNotAbsence() {
    var src = fs.readFileSync(pth.join(__dirname, '..', 'archaeopteryx.js'), 'utf8');
    var sites = [
        ['makeBranchLengthLabel', /let makeBranchLengthLabel = function \(phynode\) \{\s*if \(([^)]*)\)/],
        ['nodeDataText', /function nodeDataText\(d, forHover\) \{[\s\S]{0,400}?if \(d\.branch_length([^)]*)\)/]
    ];
    for (var i = 0; i < sites.length; ++i) {
        var m = sites[i][1].exec(src);
        if (!m) {
            console.log('    ' + sites[i][0] + ' not found in the shape expected -- renamed?');
            return false;
        }
        if (m[1].indexOf('!== undefined') < 0 || m[1].indexOf('!== null') < 0) {
            console.log('    ' + sites[i][0] + ' tests a branch length for truthiness, so a'
                + ' zero-length branch reads as having none: if (' + m[1].trim() + ')');
            return false;
        }
    }
    // the support label: the MAD branch has always tested the number properly,
    // and the support branch beside it must do the same
    var conf = src.indexOf('let makeConfidenceValuesLabel');
    if (conf < 0) {
        console.log('    makeConfidenceValuesLabel not found -- renamed?');
        return false;
    }
    var body = src.substring(conf, src.indexOf('\n    };', conf));
    if (/if \(c\.value\)/.test(body)) {
        console.log('    makeConfidenceValuesLabel tests a support value for truthiness,'
            + ' so a support of 0 is never drawn');
        return false;
    }
    if ((body.match(/typeof c\.value === 'number' && isFinite\(c\.value\)/g) || []).length < 2) {
        console.log('    expected both the MAD and the support branch to test the number itself');
        return false;
    }
    // and the library half of the same rule, run rather than read: a branch
    // length of 0 and a support of 0 both reach the written file
    var phy = forester.parseNewHampshire('((a:0,b:0.2)x:0[0],c:0.3);', true, false);
    var nh = forester.toNewHampshire(phy, 9, true, true);
    if (nh !== '((a:0,b:0.2)x:0[0],c:0.3);') {
        console.log('    a zero branch length or support was lost on the way out: ' + nh);
        return false;
    }
    return true;
}


// `alignedMolSeqs` starts TRUE and is only ever set false, so it does not mean
// "this tree has an alignment" -- it means "no UNALIGNED sequence was seen",
// and a tree carrying no sequences at all reports true. Read alone it told the
// flu and ammonite demos they had an alignment, in the very dialog built to
// report what a tree carries.
//
// Every reader must pair it with maxMolSeqLength, which is 0 when there are no
// sequences. This is a naming trap rather than a logic error, so the guard is a
// source read: the flag's name will keep inviting the same mistake.
function testAlignedFlagIsNeverReadAlone() {
    var src = fs.readFileSync(pth.join(__dirname, '..', 'archaeopteryx.js'), 'utf8');
    var lines = src.split('\n');
    var bad = [];
    for (var i = 0; i < lines.length; ++i) {
        if (lines[i].indexOf('alignedMolSeqs') < 0) {
            continue;
        }
        if (lines[i].trim().indexOf('//') === 0) {
            continue;   // a comment naming the flag is not a read of it
        }
        // The pairing must be part of the same CONDITION. It may wrap onto the
        // next line, but only when that line continues the condition with &&
        // or || -- a maxMolSeqLength sitting on the following line as a VALUE
        // argument is not a guard, and an earlier version of this test counted
        // it as one, so removing the real guard walked straight past it.
        var cond = lines[i];
        var next = (lines[i + 1] || '').trim();
        if (next.indexOf('&&') === 0 || next.indexOf('||') === 0) {
            cond += ' ' + next;
        }
        if (cond.indexOf('maxMolSeqLength') < 0) {
            bad.push((i + 1) + ': ' + lines[i].trim());
        }
    }
    if (bad.length > 0) {
        console.log('    alignedMolSeqs read without a length beside it, so a tree with NO\n'
            + '    sequences would be reported as having an alignment:\n      ' + bad.join('\n      '));
        return false;
    }
    // ... and the scan has to have found something, or it proves nothing
    var reads = lines.filter(function (l) {
        return l.indexOf('alignedMolSeqs') > -1 && l.trim().indexOf('//') !== 0;
    }).length;
    if (reads < 3) {
        console.log('    only found ' + reads + ' reads -- the scan is broken, not the code');
        return false;
    }
    return true;
}

// The viewer is drawn inside somebody else's page, and an svg ATTRIBUTE gives
// way to any rule of that page: "path { stroke: #000 }", written for the
// page's own chart, repainted every branch (2026-10-09, after a rule for a bare
// "svg" had put a white box behind the panel's icons). So what paints a shape
// is an inline style, and the viewer's sheet says of every shape "as a page
// that says nothing has it" for those properties (SHAPE_PAINT, hostProofCss),
// which also means an ATTRIBUTE for one of them no longer does anything: a
// shape drawn with .attr('fill', ...) would come out black in every page. This
// holds the drawing code to it.
function testShapePaintIsNeverAnAttribute() {
    var fs = require('fs');
    var pth = require('path');
    var src = fs.readFileSync(pth.join(__dirname, '..', 'archaeopteryx.js'), 'utf8');
    var table = src.match(/const SHAPE_PAINT = \{([\s\S]*?)\};/);
    if (!table) {
        console.log('    no SHAPE_PAINT table found in archaeopteryx.js');
        return false;
    }
    var names = (table[1].match(/'[a-z-]+'(?=\s*:)/g) || []).map(function (n) {
        return n.slice(1, -1);
    });
    if (names.indexOf('fill') < 0 || names.indexOf('stroke') < 0 || names.indexOf('text-anchor') < 0
        || names.indexOf('transition') < 0) {
        console.log('    the table read from the source is not the table: ' + names.join(', '));
        return false;
    }
    // "font" is the shorthand: its longhands are attributes too
    names = names.concat(['font-family', 'font-size', 'font-style', 'font-weight', 'font-variant', 'font-stretch']);
    // any way of setting an attribute, its name on the same line or the next
    var call = new RegExp('\\.(attr|setAttribute|setAttributeNS|attrTween)\\(\\s*(?:null\\s*,\\s*)?[\'"](' + names.join('|') + ')[\'"]', 'g');
    var ok = true;
    var m;
    while ((m = call.exec(src)) !== null) {
        var line = src.slice(0, m.index).split('\n').length;
        var text = src.split('\n')[line - 1].trim();
        if (text.indexOf('//') === 0) {
            continue;
        }
        // The one attribute beside its style: canvg, which draws the PNG, reads vector-effect from the
        // attribute alone, so the statement that sets it says it both ways.
        if (m[2] === 'vector-effect' && /\.style\(\s*'vector-effect'\s*,\s*'non-scaling-stroke'\s*\)\s*\.attr\(\s*'vector-effect'/.test(text)) {
            continue;
        }
        console.log('    archaeopteryx.js:' + line + ' sets a shape\'s paint as an attribute: ' + text.slice(0, 100));
        ok = false;
    }
    // ... and the scan has to be able to find one, or it proves nothing
    var finds = function (code) {
        call.lastIndex = 0;
        return call.test(code);
    };
    if (!finds("sel.attr('fill', c)") || !finds('el.setAttribute("stroke-width", 2)') || !finds("sel.attr(\n    'opacity', 1)")
        || !finds("el.setAttributeNS(null, 'stroke', c)") || finds("sel.attr('transform', t)") || finds("sel.style('fill', c)")) {
        console.log('    the scan does not tell an attribute from a style: it is broken, not the code');
        return false;
    }
    var styled = src.split('\n').filter(function (l) {
        return /\.style\(\s*['"](fill|stroke|stroke-width|text-anchor)['"]/.test(l);
    }).length;
    if (styled < 150) {
        console.log('    only ' + styled + ' lines set a paint as a style: the scan is reading the wrong file');
        return false;
    }
    // Markup written with attributes, as any svg file is (the About box's logo, the panel's icons), goes
    // through paintInline. (What a markup string says is beyond this scan: test/browser/host_css.html takes the
    // sheet's rules for shapes out of a clean page, and nothing may change.)
    var uses = src.split('ARCHAEOPTERYX_LOGO_SVG').length - 1;
    var inlined = src.split('paintInline(ARCHAEOPTERYX_LOGO_SVG)').length - 1;
    if (uses !== inlined + 1 || inlined < 1) {
        console.log('    the logo is put on a page ' + (uses - 1) + ' time(s), ' + inlined + ' of them through paintInline');
        ok = false;
    }
    if (!/return paintInline\('<svg class="aptx-glyph"/.test(src)) {
        console.log('    an icon\'s markup does not go through paintInline');
        ok = false;
    }
    return ok;
}

// ...and a FILE says it the other way again (2026-10-10). Of five programs that
// are not a browser, one (MuPDF) drew the faint lines of an exported SVG at full
// strength: it reads a line's colour from a style and not its opacity. So the
// copy that becomes the SVG, PNG or PDF download has its paint moved back into
// attributes (paintAsAttributes, FILE_PAINT). What the file then says is asked
// in test/browser/exports.html; this holds the list to the table it is a part
// of, and the copy to going through it.
function testFilePaintIsAttributes() {
    var fs = require('fs');
    var pth = require('path');
    var src = fs.readFileSync(pth.join(__dirname, '..', 'archaeopteryx.js'), 'utf8');
    var quoted = function (text) {
        return (text.match(/'[a-z-]+'/g) || []).map(function (n) {
            return n.slice(1, -1);
        });
    };
    var table = src.match(/const SHAPE_PAINT = \{([\s\S]*?)\};/);
    var list = src.match(/const FILE_PAINT = \[([\s\S]*?)\];/);
    if (!table || !list) {
        console.log('    no SHAPE_PAINT table or no FILE_PAINT list found in archaeopteryx.js');
        return false;
    }
    var paint = (table[1].match(/'[a-z-]+'(?=\s*:)/g) || []).map(function (n) {
        return n.slice(1, -1);
    });
    var file = quoted(list[1]);
    var ok = true;
    // a property the viewer does not take charge of is none it moved into a style
    file.forEach(function (name) {
        if (paint.indexOf(name) < 0) {
            console.log('    FILE_PAINT names "' + name + '", which SHAPE_PAINT does not');
            ok = false;
        }
    });
    // every paint the drawing code states (as a style, the test above) that SVG 1.1 has as an attribute
    var stated = {};
    var call = /\.(?:style|setProperty)\(\s*['"]([a-z-]+)['"]/g;
    var m;
    while ((m = call.exec(src)) !== null) {
        stated[m[1]] = true;
    }
    // what a file leaves a style, on purpose: SVG 2's, and what is no paint
    var styleOnly = ['paint-order', 'filter', 'mix-blend-mode', 'display', 'visibility', 'cursor', 'pointer-events',
        'color', 'font', 'letter-spacing', 'word-spacing', 'text-transform', 'text-decoration', 'text-shadow',
        'text-rendering', 'white-space', 'transition', 'animation'];
    var seen = 0;
    paint.forEach(function (name) {
        if (!stated[name]) {
            return;
        }
        ++seen;
        if (file.indexOf(name) < 0 && styleOnly.indexOf(name) < 0) {
            console.log('    the drawing code states "' + name + '" as a style, and a file would leave it one');
            ok = false;
        }
    });
    if (seen < 8 || !stated.fill || !stated['stroke-opacity']) {
        console.log('    only ' + seen + ' paints found stated as a style: the scan is broken, not the code');
        return false;
    }
    ['fill', 'stroke', 'stroke-width', 'stroke-opacity', 'fill-opacity', 'stroke-dasharray', 'text-anchor',
        'dominant-baseline', 'stop-color', 'vector-effect'].forEach(function (name) {
        if (file.indexOf(name) < 0) {
            console.log('    FILE_PAINT does not name "' + name + '"');
            ok = false;
        }
    });
    if (file.indexOf('paint-order') >= 0) {
        console.log('    paint-order is no attribute in SVG 1.1: it stays the style every release wrote');
        ok = false;
    }
    // A colour's alpha goes into an opacity (SVG 1.1 has no colour with one, and no "transparent": Inkscape 1.1 and
    // MuPDF draw both as black). Each colour paint has its opacity, and both are paints of a file.
    var alpha = src.match(/const FILE_ALPHA = \{([^}]*)\};/);
    var pairs = alpha ? quoted(alpha[1]) : [];
    if (pairs.join(' ') !== 'fill fill-opacity stroke stroke-opacity stop-color stop-opacity') {
        console.log('    FILE_ALPHA is not the three colour paints with their opacities: ' + pairs.join(' '));
        ok = false;
    }
    pairs.forEach(function (name) {
        if (file.indexOf(name) < 0) {
            console.log('    FILE_ALPHA names "' + name + '", which FILE_PAINT does not');
            ok = false;
        }
    });
    // both downloads' copies are cleaned by one function, and it ends in the conversion
    var clean = src.match(/function cleanExportCopy\(copy\) \{([\s\S]*?)\n {4}\}/);
    if (!clean || !/return paintAsAttributes\(copy\);\s*$/.test(clean[1])) {
        console.log('    cleanExportCopy does not end by handing its copy to paintAsAttributes');
        ok = false;
    }
    if (src.split('.serializeToString(').length - 1 !== src.split('toLightExport((new XMLSerializer()).serializeToString(copy))').length - 1) {
        console.log('    an svg is written out somewhere that is not the cleaned copy');
        ok = false;
    }
    return ok;
}
