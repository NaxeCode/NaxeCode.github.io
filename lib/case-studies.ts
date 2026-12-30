export type CaseStudy = {
  slug: string;
  name: string;
  discipline: string;
  summary: string;
  action: string;
  lab: string;
  caption: string;
  image?: string;
  alt?: string;
  sections: { title: string; body: string; link?: { href: string; label: string } }[];
  sources: { title: string; href: string; detail: string }[];
};

export const studies: CaseStudy[] = [
  {
    slug: 'frame-triage',
    name: 'Frame Triage',
    discipline: 'Graphics / machine learning',
    summary:
      'Compare two renders to see how a trained detector and a pixel check handle missing parts and lighting changes.',
    action: 'Compare frames',
    lab: '/labs/frame-triage/',
    caption:
      'The second render skips the amber ring.',
    sections: [
      {
        title: 'What changed?',
        body: 'A lighting change can trip a pixel check just as easily as a missing part. Open a pair of frames to see what each detector flagged.',
      },
      {
        title: 'The game camera',
        body: "A separate fixture runs Minnen's Haxe camera at two curvature settings and plots the projected points.",
      },
      {
        title: 'The two false alarms',
        body: 'The test used 156 procedural frame pairs from 26 unseen scene seeds. The trained detector caught all 78 defects and flagged two harmless changes. The tuned pixel baseline caught 74 defects with no false alarms.',
      },
    ],
    sources: [
      {
        title: 'Minnen repository',
        href: 'https://github.com/NaxeCode/Minnen',
        detail: 'Haxe camera implementation and frame comparison tools',
      },
    ],
  },
  {
    slug: 'clearledger',
    name: 'clearledger',
    discipline: 'Financial systems / TypeScript',
    summary: 'clearledger syncs bank transactions from Plaid into PostgreSQL and keeps your receipt matches and category edits when a sync runs again.',
    action: 'Reconcile a statement',
    lab: '/labs/photon-trail/',
    caption: 'Compare incoming bank changes with the matches already in the ledger.',
    image: '/studies/photon.webp',
    alt: 'Receipt matching view with a sample statement, incoming changes, and the ledger',
    sections: [
      {
        title: 'Where a sync resumes',
        body: 'Plaid returns a cursor with each page of transaction changes. The next sync uses that cursor to request additions, edits, and removals. If the app saves the cursor before writing the changes, a crash can leave a gap in the ledger.',
      },
      {
        title: 'When two charges look alike',
        body: 'Two purchases can have the same amount and merchant. The matcher ranks candidates using the receipt details and can leave a receipt unmatched. A suggestion never replaces a match you already confirmed.',
      },
      {
        title: 'Replaying an import',
        body: 'Change a category in the demo, interrupt the import, then run it again. The bank can revise a charge without overwriting your category. The database tests run the sync against PostgreSQL through PGlite.',
      },
    ],
    sources: [
      {
        title: 'Plaid sync',
        href: 'https://github.com/NaxeCode/clearledger/blob/main/lib/plaid-sync.ts',
        detail: 'How the application applies incremental bank updates',
      },
      {
        title: 'Receipt matching',
        href: 'https://github.com/NaxeCode/clearledger/blob/main/lib/reconciliation/matching.ts',
        detail: 'Exact matches, weighted ranking, and when to leave a receipt unmatched',
      },
      {
        title: 'PostgreSQL sync tests',
        href: 'https://github.com/NaxeCode/clearledger/blob/main/__tests__/sync-postgres.test.ts',
        detail: 'Run the database writes against PGlite',
      },
      {
        title: 'clearledger repository',
        href: 'https://github.com/NaxeCode/clearledger',
        detail: 'Application, sample data, and setup',
      },
    ],
  },
  {
    slug: 'feedbrief',
    name: 'feedbrief',
    discipline: 'Backend services / C# and .NET',
    summary: 'feedbrief checks RSS feeds on a schedule, verifies quotes against their sources, and retries interrupted sends without emailing the same briefing twice.',
    action: 'Inspect the citation checks',
    lab: '/labs/cosmic-digest/#model/north-hold/reversed',
    caption: 'The lab compares each summary with its cited text and the order of the reports.',
    image: '/studies/digest.webp',
    alt: 'A generated summary beside its source excerpts and the C# verification result',
    sections: [
      {
        title: 'Deciding what to send',
        body: 'Each feed has its own cache and retry schedule. If one keeps failing, a circuit breaker pauses requests to that feed. The service groups repeat coverage and scores each event before asking for a summary. If nothing qualifies, it skips the email.',
      },
      {
        title: 'Checking citations',
        body: 'The C# verifier looks for each quoted passage in the cited report. A quote can match word for word even when a later report corrects it. In a test of 24 summaries, 13 passed the quote check and six also met the scoring criteria.',
        link: { href: '/labs/cosmic-digest/#corrections', label: 'Inspect the correction trial' },
      },
      {
        title: 'Checking the source',
        body: 'A passage copied from a different report fails verification. The lab shows the response and the report the summary cited so you can compare them.',
        link: { href: '/labs/cosmic-digest/#case/borrowed-quote', label: 'Replay the citation check' },
      },
      {
        title: 'Retrying an interrupted send',
        body: 'A timeout can happen after Resend accepts an email but before the service records the response. feedbrief saves the subject, body, and idempotency key in an encrypted outbox before sending. A retry reuses all three. After 24 hours, the service holds the message for review. It tracks acceptance separately from delivery.',
      },
    ],
    sources: [
      {
        title: 'Outbox replay tests',
        href: 'https://github.com/NaxeCode/feedbrief/blob/main/tests/CosmicDigest.Tests/DigestIdempotencyTests.cs',
        detail: 'Verify the original payload and delivery key',
      },
      {
        title: 'Quote verification in C#',
        href: 'https://github.com/NaxeCode/feedbrief/blob/main/Selection/SourceExcerpt.cs',
        detail: 'The exact check on quoted source text',
      },
      {
        title: 'Source validation tests',
        href: 'https://github.com/NaxeCode/feedbrief/blob/main/tests/CosmicDigest.Tests/NewsAiTests.cs',
        detail: 'Missing references and contradictory reports',
      },
      {
        title: 'Offline briefing fixtures',
        href: 'https://github.com/NaxeCode/feedbrief/tree/main/tools/BriefingLab',
        detail: 'Regenerate the report from nine fixed responses',
      },
      {
        title: 'Correction trial results',
        href: 'https://github.com/NaxeCode/feedbrief/blob/main/tools/BriefingLab/model-eval/correction-run.json',
        detail: 'Read both responses for each of the eight inputs',
      },
      {
        title: 'Correction trial protocol',
        href: 'https://github.com/NaxeCode/feedbrief/blob/main/tools/BriefingLab/model-eval/CORRECTIONS.md',
        detail: 'How the trial scored reports that included a correction',
      },
      {
        title: 'Source order results',
        href: 'https://github.com/NaxeCode/feedbrief/blob/main/tools/BriefingLab/model-eval/run.json',
        detail: 'All 24 recorded responses and the generation settings',
      },
      {
        title: 'Source order protocol',
        href: 'https://github.com/NaxeCode/feedbrief/blob/main/tools/BriefingLab/model-eval/PROTOCOL.md',
        detail: 'How the trial compared report order and scored the answers',
      },
      {
        title: 'feedbrief repository',
        href: 'https://github.com/NaxeCode/feedbrief',
        detail: 'C# service, fixtures, and offline newsletter preview',
      },
    ],
  },
  {
    slug: 'lmms-nebula',
    name: 'LMMS-Nebula',
    discipline: 'Audio / creative tools',
    summary:
      'I wanted to write game music in code. This fork lets a script change a note in LMMS.',
    action: 'Open audio lab',
    lab: '/labs/lmms-session/',
    caption: 'Four tracks from Low Tide Relay in the browser editor.',
    image: '/studies/audio.webp',
    alt: 'LMMS-Nebula session editor with four tracks and an editable note grid',
    sections: [
      {
        title: 'Editing LMMS from code',
        body: 'LMMS supplies the sequencer and project format. My fork adds a local socket, a client and an MCP adapter. LMMS checks the edits before applying them.',
      },
      {
        title: 'What you hear',
        body: 'The browser plays your edits with its own synth. LMMS rendered the ten seconds of recorded audio. A separate test in the desktop app checked all four tracks and 74 notes. It rejected an invalid batch and kept a velocity edit after reopening the song.',
      },
    ],
    sources: [
      {
        title: 'LMMS-Nebula repository',
        href: 'https://github.com/NaxeCode/lmms-nebula',
        detail: 'Local control socket, client, and MCP adapter',
      },
      {
        title: 'Upstream LMMS',
        href: 'https://github.com/LMMS/lmms',
        detail: 'The original music workstation',
      },
    ],
  },
  {
    slug: 'shallow-water',
    name: 'Shallow Water Lab',
    discipline: 'Fluid dynamics / numerical methods',
    summary: 'Lift the gate and watch the wave travel down the channel.',
    action: 'Open the flume',
    lab: '/labs/shallow-water/',
    image: '/studies/shallow-water.webp',
    alt: 'Water depth along the channel over time as the gate opens',
    caption: 'Water depth and velocity in a straight, level flume. The analytical solution gives a reference for the numerical result.',
    sections: [
      { title: 'Follow the wave', body: 'Set the water depth on each side. Move the time cursor to read the velocity at a gauge. The model tracks depth and discharge in one dimension.' },
      { title: 'How close is the simulation?', body: 'With 2.4 metres upstream and 0.6 downstream, the exact shock speed is about 4.56 m/s. Four seconds in, the mean absolute depth error was 28.1 mm with 120 cells and 6.24 mm with 960. Both sides started wet on a level bed.' },
    ],
    sources: [{ title: 'Solver and benchmark', href: 'https://github.com/NaxeCode/shallow-water-lab/tree/main', detail: 'Run the finite volume solver and compare grid resolutions' }],
  },
  {
    slug: 'rigid-body',
    name: 'Tumble Bench',
    discipline: '3D simulation / rotational dynamics',
    summary: 'Give the rotor a slight nudge. It tumbles when it spins around the middle axis.',
    action: 'Spin the rotor',
    lab: '/labs/rigid-body/',
    image: '/studies/rigid-body.webp',
    alt: 'A perspective view of the rotor alongside its launch controls',
    caption: 'The axis marker rotates with the object. The initial angular momentum provides a fixed reference in space.',
    sections: [
      { title: 'Watch the flip', body: 'Set the spin and nudge, then switch between the three axes. Step through the flip or turn the camera for a better view.' },
      { title: 'Checking the simulation', body: 'The simulation uses Euler’s equations for rotation without torque and a quaternion for orientation. At 6 rad/s with a 4% nudge, the middle axis passed 90 degrees after about 1.33 seconds. Over 24 simulated seconds at 240 steps per second, peak relative error in world angular momentum was at most 3.84 × 10⁻⁹.' },
    ],
    sources: [{ title: 'Integrator and validation', href: 'https://github.com/NaxeCode/rigid-body-lab/tree/main', detail: 'Inspect the step size, conservation checks, and assumptions behind the rotor' }],
  },
  {
    slug: 'schedule-rehearsal',
    name: 'Schedule Rehearsal',
    discipline: 'C# / durable scheduling',
    summary: 'Previewing IANA time zone rule updates and replaying interrupted Quartz.NET trigger migrations against SQLite.',
    action: 'Review the schedule',
    lab: '/labs/schedule-rehearsal/',
    image: '/studies/schedule-rehearsal.webp',
    alt: 'Old and new UTC times for scheduled jobs after a time zone update',
    caption: 'A browser replay of a local Quartz.NET run with a controlled clock and saved triggers.',
    sections: [
      { title: 'Local time and UTC', body: 'One job follows local time. Another runs at a fixed UTC instant. Compare the old and new IANA rules to see which job needs to move.' },
      { title: 'Restarting midway', body: 'The runner saves a trigger change, then stops. A fresh process reads the store and resumes. Separate checks cover jobs that already fired and edits made after the migration.' },
    ],
    sources: [{ title: 'Scheduler, manifests, and measured runs', href: 'https://github.com/NaxeCode/schedule-rehearsal/tree/main', detail: 'Reproduce the migration against a local persistent Quartz job store' }],
  },
];

export function getStudy(slug: string) {
  return studies.find((study) => study.slug === slug);
}
