"use client";

import Script from "next/script";
import { useEffect, useRef } from "react";

// What the widget calls itself, and what we want to show instead.
const BRAND_LABEL = "Sushanka Humanizer";
const VENDOR_NAMES = ["Clever AI Humanizer", "Clever AI Humanizer", "Clever"];

export default function HumanizerPage() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    // Collect every root we can read: the host subtree plus any open shadow
    // roots the widget creates inside it. Closed shadow roots are unreachable
    // by design — if the widget uses one, re-branding silently no-ops.
    const collectRoots = (node: Element, roots: (Element | ShadowRoot)[]) => {
      roots.push(node);
      const sr = (node as HTMLElement & { shadowRoot?: ShadowRoot | null }).shadowRoot;
      if (sr) {
        roots.push(sr);
        sr.querySelectorAll("*").forEach((el) => {
          const inner = (el as HTMLElement & { shadowRoot?: ShadowRoot | null }).shadowRoot;
          if (inner) roots.push(inner);
        });
      }
      return roots;
    };

    const rebrand = () => {
      const roots: (Element | ShadowRoot)[] = [];
      collectRoots(host, roots);
      host.querySelectorAll("*").forEach((el) => collectRoots(el, roots));

      for (const root of roots) {
        // 1) Rename the header title text nodes that read "Clever AI Humanizer".
        const walker = document.createTreeWalker(root as Node, NodeFilter.SHOW_TEXT);
        const textNodes: Text[] = [];
        let n = walker.nextNode();
        while (n) {
          textNodes.push(n as Text);
          n = walker.nextNode();
        }
        for (const t of textNodes) {
          const raw = t.textContent ?? "";
          const trimmed = raw.trim();
          if (!trimmed) continue;

          // Footer line: "Powered by Clever AI Humanizer" → hide the whole line.
          if (/powered by/i.test(trimmed)) {
            const line = (t.parentElement?.closest("div,p,span,footer") ??
              t.parentElement) as HTMLElement | null;
            if (line) line.style.display = "none";
            continue;
          }

          // Header title: replace the vendor name with our label.
          for (const name of VENDOR_NAMES) {
            if (trimmed === name || trimmed.startsWith("Clever")) {
              t.textContent = raw.replace(/Clever\s*AI\s*Humanizer|Clever/gi, BRAND_LABEL);
              break;
            }
          }
        }

        // 2) Hide the vendor logo/avatar images in the header and footer.
        if (root instanceof Element || root instanceof ShadowRoot) {
          root
            .querySelectorAll('img[alt*="Clever" i], img[src*="cleverhumanizer" i]')
            .forEach((img) => ((img as HTMLElement).style.display = "none"));
        }
      }
    };

    // The widget mounts asynchronously; watch for it and rebrand on every change.
    const observer = new MutationObserver(rebrand);
    observer.observe(host, { childList: true, subtree: true, characterData: true });

    // Also poll briefly in case the widget renders into a shadow root whose
    // internal mutations don't bubble to our observer.
    const interval = window.setInterval(rebrand, 500);
    const stopPolling = window.setTimeout(() => window.clearInterval(interval), 8000);
    rebrand();

    return () => {
      observer.disconnect();
      window.clearInterval(interval);
      window.clearTimeout(stopPolling);
    };
  }, []);

  return (
    <div className="max-w-4xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">Humanizer</h1>
        <p className="mt-1 text-sm text-white/40">
          Admin-only tool. Paste text and humanize it.
        </p>
      </div>

      <div className="glass-card p-6" ref={hostRef}>
        <div
          data-clever-widget="f18db882cacd40ed903d0b28889562c0"
          data-theme="auto"
        />
      </div>

      <Script
        src="https://widgets.cleverhumanizer.ai/widget.js"
        strategy="afterInteractive"
      />
    </div>
  );
}
