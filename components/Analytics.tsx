'use client';

import { GoogleAnalytics } from '@next/third-parties/google';
import Script from 'next/script';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { GA_MEASUREMENT_ID } from '@/lib/analytics';
import { AnalyticsClient } from './AnalyticsClient';

// App policy pages promise no tracking. They are only reached from outside
// (App Store, email), so a fresh load never includes analytics.
const UNTRACKED_PREFIXES = ['/aura-gainz/'];
const TRACKED_HOSTS = ['naxe.dev', 'www.naxe.dev', 'naxecode.github.io'];
const CF_WEB_ANALYTICS_TOKEN = 'cb3377c0f4474cebaa1bc8d462b1b14a';

export function Analytics() {
  const pathname = usePathname() ?? '';
  const [productionHost, setProductionHost] = useState(false);
  useEffect(() => {
    setProductionHost(TRACKED_HOSTS.includes(window.location.hostname));
  }, []);
  const untracked = UNTRACKED_PREFIXES.some((prefix) => pathname.startsWith(prefix));

  // Leave untracked pages with a full page load. A client-side transition
  // would let GA load in this document, and its history listener would then
  // report these pages on Back/Forward.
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

  if (untracked || !productionHost) {
    return null;
  }

  return (
    <>
      <GoogleAnalytics gaId={GA_MEASUREMENT_ID} />
      <Script
        src="https://insights.naxe.dev/t.js"
        strategy="afterInteractive"
      />
      <Script
        src="https://static.cloudflareinsights.com/beacon.min.js"
        data-cf-beacon={JSON.stringify({ token: CF_WEB_ANALYTICS_TOKEN })}
        strategy="afterInteractive"
      />
      <AnalyticsClient />
    </>
  );
}
