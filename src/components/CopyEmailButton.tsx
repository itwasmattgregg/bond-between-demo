"use client";

import { useState } from "react";

export function CopyEmailButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="rounded-full bg-teal px-5 py-2.5 text-sm font-semibold text-foam shadow-sm transition hover:bg-teal-mid"
    >
      {copied ? "Copied — go make a friend!" : "Copy email to clipboard"}
    </button>
  );
}
