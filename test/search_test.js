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

// Tests for the search engine in forester.js (forester.searchWithSpec and
// friends), which drives the search boxes in archaeopteryx.js. The edge cases
// mirror the desktop Archaeopteryx search tests (SearchMatchingTest et al.),
// which serve as the executable spec.

"use strict";

var forester = require('../forester').forester;

if (!forester) {
    throw new Error("no forester.js");
}

var _testFailures = 0;

// Runs a single test function, catching thrown errors so one bad test cannot
// crash the whole suite, and records failures so the process can exit non-zero
// (needed for CI to detect regressions).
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

// --------------------------------------------------------------
// Fixture: a small annotated tree, built the way archaeopteryx.js
// uses the engine (the phylogeny object itself is passed as root).
//
//        +-- A  Homo sapiens / HUMAN / Apaf-1 sequence
//   +-AB-+
//   |    +-- B  Mus musculus / x:Year=2001 x:Count=5
// --+
//   |    +-- C  Felis catus / x:Count=12
//   +CDE-+-- D  (no annotations; polytomy member)
//        +-- E  seq name 'gamma kinase subunit'
// --------------------------------------------------------------
function makeTestTree() {
    var phy = forester.parseNewHampshire('((A:0.1,B:0.2)AB:0.3,(C:0.15,D:0.25,E:0.05)CDE:0.4)Root;');
    var byName = {};
    forester.preOrderTraversalAll(phy, function (n) {
        if (n.name) {
            byName[n.name] = n;
        }
    });
    byName.A.taxonomies = [{
        scientific_name: 'Homo sapiens', code: 'HUMAN', common_name: 'human',
        id: {value: '9606'}, synonyms: ['man']
    }];
    byName.A.sequences = [{
        name: 'Apaf-1', gene_name: 'APAF1', symbol: 'APAF', accession: {value: 'NM_001160'},
        mol_seq: {value: 'MDAKAR', is_aligned: false},   // the readers' shape, not a bare string
        annotations: [{desc: 'apoptosis regulator', ref: 'GO:0006915'}]
    }];
    byName.B.taxonomies = [{scientific_name: 'Mus musculus', code: 'MOUSE'}];
    byName.B.properties = [
        {ref: 'x:Year', value: '2001', datatype: 'xsd:string', applies_to: 'node'},
        {ref: 'x:Count', value: '5', applies_to: 'node'}
    ];
    byName.C.taxonomies = [{scientific_name: 'Felis catus'}];
    byName.C.properties = [{ref: 'x:Count', value: '12', applies_to: 'node'}];
    byName.E.sequences = [{name: 'gamma kinase subunit'}];
    byName.AB.confidences = [{type: 'bootstrap', value: 95}];
    return {phy: phy, byName: byName};
}

function field(phy, label) {
    var fields = forester.availableSearchFields(phy);
    for (var i = 0; i < fields.length; ++i) {
        if (fields[i].label === label) {
            return fields[i];
        }
    }
    return null;
}

function spec(phy, key, mode, value, opts) {
    opts = opts || {};
    return {
        field: field(phy, key),
        mode: mode,
        value: value,
        value2: opts.value2,
        caseSensitive: opts.caseSensitive === true,
        inverse: opts.inverse === true
    };
}

// The names of the matched (named) nodes, sorted, joined -- for compact asserts.
function names(resultSet) {
    var out = [];
    resultSet.forEach(function (n) {
        out.push(n.name ? n.name : '?');
    });
    return out.sort().join(',');
}

runTest("parseFiniteDouble          : ", testParseFiniteDouble);
runTest("string modes               : ", testStringModes);
runTest("whole word boundaries      : ", testWholeWordBoundaries);
runTest("regex mode                 : ", testRegexMode);
runTest("available fields           : ", testAvailableFields);
runTest("available fields, bare tree: ", testAvailableFieldsBareTree);
runTest("property numeric typing    : ", testPropertyNumericTyping);
runTest("text search, specific field: ", testTextSearchSpecificField);
runTest("text search, any text      : ", testTextSearchAnyText);
runTest("OR / AND terms             : ", testOrAndTerms);
runTest("case sensitivity           : ", testCaseSensitivity);
runTest("numeric comparators        : ", testNumericComparators);
runTest("numeric range              : ", testNumericRange);
runTest("confidence field           : ", testConfidenceField);
runTest("property search            : ", testPropertySearch);
runTest("structure fields           : ", testStructureFields);
runTest("node type field            : ", testNodeTypeField);
runTest("inverse is field-scoped    : ", testInverseFieldScoped);
runTest("invalid input fails closed : ", testInvalidInputFailsClosed);
runTest("distinct values            : ", testDistinctValues);
runTest("phylogeny wrapper skipped  : ", testPhylogenyWrapperNotSearchable);
runTest("super-root not a tree node : ", testSuperRootNotCountedAsNode);
runTest("no field prefix in a query  : ", testNoFieldPrefixSyntax);
runTest("built-in fields by identity: ", testBuiltInFieldsByIdentity);
runTest("the tips a search speaks for: ", testSearchTips);
runTest("branch events are searched: ", testSearchBranchEvents);
runTest("molecular sequence, as read: ", testMolecularSequenceAsRead);

if (_testFailures > 0) {
    console.log("\n" + _testFailures + " test(s) FAILED");
    process.exit(1);
} else {
    console.log("\nAll tests passed");
}

function testParseFiniteDouble() {
    var p = forester.parseFiniteDouble;
    if (p('0.5') !== 0.5) return false;
    if (p('  7  ') !== 7) return false;
    if (p('-3') !== -3) return false;
    // comma as decimal separator, when unambiguous
    if (p('0,5') !== 0.5) return false;
    if (p('-2,25') !== -2.25) return false;
    if (p('1,2345') !== 1.2345) return false;
    // the US thousands pattern (comma + exactly 3 digits) is rejected
    if (p('12,500') !== null) return false;
    if (p('1,000') !== null) return false;
    // ambiguous / malformed
    if (p('1,5,5') !== null) return false;
    if (p('1.5,5') !== null) return false;
    if (p('') !== null) return false;
    if (p('   ') !== null) return false;
    if (p('abc') !== null) return false;
    if (p('Infinity') !== null) return false;
    if (p(null) !== null) return false;
    if (p(undefined) !== null) return false;
    return true;
}

function testStringModes() {
    var t = forester.makeSearchStringTest;
    if (t('homo', 'contains', false)('Homo sapiens') !== true) return false;
    if (t('homo', 'contains', false)('Mus musculus') !== false) return false;
    if (t('Homo', 'starts_with', false)('homo sapiens') !== true) return false;
    if (t('sapiens', 'starts_with', false)('Homo sapiens') !== false) return false;
    if (t('piens', 'ends_with', false)('Homo sapiens') !== true) return false;
    if (t('Homo', 'ends_with', false)('Homo sapiens') !== false) return false;
    // null / undefined values never match
    if (t('x', 'contains', false)(null) !== false) return false;
    if (t('x', 'contains', false)(undefined) !== false) return false;
    return true;
}

function testWholeWordBoundaries() {
    var t = forester.makeSearchStringTest;
    var w = t('Homo', 'whole_word', false);
    // boundary = string edge or any non-alphanumeric character
    if (w('Homo sapiens') !== true) return false;
    if (w('Homo_sapiens') !== true) return false;
    if (w('(Homo)') !== true) return false;
    if (w('Homology') !== false) return false;
    if (w('pseudoHomo') !== false) return false;
    var k = t('kinase', 'whole_word', false);
    if (k('Rot1-kinase') !== true) return false;
    if (k('kinase,') !== true) return false;
    if (k('kinases') !== false) return false;
    if (k('prokinase') !== false) return false;
    // unicode: a diacritic is part of the word
    var b = t('Bäcker', 'whole_word', false);
    if (b('der Bäcker kam') !== true) return false;
    if (b('Bäckerei') !== false) return false;
    var a = t('acker', 'whole_word', false);
    if (a('Bäcker') !== false) return false;
    return true;
}

function testRegexMode() {
    var t = forester.makeSearchStringTest;
    var re = t('^Homo.*ens$', 'regex', false);
    if (re('Homo sapiens') !== true) return false;
    if (re('a Homo sapiens b') !== false) return false;
    if (t('\\d{4}', 'regex', false)('year 2001') !== true) return false;
    // case flag honored
    if (t('HOMO', 'regex', false)('Homo sapiens') !== true) return false;
    if (t('HOMO', 'regex', true)('Homo sapiens') !== false) return false;
    // an invalid regex yields null (caller shows the red cue / never matches)
    if (t('\\d{', 'regex', false) !== null) return false;
    if (t('[', 'regex', false) !== null) return false;
    return true;
}

function testAvailableFields() {
    var f = makeTestTree();
    var keys = forester.availableSearchFields(f.phy).map(function (x) {
        return x.label;
    });
    var expected = ['Any Text', 'Node Name', 'Taxonomy Scientific', 'Taxonomy Common', 'Taxonomy Code', 'Taxonomy Identifier', 'Taxonomy Synonym', 'Seq Name', 'Gene Name', 'Gene Symbol', 'Seq Accession', 'Annotation', 'Molecular Sequence',
        'Branch Length', 'Confidence', 'x:Count', 'x:Year', 'Clade Size (tips)', 'Number of Children', 'Depth from Root', 'Distance from Root', 'Node Type'];
    return keys.join('|') === expected.join('|');
}

function testAvailableFieldsBareTree() {
    // a tree with no branch lengths and no annotations offers only the
    // always-present fields plus the structure fields (minus Distance from
    // Root, which needs branch lengths)
    var phy = forester.parseNewHampshire('((A,B),C);');
    var keys = forester.availableSearchFields(phy).map(function (x) {
        return x.label;
    });
    return keys.join('|') === ['Any Text', 'Node Name', 'Clade Size (tips)', 'Number of Children', 'Depth from Root', 'Node Type'].join('|');
}

function testPropertyNumericTyping() {
    var f = makeTestTree();
    // no datatype + every value parses as a number -> numeric
    if (field(f.phy, 'x:Count').numeric !== true) return false;
    // a declared non-numeric datatype (xsd:string) wins -> text, even though
    // the values ('2001') would parse
    if (field(f.phy, 'x:Year').numeric !== false) return false;
    return true;
}

function testTextSearchSpecificField() {
    var f = makeTestTree();
    if (names(forester.searchWithSpec(f.phy, spec(f.phy, 'Taxonomy Scientific', 'contains', 'homo'))) !== 'A') return false;
    if (names(forester.searchWithSpec(f.phy, spec(f.phy, 'Taxonomy Code', 'contains', 'MOUSE'))) !== 'B') return false;
    if (names(forester.searchWithSpec(f.phy, spec(f.phy, 'Gene Name', 'contains', 'APAF1'))) !== 'A') return false;
    // a specific field does not leak into others: 'gamma' is a sequence name,
    // not a taxonomy
    if (names(forester.searchWithSpec(f.phy, spec(f.phy, 'Taxonomy Scientific', 'contains', 'gamma'))) !== '') return false;
    return true;
}

function testTextSearchAnyText() {
    var f = makeTestTree();
    // Any Text spans node name, taxonomy, sequence, annotation, properties
    if (names(forester.searchWithSpec(f.phy, spec(f.phy, 'Any Text', 'contains', 'sapiens'))) !== 'A') return false;
    if (names(forester.searchWithSpec(f.phy, spec(f.phy, 'Any Text', 'contains', 'apoptosis'))) !== 'A') return false;
    if (names(forester.searchWithSpec(f.phy, spec(f.phy, 'Any Text', 'contains', '2001'))) !== 'B') return false;
    if (names(forester.searchWithSpec(f.phy, spec(f.phy, 'Any Text', 'contains', 'CDE'))) !== 'CDE') return false;
    // Any Text deliberately excludes the molecular sequence
    if (names(forester.searchWithSpec(f.phy, spec(f.phy, 'Any Text', 'contains', 'MDAKAR'))) !== '') return false;
    // ...but the explicit Molecular Sequence field finds it
    if (names(forester.searchWithSpec(f.phy, spec(f.phy, 'Molecular Sequence', 'contains', 'MDAKAR'))) !== 'A') return false;
    return true;
}

function testOrAndTerms() {
    var f = makeTestTree();
    // ',' = OR
    if (names(forester.searchWithSpec(f.phy, spec(f.phy, 'Taxonomy Scientific', 'contains', 'catus,musculus'))) !== 'B,C') return false;
    // '+' = AND within one field value
    if (names(forester.searchWithSpec(f.phy, spec(f.phy, 'Seq Name', 'contains', 'gamma+kinase'))) !== 'E') return false;
    if (names(forester.searchWithSpec(f.phy, spec(f.phy, 'Seq Name', 'contains', 'gamma+zzz'))) !== '') return false;
    // OR of an AND group and a plain term
    if (names(forester.searchWithSpec(f.phy, spec(f.phy, 'Any Text', 'contains', 'gamma+kinase,sapiens'))) !== 'A,E') return false;
    // a separator-only query matches nothing (even with inverse -- no select-all)
    if (forester.searchWithSpec(f.phy, spec(f.phy, 'Any Text', 'contains', ',', {inverse: true})).size !== 0) return false;
    return true;
}

function testCaseSensitivity() {
    var f = makeTestTree();
    if (names(forester.searchWithSpec(f.phy, spec(f.phy, 'Taxonomy Scientific', 'contains', 'HOMO'))) !== 'A') return false;
    if (names(forester.searchWithSpec(f.phy, spec(f.phy, 'Taxonomy Scientific', 'contains', 'HOMO', {caseSensitive: true}))) !== '') return false;
    if (names(forester.searchWithSpec(f.phy, spec(f.phy, 'Taxonomy Scientific', 'contains', 'Homo', {caseSensitive: true}))) !== 'A') return false;
    return true;
}

function testNumericComparators() {
    var f = makeTestTree();
    if (names(forester.searchWithSpec(f.phy, spec(f.phy, 'Branch Length', 'eq', '0.1'))) !== 'A') return false;
    // comma decimal separator works in the operand
    if (names(forester.searchWithSpec(f.phy, spec(f.phy, 'Branch Length', 'eq', '0,1'))) !== 'A') return false;
    if (names(forester.searchWithSpec(f.phy, spec(f.phy, 'Branch Length', 'gt', '0.2'))) !== 'AB,CDE,D') return false;
    if (names(forester.searchWithSpec(f.phy, spec(f.phy, 'Branch Length', 'ge', '0.2'))) !== 'AB,B,CDE,D') return false;
    if (names(forester.searchWithSpec(f.phy, spec(f.phy, 'Branch Length', 'lt', '0.1'))) !== 'E') return false;
    // ne selects every branch-length-carrying node except A
    if (names(forester.searchWithSpec(f.phy, spec(f.phy, 'Branch Length', 'ne', '0.1'))) !== 'AB,B,C,CDE,D,E') return false;
    return true;
}

function testNumericRange() {
    var f = makeTestTree();
    // range is inclusive at both ends
    if (names(forester.searchWithSpec(f.phy, spec(f.phy, 'Branch Length', 'range', '0.1', {value2: '0.2'}))) !== 'A,B,C') return false;
    // swapped bounds are tolerated
    if (names(forester.searchWithSpec(f.phy, spec(f.phy, 'Branch Length', 'range', '0.2', {value2: '0.1'}))) !== 'A,B,C') return false;
    // a missing second bound resets (matches nothing)
    if (forester.searchWithSpec(f.phy, spec(f.phy, 'Branch Length', 'range', '0.1')).size !== 0) return false;
    return true;
}

function testConfidenceField() {
    var f = makeTestTree();
    if (names(forester.searchWithSpec(f.phy, spec(f.phy, 'Confidence', 'ge', '90'))) !== 'AB') return false;
    if (forester.searchWithSpec(f.phy, spec(f.phy, 'Confidence', 'gt', '95')).size !== 0) return false;
    return true;
}

function testPropertySearch() {
    var f = makeTestTree();
    // numeric property, numeric comparison
    if (names(forester.searchWithSpec(f.phy, spec(f.phy, 'x:Count', 'gt', '6'))) !== 'C') return false;
    if (names(forester.searchWithSpec(f.phy, spec(f.phy, 'x:Count', 'le', '5'))) !== 'B') return false;
    // string-typed property, text matching
    if (names(forester.searchWithSpec(f.phy, spec(f.phy, 'x:Year', 'contains', '2001'))) !== 'B') return false;
    // a property field is scoped to its ref
    if (forester.searchWithSpec(f.phy, spec(f.phy, 'x:Year', 'contains', '12')).size !== 0) return false;
    return true;
}

function testStructureFields() {
    var f = makeTestTree();
    // every leaf has clade size 1
    if (names(forester.searchWithSpec(f.phy, spec(f.phy, 'Clade Size (tips)', 'eq', '1'))) !== 'A,B,C,D,E') return false;
    // NC > 2 finds the polytomy
    if (names(forester.searchWithSpec(f.phy, spec(f.phy, 'Number of Children', 'gt', '2'))) !== 'CDE') return false;
    if (names(forester.searchWithSpec(f.phy, spec(f.phy, 'Number of Children', 'eq', '2'))) !== 'AB,Root') return false;
    // distance from root sums branch lengths (A = 0.3 + 0.1, CDE = 0.4); this
    // also exercises the approximate eq (0.3 + 0.1 !== 0.4 in binary floats)
    if (names(forester.searchWithSpec(f.phy, spec(f.phy, 'Distance from Root', 'eq', '0.4'))) !== 'A,CDE') return false;
    return true;
}

function testNodeTypeField() {
    var f = makeTestTree();
    if (names(forester.searchWithSpec(f.phy, spec(f.phy, 'Node Type', 'contains', 'leaf'))) !== 'A,B,C,D,E') return false;
    // 'internal' = the named clades (not the leaves, not the tree root)
    if (names(forester.searchWithSpec(f.phy, spec(f.phy, 'Node Type', 'contains', 'internal'))) !== 'AB,CDE,Root') return false;
    return true;
}

function testInverseFieldScoped() {
    var f = makeTestTree();
    // inverse of 'homo' on Taxonomy Scientific = the OTHER nodes that HAVE a
    // scientific name (B, C) -- not the taxonomy-less D / E / internals
    if (names(forester.searchWithSpec(f.phy, spec(f.phy, 'Taxonomy Scientific', 'contains', 'homo', {inverse: true}))) !== 'B,C') return false;
    // inverse of a no-hit query selects every field-carrying node
    if (names(forester.searchWithSpec(f.phy, spec(f.phy, 'Taxonomy Scientific', 'contains', 'zzz', {inverse: true}))) !== 'A,B,C') return false;
    return true;
}

function testInvalidInputFailsClosed() {
    var f = makeTestTree();
    // an uncompilable regex matches nothing (never throws)
    if (forester.searchWithSpec(f.phy, spec(f.phy, 'Any Text', 'regex', '\\d{')).size !== 0) return false;
    // ...even with inverse on (reset, not select-all)
    if (forester.searchWithSpec(f.phy, spec(f.phy, 'Any Text', 'regex', '\\d{', {inverse: true})).size !== 0) return false;
    // a non-number on a numeric field matches nothing
    if (forester.searchWithSpec(f.phy, spec(f.phy, 'Branch Length', 'eq', 'abc')).size !== 0) return false;
    if (forester.searchWithSpec(f.phy, spec(f.phy, 'Branch Length', 'eq', 'abc', {inverse: true})).size !== 0) return false;
    // regex mode does not split on ',' / '+' (they are regex syntax)
    if (names(forester.searchWithSpec(f.phy, spec(f.phy, 'Taxonomy Scientific', 'regex', 'catus|musculus'))) !== 'B,C') return false;
    return true;
}

// The Molecular Sequence field searches the residues of trees as the readers
// build them. It compared the mol_seq OBJECT ({value, is_aligned}) and so
// never matched a real file, while the fixture above carried a bare string
// and passed. An aligned Nexus matrix, through the real parser: gaps,
// MatchChar resolution and all. A hand-built bare string still works.
function testMolecularSequenceAsRead() {
    var nexus = [
        "#NEXUS",
        "Begin Characters;",
        " Dimensions NTax=4 NChar=20;",
        " Format DataType=protein Missing=? Gap=- MatchChar=.;",
        " Matrix",
        "  Homo_sapiens    MKVL-AT-QWACDEFGHIKL",
        "  Mus_musculus    .R..................",
        "  Rattus          ..I...........W.....",
        "  Gallus          M.--..........Y.....",
        " ;",
        "End;",
        "Begin Trees;",
        " Tree t=((Homo_sapiens:0.1,Mus_musculus:0.2):0.3,(Rattus:0.4,Gallus:0.5):0.6);",
        "End;",
        ""
    ].join("\n");
    var phy = forester.parseNexus(nexus)[0];
    var tip = forester.getAllExternalNodes(phy)[0];
    if (!tip.sequences || typeof tip.sequences[0].mol_seq !== 'object') {
        console.log('    the reader no longer gives mol_seq as an object -- revisit this test');
        return false;
    }
    var hits = function (mode, value, cs) {
        var h = forester.searchWithSpec(phy, spec(phy, 'Molecular Sequence', mode, value, {caseSensitive: cs}));
        return Array.from(h).map(function (n) { return n.name; }).sort().join(',');
    };
    var cases = [
        // Homo MKVL-AT-QWACDEFGHIKL  Mus MRVL-AT-QWACDEFGHIKL
        // Rattus MKIL-AT-QWACDEWGHIKL  Gallus MK---AT-QWACDEYGHIKL
        ['contains', 'ACDEFG', false, 'Homo_sapiens,Mus_musculus'],
        ['contains', 'ACDEWG', false, 'Rattus'],
        ['contains', 'acdewg', false, 'Rattus'],
        ['contains', 'acdewg', true, ''],
        ['starts_with', 'MR', false, 'Mus_musculus'],
        ['ends_with', 'YGHIKL', false, 'Gallus'],
        ['regex', 'DE[WY]G', false, 'Gallus,Rattus'],
        // gaps are searched as written, as on the desktop (SearchField adds
        // getMolecularSequence() unchanged): a motif across a gap needs it
        ['contains', 'K---A', false, 'Gallus'],
        ['contains', 'KVLAT', false, '']
    ];
    for (var i = 0; i < cases.length; ++i) {
        var c = cases[i];
        var got = hits(c[0], c[1], c[2]);
        if (got !== c[3]) {
            console.log('    ' + c[0] + ' "' + c[1] + '"' + (c[2] ? ' (match case)' : '') + ': got "' + got + '", expected "' + c[3] + '"');
            return false;
        }
    }
    // the plain-string form a hand-built tree may carry
    var f = makeTestTree();
    f.byName.A.sequences[0].mol_seq = 'MDAKAR';
    return names(forester.searchWithSpec(f.phy, spec(f.phy, 'Molecular Sequence', 'contains', 'DAKA'))) === 'A';
}

function testDistinctValues() {
    var f = makeTestTree();
    var vals = forester.distinctSearchValues(f.phy, field(f.phy, 'Taxonomy Scientific'));
    if (vals.join('|') !== 'Felis catus|Homo sapiens|Mus musculus') return false;
    // gating: nothing for Any Text, numeric fields, or the molecular sequence
    if (forester.distinctSearchValues(f.phy, field(f.phy, 'Any Text')).length !== 0) return false;
    if (forester.distinctSearchValues(f.phy, field(f.phy, 'Branch Length')).length !== 0) return false;
    if (forester.distinctSearchValues(f.phy, field(f.phy, 'Molecular Sequence')).length !== 0) return false;
    // the cap limits the list
    if (forester.distinctSearchValues(f.phy, field(f.phy, 'Taxonomy Scientific'), 2).length !== 2) return false;
    // node type is enumerable
    if (forester.distinctSearchValues(f.phy, field(f.phy, 'Node Type')).join('|') !== 'internal|leaf|root') return false;
    return true;
}

// The phyloXML parser hands back a wrapper object carrying the phylogeny's own
// name, with the real root as its single child. Searching used to match that
// wrapper, so a term occurring in the TREE's name lit up a phantom root.
function testPhylogenyWrapperNotSearchable() {
    // "Origin" deliberately carries no letter "a": the search is case
    // insensitive by default, so a root named "RealRoot" would match a search
    // for "A" through its lowercase one and confuse what is being tested.
    var inner = forester.parseNewHampshire('((A:0.1,B:0.2)AB:0.3,C:0.15)Origin;');
    var wrapper = {
        name: 'Influenza A virus phylogeny',   // the tree's name, not a node's
        description: 'a test tree',
        children: [inner]
    };
    inner.parent = wrapper;

    // "Influenza" appears only in the wrapper: nothing should match it
    if (forester.searchWithSpec(wrapper, spec(wrapper, 'Node Name', 'contains', 'Influenza')).size !== 0) return false;
    if (forester.searchWithSpec(wrapper, spec(wrapper, 'Any Text', 'contains', 'Influenza')).size !== 0) return false;

    // the real nodes are still searchable, the real root included
    if (names(forester.searchWithSpec(wrapper, spec(wrapper, 'Node Name', 'contains', 'Origin'))) !== 'Origin') return false;
    if (names(forester.searchWithSpec(wrapper, spec(wrapper, 'Node Name', 'contains', 'A'))) !== 'A,AB') return false;

    // and the wrapper does not sneak in through an inverse search either
    if (names(forester.searchWithSpec(wrapper, spec(wrapper, 'Node Name', 'contains', 'A', {inverse: true}))) !== 'B,C,Origin') return false;
    return true;
}

// A parsed tree hangs off a synthetic super-root, which is not a node of the
// phylogeny: counting it added a node and a branch that do not exist, and from
// phyloXML it contributed the TREE's name as the longest node name.
function testSuperRootNotCountedAsNode() {
    // Newick: the super-root is unnamed, so only the counts are affected
    var nh = forester.parseNewHampshire('((a:1,b:1)AB:1,c:1)R;');
    var p = forester.collectBasicTreeProperties(nh);
    if (p.nodeCount !== 5) return false;                       // R, AB, a, b, c
    // branchCount excludes the root by design -- a branch length belongs to the
    // branch ABOVE a node, and the root has none -- so this is the assertion
    // that the super-root contributed neither a node nor a branch
    if (p.branchCount !== 4) return false;                     // every branch but R's
    if (p.branchesWithLength !== 4) return false;              // all of them measured
    if (p.nodeCount - 1 !== p.branchCount) return false;        // so the fraction is 1

    // phyloXML-shaped: the super-root also carries the tree's own name
    var inner = forester.parseNewHampshire('((a:1,b:1)AB:1,c:1)R;');
    var real = forester.getTreeRoot(inner);
    var wrapper = {name: 'A very long phylogeny name indeed', description: 'x', children: [real]};
    real.parent = wrapper;
    var q = forester.collectBasicTreeProperties(wrapper);
    if (q.nodeCount !== 5) return false;
    if (q.longestNodeName !== 2) return false;   // "AB", not the 33-character tree name
    return true;
}

// The 2.x search syntax named its field with a two-letter suffix ("gamma:SN",
// "GN:gene1"); 3.0.0 replaced that with the field menu. A query is literal
// text now -- a colon and a code in it mean nothing, in any field, in any
// mode -- and the field objects the menu lists carry no such codes at all.
// Christian, 2026-09-12: "No more searches like GN:gene1!"
function testNoFieldPrefixSyntax() {
    var f = makeTestTree();
    if (names(forester.searchWithSpec(f.phy, spec(f.phy, 'Any Text', 'contains', 'gamma'))) !== 'E') return false;
    var dead = ['SN:gamma', 'gamma:SN', 'NN:A', 'A:NN', 'ANY:gamma', 'Any Text:gamma'];
    for (var i = 0; i < dead.length; ++i) {
        if (forester.searchWithSpec(f.phy, spec(f.phy, 'Any Text', 'contains', dead[i])).size !== 0) {
            console.log('    "' + dead[i] + '" matched something: the prefix syntax is alive');
            return false;
        }
        if (forester.searchWithSpec(f.phy, spec(f.phy, 'Seq Name', 'starts_with', dead[i])).size !== 0) return false;
    }
    // and no field the menu lists carries a code: only a label, a numeric flag and its extractor
    var fields = forester.availableSearchFields(f.phy);
    for (var k = 0; k < fields.length; ++k) {
        if (fields[k].key !== undefined || typeof fields[k].label !== 'string' || typeof fields[k].extract !== 'function'
            || typeof fields[k].numeric !== 'boolean') {
            console.log('    field ' + k + ' is ' + JSON.stringify(Object.keys(fields[k])));
            return false;
        }
    }
    return true;
}

// forester.searchTips: the tips a search SPEAKS FOR (Show Only Matches).
// A tip speaks for itself; a found internal node stands for its whole clade
// where the field names the clade (name, taxon, size), and otherwise only
// for the tips below that carry nothing in the field.
function testSearchTips() {
    var f = makeTestTree();
    var b = f.byName;
    var tips = function (key, mode, value, opts) {
        return names(forester.searchTips(f.phy, spec(f.phy, key, mode, value, opts)));
    };
    // a state, stated on ancestors too: AB is "Europe" above A (Europe) and B (Asia);
    // CDE is "Europe" above C (Asia) and D, E (nothing)
    b.AB.properties = [{ref: 'x:Region', value: 'Europe', applies_to: 'node'}];
    b.A.properties = [{ref: 'x:Region', value: 'Europe', applies_to: 'node'}];
    b.B.properties.push({ref: 'x:Region', value: 'Asia', applies_to: 'node'});
    b.CDE.properties = [{ref: 'x:Region', value: 'Europe', applies_to: 'node'}];
    b.C.properties.push({ref: 'x:Region', value: 'Asia', applies_to: 'node'});
    // a taxon naming a clade, above tips stating their own species
    b.AB.taxonomies = [{scientific_name: 'Euarchontoglires'}];
    var ok = true;
    var expect = function (what, got, want) {
        if (got !== want) {
            console.log('    ' + what + ': got "' + got + '", expected "' + want + '"');
            ok = false;
        }
    };
    expect('a state: the tips stating it, and the ones stating nothing under an ancestor that does', tips('x:Region', 'contains', 'Europe'), 'A,D,E');
    expect('... the same through Any Text', tips('Any Text', 'contains', 'Europe'), 'A,D,E');
    expect('... Asia: its two tips, no ancestor involved', tips('x:Region', 'contains', 'Asia'), 'B,C');
    expect('a clade by its name: every tip of it, though each has a name of its own', tips('Node Name', 'contains', 'CDE'), 'C,D,E');
    expect('... through Any Text', tips('Any Text', 'contains', 'CDE'), 'C,D,E');
    expect('a clade by its taxon, above tips stating their species', tips('Taxonomy Scientific', 'contains', 'Euarchonto'), 'A,B');
    expect('... through Any Text', tips('Any Text', 'contains', 'Euarchonto'), 'A,B');
    expect('a named clade beside a stray tip hit: both', tips('Any Text', 'contains', 'CDE,sapiens'), 'A,C,D,E');
    expect('a state and a tip elsewhere', tips('Any Text', 'contains', 'Asia,sapiens'), 'A,B,C');
    expect('terms found only in a name and a state together: the node names its clade', tips('Any Text', 'contains', 'AB+Europe'), 'A,B');
    expect('a clade by its size', tips('Clade Size (tips)', 'eq', '3'), 'C,D,E');
    expect('a support value: the tips carry none', tips('Confidence', 'ge', '90'), 'A,B');
    expect('a branch length: the clade on that branch', tips('Branch Length', 'ge', '0.35'), 'C,D,E');
    expect('a depth: the clades there', tips('Depth from Root', 'eq', '1'), 'A,B,C,D,E');
    // a state ends at a nearer ancestor stating another: Root says Europe, CDE now Asia
    f.phy.children[0].properties = [{ref: 'x:Region', value: 'Europe', applies_to: 'node'}];
    b.CDE.properties = [{ref: 'x:Region', value: 'Asia', applies_to: 'node'}];
    expect('a nearer ancestor stating another value ends the claim', tips('x:Region', 'contains', 'Europe'), 'A');
    expect('... and makes its own', tips('x:Region', 'contains', 'Asia'), 'B,C,D,E');
    b.CDE.properties = [{ref: 'x:Region', value: 'Europe', applies_to: 'node'}];
    f.phy.children[0].properties = [];
    // a reconstruction's companion field, on ancestors only: the tips stating the trait have spoken
    b.CDE.properties.push({ref: 'x:Region_set', value: '{Europe,Asia}', applies_to: 'node'});
    expect('a trait\'s set of states on an ancestor claims no tip stating the trait', tips('x:Region_set', 'contains', 'Asia'), 'D,E');
    expect('... through Any Text: the Asia tips, and the two silent in both', tips('Any Text', 'contains', 'Asia'), 'B,C,D,E');
    b.CDE.properties.pop();
    // ... and under the names Nextstrain's own files use for them
    b.CDE.properties.push({ref: 'x:Region_confidence', value: 'Europe 0.6, Asia 0.4', applies_to: 'node'});
    expect('X_confidence is a companion of X', tips('x:Region_confidence', 'contains', 'Asia'), 'D,E');
    b.CDE.properties.pop();
    b.CDE.properties.push({ref: 'x:Region_entropy', value: '0.67', applies_to: 'node'});
    expect('X_entropy is a companion of X', tips('x:Region_entropy', 'ge', '0.5'), 'D,E');
    b.CDE.properties.pop();
    // an AND across two state fields is no clade, whatever the node is called
    b.CDE.properties.push({ref: 'x:Host', value: 'cow', applies_to: 'node'});
    b.C.properties.push({ref: 'x:Host', value: 'pig', applies_to: 'node'});
    expect('terms found in two state fields together: only the tips silent in one', tips('Any Text', 'contains', 'Europe+cow'), 'D,E');
    b.D.properties = [{ref: 'x:Region', value: 'Asia', applies_to: 'node'}, {ref: 'x:Host', value: 'pig', applies_to: 'node'}];
    expect('... and not a tip stating both otherwise', tips('Any Text', 'contains', 'Europe+cow'), 'E');
    b.D.properties = undefined;
    b.CDE.properties.pop();
    b.C.properties.pop();
    expect('Inverse: tips only, the ones carrying the field', tips('x:Region', 'contains', 'Europe', {inverse: true}), 'B,C');
    expect('nothing asked', tips('Any Text', 'contains', ''), '');
    expect('no hit', tips('Any Text', 'contains', 'zebra'), '');
    // the found set itself is what it was
    expect('searchWithSpec is unchanged: nodes, not tips', names(forester.searchWithSpec(f.phy, spec(f.phy, 'x:Region', 'contains', 'Europe'))), 'A,AB,CDE');
    return ok;
}

// The viewer's label presets ask "does this tree carry a taxonomy code?" by
// testing whether forester.searchFields.taxonomyCode is among the tree's
// available fields -- the SAME object, not a lookalike. Pin that identity,
// and that a tree without the data does not offer the object.
function testBuiltInFieldsByIdentity() {
    var F = forester.searchFields;
    var f = makeTestTree();
    var offered = forester.availableSearchFields(f.phy);
    if (offered[0] !== F.anyText || offered[1] !== F.nodeName) return false;
    if (offered.indexOf(F.taxonomyCode) < 0 || offered.indexOf(F.sequenceName) < 0 || offered.indexOf(F.branchLength) < 0) return false;
    if (offered.indexOf(F.taxonomyLineage) >= 0 || offered.indexOf(F.domain) >= 0) return false;   // the test tree has neither
    if (F.taxonomyCode.label !== 'Taxonomy Code' || F.sequenceSymbol.label !== 'Gene Symbol' || F.cladeSize.metrics !== true) return false;
    var bare = forester.availableSearchFields(forester.parseNewHampshire('((A,B),C);'));
    return bare.indexOf(F.taxonomyCode) < 0 && bare.indexOf(F.nodeName) === 1 && bare.indexOf(F.nodeType) === bare.length - 1;
}

// A branch's events (mutations) are a search field of their own and part of
// Any Text; an event on an internal branch stands for its whole clade under
// "show only the matches" (Christian, 2026-12-22). Until then nothing found
// one: the ref is the viewer's own and was skipped as internal.
function testSearchBranchEvents() {
    var ok = true;
    var expect = function (label, got, want) {
        if (got !== want) {
            ok = false;
            console.log('    ' + label + ': got "' + got + '", wanted "' + want + '"');
        }
    };
    var F = forester.searchFields;
    var ev = function (v, appliesTo, ref) {
        return {ref: ref || 'aptx:branch_event', datatype: 'xsd:string', applies_to: appliesTo || 'parent_branch', value: v};
    };
    var phy = forester.parseNewHampshire('(((A:1,B:1)W:1,C:2)X:1,(D:1,E:1)Y:1)r;');
    forester.addParents(phy);
    var root = forester.getTreeRoot(phy);
    var by = {};
    forester.preOrderTraversalAll(root, function (n) {
        by[n.name] = n;
    });
    var labels = function () {
        return forester.availableSearchFields(root).map(function (x) {
            return x.label;
        }).join('|');
    };
    expect('no events: the field is not offered', String(forester.availableSearchFields(root).indexOf(F.branchEvents)), '-1');
    // what is not an event: the ref on the node, another ref on the branch, an empty value
    by.A.properties = [ev('S:D614G', 'node'), ev('S:D614G', 'parent_branch', 'x:other'), ev('   ')];
    expect('none of the three is an event', String(forester.availableSearchFields(root).indexOf(F.branchEvents)), '-1');
    by.A.properties = [ev('nuc:A1G')];
    by.W.properties = [ev('S:D614G'), ev(' nuc:C2T ')];
    by.Y.properties = [ev('S:N501Y')];
    by.D.properties = [ev('S:D614G')];
    by.C.properties = [{ref: 'x:Host', datatype: 'xsd:string', applies_to: 'node', value: 'bat'}];
    expect('the field is offered, after the built-in text fields', labels(),
        'Any Text|Node Name|Branch Events|Branch Length|x:Host|Clade Size (tips)|Number of Children|Depth from Root|Distance from Root|Node Type');
    expect('... and is the public object', String(forester.availableSearchFields(root).indexOf(F.branchEvents) === 2 && F.branchEvents.label === 'Branch Events'), 'true');
    var found = function (key, value, opts) {
        return names(forester.searchWithSpec(root, spec(root, key, 'contains', value, opts)));
    };
    var tips = function (key, value, opts) {
        return names(forester.searchTips(root, spec(root, key, 'contains', value, opts)));
    };
    expect('the nodes stating it', found('Branch Events', 'D614G'), 'D,W');
    expect('Any Text reads events', found('Any Text', 'D614G'), 'D,W');
    expect('a value is trimmed', names(forester.searchWithSpec(root, spec(root, 'Branch Events', 'exact', 'nuc:C2T'))), 'W');
    expect('by gene', found('Branch Events', 'S:'), 'D,W,Y');
    // show only the matches: an internal branch stands for its clade
    expect('tips: the clade under the branch, and the tip stating it itself', tips('Branch Events', 'D614G'), 'A,B,D');
    expect('tips: A has events of its own and is still under W\'s', tips('Branch Events', 'C2T'), 'A,B');
    expect('tips: through Any Text the same', tips('Any Text', 'D614G'), 'A,B,D');
    expect('tips: a tip\'s own event is the tip alone', tips('Branch Events', 'A1G'), 'A');
    expect('tips: a whole clade', tips('Branch Events', 'N501Y'), 'D,E');
    expect('two on one branch', tips('Branch Events', 'D614G+C2T'), 'A,B');
    expect('no hit', tips('Branch Events', 'E484K'), '');
    expect('the values offered while typing', forester.distinctSearchValues(root, F.branchEvents).join(','), 'nuc:A1G,nuc:C2T,S:D614G,S:N501Y');
    return ok;
}
