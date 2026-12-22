// Writes the joint acceptance files of re-rooting, for two fixtures:
//
//   test/data/reroot-branch-events.xml -> test/data/reroot-branch-events/
//       branch events (properties with applies_to="parent_branch")
//   test/data/reroot-branch-data.xml   -> test/data/reroot-branch-data/
//       support, width and colour
//
// Each tree of a fixture is re-rooted at each of its nodes but the root (which
// changes nothing), by name, the root placed in the middle of the branch; one
// phyloXML file per re-rooting, named <tree>-<node>.xml (tree 1, 2, ...).
//
// The rules are in forester.js ("branch events on a re-rooting" and
// forester.reRoot; agreed with the desktop 2026-12-21): the desktop re-roots
// the same trees at the same nodes and compares whole files, numbers
// normalised. test/forester_test.js checks that this library still writes
// them. Run it only to change them on purpose:
//
//   node test/make_reroot_branch_events.js

'use strict';

var fs = require('fs');
var pth = require('path');
var forester = require('../forester').forester;
var px = require('./lib/phyloxml').phyloXml;

var FIXTURES = ['reroot-branch-events', 'reroot-branch-data'];

function sourceOf(fixture) {
    return pth.join(__dirname, 'data', fixture + '.xml');
}

function dirOf(fixture) {
    return pth.join(__dirname, 'data', fixture);
}

// [{file, text}] for every re-rooting of a fixture, in document order
function rerootings(fixture) {
    var xml = fs.readFileSync(sourceOf(fixture), 'utf8');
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

module.exports = {FIXTURES: FIXTURES, rerootings: rerootings, sourceOf: sourceOf, dirOf: dirOf};

if (require.main === module) {
    FIXTURES.forEach(function (fixture) {
        var dir = dirOf(fixture);
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir);
        }
        var made = rerootings(fixture);
        made.forEach(function (r) {
            fs.writeFileSync(pth.join(dir, r.file), r.text);
        });
        console.log('wrote ' + made.length + ' files to ' + dir);
    });
}
