'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import data from '@/data/efvet.json';
import styles from './EfvetExplorer.module.css';

type Finding = typeof data.scenarios[number]['findings'][number];
const sources: Record<string, string[]> = data.sources;
const runs = data.scenarios.map(run => ({
  ...run,
  errors: run.findings.filter(f => f.severity === 'error').length,
  warnings: run.findings.filter(f => f.severity === 'warning').length,
  info: run.findings.filter(f => f.severity === 'info').length,
  rollback: run.findings.filter(f => f.direction === 'Down').length,
  // Start with the migration from the cover, then show the standalone SQL.
  findings: [...run.findings].sort((a, b) => priority(a) - priority(b)),
}));

function priority(finding: Finding) {
  if (finding.ruleId === 'EF003') return 0;
  if (finding.direction === 'Sql') return 2;
  return finding.severity === 'error' ? 1 : 3;
}

export default function EfvetExplorer() {
  const [run, setRun] = useState(runs[0]);
  const [selected, select] = useState(0);
  const highlight = useRef<HTMLLIElement>(null);
  const finding = run.findings[selected];
  const lines = sources[finding.filePath];

  useLayoutEffect(() => {
    const line = highlight.current!;
    const pane = line.parentElement!;
    pane.scrollTop = line.offsetTop - (pane.clientHeight - line.offsetHeight) / 2;
  }, [finding]);

  function inspect(index: number) {
    select(index);
    requestAnimationFrame(() => highlight.current?.scrollIntoView({ block: 'nearest', inline: 'nearest' }));
  }

  return (
    <section id="explorer" className={styles.root} aria-labelledby="recording">
      <h2 id="recording">{data.label}</h2>
      <div className={styles.controls} role="group" aria-label="Migration scenario">
        {runs.map(item => <button key={item.id} data-scenario={item.id} aria-pressed={item === run}
          onClick={() => { setRun(item); select(0); }}>{item.label}</button>)}
      </div>
      <div className={styles.summary} aria-live="polite">
        <code>efvet check examples/{run.id}</code>
        <span>{run.errors} errors · {run.warnings} warnings · {run.rollback ? `0 suppressions · ${run.rollback} rollback notes` : `${run.info} info`}</span>
        <strong className={run.exitCode ? styles.failed : styles.passed}>Exit {run.exitCode}</strong>
      </div>
      <div className={styles.split}>
        <div className={styles.list} key={run.id} role="group" aria-label="Select a finding to highlight its source line">
          {run.findings.map((item, i) => (
            <button key={i} data-finding={i} data-rule={item.ruleId} aria-pressed={i === selected} onClick={() => inspect(i)}>
              <span><code>{item.ruleId}</code> {item.severity} · {item.direction} · {item.line}:{item.column}</span>
              {item.message}
            </button>
          ))}
        </div>
        <div className={styles.source}>
          <div className={styles.path}>{finding.filePath}</div>
          <ol className={styles.code} data-code-pane={finding.filePath} aria-label="Recorded source" tabIndex={0}>
            {lines.map((line, i) => {
              const active = i + 1 === finding.line;
              return <li key={i} data-line={i + 1} data-highlighted={active || undefined} ref={active ? highlight : undefined}>
                <span aria-hidden="true">{i + 1}</span><code>{line || ' '}</code>
              </li>;
            })}
          </ol>
          <p className={styles.hint} aria-live="polite"><code>{finding.ruleId}</code> {finding.suggestion}</p>
        </div>
      </div>
      <div className={styles.explain}>
        <h3><code>efvet explain EF003</code></h3>
        <p>{data.explain}</p>
      </div>
    </section>
  );
}
