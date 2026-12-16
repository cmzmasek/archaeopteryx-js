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

// Tests for the heat-map model in forester.js: which per-tip numeric property
// refs become columns, the order they are drawn in, the one scale they share,
// and what a cell holds when nobody filled it in.
//
// The trees are built here rather than read from a file: test_trees/ is
// excluded from git, so a test reading it passes on this machine and fails on
// every fresh checkout.

var forester = require('../forester').forester;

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

// A five-tip tree whose tips carry the columns named in `perTip`: an object of
// tipName -> array of [ref, value] pairs, IN THE ORDER the file would list them.
// A pair whose value is null is written as no property at all -- the cell
// nobody filled in.
function treeWith(perTip) {
    var phy = forester.parseNewHampshire('((a:0.1,b:0.1):0.2,(c:0.3,d:0.3):0.1,e:0.4);', true, false);
    forester.getAllExternalNodes(phy).forEach(function (n) {
        var cells = perTip[n.name] || [];
        n.properties = [];
        cells.forEach(function (c) {
            if (c[1] === null) {
                return;
            }
            n.properties.push({
                ref: c[0],
                value: String(c[1]),
                datatype: 'xsd:integer',
                applies_to: 'node'
            });
        });
    });
    return phy;
}

function labels(model) {
    return model.refs.map(function (r) {
        return r.ref;
    }).join(',');
}

// Three numeric columns on every tip: the columns are exactly those refs, in
// the order the tips list them, on one scale spanning every column's values.
function testColumnsAndScale() {
    var phy = treeWith({
        a: [['meta:x', 0], ['meta:y', 4], ['meta:z', 1]],
        b: [['meta:x', 1], ['meta:y', 3], ['meta:z', 2]],
        c: [['meta:x', 2], ['meta:y', 2], ['meta:z', 0]],
        d: [['meta:x', 3], ['meta:y', 1], ['meta:z', 7]],
        e: [['meta:x', 4], ['meta:y', 0], ['meta:z', 1]]
    });
    var m = forester.heatmapColumns(phy);
    if (labels(m) !== 'meta:x,meta:y,meta:z') {
        console.log('    columns: ' + labels(m));
        return false;
    }
    // ONE scale over every column: z's 7 lifts the whole matrix's max, it does
    // not give z a scale of its own
    if (m.min !== 0 || m.max !== 7) {
        console.log('    scale: ' + m.min + '..' + m.max);
        return false;
    }
    return true;
}

// THE GAP CASE. A tip missing a middle column must not move that column: the
// producer's grouping is the reason document order is used at all. Measured on
// the pan-genome demo, where 7 of 100 tips carry no dnaK and the first tip is
// one of them -- first-appearance ordering put that core gene at column 40 of 40.
//
// The gap has to sit on the tip the traversal reaches FIRST, or first-appearance
// gives the right answer by luck and this proves nothing. It is not the tip the
// Newick lists first: preOrderTraversalAll reaches them e, d, c, b, a here. So
// the fixture finds that tip itself and ASSERTS the gap landed on it.
function testAGapDoesNotMoveAColumn() {
    function build(withGap) {
        var phy = treeWith({
            a: [['meta:first', 1], ['meta:middle', 0], ['meta:last', 3]],
            b: [['meta:first', 2], ['meta:middle', 1], ['meta:last', 4]],
            c: [['meta:first', 3], ['meta:middle', 2], ['meta:last', 0]],
            d: [['meta:first', 4], ['meta:middle', 3], ['meta:last', 1]],
            e: [['meta:first', 0], ['meta:middle', 4], ['meta:last', 2]]
        });
        if (withGap) {
            var first = null;
            forester.preOrderTraversalAll(phy, function (n) {
                if (!first && !(n.children && n.children.length > 0)) {
                    first = n;
                }
            });
            first.properties = first.properties.filter(function (p) {
                return p.ref !== 'meta:middle';
            });
            phy._gapTip = first;
        }
        return phy;
    }
    var gapped = build(true);
    // the precondition, asserted rather than assumed
    if (!gapped._gapTip || gapped._gapTip.properties.some(function (p) {
        return p.ref === 'meta:middle';
    })) {
        console.log('    fixture: the gap is not on the first tip reached');
        return false;
    }
    var withGap = forester.heatmapColumns(gapped);
    if (labels(withGap) !== 'meta:first,meta:middle,meta:last') {
        console.log('    with a gap on the first tip reached: ' + labels(withGap));
        return false;
    }
    // the neighbouring case, differing by exactly the gap: the same order
    var whole = forester.heatmapColumns(build(false));
    if (labels(whole) !== labels(withGap)) {
        console.log('    filling the gap changed the order: ' + labels(whole) + ' vs ' + labels(withGap));
        return false;
    }
    return true;
}

// A cell nobody filled in is NULL, and never 0: on a presence/absence matrix
// reading a missing property as 0 states the opposite of what the file says.
// A blank and a non-numeric value are the same case. A missing cell is also
// left out of the scale.
function testMissingIsNotZero() {
    var phy = treeWith({
        a: [['meta:x', 5], ['meta:y', 9]],
        b: [['meta:x', 6], ['meta:y', 8]],
        c: [['meta:x', 7], ['meta:y', null]],
        d: [['meta:x', 8], ['meta:y', 7]],
        e: [['meta:x', 9], ['meta:y', 6]]
    });
    var tips = forester.getAllExternalNodes(phy);
    var c = tips.filter(function (n) {
        return n.name === 'c';
    })[0];
    if (forester.heatmapValue(c, 'meta:y') !== null) {
        console.log('    a missing property: ' + forester.heatmapValue(c, 'meta:y'));
        return false;
    }
    if (forester.heatmapValue(c, 'meta:x') !== 7) {
        console.log('    a present property: ' + forester.heatmapValue(c, 'meta:x'));
        return false;
    }
    // the scale spans 5..9; nothing in it came from the missing cell being read as 0
    var m = forester.heatmapColumns(phy);
    if (m.min !== 5 || m.max !== 9) {
        console.log('    scale: ' + m.min + '..' + m.max + ' (a missing cell was counted as a value)');
        return false;
    }
    // a blank string and a non-numeric value read the same as missing
    c.properties.push({ref: 'meta:blank', value: '   ', datatype: 'xsd:string', applies_to: 'node'});
    c.properties.push({ref: 'meta:word', value: 'absent', datatype: 'xsd:string', applies_to: 'node'});
    if (forester.heatmapValue(c, 'meta:blank') !== null || forester.heatmapValue(c, 'meta:word') !== null) {
        return false;
    }
    if (forester.heatmapValue(c, 'meta:nosuchref') !== null) {
        return false;
    }
    // a ref carried TWICE by one node: there is one cell, so the first value is
    // what it shows. Such refs are refused upstream as candidates, so this is a
    // backstop -- but it is a stated behaviour, so it is pinned rather than assumed.
    c.properties.push({ref: 'meta:twice', value: '11', datatype: 'xsd:integer', applies_to: 'node'});
    c.properties.push({ref: 'meta:twice', value: '22', datatype: 'xsd:integer', applies_to: 'node'});
    if (forester.heatmapValue(c, 'meta:twice') !== 11) {
        console.log('    a repeated ref: ' + forester.heatmapValue(c, 'meta:twice'));
        return false;
    }
    return true;
}

// Only NUMERIC per-tip properties are columns. A categorical field is not one,
// and neither is a property that only internal nodes carry -- there is no row
// to draw it on.
function testOnlyNumericTipProperties() {
    var phy = treeWith({
        a: [['meta:x', 0]],
        b: [['meta:x', 1]],
        c: [['meta:x', 2]],
        d: [['meta:x', 3]],
        e: [['meta:x', 4]]
    });
    forester.getAllExternalNodes(phy).forEach(function (n, i) {
        n.properties.push({ref: 'meta:host', value: (i % 2) ? 'cat' : 'dog', datatype: 'xsd:string', applies_to: 'node'});
    });
    // an internal node carrying BOTH a ref of its own and one the tips make a
    // candidate. The ref of its own must not become a column -- there is no row
    // to draw it on -- and its wild value must not reach the scale either. An
    // internal-only ref alone would not prove the second half: it is not a
    // candidate anyway, so the tip-only guard would look redundant.
    forester.preOrderTraversalAll(phy, function (n) {
        if (n.children && n.children.length > 0) {
            n.properties = [
                {ref: 'meta:inner', value: '3', datatype: 'xsd:integer', applies_to: 'node'},
                {ref: 'meta:x', value: '999', datatype: 'xsd:integer', applies_to: 'node'}
            ];
        }
    });
    var m = forester.heatmapColumns(phy);
    if (labels(m) !== 'meta:x') {
        console.log('    columns: ' + labels(m) + ' (a categorical or internal-only ref became a column)');
        return false;
    }
    if (m.min !== 0 || m.max !== 4) {
        console.log('    scale: ' + m.min + '..' + m.max + " (an internal node's value reached the scale)");
        return false;
    }
    return true;
}

// A tree with nothing to draw says so, rather than throwing or inventing a scale.
function testNothingToDraw() {
    var bare = forester.parseNewHampshire('((a:0.1,b:0.1):0.2,c:0.4);', true, false);
    var m = forester.heatmapColumns(bare);
    if (m.refs.length !== 0 || m.min !== null || m.max !== null) {
        console.log('    bare tree: ' + JSON.stringify(m));
        return false;
    }
    return true;
}

// A tree of `perTip` (name -> list of gene names, in that tip's OWN order),
// shaped so that ladderizing really does rearrange it.
function nested(perTip) {
    var names = Object.keys(perTip);
    var left = names.slice(0, 2).map(function (n) { return n + ':1'; }).join(',');
    var right = names.slice(2).map(function (n) { return n + ':1'; }).join(',');
    var phy = forester.parseNewHampshire('((' + left + '):1,(' + right + '):1);', true, false);
    forester.getAllExternalNodes(phy).forEach(function (n, i) {
        n.properties = (perTip[n.name] || []).map(function (g, j) {
            return {ref: 'meta:' + g, value: String((i * 3 + j * 7) % 5),
                datatype: 'xsd:integer', applies_to: 'node'};
        });
    });
    return phy;
}

function tipsReached(phy) {
    var out = [];
    forester.preOrderTraversalAll(phy, function (n) {
        if (!(n.children && n.children.length > 0)) {
            out.push(n.name);
        }
    });
    return out.join(',');
}

function columnOrder(phy) {
    return forester.heatmapColumns(phy).refs.map(function (r) {
        return r.label;
    }).join(' ');
}

// THE COLUMN ORDER IS A FACT ABOUT THE VALUES, not about how the tree is
// arranged for display. The traversal follows the tree's current child order,
// which ladderizing rewrites -- so a tie-break on "first seen" made the same
// file give "B A" ladderized and "A B" not. The fixture is built so half the
// tips say A,B and half say B,A: a genuine tie, which is the only case where
// a tie-break can be seen at all.
function testOrderDoesNotMoveWithTheTree() {
    var perTip = {a: ['A', 'B'], b: ['A', 'B'], c: ['B', 'A'], d: ['B', 'A'], e: []};
    var plain = nested(perTip);
    var laddered = nested(perTip);
    forester.ladderize(laddered, true);
    // the precondition, asserted: if ladderizing did not rearrange the tips,
    // this proves nothing at all
    if (tipsReached(plain) === tipsReached(laddered)) {
        console.log('    fixture: ladderizing did not rearrange this tree, so the claim is untested');
        return false;
    }
    if (columnOrder(plain) !== columnOrder(laddered)) {
        console.log('    ladderizing changed the column order: ' + columnOrder(plain)
            + ' vs ' + columnOrder(laddered));
        return false;
    }
    // ... and the same the other way round: reversing every tip's own list
    // must not move the answer either
    var mirrored = {a: ['B', 'A'], b: ['B', 'A'], c: ['A', 'B'], d: ['A', 'B'], e: []};
    if (columnOrder(nested(mirrored)) !== columnOrder(plain)) {
        console.log('    swapping which tips dissent changed the order: '
            + columnOrder(nested(mirrored)) + ' vs ' + columnOrder(plain));
        return false;
    }
    return true;
}

// How far the input agrees with itself about the order -- what the "As in the
// input" control reports, because a reader cannot tell by looking.
function testInputOrderAgreement() {
    function agree(perTip) {
        var phy = nested(perTip);
        return forester.heatmapInputOrderAgreement(phy, forester.heatmapColumns(phy).refs);
    }
    var same = agree({a: ['A', 'B', 'C'], b: ['A', 'B', 'C'], c: ['A', 'B', 'C'], d: ['A', 'B', 'C']});
    if (same.tips !== 4 || same.conflicting !== 0) {
        console.log('    a well-formed input: ' + JSON.stringify(same));
        return false;
    }
    // a GAP is not a disagreement: that tip simply has no value for B
    var gapped = agree({a: ['A', 'C'], b: ['A', 'B', 'C'], c: ['A', 'B', 'C'], d: ['A', 'B', 'C']});
    if (gapped.tips !== 4 || gapped.conflicting !== 0) {
        console.log('    a gap must not count as a disagreement: ' + JSON.stringify(gapped));
        return false;
    }
    // one tip genuinely out of order
    var odd = agree({a: ['A', 'B', 'C'], b: ['A', 'B', 'C'], c: ['C', 'A', 'B'], d: ['A', 'B', 'C']});
    if (odd.tips !== 4 || odd.conflicting !== 1) {
        console.log('    one dissenting tip: ' + JSON.stringify(odd));
        return false;
    }
    // a tip carrying nothing is not counted either way
    var empty = agree({a: ['A', 'B'], b: ['A', 'B'], c: ['A', 'B'], d: []});
    if (empty.tips !== 3 || empty.conflicting !== 0) {
        console.log('    a tip with no columns must not be counted: ' + JSON.stringify(empty));
        return false;
    }
    return true;
}

// A tree of `perTip` as a flat polytomy, with enough tips that every ref is a
// candidate (a field only two or three tips carry is refused upstream, which
// would silently shrink the fixture).
function flat(perTip) {
    var names = Object.keys(perTip);
    var phy = forester.parseNewHampshire('(' + names.map(function (n) {
        return n + ':0.1';
    }).join(',') + ');', true, false);
    forester.getAllExternalNodes(phy).forEach(function (n, i) {
        n.properties = (perTip[n.name] || []).map(function (g, j) {
            return {ref: 'meta:' + g, value: String((i * 3 + j * 7) % 5),
                datatype: 'xsd:integer', applies_to: 'node'};
        });
    });
    return phy;
}

function orderOf(perTip) {
    return forester.heatmapColumns(flat(perTip)).refs.map(function (r) {
        return r.label;
    }).join(' ');
}

// COLUMNS NO TIP CARRIES TOGETHER MUST STAY IN THEIR BLOCKS. Averaging each
// column's position put A and X both at "column 0" and interleaved two
// unrelated blocks into X A Y B; a precedence graph has no vote at all between
// them, so nothing forces them apart.
function testBlocksStayWhole() {
    var two = orderOf({a: ['A', 'B'], b: ['A', 'B'], c: ['A', 'B'],
        x: ['X', 'Y'], y: ['X', 'Y'], z: ['X', 'Y']});
    if (two !== 'A B X Y') {
        console.log('    two disjoint blocks came out as: ' + two);
        return false;
    }
    // three of them, and a block that shares one column with the next
    var three = orderOf({a: ['A', 'B'], b: ['A', 'B'], c: ['A', 'B'],
        d: ['X', 'Y'], e: ['X', 'Y'], f: ['X', 'Y'],
        g: ['P', 'Q'], h: ['P', 'Q'], i: ['P', 'Q']});
    if (!/^(A B|P Q|X Y)( (A B|P Q|X Y)){2}$/.test(three)) {
        console.log('    three disjoint blocks were broken up: ' + three);
        return false;
    }
    var joined = orderOf({a: ['A', 'B', 'M'], b: ['A', 'B', 'M'], c: ['A', 'B', 'M'],
        d: ['M', 'X', 'Y'], e: ['M', 'X', 'Y'], f: ['M', 'X', 'Y']});
    if (joined !== 'A B M X Y') {
        console.log('    blocks sharing one column should chain through it: ' + joined);
        return false;
    }
    return true;
}

// The graph can disagree with itself -- tips saying A,B then B,C then C,A vote
// a loop -- and a column must never be dropped because of it.
function testTheOrderSurvivesADisagreement() {
    var perTip = {};
    ['a', 'b', 'c'].forEach(function (s, k) {
        perTip[s + '1'] = [['A', 'B'], ['B', 'C'], ['C', 'A']][k];
        perTip[s + '2'] = [['A', 'B'], ['B', 'C'], ['C', 'A']][k];
        perTip[s + '3'] = [['A', 'B'], ['B', 'C'], ['C', 'A']][k];
    });
    var cyc = orderOf(perTip);
    if (cyc.split(' ').sort().join(' ') !== 'A B C') {
        console.log('    a loop in the votes lost a column: ' + cyc);
        return false;
    }
    // the pure function, on the shapes a tree cannot easily produce
    var f = forester.heatmapConsensusOrder;
    if (f([['A', 'B'], ['B', 'C'], ['C', 'A']], ['A', 'B', 'C']).join(' ') !== 'A B C') {
        console.log('    the loop must still come out in a definite order');
        return false;
    }
    if (f([], ['B', 'A']).join(' ') !== 'A B') {
        console.log('    with no votes at all the static key decides: ' + f([], ['B', 'A']).join(' '));
        return false;
    }
    if (f([['A', 'B']], ['A', 'B', 'Z']).join(' ') !== 'A B Z') {
        console.log('    a column no tip carries belongs last');
        return false;
    }
    if (f([['A']], ['A']).join(' ') !== 'A' || f([], []).length !== 0) {
        console.log('    one column, and none, must not throw');
        return false;
    }
    return true;
}

// The two rules the graph rests on, each on a fixture where it can be SEEN.
// Both were sabotaged out and survived at first, because every other fixture
// here happens to give the same answer either way.
function testTheRulesTheGraphRestsOn() {
    var f = forester.heatmapConsensusOrder;
    // A MINORITY vote must not make an edge. Three tips say A then B, one says
    // B then A. If every vote counted, A and B would each wait on the other,
    // the sort would fall through to breaking a loop, and B -- which appears
    // earlier on average, being on nine tips -- would be placed first.
    var majority = [['Z', 'A', 'B'], ['Z', 'A', 'B'], ['Z', 'A', 'B'], ['B', 'A'],
        ['B'], ['B'], ['B'], ['B'], ['B']];
    var got = f(majority, ['Z', 'A', 'B']).join(' ');
    if (got !== 'Z A B') {
        console.log('    the majority direction must win, not merely a vote: ' + got);
        return false;
    }
    // Where the graph is SILENT, mean position decides -- the rule this
    // replaced, kept for exactly the cases the votes cannot settle. Here A and
    // B tie three votes each way, so there is no edge between them at all, and
    // C (always alone, so always at position 0) must come first even though it
    // is on the fewest tips and sorts last by name.
    var silent = [['A', 'B'], ['A', 'B'], ['A', 'B'], ['B', 'A'], ['B', 'A'], ['B', 'A'],
        ['C'], ['C'], ['C']];
    got = f(silent, ['A', 'B', 'C']).join(' ');
    if (got !== 'C A B') {
        console.log('    with no votes to go on, the earliest mean position comes first: ' + got);
        return false;
    }
    // The two smallest cases where the PRECEDENCE GRAPH and the SYMMETRIC
    // neighbour set each decide the answer by themselves. Both were found by
    // searching random tip sets for a disagreement rather than reasoned out:
    // every fixture written by hand above happens to come out the same with
    // those rules removed, and sabotaging either one survived the whole suite.
    // Over 4000 random sets, dropping the graph changed 1963 answers and
    // dropping the reverse neighbour link changed 231 -- they are not
    // decoration, the hand-made cases were simply too tame to show it.
    got = f([['C', 'B', 'D', 'A'], ['B', 'A']], ['A', 'B', 'C', 'D']).join('');
    if (got !== 'CBDA') {
        console.log('    the precedence graph must place D before A here (CBDA, not CBAD): ' + got);
        return false;
    }
    got = f([['C', 'A'], ['C', 'A', 'B', 'D'], ['C', 'D'], ['B', 'C', 'D', 'A']],
        ['A', 'B', 'C', 'D']).join('');
    if (got !== 'CBDA') {
        console.log('    a neighbour link runs BOTH ways (CBDA, not CABD): ' + got);
        return false;
    }
    // An evenly split pair must produce NO edge, not two. One tip says A then
    // C and one says C then A; B is carried by neither. Counting both votes
    // leaves A and C each waiting on the other, so the only free column is the
    // one nobody mentioned, and B -- which has no position at all -- is drawn
    // FIRST. (Over 300000 random sets this rule changed 43793 answers.)
    got = f([['A', 'C'], ['C', 'A']], ['A', 'B', 'C']).join('');
    if (got !== 'ACB') {
        console.log('    an evenly split pair must cast no edge at all (ACB, not BAC): ' + got);
        return false;
    }
    return true;
}

console.log();
console.log("heat-map model");
console.log();
runTest("columns and the shared scale : ", testColumnsAndScale);
runTest("a gap does not move a column : ", testAGapDoesNotMoveAColumn);
runTest("missing is not zero          : ", testMissingIsNotZero);
runTest("numeric per-tip refs only    : ", testOnlyNumericTipProperties);
runTest("nothing to draw              : ", testNothingToDraw);
runTest("the order is the data's, not the tree's: ", testOrderDoesNotMoveWithTheTree);
runTest("how far the input agrees with itself   : ", testInputOrderAgreement);
runTest("blocks no tip shares stay whole        : ", testBlocksStayWhole);
runTest("a loop in the votes loses no column    : ", testTheOrderSurvivesADisagreement);
runTest("majority wins; where it is silent, mean: ", testTheRulesTheGraphRestsOn);
runTest("a constant column is a column          : ", testConstantColumnKept);
runTest("the desktop's figure: MATRIX refs      : ", testFigureMatrixRefs);
runTest("the figure's label choices             : ", testFigureLabelChoices);
runTest("properties as label text               : ", testLabelPropertiesText);
runTest("a subtree's own columns and scale      : ", testColumnsInASubtree);

// A single-copy core gene is a column of 1s. Colour-by has nothing to show in
// it and still refuses it; the matrix keeps it.
function testConstantColumnKept() {
    var tips = [0, 1, 2, 3].map(function (i) {
        return {name: 't' + i, properties: [
            {ref: 'pg:core', datatype: 'xsd:integer', applies_to: 'node', value: '1'},
            {ref: 'pg:var', datatype: 'xsd:integer', applies_to: 'node', value: String(i)},
            {ref: 'pg:acc', datatype: 'xsd:integer', applies_to: 'node', value: String(i % 2)}]};
    });
    var tree = {children: [{children: [{children: [tips[0], tips[1]]}, {children: [tips[2], tips[3]]}]}]};
    var cols = forester.heatmapColumns(tree).refs.map(function (c) { return c.ref; });
    var colourBy = forester.visualizationCandidates(tree).map(function (c) { return c.ref; });
    var only = forester.heatmapColumns(tree, ['pg:acc', 'pg:core']);
    return cols.join(',') === 'pg:core,pg:var,pg:acc' && colourBy.indexOf('pg:core') < 0
        && only.refs.map(function (c) { return c.ref; }).join(',') === 'pg:core,pg:acc'
        && only.min === 0 && only.max === 1;
}

// aptx:figure, as the desktop writes it: "v1;key=value;...", every value
// escaped (\\ \t \n \r \_ \p \s \c \e); columns= a "|" list of
// ref~TYPE~SHAPE~normalized. Only the phylogeny's own property counts.
function testFigureMatrixRefs() {
    var esc = function (v) {
        return v.replace(/\\/g, '\\\\').replace(/ /g, '\\_').replace(/\|/g, '\\p').replace(/~/g, '\\s')
            .replace(/;/g, '\\c').replace(/=/g, '\\e');
    };
    var fig = function (value) {
        return {children: [{properties: [{ref: 'aptx:figure', applies_to: 'phylogeny', datatype: 'xsd:string',
            value: 'v1;columns=pg:x~MATRIX~CIRCLE~false'}]}],
            properties: [{ref: 'aptx:figure', applies_to: 'phylogeny', datatype: 'xsd:string', value: value}]};
    };
    var cols = esc('pg:b~MATRIX~CIRCLE~false|pg:a~MATRIX~SQUARE~true|pg:c~COLOR_STRIP~CIRCLE~false|pg:b~MATRIX~CIRCLE~false');
    var t = fig('v1;unknown=x;columns=' + cols);
    var refs = forester.figureMatrixRefs(t);
    var f = forester.readFigure(t);
    var cladeOnly = fig('v1;columns=');
    cladeOnly.properties = [];
    var dropped = forester.dropCladeFigures(t);
    return refs.join(',') === 'pg:b,pg:a'                 // MATRIX only, in order, once
        && f.columns.length === 4 && f.columns[1].shape === 'SQUARE' && f.columns[1].normalized === true
        && forester.unescapeFigureValue('a\\_b\\pc\\sd\\ce\\ef\\\\g\\th') === 'a b|c~d;e=f\\g\th'
        && forester.figureMatrixRefs(fig('v2;columns=' + cols)).length === 0   // an unknown version is no figure
        && forester.figureMatrixRefs(cladeOnly).length === 0                 // a clade's copy is not read
        && dropped === 1 && t.children[0].properties.length === 0            // ... and is dropped
        && t.properties.length === 1;                                        // the phylogeny's stays
}

// labelprops (a "|" list, escaped like every value), the show.<OPTION>
// switches and colorby, as the desktop's FigureSpec writes them; other keys ignored.
function testFigureLabelChoices() {
    var f = forester.readFigure({properties: [{ref: 'aptx:figure', applies_to: 'phylogeny', datatype: 'xsd:string',
        value: 'v1;labelprops=BVBRC:species\\pBVBRC:host_name;show.SHOW_PROPERTIES=true;show.SHOW_NODE_NAMES=false;'
            + 'show.BOGUS=maybe;colorby=x'}]});
    var none = forester.readFigure({properties: [{ref: 'aptx:figure', applies_to: 'phylogeny', datatype: 'xsd:string',
        value: 'v1;columns=a\\sMATRIX\\sCIRCLE\\sfalse'}]});
    var fig = function (v) {
        return forester.readFigure({properties: [{ref: 'aptx:figure', applies_to: 'phylogeny', datatype: 'xsd:string', value: v}]});
    };
    var sw = fig('v1;layout=CIRCULAR;displaytype=ALIGNED_PHYLOGRAM;show.USE_STYLE=;show.SHOW_MSA=true;show.WRITE_EVENTS=no');
    return JSON.stringify(f.labelProps) === '["BVBRC:species","BVBRC:host_name"]'
        // a show. key with any value names the switch: "true" on, anything else off (the desktop's reading)
        && f.show.SHOW_PROPERTIES === true && f.show.SHOW_NODE_NAMES === false && f.show.BOGUS === false
        && none.labelProps === null && Object.keys(none.show).length === 0
        // layout and displaytype as the view's words; unsaid, or a name this viewer has not, is null
        && none.layout === null && none.display === null && f.layout === null && f.display === null
        && sw.layout === 'circular' && sw.display === 'aligned'
        && sw.show.USE_STYLE === false && sw.show.SHOW_MSA === true && sw.show.WRITE_EVENTS === false
        && fig('v1;layout=UNROOTED;displaytype=CLADOGRAM').layout === 'unrooted'
        && fig('v1;layout=UNROOTED;displaytype=CLADOGRAM').display === 'cladogram'
        && fig('v1;layout=RECTANGULAR;displaytype=UNALIGNED_PHYLOGRAM').layout === 'rectangular'
        && fig('v1;layout=RECTANGULAR;displaytype=UNALIGNED_PHYLOGRAM').display === 'phylogram'
        && fig('v1;layout=EURO_STYLE;displaytype=NOPE').layout === null
        && fig('v1;layout=constructor;displaytype=toString').layout === null
        && fig('v1;layout=constructor;displaytype=toString').display === null
        && fig('v1;layout=EURO_STYLE;displaytype=NOPE').display === null
        // "true" case aside, as the desktop's Boolean.parseBoolean reads it
        && fig('v1;show.SHOW_MSA=TRUE;show.USE_STYLE=True').show.SHOW_MSA === true
        && fig('v1;show.SHOW_MSA=TRUE;show.USE_STYLE=True').show.USE_STYLE === true
        // the radial layouts' label direction
        && none.labelDirection === null && sw.labelDirection === null
        && fig('v1;labeldirection=HORIZONTAL').labelDirection === 'horizontal'
        && fig('v1;labeldirection=RADIAL').labelDirection === 'radial'
        && fig('v1;labeldirection=SIDEWAYS').labelDirection === null
        // colorby: the field's ref as saved, '' while Color by was off, null when unsaid
        && f.colorBy === 'x' && none.colorBy === null
        && forester.readFigure({properties: [{ref: 'aptx:figure', applies_to: 'phylogeny', datatype: 'xsd:string',
            value: 'v1;colorby='}]}).colorBy === ''
        && forester.readFigure({properties: [{ref: 'aptx:figure', applies_to: 'phylogeny', datatype: 'xsd:string',
            value: 'v1;colorby=vipr:Host\\_Name;show.SHOW_PROPERTIES=true'}]}).colorBy === 'vipr:Host Name';
}

// Values only, " | "-joined (a value may hold a comma), a unit without its namespace; aptx: and style:
// and empty values never; a chosen order wins; nothing chosen is every
// property in the node's order less the excluded ones. The chooser offers
// every visible ref of any node, internal ones included, by display name.
function testLabelPropertiesText() {
    var p = function (ref, v, unit) { return {ref: ref, value: v, unit: unit, applies_to: 'node', datatype: 'xsd:string'}; };
    var tip = {name: 't', properties: [p('b:species', 'Brucella suis'), p('aptx:x', 'no'), p('style:font_color', '#fff'),
        p('m:len', ' 12 ', 'METRIC:bp'), p('b:host', '  '), p('pg:a', '3')]};
    var tree = {children: [{properties: [p('z:clade', 'Alpha')], children: [tip, {name: 'u', properties: [p('a:first', 'x')]}]}]};
    return forester.labelPropertiesText(tip, null, null) === 'Brucella suis | 12 bp | 3'
        && forester.labelPropertiesText(tip, null, {'pg:a': true}) === 'Brucella suis | 12 bp'
        && forester.labelPropertiesText(tip, ['m:len', 'b:species', 'nope'], null) === '12 bp | Brucella suis'
        && forester.labelPropertiesText(tip, [], null) === ''
        && forester.labelPropertyRefs(tree).join(',') === 'pg:a,z:clade,a:first,m:len,b:species';
}
// In a subtree view the heat map is the subtree's (his word, 2026-12-15:
// "when we are in a subtree, only annotations and clades for that subtree
// should be shown"): of the tree's columns, the ones a tip under the node
// holds a value in, in the order given, on a scale over those tips' cells. A
// column only blank there is left out, as a ref with no value is no column of
// a tree; the tree's own root gives the whole model's columns and scale.
function testColumnsInASubtree() {
    var phy = treeWith({
        a: [['m:x', 1], ['m:y', 2]],
        b: [['m:x', 3], ['m:y', 4]],
        c: [['m:y', 20], ['m:z', 30]],
        d: [['m:y', 21], ['m:z', 35]]
    });
    var tip = function (name) {
        return forester.getAllExternalNodes(phy).filter(function (n) { return n.name === name; })[0];
    };
    // e lists m:x with nothing in it: a column of the tree, carried by e, blank
    tip('e').properties = [{ref: 'm:x', value: ' ', datatype: 'xsd:integer', applies_to: 'node'}];
    var whole = forester.heatmapColumns(phy);
    var ab = tip('a').parent || phy.children[0];
    var cd = tip('c').parent || phy.children[1];
    var refs = function (m) { return labels(m); };
    var inAB = forester.heatmapColumnsIn(ab, whole.refs);
    var inCD = forester.heatmapColumnsIn(cd, whole.refs);
    var inE = forester.heatmapColumnsIn(tip('e'), whole.refs);
    var inRoot = forester.heatmapColumnsIn(phy, whole.refs);
    var reversed = forester.heatmapColumnsIn(cd, whole.refs.slice().reverse());
    var ok = true;
    var say = function (cond, what) {
        if (!cond) {
            ok = false;
            console.log('    ' + what);
        }
    };
    say(refs(whole) === 'm:x,m:y,m:z' && whole.min === 1 && whole.max === 35, 'the whole model: ' + refs(whole) + ' ' + whole.min + '..' + whole.max);
    say(refs(inAB) === 'm:x,m:y' && inAB.min === 1 && inAB.max === 4, '(a,b): ' + refs(inAB) + ' ' + inAB.min + '..' + inAB.max);
    say(refs(inCD) === 'm:y,m:z' && inCD.min === 20 && inCD.max === 35, '(c,d): ' + refs(inCD) + ' ' + inCD.min + '..' + inCD.max);
    say(refs(inE) === '' && inE.min === null && inE.max === null, 'e, a blank only: ' + refs(inE) + ' ' + inE.min + '..' + inE.max);
    say(refs(inRoot) === refs(whole) && inRoot.min === whole.min && inRoot.max === whole.max, 'the root: ' + refs(inRoot));
    say(refs(reversed) === 'm:z,m:y', 'the order given is kept: ' + refs(reversed));
    say(forester.heatmapColumnsIn(null, whole.refs).refs.length === 0 && forester.heatmapColumnsIn(ab, null).refs.length === 0, 'nothing in, nothing out');
    return ok;
}
console.log();

if (_testFailures > 0) {
    console.log("heat-map model: " + _testFailures + " FAILED");
    process.exit(1);
}
console.log("All tests passed");
