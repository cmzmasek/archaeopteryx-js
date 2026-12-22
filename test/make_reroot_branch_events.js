// Writes test/data/reroot-branch-events/: each tree of
// test/data/reroot-branch-events.xml re-rooted at each of its nodes but the
// root (which changes nothing), the root placed in the middle of the branch,
// one phyloXML file per re-rooting, named <tree>-<node>.xml (tree 1 or 2).
//
// The files are the joint acceptance test of the branch-event re-rooting rule
// (forester.js, "branch events on a re-rooting"; agreed with the desktop
// 2026-12-21): the desktop re-roots the same trees at the same nodes and
// compares whole files, numbers normalised. test/forester_test.js checks that
// this library still writes them. Run it only to change them on purpose:
//
//   node test/make_reroot_branch_events.js

'use strict';

var fs = require('fs');
var pth = require('path');
var forester = require('../forester').forester;
var px = require('./lib/phyloxml').phyloXml;

var SOURCE = pth.join(__dirname, 'data', 'reroot-branch-events.xml');
var DIR = pth.join(__dirname, 'data', 'reroot-branch-events');

// [{file, text}] for every re-rooting, in document order
function rerootings() {
    var xml = fs.readFileSync(SOURCE, 'utf8');
    var parse = function (i) {
        var phy = px.parse(xml, {trim: true, normalize: true})[i];
        forester.addParents(phy);
        return phy;
    };
    var out = [];
    var count = px.parse(xml, {trim: true, normalize: true}).length;
    for (var i = 0; i < count; ++i) {
        var names = [];
        forester.preOrderTraversalAll(forester.getTreeRoot(parse(i)), function (n) {
            names.push(n.name);
        });
        names.slice(1).forEach(function (name) {
            var phy = parse(i);
            forester.reRoot(phy, name, -1);
            out.push({file: (i + 1) + '-' + name + '.xml', text: px.toPhyloXML(phy, 6)});
        });
    }
    return out;
}

module.exports = {rerootings: rerootings, DIR: DIR};

if (require.main === module) {
    if (!fs.existsSync(DIR)) {
        fs.mkdirSync(DIR);
    }
    rerootings().forEach(function (r) {
        fs.writeFileSync(pth.join(DIR, r.file), r.text);
    });
    console.log('wrote ' + rerootings().length + ' files to ' + DIR);
}
