// Writes docs/data/nextstrain-mutations.json: the synthetic Auspice demo tree
// (docs/data/nextstrain-ncov.json, itself made for the demo: no real
// sequences) with `branch_attrs.mutations` on the branches that found its
// clades, so the demo site shows what the Auspice reader makes of them:
// branch events, "<gene>:<mutation>", the genes in code-unit order and `nuc`
// last. The mutations are the well-known clade-defining changes of those
// SARS-CoV-2 clades, placed by hand on a made-up tree: an illustration, not
// an analysis. A tree with branch events is not re-rooted; this one is a
// time tree, which is not re-rooted either way.
//
//   node test/make_auspice_mutations_demo.js
'use strict';
const fs = require('fs');
const path = require('path');
const SRC = path.join(__dirname, '..', 'docs', 'data', 'nextstrain-ncov.json');
const OUT = path.join(__dirname, '..', 'docs', 'data', 'nextstrain-mutations.json');

// by the clade label of the branch, or by the tip's name
const MUTATIONS = {
    '19B': {nuc: ['C8782T', 'T28144C'], ORF8: ['L84S']},
    '20A': {nuc: ['C241T', 'C3037T', 'C14408T', 'A23403G'], ORF1b: ['P314L'], S: ['D614G']},
    '20B': {nuc: ['G28881A', 'G28882A', 'G28883C'], N: ['R203K', 'G204R']},
    '20C': {nuc: ['C1059T', 'G25563T'], ORF1a: ['T265I'], ORF3a: ['Q57H']},
    '20I (Alpha)': {nuc: ['A23063T', 'C23604A', 'C23271A'], S: ['H69-', 'V70-', 'Y144-', 'N501Y', 'A570D', 'P681H', 'T716I'], N: ['D3L', 'S235F'], ORF8: ['Q27*']},
    '21J (Delta)': {nuc: ['T22917G', 'C22995A', 'C23604G'], S: ['T19R', 'L452R', 'T478K', 'P681R', 'D950N'], N: ['D63G', 'R203M', 'D377Y'], M: ['I82T']},
    '21K (Omicron)': {nuc: ['G22578A', 'A23063T', 'C23525T'], S: ['G339D', 'S371L', 'K417N', 'N440K', 'S477N', 'T478K', 'E484A', 'Q493R', 'N501Y', 'H655Y', 'N679K', 'P681H'], N: ['P13L', 'R203K', 'G204R'], E: ['T9I'], M: ['D3G', 'Q19E', 'A63T']},
    'Denmark/mink-cluster5/2020': {nuc: ['A22920T'], S: ['Y453F', 'I692V', 'M1229I']},
    'USA/cat-NY/2020': {nuc: ['C14805T']},
    'Japan/TY/2020': {nuc: ['G11083T'], ORF1a: ['L3606F']}
};

const data = JSON.parse(fs.readFileSync(SRC, 'utf8'));
data.meta.title = 'Synthetic SARS-CoV-2 phylodynamics with mutations (Archaeopteryx demo)';
let placed = 0;
(function walk(node) {
    const label = node.branch_attrs && node.branch_attrs.labels && node.branch_attrs.labels.clade;
    const m = MUTATIONS[label] || MUTATIONS[node.name];
    if (m) {
        node.branch_attrs = node.branch_attrs || {};
        node.branch_attrs.mutations = m;
        ++placed;
    }
    (node.children || []).forEach(walk);
}(data.tree));
if (placed !== Object.keys(MUTATIONS).length) {
    throw new Error('placed ' + placed + ' of ' + Object.keys(MUTATIONS).length + ' mutation sets: a clade or a tip was renamed');
}
fs.writeFileSync(OUT, JSON.stringify(data, null, 1) + '\n');
process.stderr.write('wrote ' + path.relative(path.join(__dirname, '..'), OUT) + ': ' + placed + ' branches with mutations\n');
