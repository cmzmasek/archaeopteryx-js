// Run the browser harnesses in headless Chrome and fail if any of them does.
//
// These check what npm test cannot reach: the viewer's wiring -- which marks
// are drawn, where they sit, whether a control lights. Every defect found in
// the auto-hide work was wiring, not arithmetic, and the arithmetic is the
// only part node can test today.
//
//   node test/browser/run.js                 every case
//   node test/browser/run.js --quick         one case per harness
//   node test/browser/run.js clock_plot ...  the named harnesses, every case
//   node test/browser/run.js 'doctor?half=1' 'doctor?'   single cases ('name?' is the plain one)
//   node test/browser/run.js --jobs 1        one Chrome at a time (the default is 4; 1 under CI)
//   node test/browser/run.js --fails         for a failing case, print its failing checks only
//   CHROME=<path> node test/browser/run.js
//
// Cases run several at a time, each in its own Chrome, and are REPORTED in
// the order they are listed, so two runs read alike. One at a time the 113
// cases took 22 minutes, which made the full run something to avoid
// (Christian, 2026-10-09: "this testing is clearly starting to take too much
// time"). A machine busy with four Chromes is slower per case, and these
// harnesses wait on real timers: a case that fails while others are running
// is run once more ALONE before it counts, and the report says when a pass
// was that second run -- a failure under load is a slow machine, a failure
// alone is a defect.
//
// A case whose DRIVER failed before the page was opened (the Chrome it
// started never answered, or the connection to it broke: cdp_run's exit
// codes 3 and 6, and no others) is run once more too, whatever --jobs is,
// and the report says so, pass or fail. That is never the page's doing: the
// first Chrome on a fresh CI runner once took longer than the driver
// waited, and the run failed on a case that was never opened (2026-12-04).
// Everything from the moment the page is asked for is NOT run again -- a
// page that does not finish (2), a driver failing with the page open (1), a
// Chrome that stops answering (4): those may be the page's doing and are
// findings -- nor is a Chrome that cannot be started at all (5).
// An unfinished case prints what the driver said about it.
//   APTX_CASE_SECONDS=<n>   a case's time limit (300), for trying the runner itself
const {spawn} = require('child_process');
const http = require('http');
const net = require('net');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');
const ARGS = process.argv.slice(2);
const QUICK = ARGS.includes('--quick');
const FAILS_ONLY = ARGS.includes('--fails');
const JOBS = (function () {
    const i = ARGS.indexOf('--jobs');
    const n = i >= 0 ? parseInt(ARGS[i + 1], 10) : (process.env.CI ? 1 : 4);
    if (!(n >= 1 && n <= 16)) {
        console.log('--jobs takes a number from 1 to 16');
        process.exit(2);
    }
    return n;
})();
// a case's time limit in seconds; anything but a whole number above 0 is 300
const CASE_SECONDS = (function () {
    const n = parseInt(process.env.APTX_CASE_SECONDS || '', 10);
    return String(n > 0 ? n : 300);
})();
// what to run: harness names, or single cases written as the page's own
// address, 'doctor?half=1' ('doctor?' is the case with no query)
const ONLY = ARGS.filter((a, i) => !a.startsWith('--') && ARGS[i - 1] !== '--jobs');

// harness -> the query strings to run it with. The first of each is the one
// --quick keeps, so it must be the case that exercises the most.
const CASES = {
    'autohide': [''],
    'numbers_vs_names': ['', '?twin=1'],
    'autohide_radial': [''],
    'autohide_events': [''],
    'branch_events_more': [''],
    'reroot_refused_events': [''],
    'open_table_branch_data': [''],
    'events_delete_and_menu': [''],
    'search_branch_events': [''],
    'events_source_not_colored': [''],
    'reps_button': [''],
    'legend_show_only': [''],
    'date_slider': [''],
    'legend_corner': [''],
    'autohide_tiebreak': [''],
    'crowding': [''],
    'zero_labels': [''],
    'tiplabel_overlap': ['?tree=../../docs/data/Caliciviridae_100.xml',
        '?tree=../../docs/data/flu_h5.xml', '?tree=../../docs/data/woese-tree-of-life.xml',
        '?tree=../../docs/data/apaf.xml', '?tree=../../docs/data/confidences.xml'],
    'tiplabel_divergences': ['?tree=../../docs/data/confidences.xml', '',
        '?tree=../../docs/data/flu_h5.xml'],
    'clade_names_reserved': ['', '?tree=../../docs/data/confidences.xml'],
    'label_ink_covered': ['', '?tree=../../docs/data/flu_h5.xml&find=A'],
    'label_reservation': ['?tips=36', '?tips=60'],
    'orphan_marks': ['', '?big=96'],
    'domain_evalue': ['', '?strict=1'],
    'panel_descriptions': ['', '?compact=1', '?live=1&tree=../../docs/data/flavivirus-mature-peptides.xml'],
    'autohide_indicator': ['', '?tree=../../docs/data/woese-tree-of-life.xml'],
    'display_buttons': ['', '?tree=../../docs/data/woese-tree-of-life.xml'],
    'ring_rotation': [''],
    'ring_connectors': ['?tree=../../docs/data/flu_h5.xml', ''],
    'indicator_branchdata': ['', '?tree=../../docs/data/apaf.xml'],
    'mark_ink_covered': ['', '?tree=../../docs/data/apaf.xml'],
    'suppdots': [''],
    'time_circular': ['', '?fossil=1'],
    'scale_axis': ['', '?old=1', '?bar=1', '?bar=plain', '?bar=off', '?tipdated=1'],
    'scale_bar_float': ['', '?font=1', '?msa=1'],
    'branch_colors': ['', '?off=1', '?gradient=1', '?ranks=1'],
    'show_only_matches': ['', '?layout=circular', '?layout=unrooted'],
    'figure_heatmap': ['', '?clade=1', '?given=1'],
    'heatmap_borders': ['', '?many=1', '?radial=1'],
    'heatmap_subtree': ['', '?clustered=1', '?manual=1', '?radial=1'],
    'collapse_rule': ['', '?numeric=1', '?repeat=1', '?domains=1', '?genes=1', '?msa=1'],
    'subtree_root_menu': [''],
    'label_properties': ['', '?figure=1', '?config=1', '?nodeLabels=1'],
    'branch_scale_subtree': ['', '?clock=1', '?refused=1', '?delete=1', '?delete=gain', '?opensdiv=1', '?view=1'],
    'genes': ['', '?config=1', '?radial=1', '?domains=1', '?crowded=1', '?figure=1', '?desktop=1'],
    'rejected_relaunch': ['?kind=removed', '?kind=unknown', '?kind=layout', '?kind=setting', '?kind=density', '?kind=state', '?kind=initial', '?kind=container'],
    'ranks': ['', '?layout=circular', '?layout=unrooted', '?config=1', '?none=1', '?boxes=1', '?flu=1', '?zero=1', '?reroot=1', '?repeat=1', '?names=1'],
    'initial_visualization': ['', '?sparse=1', '?fine=1', '?last=1', '?missing=1', '?sticky=1'],
    'color_picker': ['', '?top=1', '?demo=1'],
    'canvg_global': ['', '?none=1'],
    'style_precedence': ['', '?plain=1'],
    'doctor': ['', '?absent=1', '?retired=1', '?forced=1', '?half=1', '?order=1', '?old=1', '?forester=1',
        '?phyloxml=1', '?newer=1', '?d3=1', '?esm=1', '?trees=1', '?notes=1', '?failed=1', '?legacy=1'],
    'best_clock_root': ['', '?refused=1', '?subtree=1', '?view=1'],
    'clock_plot': ['', '?rates=1', '?refused=1', '?ages=1', '?delete=1', '?host=1', '?clades=1', '?same=1', '?rtt=1', '?names=1'],
    'branch_paint': [''],
    'hover_columns': ['', '?theme=dark'],
    'hit_target': ['', '?size=9', '?layout=circular', '?layout=unrooted'],
    'legend_font': ['', '?legend=domains', '?legend=genes'],
    'figure_colorby': ['', '?field=1', '?missing=1', '?absent=1', '?config=1', '?configmiss=1'],
    'fill_window': ['', '?transform=1', '?full=1', '?fixed=1', '?switch=1', '?sticky=1', '?bubble=1', '?hidden=1', '?off=1'],
    'embedded_page': [''],
    'open_url': ['', '?hostile=1', '?github=1'],
    'figure_switches': ['', '?none=1', '?on=1', '?unrooted=1', '?nolengths=1', '?config=1', '?switch=1', '?logo=1'],
    'pdb_links': ['', '?none=1', '?one=1', '?config=1'],
    'expand_after_zoom': ['?zooms=3', '?zooms=0', '?zooms=8', '?layout=circular&zooms=3'],
    'level_of_detail': ['', '?sparse=1', '?zoom=1', '?pinch=1', '?window=1', '?window=1&pinch=1', '?field=1'],
    'host_css': ['?host=bvbrc', '?host=bvbrc&theme=dark', '?host=bootstrap3', '?host=bootstrap5', '?host=tailwind', '?host=wild',
        '?host=wild&tree=time', '?host=wild&tree=alignment'],
    'exports': ['', '?keeps=1', '?keeps=genes', '?layout=circular', '?layout=unrooted', '?seqs=1', '?subtree=1', '?subtree=div', '?legends=1', '?paints=1', '?big=1200', '?cap=1']
};

const TYPES = {'.html': 'text/html', '.js': 'text/javascript', '.xml': 'text/xml',
    '.json': 'application/json', '.nex': 'text/plain', '.css': 'text/css'};

function serve() {
    return new Promise((resolve) => {
        const server = http.createServer((req, res) => {
            const rel = decodeURIComponent(req.url.split('?')[0]).replace(/^\/+/, '');
            const file = path.join(ROOT, rel);
            if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
                res.writeHead(404);
                res.end('not found');
                return;
            }
            res.writeHead(200, {'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream'});
            fs.createReadStream(file).pipe(res);
        });
        server.listen(0, '127.0.0.1', () => resolve(server));
    });
}

// the harness's own report array, as cdp_run prints it
function reportLines(out) {
    const lines = [];
    for (const raw of out.split('\n')) {
        const m = raw.match(/^\s*"(.*)",?$/);
        if (m) {
            lines.push(m[1].replace(/\\"/g, '"').trim());
        }
    }
    return lines;
}

// A port nothing is listening on, asked of the system at the moment it is
// needed -- and never handed out twice in one run. The system is free to
// name the same port again the moment the probe lets go of it, before the
// Chrome it was meant for has bound it: two quick cases in a row then shared
// one debugging port, both drove the same tab, and the one navigated away
// from sat until its five-minute limit (seen on the first parallel run of
// three cases, 2026-10-09).
const handedOut = new Set();
function freePort() {
    return new Promise((resolve, reject) => {
        const probe = net.createServer();
        probe.once('error', reject);
        probe.listen(0, '127.0.0.1', () => {
            const p = probe.address().port;
            probe.close(() => {
                if (handedOut.has(p)) {
                    freePort().then(resolve, reject);
                    return;
                }
                handedOut.add(p);
                resolve(p);
            });
        });
    });
}

async function runOne(port, harness, query) {
    const cdpPort = await freePort();
    return new Promise((resolve) => {
        const url = 'http://127.0.0.1:' + port + '/test/browser/' + harness + '.html' + query;
        const child = spawn(process.execPath,
            [path.join(__dirname, 'cdp_run.js'), url, CASE_SECONDS, '1100', '850'],
            {stdio: ['ignore', 'pipe', 'pipe'], env: Object.assign({}, process.env, {CDP_PORT: String(cdpPort)})});
        let out = '';
        child.stdout.on('data', (d) => { out += d; });
        child.stderr.on('data', (d) => { out += d; });
        child.on('exit', (code, signal) => {
            const m = out.match(/"failures":\s*(\d+)/);
            if (code !== 0 || !m) {
                resolve({ok: false, failures: null, out: out, code: code, signal: signal});
                return;
            }
            const n = Number(m[1]);
            resolve({ok: n === 0, failures: n, out: out});
        });
    });
}

// The driver's own failure, before the page was opened: the Chrome it
// started never answered (3), or the connection to it broke (6). No other
// way of ending is tried again (see the top of this file, and cdp_run.js).
function driverFailed(r) {
    return r.failures === null && (r.code === 3 || r.code === 6);
}

// One case, and once more if the driver failed it. What the first try said
// stays with the RESULT it led to (a case can be run again alone, later,
// and that run has its own story).
async function runCase(port, c) {
    let r = await runOne(port, c.harness, c.query);
    if (driverFailed(r)) {
        const first = driverSaid(r).join(' | ') || 'exit code ' + r.code;
        r = await runOne(port, c.harness, c.query);
        r.driver = first;
    }
    return r;
}

// what the driver said for itself (and of a page's uncaught exception)
function driverSaid(r) {
    return r.out.split('\n').filter((l) => /^(cdp_run:|\[exception\])/.test(l)).map((l) => l.slice(0, 300)).slice(0, 4);
}

// The cases to run, in listing order. A name runs every case of a harness
// (the first only, with --quick); 'name?query' runs that one case.
function selectCases() {
    const wholes = ONLY.filter((a) => !a.includes('?'));
    const singles = ONLY.filter((a) => a.includes('?')).map((a) => {
        const at = a.indexOf('?');
        return {harness: a.slice(0, at), query: a.length > at + 1 ? a.slice(at) : ''};
    });
    const unknown = wholes.filter((h) => !CASES[h])
        .concat(singles.filter((c) => !CASES[c.harness] || !CASES[c.harness].includes(c.query))
            .map((c) => c.harness + (c.query || '?')));
    if (unknown.length) {
        console.log('no such harness or case: ' + unknown.join(', '));
        process.exit(2);
    }
    const list = [];
    for (const harness of Object.keys(CASES)) {
        const all = ONLY.length === 0 || wholes.includes(harness);
        const queries = QUICK && all ? CASES[harness].slice(0, 1) : CASES[harness];
        for (const q of queries) {
            if (all || singles.some((c) => c.harness === harness && c.query === q)) {
                list.push({harness: harness, query: q, label: harness + (q || '')});
            }
        }
    }
    return list;
}

function report(c) {
    const r = c.result;
    if (r.ok) {
        console.log('pass  ' + c.label + (c.alone ? '   (alone: it failed while other cases were running)' : '')
            + (r.driver ? '   (run twice: the driver failed the first time: ' + r.driver + ')' : ''));
        // A passing harness's MEASUREMENTS are the diagnosis when some
        // other harness fails, and they were invisible: only failures
        // printed anything. mark_ink_covered passed on a CI runner
        // where three other cases failed, and the numbers it had just
        // measured -- the whole reason it was written -- were nowhere
        // in the log. Measurement lines are the report entries that
        // are neither a pass nor a FAIL.
        reportLines(r.out).filter((l) => !/^(pass|FAIL)\s/.test(l))
            .forEach((l) => console.log('        ' + l));
        if (c.alone) {
            // what it failed on under load, so a case that needs the rerun
            // every time can be seen for what it is
            reportLines(c.loaded.out).filter((l) => /^FAIL\s/.test(l)).slice(0, 6)
                .forEach((l) => console.log('        under load: ' + l));
        }
        return;
    }
    console.log('FAIL  ' + c.label
        + (r.failures === null ? ' (the harness did not finish)'
            : ' (' + r.failures + ' failing checks)'));
    if (r.failures === null) {
        // no result was read: say why, in the driver's own words
        const said = driverSaid(r);
        (said.length ? said : [r.signal ? 'the driver was killed (' + r.signal + ') and said nothing'
            : r.code === 0 ? 'the page finished, but gave no result with a count of failures'
                : 'the driver said nothing; its exit code was ' + r.code]).forEach((l) => console.log('        ' + l));
    }
    if (r.driver) {
        console.log('        (the second try; the driver failed the first: ' + r.driver + ')');
    }
    // the harness's own report, so the failure names itself
    const lines = reportLines(r.out);
    (FAILS_ONLY ? lines.filter((l) => /^FAIL\s/.test(l)) : lines.slice(0, 14))
        .forEach((l) => console.log('        ' + l));
}

async function main() {
    const server = await serve();
    const port = server.address().port;
    const cases = selectCases();
    const started = Date.now();
    // JOBS workers take the next case each; a finished case is printed as
    // soon as every case listed before it has been
    let next = 0, printed = 0;
    const flush = () => {
        while (printed < cases.length && cases[printed].result && !cases[printed].retry) {
            report(cases[printed++]);
        }
    };
    const worker = async () => {
        while (next < cases.length) {
            const c = cases[next++];
            const r = await runCase(port, c);
            if (!r.ok && JOBS > 1) {
                c.loaded = r;
                c.retry = true;     // decided alone, below
            }
            c.result = r;
            flush();
        }
    };
    await Promise.all(Array.from({length: Math.min(JOBS, cases.length)}, worker));
    // what failed in company is run again with the machine to itself
    for (const c of cases.filter((x) => x.retry)) {
        c.result = await runCase(port, c);
        c.alone = c.result.ok;
        c.retry = false;
        flush();
    }
    flush();
    server.close();
    const bad = cases.filter((c) => !c.result.ok).length;
    const alone = cases.filter((c) => c.alone).length;
    console.log('\n' + cases.length + ' browser cases, ' + bad + ' failing'
        + (alone ? ', ' + alone + ' passed only when run alone' : '')
        + '   (' + Math.round((Date.now() - started) / 1000) + ' s, ' + JOBS + ' at a time)');
    process.exit(bad > 0 ? 1 : 0);
}

main();
