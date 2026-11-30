"use client";

import Script from "next/script";

export default function HumanizerPage() {
  return (
    <div className="max-w-4xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">Humanizer</h1>
        <p className="mt-1 text-sm text-white/40">
          Admin-only tool. Paste text to humanize it with CleverHumanizer.
        </p>
      </div>

      <div className="glass-card p-6">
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
