export type Project = {
  name: string;
  summary: string;
  stack: string;
  repo: string;
  demo?: { label: string; href: string };
  alt: string;
  problem: string;
  challenge: string;
  proof: string | string[];
  limit: string;
};

const catalog = {
  efvet: {
    name: 'efvet',
    summary: 'Catch risky EF Core migrations and SQL changes before they reach production.',
    stack: 'C# · .NET 10 · Roslyn',
    repo: 'efvet',
    demo: { label: 'Compare migrations', href: '/projects/efvet/#explorer' },
    alt: 'efvet flags a rename, a dropped column and a required column in Accounts, then suggests a staged rollout.',
    problem: 'A migration can succeed while older copies of the application still query a column that just disappeared.',
    challenge: 'A new index on an empty table is different from one on a table that already serves traffic. The linter tracks tables created in the migration and reports rollback risks separately from changes that run during rollout.',
    proof: [
      'I reviewed 91 migrations from six public repositories at pinned commits. In that sample, false positives fell from 48 to 0. Version 0.2.0 removed 22 by default and another 26 when I selected the SQLite dialect for Jellyfin.',
      'In PGlite, PostgreSQL rewrote the table when I narrowed a `varchar` column but kept the same file when I widened it. A `NOT VALID` check rejected new violations while an existing violation still prevented validation.',
      'All 176 tests passed. Run `efvet check examples/unsafe` to see 7 errors. The staged change in `examples/safe` passes with 2 rollback notes and no suppressions.',
    ],
    limit: 'I used the same sample to tune the rules and review the results. It does not predict false positives in other projects or measure missed risks. The CLI checks files without connecting to a database. The PGlite experiments used one session. I did not measure lock contention on a full server.',
  },
  'photon-trail': {
    name: 'Photon Trail',
    summary: 'Match a receipt to the right charge when the merchant and amount are identical.',
    stack: 'TypeScript · Plaid · PostgreSQL',
    repo: 'Photon-Trail',
    demo: { label: 'Reconcile a statement', href: '/labs/photon-trail/' },
    alt: 'Receipt CP-276 and two Counterform Press charges for $54.70, a day apart.',
    problem: 'Counterform Press charged $54.70 twice. The statement date makes the October 28 charge look like the better match, but the receipt describes the October 27 proof run.',
    challenge: 'A bank can change a charge after someone confirms a match. If the bank withdraws the charge, changes its amount or currency, or shifts the date by more than three days, Photon Trail automatically reopens the match as `needs_review`.',
    proof: [
      'The dashboard imports receipts from CSV and exports discrepancies as CSV. Postgres stores receipts, decisions and their history in `receipts`, `matches` and `match_events`. Each receipt and charge can have only one active match.',
      'Bank changes, reopened matches, audit events and the sync cursor commit in one transaction. A stale sync saves nothing.',
      'All 75 tests passed. The webhook checks Plaid’s ES256 signature and the SHA256 digest of the original request body. After three sync conflicts it returns HTTP 503 so Plaid can retry.',
    ],
    limit: 'The browser studio uses sample data in this tab. It cannot access linked accounts or save matches to Postgres. In the Counterform review, confirm `NL-103` for `CP-276` and replay the import to check the October 27 match.',
  },
  'ephemeris-digest': {
    name: 'Ephemeris Digest',
    summary: 'Check an RSS briefing against its sources, including the correction that came later.',
    stack: 'C# · .NET 10 · Resend',
    repo: 'ephemeris-digest',
    demo: { label: 'Inspect the correction', href: '/labs/cosmic-digest/#model/north-hold/reversed' },
    alt: 'A release at 06:05 and a hold at 09:20. The quoted release passes the quote check but misses the correction.',
    problem: 'At 06:05 the observatory cleared a camera calibration for release. At 09:20 operations put it on hold. A briefing can quote the first report perfectly and still tell readers the wrong thing.',
    challenge: 'A publisher can correct a notice at the same URL without changing the headline or date. The service compares the visible title and summary with the last review. A text change gets a new delivery identity. Formatting alone does not.',
    proof: [
      'One outbox coordinator handles initial sends and retries. If the provider response is lost, it reuses the saved encrypted message and key for up to 24 hours after preparation.',
      'An expired entry pauses later digests. Operators can check `--inspect-outbox`, verify the provider record and use `--resolve-expired` to close the entry without sending again.',
      'All 161 tests passed. In an offline run, the service skipped a blocked story clustered with a newer version and sent the unrelated news.',
    ],
    limit: 'Provider acceptance does not confirm delivery. The lab replays fictional reports and sends no email. Of 24 recorded responses, 13 passed the quote check and only 6 also passed the editorial rubric.',
  },
  'lmms-nebula': {
    name: 'LMMS-Nebula',
    summary: 'Edit notes in LMMS from a script and hear the change in a short game score.',
    stack: 'C++ · Qt · Python',
    repo: 'lmms-nebula',
    demo: { label: 'Edit the score', href: '/labs/lmms-session/' },
    alt: 'Four tracks in Low Tide Relay and the selected Glass lead note in the piano roll.',
    problem: 'I wanted to write game music in code and keep editing the same song in LMMS.',
    challenge: 'LMMS supplies the sequencer and project format. My fork adds a local socket and a client. The editor checks a batch of changes before applying it so one invalid note cannot leave a partial edit.',
    proof: 'Select the first Glass lead note, change D5 to F5 and play the loop. Export the project and reopen it in LMMS to inspect the notes across all four tracks.',
    limit: 'The browser uses its own synthesizer. It cannot run desktop plugins or reproduce their sound exactly.',
  },
  'cosmic-watchlist': {
    name: 'Cosmic Watchlist',
    summary: 'Keep track of what you watch, play, and read. Filter your collection by type or status.',
    stack: 'TypeScript · Next.js · PostgreSQL',
    repo: 'Cosmic-Watchlist',
    demo: { label: 'Explore the sample', href: 'https://watchlist.naxe.dev/demo' },
    alt: 'A filtered collection in the Cosmic Watchlist sample library.',
    problem: 'I want one place to find the books I started and the games I finished. My notes on those titles should stay private even when I share my collection.',
    challenge: 'The dashboard keeps filters in its URL. The public page makes a separate database query that excludes notes and tags before any data reaches the visitor’s browser.',
    proof: 'Open the sample, choose a media type and narrow the results by status. Copy the filtered URL into a new tab and compare the titles.',
    limit: 'Dashboard filters do not limit a public link. Sharing publishes the entire collection, including ratings and genres.',
  },
  activitymux: {
    name: 'ActivityMux',
    summary: 'Choose which Discord status wins when several apps are running.',
    stack: 'Rust · Tauri · TypeScript',
    repo: 'activitymux',
    demo: { label: 'Download ActivityMux', href: 'https://github.com/NaxeCode/activitymux/releases/latest' },
    alt: 'ActivityMux compares running processes and shows the winning Discord status.',
    problem: 'An editor, a game and a music player can all be open at once. Only one of them should decide what ActivityMux publishes.',
    challenge: 'A manual pin wins first. Otherwise the highest priority matching rule wins, then the default. If no preset applies, the service clears its status on that poll.',
    proof: 'Give two running apps different priorities. Close the one with the higher priority and watch the other take over. Disable the default and close the second app to see the status clear.',
    limit: 'ActivityMux controls only the presence it publishes. Discord game detection and connected services can still show other activity.',
  },
  minnen: {
    name: 'Minnen',
    summary: 'Walk through a game world that curves away under your feet.',
    stack: 'Haxe · HaxeFlixel · OpenFL',
    repo: 'Minnen',
    demo: { label: 'Run locally', href: 'https://github.com/NaxeCode/Minnen#play' },
    alt: 'The player and landscape near the curved horizon in Minnen.',
    problem: 'I wanted the ground to roll toward the player while movement and collision still work on a flat map.',
    challenge: 'The ground shader wraps the map around a cylinder. The camera has to put the base of each upright sprite on that same curve and hide it as it passes the horizon.',
    proof: [
      'In `tools/parallax-check/`, all 24 anchors projected by the sprite camera landed within 0.5 px of the positions rendered by `LogGroundShader`. Headless Chrome ran WebGL in software with SwiftShader, not hardware GPU drivers.',
      'Run `lime test mac -Dskipmenu` and press `C` to compare the curved and flat views. Use `1` and `2` to change the radius as you walk.',
    ],
    limit: 'This is a playable camera and movement prototype. The scenery is temporary and the story is unfinished.',
  },
  'schedule-rehearsal': {
    name: 'Schedule Rehearsal',
    summary: 'See which jobs need to move when a time zone rule changes.',
    stack: 'C# · Quartz.NET · SQLite',
    repo: 'schedule-rehearsal',
    demo: { label: 'Review the schedule', href: '/labs/schedule-rehearsal/' },
    alt: 'The Havana dispatch moves an hour earlier in UTC while the settlement export keeps its time.',
    problem: 'A dispatch desk needs a briefing at 9 am in Havana. Its partner expects a file at 14:00 UTC. A clock change affects only one of those promises.',
    challenge: 'The runner must resume after a saved trigger change without moving a job twice or overwriting a later edit.',
    proof: 'Approve the proposed moves, interrupt the run and replay it. Compare the firing ledger for the local briefing with the fixed UTC export.',
    limit: 'The browser replays recorded Quartz.NET runs with a controlled clock. It cannot edit a production schedule.',
  },
  'shallow-water': {
    name: 'Shallow Water Lab',
    summary: 'Lift a gate and follow a wave down a channel.',
    stack: 'JavaScript', repo: 'shallow-water-lab',
    demo: { label: 'Open the flume', href: '/labs/shallow-water/' },
    alt: 'Water depth and velocity in a straight channel after the gate opens.',
    problem: 'A numerical wave can look right and still arrive at the wrong time.',
    challenge: 'The solver tracks depth and discharge across cells. An analytical solution gives a reference for the moving front.',
    proof: 'Set the depths to 2.4 and 0.6 metres. At four seconds, increasing the grid from 120 to 960 cells reduced mean absolute depth error from 28.1 to 6.24 millimetres.',
    limit: 'The model covers one dimension on a level bed with water on both sides of the gate.',
  },
  'rigid-body': {
    name: 'Tumble Bench',
    summary: 'Give a rotor a small nudge and watch it flip around its middle axis.',
    stack: 'JavaScript', repo: 'rigid-body-lab',
    demo: { label: 'Spin the rotor', href: '/labs/rigid-body/' },
    alt: 'The rotor and controls for changing the spin axis and initial nudge.',
    problem: 'A spinning object can tumble without a push from outside. The same nudge barely changes a spin around either of the other axes.',
    challenge: 'The object turns while its angular momentum stays fixed in space. The simulation tracks both so you can distinguish a real flip from numerical drift.',
    proof: 'Set the middle axis to 6 radians per second with a 4% nudge. It passes 90 degrees after about 1.33 seconds. Repeat with the other axes.',
    limit: 'The simulation assumes a rigid object with no external torque. It does not model friction or collisions.',
  },
  'frame-triage': {
    name: 'Frame Triage',
    summary: 'Archived experiment on synthetic scenes.',
    stack: 'JavaScript', repo: 'Minnen/tree/master/tools/frame-triage',
    demo: { label: 'Compare frames', href: '/labs/frame-triage/' },
    alt: 'A synthetic assembly with a ceramic ring removed from the second render.',
    problem: 'A small camera shift can trip a pixel comparison just as easily as a missing part.',
    challenge: 'Aligning the images helps with movement, but a detector still has to distinguish a harmless lighting change from a real omission.',
    proof: 'Compare the missing ring and camera shift cases. Across 156 synthetic pairs, the learned detector caught 78 defects and raised two false alarms. The pixel check caught 74 with no false alarms.',
    limit: 'These results describe synthetic fixtures. They do not measure defects in Minnen gameplay.',
  },
} satisfies Record<string, Project>;

export type Slug = keyof typeof catalog;
export const projects: Record<Slug, Project> = catalog;
export const featured = ['photon-trail', 'ephemeris-digest'] as const;
export const supporting = ['lmms-nebula', 'cosmic-watchlist', 'activitymux'] as const;
export const gallery = ['efvet', ...featured, ...supporting, 'minnen', 'schedule-rehearsal'] as const;
export const experiments = ['shallow-water', 'rigid-body'] as const;
