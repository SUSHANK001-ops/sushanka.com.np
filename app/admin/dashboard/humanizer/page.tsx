"use client";

import Script from "next/script";
import { Wand2 } from "lucide-react";

export default function HumanizerPage() {
  return (
    <div className="max-w-4xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">Humanizer</h1>
        <p className="mt-1 text-sm text-white/40">
          Admin-only tool. Paste text and humanize it.
        </p>
      </div>

      {/*
        The widget renders inside a closed shadow root, so its "Clever AI
        Humanizer" header and "Powered by" footer can't be edited from code.
        We cover both strips with opaque bars matching the widget background,
        and draw our own title on top. The overlays only sit over the branding
        rows, leaving the text box and Humanize button fully clickable.
      */}
      <div className="relative">
        <div className="glass-card overflow-hidden p-6">
          <div
            data-clever-widget="f18db882cacd40ed903d0b28889562c0"
            data-theme="dark"
          />
        </div>

        {/* Top bar: hides logo + "Clever AI Humanizer", keeps the FREE badge area clear */}
        <div
          className="pointer-events-none absolute left-6 right-6 top-6 flex h-[60px] items-center gap-2 rounded-t-xl px-4"
          style={{ background: "#171717" }}
        >
          <Wand2 size={18} className="text-[#00ff88]" />
          <span className="text-base font-semibold text-white">
            Sushanka Humanizer
          </span>
        </div>

        {/* Bottom bar: hides "Powered by Clever AI Humanizer" + Terms/Text privacy */}
        <div
          className="pointer-events-none absolute bottom-6 left-6 right-6 flex h-[72px] items-center rounded-b-xl px-4 text-xs text-white/30"
          style={{ background: "#171717" }}
        >
          Sushanka Humanizer · admin tool
        </div>
      </div>

      <Script
        src="https://widgets.cleverhumanizer.ai/widget.js"
        strategy="afterInteractive"
      />
    </div>
  );
}
