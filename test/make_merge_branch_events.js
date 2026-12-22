// Writes test/data/merge-branch-events/: the tree of
// test/data/merge-branch-events.xml after deleting one node, and pruned to a
// set of tips. Both programs compare their own results with these files (the
// rule is in forester.js, "Branch events on a MERGE").
//
//   node test/make_merge_branch_events.js
//
// Regenerate deliberately, never to make a test pass.
'use strict';

var fs = require('fs');
var pth = require('path');
var forester = require('../forester').forester;
var px = require('./lib/phyloxml').phyloXml;

var SOURCE = pth.join(__dirname, 'data', 'merge-branch-events.xml');
var DIR = pth.join(__dirname, 'data', 'merge-branch-events');
// a direct child of the root (Y, D) cannot be deleted
var DELETED = ['A', 'B', 'C', 'X', 'E', 'T'];
var KEPT = [['A', 'C', 'D'], ['A', 'D'], ['A', 'B'], ['A'], ['E', 'F'], ['C', 'D'], ['B', 'C', 'D', 'E', 'F', 'G'], ['A', 'F', 'D']];

function read() {
    var phy = px.parse(fs.readFileSync(SOURCE, 'utf8'), {trim: true, normalize: true})[0];
    forester.addParents(phy);
    return phy;
}

function named(phy, name) {
    var found = null;
    forester.preOrderTraversalAll(forester.getTreeRoot(phy), function (n) {
        if (n.name === name) {
            found = n;
        }
    });
    return found;
}

// [{file, text}]
function written() {
    var out = [];
    DELETED.forEach(function (name) {
        var phy = read();
        forester.deleteSubtree(phy, named(phy, name));
        out.push({file: 'delete-' + name + '.xml', text: px.toPhyloXML(phy, 6)});
    });
    KEPT.forEach(function (names) {
        var phy = read();
        var copy = forester.copyTreeKeepingTips(phy, names.map(function (name) {
            return named(phy, name);
        }));
        out.push({file: 'keep-' + names.join('_') + '.xml', text: px.toPhyloXML(copy, 6)});
    });
    return out;
}

module.exports = {written: written, read: read, named: named, DIR: DIR, DELETED: DELETED, KEPT: KEPT};

if (require.main === module) {
    var made = written();
    made.forEach(function (w) {
        fs.writeFileSync(pth.join(DIR, w.file), w.text);
    });
    console.log('wrote ' + made.length + ' files to ' + DIR);
}
