// Drive headless Chrome over the DevTools protocol (no puppeteer): open a URL,
// wait for window.__benchDone, print window.__benchResult and console output.
// usage: node cdp_run.js <url> [timeoutSec] [width] [height]
//
// How it ends, for whoever runs it (test/browser/run.js):
//   0  a result was read from the page (its failures are in the result)
//   2  the page did not finish within timeoutSec
//   3  the Chrome started never answered, or went away before it did
//   6  the driver failed BEFORE the page was opened (the connection to
//      Chrome broke)
//   5  no Chrome can be started at all: none found, or CHROME names
//      nothing that runs -- a second try will fare no better
//   4  Chrome stopped answering mid-run (the watchdog)
//   1  the driver failed once the page was open
// 3 and 6 are the driver's alone, and happen before the page has any say:
// the only ones run.js tries again. From the moment the page is asked for,
// a failure may be the page's doing (it reloaded, it took the tab down),
// and is a finding. A 2 is never turned into anything else by what fails
// after it. What went wrong is said on stderr in a line starting "cdp_run:".
const {spawn, spawnSync} = require('child_process');
const os = require('os');
const path = require('path');
const fs = require('fs');

const url = process.argv[2];
const timeoutSec = parseInt(process.argv[3] || '300', 10);
const W = parseInt(process.argv[4] || '1600', 10);
const H = parseInt(process.argv[5] || '1000', 10);
// The runner hands each case a port the system has just said is free
// (CDP_PORT): it runs several Chromes at once, and two of them drawing the
// same number from a range of 500 was only a matter of time. Run by hand,
// a random one will do.
const port = parseInt(process.env.CDP_PORT || '', 10) || (9300 + Math.floor(Math.random() * 500));
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'aptx-cdp-'));
// Chrome, wherever this machine keeps it. Hardcoding the macOS path made the
// runner useless on any other machine, which is most of the reason these
// harnesses never ran anywhere but here. CHROME=<path> overrides.
function findChrome() {
    const named = process.env.CHROME;
    if (named) {
        return named;
    }
    const candidates = [
        '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
        '/usr/bin/google-chrome',
        '/usr/bin/google-chrome-stable',
        '/usr/bin/chromium',
        '/usr/bin/chromium-browser',
        '/snap/bin/chromium'
    ];
    for (const c of candidates) {
        try {
            if (fs.existsSync(c)) {
                return c;
            }
        } catch { /* keep looking */ }
    }
    console.error('cdp_run: no Chrome found. Set CHROME=<path to a Chrome or Chromium binary>.');
    process.exit(5);
}

const chrome = spawn(findChrome(), [
    '--headless=new', '--remote-debugging-port=' + port, '--user-data-dir=' + profile,
    '--window-size=' + W + ',' + H, '--no-first-run', '--no-default-browser-check',
    '--enable-precise-memory-info',
    // CI runners have no usable sandbox; harmless locally
    '--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu',
    'about:blank'
], {stdio: 'ignore'});

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
// how long a Chrome may take to answer on its debugging port
const STARTUP_SEC = 30;

// 0 only when a result was read from the page; the runner treats anything
// else as a case that did not finish.
let exitCode = 0;
// true from the moment the page is asked for: what fails after that may be
// the page's doing, what fails before it cannot be
let opened = false;

// A hard limit on the whole run. The wait below is a loop that ASKS Chrome
// whether the page is done, so a Chrome that stops answering is never timed
// out by it -- the question itself never returns. One case sat that way for 23
// minutes (2026-09-29) and would have sat until CI's own limit. This does not
// ask: it stops Chrome and says so.
const GRACE_SEC = 30;
const watchdog = setTimeout(() => {
    console.error('cdp_run: no answer from Chrome ' + (STARTUP_SEC + timeoutSec + GRACE_SEC) + ' s after it started ('
        + url + '); stopped');
    try {
        chrome.kill('SIGKILL');
    } catch { /* already gone */ }
    try {
        fs.rmSync(profile, {recursive: true, force: true, maxRetries: 5, retryDelay: 200});
    } catch { /* a leftover temp profile is harmless */ }
    process.exit(4);
// (the time Chrome may take to come up is its own, on top of the page's:
// armed for less, a slow start ate the margin and a page that had merely
// timed out was reported as a Chrome that stopped answering)
}, (STARTUP_SEC + timeoutSec + GRACE_SEC) * 1000);

async function main() {
    // The first Chrome on a machine that has just been made (a CI runner)
    // can take longer than any later one: ten seconds were not enough once
    // (2026-12-04, the first case of a run, reported as a harness that "did
    // not finish"). A Chrome that is up answers at once, so the longer wait
    // costs nothing; one that has EXITED is not waited for at all.
    let targets;
    let gone = null;
    chrome.once('exit', (code, signal) => { gone = 'code ' + code + (signal ? ', signal ' + signal : ''); });
    let cannotStart = false;   // nothing runs at that path: no use trying again
    chrome.once('error', (e) => { gone = String(e && e.message ? e.message : e); cannotStart = true; });
    // by the clock, and no single question may hang: a port that takes the
    // connection and then says nothing would otherwise hold the loop until
    // the watchdog
    const upBy = Date.now() + STARTUP_SEC * 1000;
    while (Date.now() < upBy && gone === null) {
        try {
            targets = await (await fetch('http://127.0.0.1:' + port + '/json', {signal: AbortSignal.timeout(1000)})).json();
            if (targets.find((t) => t.type === 'page')) break;
        } catch { /* not up yet */ }
        await sleep(200);
    }
    const page = targets && targets.find((t) => t.type === 'page');
    if (!page) {
        console.error(gone !== null ? 'cdp_run: Chrome exited before it came up (' + gone + ')'
            : 'cdp_run: Chrome did not come up within ' + STARTUP_SEC + ' s');
        exitCode = cannotStart ? 5 : 3;
        return;
    }
    const ws = new WebSocket(page.webSocketDebuggerUrl);
    let id = 0;
    const pending = new Map();
    // a connection that fails, or closes under a question still open, is
    // said at once: unanswered, either sat until the watchdog
    let closed = null;
    const drop = (why) => {
        if (closed === null) {
            closed = why;
            pending.forEach((entry) => entry.reject(new Error('the connection to Chrome ' + why)));
            pending.clear();
        }
    };
    await new Promise((resolve, reject) => {
        ws.addEventListener('open', resolve);
        ws.addEventListener('error', () => { drop('failed'); reject(new Error('the connection to Chrome failed')); });
        ws.addEventListener('close', () => { drop('closed'); reject(new Error('the connection to Chrome closed')); });
    });
    ws.addEventListener('message', (ev) => {
        const msg = JSON.parse(ev.data);
        if (msg.id && pending.has(msg.id)) {
            pending.get(msg.id).resolve(msg);
            pending.delete(msg.id);
        } else if (msg.method === 'Runtime.consoleAPICalled') {
            console.log('[console]', msg.params.args.map((a) => a.value !== undefined ? a.value : a.description).join(' '));
        } else if (msg.method === 'Runtime.exceptionThrown') {
            console.log('[exception]', JSON.stringify(msg.params.exceptionDetails).slice(0, 800));
        }
    });
    const send = (method, params) => new Promise((resolve, reject) => {
        if (closed !== null) {
            reject(new Error('the connection to Chrome ' + closed));
            return;
        }
        const mid = ++id;
        pending.set(mid, {resolve: resolve, reject: reject});
        ws.send(JSON.stringify({id: mid, method, params: params || {}}));
    });
    await send('Runtime.enable');
    await send('Page.enable');
    await send('Emulation.setDeviceMetricsOverride', {width: W, height: H, deviceScaleFactor: 2, mobile: false});
    await send('Emulation.setFocusEmulationEnabled', {enabled: true});
    // The page's colour scheme is the machine's unless it is said here, and the
    // viewer follows it until its own switch is used. This machine changes its
    // appearance at sunset: on 2026-10-09 it did so in the middle of a run, and
    // three cases came up dark for their second launch after a light first one.
    // Light is what a CI runner has; a case about the dark theme uses the switch.
    await send('Emulation.setEmulatedMedia', {features: [{name: 'prefers-color-scheme', value: 'light'}]});
    opened = true;
    await send('Page.navigate', {url});
    const t0 = Date.now();
    let done = false;
    while ((Date.now() - t0) / 1000 < timeoutSec) {
        const r = await send('Runtime.evaluate', {expression: 'window.__benchDone === true', returnByValue: true});
        if (r.result && r.result.result && r.result.result.value === true) {
            done = true;
            break;
        }
        await sleep(500);
    }
    if (!done) {
        // no result to read: the page never finished. run.js reads the
        // missing result too, but the exit code has to say it on its own
        console.error('cdp_run: the page did not finish within ' + timeoutSec + ' s (' + url + ')');
        exitCode = 2;
    }
    const res = await send('Runtime.evaluate', {expression: 'JSON.stringify(window.__benchResult || null, null, 2)', returnByValue: true});
    if (!res.result || !res.result.result) {
        throw new Error('the page\'s result could not be read: ' + JSON.stringify(res.error || res).slice(0, 300));
    }
    console.log(res.result.result.value);
    if (process.env.SHOT) {
        const shot = await send('Page.captureScreenshot', {format: 'png'});
        fs.writeFileSync(process.env.SHOT, Buffer.from(shot.result.data, 'base64'));
        console.log('screenshot ->', process.env.SHOT);
    }
    ws.close();
}

main().catch((e) => {
    console.error('cdp_run: the driver failed ' + (opened ? 'with the page open' : 'before the page was opened') + ': '
        + (e && e.message ? e.message : e));
    if (exitCode === 0) {
        exitCode = opened ? 1 : 6;   // a 2 (the page did not finish) stays a 2
    }
}).finally(async () => {
    // the watchdog stays armed until Chrome is known to have gone: one that
    // shrugs off the polite signal is killed after a few seconds, and if
    // even that hangs the watchdog still ends the run
    // ... unless it has gone already (it never came up): an exit that has
    // happened is not announced again, and waiting for it sat until the
    // watchdog, 330 s later, and reported "no answer from Chrome" for a
    // Chrome that had said, at once, that it would not start
    const exited = (chrome.exitCode !== null || chrome.signalCode !== null || chrome.pid === undefined)
        ? Promise.resolve() : new Promise((r) => chrome.once('exit', r));
    chrome.kill();
    const hard = setTimeout(() => {
        try {
            chrome.kill('SIGKILL');
        } catch { /* already gone */ }
    }, 5000);
    await exited;
    clearTimeout(hard);
    // A Chrome that did not come up was once found still running minutes
    // after its driver had gone (2026-12-04: no parent, no children, the
    // profile of this run in its arguments), though the process started here
    // had been seen to exit. Whatever still names this run's profile, which
    // no other process can, is ended with it.
    if (process.platform !== 'win32') {
        try {
            spawnSync('pkill', ['-9', '-f', profile], {stdio: 'ignore', timeout: 5000});
        } catch { /* no pkill: nothing more to do */ }
    }
    clearTimeout(watchdog);
    try {
        fs.rmSync(profile, {recursive: true, force: true, maxRetries: 5, retryDelay: 200});
    } catch { /* a leftover temp profile is harmless */ }
    process.exit(exitCode);
});
