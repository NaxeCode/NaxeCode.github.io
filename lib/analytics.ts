import type { PostHogInterface } from 'posthog-js';

declare global {
  interface Window {
    // Set by https://e.naxe.dev/v.js
    naxeTrack?: (event: string, options?: { label?: string; href?: string; value?: number }) => void;
    naxeInsights?: { sessionId: string; attributionToken: string | null };
    __naxeIsOwner?: boolean;
    posthog?: PostHogInterface;
  }
}

export const trackEvent = (event: string, label?: string) => {
  if (typeof window !== 'undefined') window.naxeTrack?.(event, { label });
};
