// Wake-up robot for waiting issues (guardrails.md §1 "Waiting work"). Same file in all three repos.
//
//  - Dated work: an open issue with a `Not before: YYYY-MM-DD` line (or `(due YYYY-MM-DD)` in the title)
//    carries `waiting` before that date and `ready-now` from it. The swap to `ready-now` posts one comment.
//  - Owner answers: a `lane:owner` issue with no new comment for STALE_DAYS (45) gets `owner-stale` and one
//    comment. A newer comment removes the label. `waiting` issues, trackers and cycle issues are skipped.
//
// No dependencies, no AI tokens. Silent when nothing changes. DRY_RUN=1 prints the plan and writes nothing.
// Env: GH_TOKEN, GH_REPO (owner/name), SITE_TZ (default Australia/Sydney), DRY_RUN, STALE_DAYS.

const token = process.env.GH_TOKEN;
const repo = process.env.GH_REPO;
const dryRun = process.env.DRY_RUN === '1';
const tz = process.env.SITE_TZ || 'Australia/Sydney';
const staleDays = Number(process.env.STALE_DAYS || 45);
if (!token || !repo) throw new Error('GH_TOKEN and GH_REPO are required');

const MARK_READY = '<!-- gated-wake:ready:v1 -->';
const MARK_STALE = '<!-- gated-wake:stale:v1 -->';
const LABELS = {
  'waiting': ['bfd4f2', 'Waiting for its Not before date (gated-wake robot)'],
  'ready-now': ['0e8a16', 'Not before date reached: start it or batch it (gated-wake robot)'],
  'owner-stale': ['d93f0b', 'Owner step with no reply for 45 days (gated-wake robot)'],
  'lane:owner': ['5319e7', 'Next step needs the owner'],
  'lane:deepseek': ['1d76db', 'Next step can run in DeepSeek from the Execution block'],
  'lane:claude': ['c5def5', 'Next step needs Claude: live data, judgement or review'],
};

async function api(path, opts = {}) {
  const res = await fetch(`https://api.github.com${path}`, {
    ...opts,
    headers: {
      authorization: `Bearer ${token}`,
      accept: 'application/vnd.github+json',
      'x-github-api-version': '2022-11-28',
      ...(opts.body ? { 'content-type': 'application/json' } : {}),
    },
  });
  if (!res.ok && res.status !== 404) throw new Error(`${opts.method || 'GET'} ${path}: ${res.status} ${await res.text()}`);
  return res.status === 204 || res.status === 404 ? null : res.json();
}

async function all(path) {
  const out = [];
  for (let page = 1; ; page++) {
    const batch = await api(`${path}${path.includes('?') ? '&' : '?'}per_page=100&page=${page}`);
    out.push(...batch);
    if (batch.length < 100) return out;
  }
}

const today = new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());

function gateDate(issue) {
  const body = (issue.body || '').replace(/\*/g, '');
  const m = body.match(/Not before:\s*(\d{4}-\d{2}-\d{2})/i) || issue.title.match(/\(due (\d{4}-\d{2}-\d{2})\)/i);
  return m ? m[1] : null;
}

const isRobotComment = (c) => c.user?.type === 'Bot' || /gated-wake:|health-check:v1|batch-checkpoint/.test(c.body || '');
const exempt = (i) => /tracker\s*$/i.test(i.title) || /^\[(Recurring|Health)\]/.test(i.title) || i.milestone?.title === 'Recurring: maintenance cycles';

const actions = [];
const act = (desc, fn) => actions.push({ desc, fn });

const issues = (await all(`/repos/${repo}/issues?state=open`)).filter((i) => !i.pull_request);

for (const issue of issues) {
  const labels = new Set(issue.labels.map((l) => l.name));
  const n = issue.number;
  const date = gateDate(issue);

  if (date && !exempt(issue)) {
    if (date > today) {
      if (!labels.has('waiting')) act(`#${n} +waiting (not before ${date})`, () => addLabels(n, ['waiting']));
      if (labels.has('ready-now')) act(`#${n} -ready-now (date moved to ${date})`, () => removeLabel(n, 'ready-now'));
    } else if (!labels.has('ready-now')) {
      act(`#${n} waiting -> ready-now (${date})`, async () => {
        if (labels.has('waiting')) await removeLabel(n, 'waiting');
        await addLabels(n, ['ready-now']);
        await comment(n, `${MARK_READY}\n**Ready to start.** This issue's *Not before* date (${date}) has arrived (today ${today}, ${tz}). Start it in the next session or add it to a batch. If it still cannot start, change the \`Not before:\` line to the new date and the robot will move it back to \`waiting\`.\n\n— wake-up robot, \`.github/workflows/gated-wake.yml\` (guardrails §1 "Waiting work")`);
      });
    }
  }

  const waiting = date && date > today;
  if (labels.has('lane:owner') && !waiting && !exempt(issue)) {
    const comments = issue.comments ? await all(`/repos/${repo}/issues/${n}/comments`) : [];
    const last = comments.filter((c) => !isRobotComment(c)).map((c) => c.created_at).concat(issue.created_at).sort().pop();
    const idle = Math.floor((Date.now() - Date.parse(last)) / 86400000);
    if (idle >= staleDays && !labels.has('owner-stale')) {
      act(`#${n} +owner-stale (${idle} days since ${last.slice(0, 10)})`, async () => {
        await addLabels(n, ['owner-stale']);
        await comment(n, `${MARK_STALE}\n**No reply for ${idle} days.** This owner step has had no new comment since ${last.slice(0, 10)}. The next monthly cycle issue will close it as *not planned*, with a line saying what reopens it, unless someone comments first.\n\n— wake-up robot, \`.github/workflows/gated-wake.yml\` (guardrails §1 "Waiting work")`);
      });
    } else if (idle < staleDays && labels.has('owner-stale')) {
      act(`#${n} -owner-stale (new comment ${last.slice(0, 10)})`, () => removeLabel(n, 'owner-stale'));
    }
  }
}

async function addLabels(n, names) { await api(`/repos/${repo}/issues/${n}/labels`, { method: 'POST', body: JSON.stringify({ labels: names }) }); }
async function removeLabel(n, name) { await api(`/repos/${repo}/issues/${n}/labels/${encodeURIComponent(name)}`, { method: 'DELETE' }); }
async function comment(n, body) { await api(`/repos/${repo}/issues/${n}/comments`, { method: 'POST', body: JSON.stringify({ body }) }); }

if (actions.length && !dryRun) {
  const existing = new Set((await all(`/repos/${repo}/labels`)).map((l) => l.name));
  for (const [name, [color, description]] of Object.entries(LABELS)) {
    if (!existing.has(name)) await api(`/repos/${repo}/labels`, { method: 'POST', body: JSON.stringify({ name, color, description }) });
  }
}

console.log(`${repo} · ${issues.length} open issues · today ${today} (${tz}) · ${actions.length} change(s)${dryRun ? ' · DRY RUN' : ''}`);
for (const a of actions) {
  console.log(`- ${a.desc}`);
  if (!dryRun) await a.fn();
}
if (process.env.GITHUB_STEP_SUMMARY && actions.length) {
  const { appendFileSync } = await import('node:fs');
  appendFileSync(process.env.GITHUB_STEP_SUMMARY, `### Wake-up robot\n${actions.map((a) => `- ${a.desc}`).join('\n')}\n`);
}
