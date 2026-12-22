// Writes test/data/mutation-events/<source>.xml: each source file read by its
// reader and written as phyloXML, 6 decimals. The joint acceptance files of
// the readers that turn a file's mutations into branch events (forester.js,
// "mutations as branch events"; agreed with the desktop 2026-12-21): the
// desktop reads the same sources and compares whole files, numbers
// normalised. test/forester_test.js checks that this library still writes
// them. Run it only to change them on purpose:
//
//   node test/make_mutation_events.js

'use strict';

var fs = require('fs');
var pth = require('path');
var forester = require('../forester').forester;
var px = require('./lib/phyloxml').phyloXml;

var DIR = pth.join(__dirname, 'data', 'mutation-events');
var SOURCES = [
    {out: 'auspice-genes.xml', file: pth.join(DIR, 'auspice-genes.json'), kind: 'auspice'},
    {out: 'treetime-auspice_tree.xml', file: pth.join(__dirname, 'data', 'treetime', 'auspice_tree.json'), kind: 'auspice'},
    {out: 'treetime-timetree.xml', file: pth.join(__dirname, 'data', 'treetime', 'timetree.nexus'), kind: 'nexus'},
    {out: 'treetime-divergence_tree.xml', file: pth.join(__dirname, 'data', 'treetime', 'divergence_tree.nexus'), kind: 'nexus'}
];

// [{file, text}]
function written() {
    return SOURCES.map(function (s) {
        var text = fs.readFileSync(s.file, 'utf8');
        var phy = s.kind === 'auspice' ? forester.parseAuspiceJson(text) : forester.parseNexus(text, true, false)[0];
        return {file: s.out, text: px.toPhyloXML(phy, 6)};
    });
}

module.exports = {written: written, DIR: DIR};

if (require.main === module) {
    written().forEach(function (w) {
        fs.writeFileSync(pth.join(DIR, w.file), w.text);
    });
    console.log('wrote ' + SOURCES.length + ' files to ' + DIR);
}
