'use client';

import Script from 'next/script';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

// App policy pages promise no tracking. They are only reached from outside
// (App Store, email), so a fresh load never includes telemetry.
const UNTRACKED_PREFIXES = ['/aura-gainz/'];
const REPLAY_HOSTS = ['naxe.dev', 'naxecode.github.io'];
// Public by design: PostHog project keys can only send events.
const POSTHOG_KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY || 'phc_BmC8f5yMjjndVbGkuXRjuUxiq5NNnzEx54EUeEMXucGk';

let started = false;

// Keep the replay bundle out of local exports, including its dynamic imports.
const startReplay = process.env.NEXT_PUBLIC_PAGES_BUILD === 'true' ? async () => {
  const visit = window.naxeInsights;
  if (started || !visit || window.__naxeIsOwner || !REPLAY_HOSTS.includes(window.location.hostname)) return;
  started = true;
  const { default: posthog } = await import('posthog-js');
  // Bundled here because content blockers drop PostHog's separate recorder file.
  await import('posthog-js/dist/posthog-recorder');
  posthog.init(POSTHOG_KEY, {
    api_host: 'https://e.naxe.dev/ph',
    ui_host: 'https://us.posthog.com',
    persistence: 'memory',
    autocapture: false,
    capture_pageview: true,
    capture_pageleave: true,
    disable_surveys: true,
    session_recording: { maskAllInputs: true },
    loaded: (client) => {
      client.register({ attribution_token: visit.attributionToken, naxe_session_id: visit.sessionId });
      // v.js reads the replay ID from here and stores it with the visit.
      window.posthog = client;
    },
  });
} : undefined;

export function PortfolioTelemetry() {
  const pathname = usePathname() ?? '';
  const [publicSite, setPublicSite] = useState(false);
  useEffect(() => setPublicSite(REPLAY_HOSTS.includes(window.location.hostname)), []);
  const untracked = UNTRACKED_PREFIXES.some((prefix) => pathname.startsWith(prefix));

  // Leave untracked pages with a full page load. A client-side transition
  // would let telemetry load in this document, and its history listener would
  // then see these pages on Back/Forward.
  useEffect(() => {
    if (!untracked) return;
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = (event.target as Element | null)?.closest('a');
      if (!anchor || anchor.target === '_blank' || anchor.hasAttribute('download')) return;
      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      // Same-document links ("Skip to content", #anchors) keep native behavior.
      if (url.pathname === window.location.pathname && url.search === window.location.search) return;
      event.preventDefault();
      event.stopPropagation();
      window.location.assign(url.href);
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [untracked]);

  if (!publicSite || untracked || !startReplay) return null;
  return <Script src="https://e.naxe.dev/v.js" strategy="afterInteractive" onReady={() => void startReplay().catch(() => {})} />;
}
