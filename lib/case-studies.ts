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
      'A ceramic ring disappears between two renders. Drag the divider to find it.',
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
        body: 'A separate example runs Minnen’s Haxe camera at two curvature settings and draws the projected points. I built the lab’s mechanical scene generator, detector and benchmark with Codex in November 2026.',
      },
      {
        title: 'The two false alarms',
        body: 'The test used 156 procedural frame pairs from 26 unseen scene seeds. The trained detector caught all 78 defects and flagged two harmless changes. The tuned pixel baseline caught 74 defects with no false alarms.',
      },
    ],
    sources: [
      {
        title: 'Rebuild the benchmark',
        href: 'https://github.com/NaxeCode/Minnen/tree/1f1b75e70b8cfedd6195cc4465a2993c59df33dc/tools/frame-triage',
        detail: 'Renderer, training procedure, CLI and test commands',
      },
      {
        title: 'Held-out frame decisions',
        href: 'https://github.com/NaxeCode/Minnen/blob/1f1b75e70b8cfedd6195cc4465a2993c59df33dc/tools/frame-triage/web/assets/test-cases.json',
        detail: 'Inspect the two jitter alarms and the four baseline misses',
      },
      {
        title: 'Minnen camera projection',
        href: 'https://github.com/NaxeCode/Minnen/blob/34f8c86dc4ec04ed8d2ba5d721a35e7ba97c77c3/source/logworld/LogCamera.hx',
        detail: 'Original Haxe implementation exercised by the separate camera fixture',
      },
    ],
  },
  {
    slug: 'photon-trail',
    name: 'Photon Trail',
    discipline: 'Financial systems / TypeScript',
    summary:
      'Two charges, same shop, same $54.70. Which one matches the receipt?',
    action: 'Reconcile a statement',
    lab: '/labs/photon-trail/',
    caption: 'The demo uses a fictional print shop’s October statement.',
    image: '/studies/photon.webp',
    alt: 'Photon Trail reconciliation studio with a synthetic statement, incoming changes and the transaction ledger',
    sections: [
      {
        title: 'Matching a purchase',
        body: 'A bank can change an amount or remove a hold after import. Compare the latest bank entry with the statement before confirming a match.',
      },
      {
        title: 'The wrong receipt',
        body: 'The ranker picks the later Counterform charge. The print receipt points to the earlier one. You can correct the match yourself.',
      },
      {
        title: 'After an interrupted import',
        body: 'Override a category, interrupt the sync and run it again. Your correction survives. The separate Plaid integration writes to PostgreSQL.',
      },
    ],
    sources: [
      {
        title: 'Compare the matchers',
        href: 'https://github.com/NaxeCode/Photon-Trail/blob/4eb9b1c063f7f6e3b913bfe4896b8e7e649d7596/lib/reconciliation/matching.ts',
        detail: 'Exact matching, weighted ranking and abstention',
      },
      {
        title: 'Database-backed sync tests',
        href: 'https://github.com/NaxeCode/Photon-Trail/blob/4eb9b1c063f7f6e3b913bfe4896b8e7e649d7596/__tests__/sync-postgres.test.ts',
        detail: 'Run production SQL writes against embedded PostgreSQL (PGlite)',
      },
      {
        title: 'Photon Trail repository',
        href: 'https://github.com/NaxeCode/Photon-Trail',
        detail: 'Application, sample data, and setup',
      },
      {
        title: 'Plaid sync implementation',
        href: 'https://github.com/NaxeCode/Photon-Trail/blob/fbeddb3920d1626469b0377711f83773eebb1402/lib/plaid-sync.ts',
        detail: 'How the application applies incremental bank updates',
      },
    ],
  },
  {
    slug: 'cosmic-digest',
    name: 'Cosmic Digest',
    discipline: 'Applied AI / C# and .NET',
    summary:
      'The model quoted the right words and still got the story wrong. Read its answer next to the source.',
    action: 'Inspect model outputs',
    lab: '/labs/cosmic-digest/#model/north-hold/reversed',
    caption: 'Recorded Qwen2.5 outputs on 12 synthetic source packets, each presented in both orders.',
    image: '/studies/digest.webp',
    alt: 'Cosmic Digest local model study comparing the C# guard and source-and-scope rubric',
    sections: [
      {
        title: 'Which report came last?',
        body: 'A release says calibration files are available. A later report puts the north camera on hold. When the model saw the reports in reverse order, it quoted the release and missed the hold. The quote passed the C# check.',
        link: {
          href: '/labs/cosmic-digest/#model/north-hold/reversed',
          label: 'Inspect the raw response',
        },
      },
      {
        title: 'Checking for corrections',
        body: 'In a separate trial of 16 responses, a new rule sent three stale instructions for review. It also flagged a valid approval and accepted a suspension after the job reopened.',
        link: { href: '/labs/cosmic-digest/#corrections', label: 'Inspect the correction trial' },
      },
      {
        title: 'What the quote check missed',
        body: 'I ran Qwen2.5-1.5B-Instruct at four bits on an Apple M4. I showed it 12 fictional packets in both orders. Of 24 answers, 13 passed the quote check and six also met the scoring criteria set before the run. The model chose the same source in both orders for one packet. Requiring agreement and two passing checks after the fact sent all 12 to review.',
      },
      {
        title: 'Whose quote is it?',
        body: 'In a separate test with six fictional dispatches about three events, the C# check caught a quote from the wrong report. It accepted a broader claim that used the right quote.',
        link: { href: '/labs/cosmic-digest/#case/borrowed-quote', label: 'Replay the fixed case' },
      },
      {
        title: 'If email delivery is unclear',
        body: 'The service saves each email before sending it. If delivery is unclear, it retries with the original subject, body and idempotency key. After 24 hours it stops retrying and keeps the message for review.',
      },
    ],
    sources: [
      {
        title: 'Correction trial · 16 model responses',
        href: 'https://github.com/NaxeCode/Cosmic-Digest/blob/aa546a119fee1e7a3a550c215333a23f8663e405/tools/BriefingLab/model-eval/correction-run.json',
        detail: 'Read both responses for each of the eight new packets',
      },
      {
        title: 'Correction trial · frozen protocol',
        href: 'https://github.com/NaxeCode/Cosmic-Digest/blob/857c7fe28db5af81cbaf76b73cef7df820e656e5/tools/BriefingLab/model-eval/CORRECTIONS.md',
        detail: 'Inspect the later-notice rule and scoring criteria committed before inference',
      },
      {
        title: 'Source-order trial · 24 model responses',
        href: 'https://github.com/NaxeCode/Cosmic-Digest/blob/c8faaee8f4ab70c26eed8aaf26e74b1aa2956759/tools/BriefingLab/model-eval/run.json',
        detail: 'All 24 recorded model responses and the generation settings',
      },
      {
        title: 'Source-order trial · frozen protocol',
        href: 'https://github.com/NaxeCode/Cosmic-Digest/blob/86494f41819498ab173edbdd73c119c51cb4eb57/tools/BriefingLab/model-eval/PROTOCOL.md',
        detail: 'Order comparison, withheld labels and the pre-inference scoring rule',
      },
      {
        title: 'Quote verification in C#',
        href: 'https://github.com/NaxeCode/Cosmic-Digest/blob/efe2b474703935106d06a3eff9e808c5f52f1e4b/Selection/SourceExcerpt.cs',
        detail: 'The exact check on quoted source text',
      },
      {
        title: 'Offline briefing fixtures',
        href: 'https://github.com/NaxeCode/Cosmic-Digest/tree/efe2b474703935106d06a3eff9e808c5f52f1e4b/tools/BriefingLab',
        detail: 'Regenerate the report from the nine fixed responses',
      },
      {
        title: 'Source validation tests',
        href: 'https://github.com/NaxeCode/Cosmic-Digest/blob/1a9afe2d27220256699ecd9c348109b49c1f77de/tests/CosmicDigest.Tests/NewsAiTests.cs',
        detail: 'Missing references and contradictory reports',
      },
      {
        title: 'Outbox replay tests',
        href: 'https://github.com/NaxeCode/Cosmic-Digest/blob/1a9afe2d27220256699ecd9c348109b49c1f77de/tests/CosmicDigest.Tests/DigestIdempotencyTests.cs',
        detail: 'Verify the original payload and delivery key',
      },
      {
        title: 'Cosmic Digest repository',
        href: 'https://github.com/NaxeCode/Cosmic-Digest',
        detail: 'C# service, fixtures and offline newsletter preview',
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
        title: 'Score editor and native checks',
        href: 'https://github.com/NaxeCode/lmms-nebula/tree/f9436fecfb986afb7a9414261cfcea31dfbbd9d3/nebula/session',
        detail: 'Source for the original cue, MMP exporter and bridge round-trip test',
      },
      {
        title: 'Local control socket',
        href: 'https://github.com/NaxeCode/lmms-nebula/commit/8803a37dcdf61ea659f9a4339635a918f2583728',
        detail: 'The fork’s C++ additions to the LMMS workstation',
      },
      {
        title: 'Client and MCP adapter',
        href: 'https://github.com/NaxeCode/lmms-nebula/commit/d25444466179171e10b1f1a90e5fe0c66553b3e6',
        detail: 'Socket client, tool adapter and macOS build details',
      },
      {
        title: 'Upstream LMMS',
        href: 'https://github.com/LMMS/lmms',
        detail: 'Open-source workstation on which the fork is based',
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
    alt: 'Water depth down the channel and a space-time diagram of the gate release',
    caption: 'Water depth and velocity in a straight, level flume. The analytical solution gives a reference for the numerical result.',
    sections: [
      { title: 'Follow the wave', body: 'Set the water depth on each side. Move the time cursor to read the velocity at a gauge. The model tracks depth and discharge in one dimension.' },
      { title: 'How close is the simulation?', body: 'With 2.4 metres upstream and 0.6 downstream, the exact shock speed is about 4.56 m/s. Four seconds in, the mean absolute depth error was 28.1 mm with 120 cells and 6.24 mm with 960. Both sides started wet on a level bed.' },
    ],
    sources: [{ title: 'Solver and benchmark', href: 'https://github.com/NaxeCode/shallow-water-lab/tree/b0cb930a4d99f7f3a805e91e4bf0ff81a821ea09', detail: 'Run the finite-volume solver and reproduce the resolution comparison' }],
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
    caption: 'The body-axis marker rotates with the object. The launch angular momentum provides a fixed reference in space.',
    sections: [
      { title: 'Watch the flip', body: 'Set the spin and nudge, then switch between the three axes. Step through the flip or turn the camera for a better view.' },
      { title: 'Checking the simulation', body: 'The simulation uses Euler’s equations for rotation without torque and a quaternion for orientation. At 6 rad/s with a 4% nudge, the middle axis passed 90 degrees after about 1.33 seconds. Over 24 simulated seconds at 240 steps per second, peak relative error in world angular momentum was at most 3.84 × 10⁻⁹.' },
    ],
    sources: [{ title: 'Integrator and validation', href: 'https://github.com/NaxeCode/rigid-body-lab/tree/340ed9df1cdfa05e18f95c77960d4b575cd06a0e', detail: 'Inspect the step size, conservation checks and assumptions behind the rotor' }],
  },
  {
    slug: 'schedule-rehearsal',
    name: 'Schedule Rehearsal',
    discipline: 'C# / durable scheduling',
    summary: 'Havana changes its clocks. What happens to a job scheduled for 9 a.m.?',
    action: 'Review the schedule',
    lab: '/labs/schedule-rehearsal/',
    image: '/studies/schedule-rehearsal.webp',
    alt: 'Reviewing old and new UTC times for scheduled jobs in Havana',
    caption: 'A browser replay of a local Quartz.NET run with a controlled clock and saved triggers.',
    sections: [
      { title: 'Which clock counts?', body: 'One job follows local time. Another runs at a fixed UTC instant. Compare the old and new IANA rules to see which job needs to move.' },
      { title: 'Restarting midway', body: 'The runner saves a trigger change, then stops. A fresh process reads the store and resumes. Separate checks cover jobs that already fired and edits made after the migration.' },
    ],
    sources: [{ title: 'Scheduler, manifests and measured runs', href: 'https://github.com/NaxeCode/schedule-rehearsal/tree/6c68571e1e48670403a3624817ad46f13616b07b', detail: 'Reproduce the migration against a local persistent Quartz job store' }],
  },
];

export function getStudy(slug: string) {
  return studies.find((study) => study.slug === slug);
}
