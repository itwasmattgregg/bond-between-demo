"use client";

import { useEffect, useState } from "react";

const SHELTER_NAME = "The Bond Between";

type ShareButtonsProps = {
  name: string;
  imageUrl?: string | null;
};

function shareMessage(name: string, url: string) {
  return `${name} is available for adoption at ${SHELTER_NAME}: ${url}`;
}

function IconShare({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="18" cy="5" r="2.5" />
      <circle cx="6" cy="12" r="2.5" />
      <circle cx="18" cy="19" r="2.5" />
      <path d="M8.4 13.2 15.6 17.3M15.6 6.7 8.4 10.8" />
    </svg>
  );
}

function IconFacebook({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden fill="currentColor">
      <path d="M14 8.5h2.5V5.2H14c-2.1 0-3.5 1.3-3.5 3.6V11H8v3.2h2.5V21h3.3v-6.8H16.5L17 11h-3.2V9.2c0-.5.2-.7.7-.7Z" />
    </svg>
  );
}

function IconX({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden fill="currentColor">
      <path d="M17.3 4H19.7l-5.4 6.2L20.7 20h-5.2l-3.6-4.7L7.2 20H4.8l5.8-6.6L3.5 4h5.3l3.2 4.3L17.3 4Zm-1 14.4h1.4L8 5.5H6.5l9.8 12.9Z" />
    </svg>
  );
}

function IconPinterest({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden fill="currentColor">
      <path d="M12 3.2c-4.9 0-8.8 3.9-8.8 8.8 0 3.6 2.2 6.7 5.3 8-.1-.7-.1-1.7.1-2.5.2-.9 1.4-5.9 1.4-5.9s-.4-.7-.4-1.8c0-1.7 1-2.9 2.2-2.9 1 0 1.5.8 1.5 1.7 0 1-.7 2.6-1 4-.3 1.2.6 2.2 1.8 2.2 2.1 0 3.6-2.7 3.6-5.9 0-2.4-1.6-4.2-4.6-4.2-3.3 0-5.4 2.5-5.4 5.2 0 1 .3 1.7.8 2.3.2.2.2.3.1.6l-.3 1.1c0 .2-.3.3-.5.2-1.8-.8-2.7-2.8-2.7-5.1 0-3.8 3.2-8.3 9.5-8.3 5.1 0 8.4 3.7 8.4 7.6 0 5.2-2.9 9.1-7.2 9.1-1.4 0-2.8-.8-3.2-1.6l-.9 3.4c-.3 1.1-1 2.4-1.5 3.2 1.3.4 2.7.6 4.1.6 4.9 0 8.8-3.9 8.8-8.8S16.9 3.2 12 3.2Z" />
    </svg>
  );
}

function IconWhatsApp({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden fill="currentColor">
      <path d="M12 3.2A8.6 8.6 0 0 0 3.5 11.7c0 1.5.4 3 1.1 4.3L3.4 20.5l4.7-1.2a8.5 8.5 0 0 0 4 1 8.6 8.6 0 0 0 0-17.2Zm0 15.6c-1.3 0-2.5-.3-3.6-.9l-.3-.1-2.8.7.7-2.7-.2-.3a7 7 0 1 1 6.2 3.3Zm3.8-5.2c-.2-.1-1.2-.6-1.4-.7-.2-.1-.3-.1-.5.1-.1.2-.5.7-.6.8-.1.1-.2.2-.4.1-.2-.1-.8-.3-1.6-1-.6-.5-1-1.2-1.1-1.4-.1-.2 0-.3.1-.4l.3-.4c.1-.1.1-.2.2-.3.1-.1 0-.2 0-.3 0-.1-.5-1.2-.7-1.6-.2-.4-.4-.4-.5-.4h-.4c-.1 0-.3.1-.5.3-.2.2-.6.6-.6 1.4s.6 1.7.7 1.8c.1.1 1.2 1.9 3 2.6 1.8.7 1.8.5 2.1.5.3 0 1-.4 1.1-.8.1-.4.1-.7.1-.8 0-.1-.1-.1-.3-.2Z" />
    </svg>
  );
}

function IconMail({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
      <path d="m4.5 7.5 7.5 6 7.5-6" />
    </svg>
  );
}

function IconLink({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M9.5 14.5 14.5 9.5" />
      <path d="M11 17.5 9.2 19.3a3.5 3.5 0 0 1-5-5L6 12.5" />
      <path d="M13 6.5 14.8 4.7a3.5 3.5 0 0 1 5 5L18 11.5" />
    </svg>
  );
}

const iconBtnClass =
  "inline-flex h-10 w-10 items-center justify-center rounded-full bg-mist text-teal transition hover:bg-mint hover:text-teal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint disabled:opacity-40";

async function buildShareFile(
  name: string,
  imageUrl: string | null | undefined,
): Promise<File | null> {
  if (!imageUrl || typeof File === "undefined") return null;
  try {
    const proxy = `/api/proxy-image?src=${encodeURIComponent(imageUrl)}`;
    const res = await fetch(proxy);
    if (!res.ok) return null;
    const blob = await res.blob();
    const type = blob.type || "image/jpeg";
    const ext = type.includes("png") ? "png" : "jpg";
    const file = new File([blob], `${name.replace(/\s+/g, "-").toLowerCase()}.${ext}`, {
      type,
    });
    if (navigator.canShare && !navigator.canShare({ files: [file] })) {
      return null;
    }
    return file;
  } catch {
    return null;
  }
}

export function ShareButtons({ name, imageUrl }: ShareButtonsProps) {
  const [url, setUrl] = useState("");
  const [copied, setCopied] = useState(false);
  const [canNativeShare, setCanNativeShare] = useState(false);
  const [sharing, setSharing] = useState(false);

  useEffect(() => {
    setUrl(window.location.href);
    setCanNativeShare(typeof navigator !== "undefined" && typeof navigator.share === "function");
  }, []);

  const encodedUrl = encodeURIComponent(url);
  const message = shareMessage(name, url);
  const facebookHref = url
    ? `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`
    : "#";
  const twitterHref = url
    ? `https://twitter.com/intent/tweet?text=${encodeURIComponent(message)}`
    : "#";
  const pinterestHref = url
    ? `https://pinterest.com/pin/create/button/?url=${encodedUrl}${
        imageUrl ? `&media=${encodeURIComponent(imageUrl)}` : ""
      }&description=${encodeURIComponent(`${name} — available for adoption at ${SHELTER_NAME}`)}`
    : "#";
  const whatsappHref = url
    ? `https://wa.me/?text=${encodeURIComponent(message)}`
    : "#";
  const mailHref = url
    ? `mailto:?subject=${encodeURIComponent("Animal Available for Adoption")}&body=${encodeURIComponent(message)}`
    : "#";

  async function copyLink() {
    if (!url) return;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  }

  async function nativeShare() {
    if (!url || !navigator.share) return;
    setSharing(true);
    try {
      const title = `${name} · adopt from ${SHELTER_NAME}`;
      const text = `${name} is available for adoption at ${SHELTER_NAME}`;
      const file = await buildShareFile(name, imageUrl);

      const payload: ShareData = file
        ? { title, text, url, files: [file] }
        : { title, text, url };

      // Some browsers accept files+url; if that fails, retry text-only
      try {
        await navigator.share(payload);
      } catch (err) {
        if (file && err instanceof Error && err.name !== "AbortError") {
          await navigator.share({ title, text, url });
        } else if (!(err instanceof Error && err.name === "AbortError")) {
          throw err;
        }
      }
    } catch {
      await copyLink();
    } finally {
      setSharing(false);
    }
  }

  return (
    <div className="mt-5">
      <p className="text-sm font-semibold text-teal">Share</p>
      <p className="mt-1 text-xs text-ink-soft">
        {canNativeShare
          ? "On your phone, Share opens the system sheet — Messages, Instagram, Stories, and friends."
          : "Pass them along to someone who’d love this face."}
      </p>

      {canNativeShare && (
        <button
          type="button"
          onClick={nativeShare}
          disabled={!url || sharing}
          className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full bg-mint px-5 py-3 text-sm font-semibold text-teal shadow-sm transition hover:brightness-95 disabled:opacity-60 sm:w-auto"
        >
          <IconShare className="h-4 w-4" />
          {sharing ? "Opening share…" : "Share with friends"}
        </button>
      )}

      <ul className="mt-3 flex flex-wrap items-center gap-2">
        <li>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            className={iconBtnClass}
            aria-label={`Share ${name} on WhatsApp`}
          >
            <IconWhatsApp className="h-5 w-5" />
          </a>
        </li>
        <li>
          <a
            href={facebookHref}
            target="_blank"
            rel="noreferrer"
            className={iconBtnClass}
            aria-label={`Share ${name} on Facebook`}
          >
            <IconFacebook className="h-5 w-5" />
          </a>
        </li>
        <li>
          <a
            href={twitterHref}
            target="_blank"
            rel="noreferrer"
            className={iconBtnClass}
            aria-label={`Share ${name} on X`}
          >
            <IconX className="h-4 w-4" />
          </a>
        </li>
        <li>
          <a
            href={pinterestHref}
            target="_blank"
            rel="noreferrer"
            className={iconBtnClass}
            aria-label={`Share ${name} on Pinterest`}
          >
            <IconPinterest className="h-5 w-5" />
          </a>
        </li>
        <li>
          <a
            href={mailHref}
            className={iconBtnClass}
            aria-label={`Share ${name} by email`}
          >
            <IconMail className="h-5 w-5" />
          </a>
        </li>
        <li>
          <button
            type="button"
            onClick={copyLink}
            className={iconBtnClass}
            aria-label={copied ? "Link copied" : `Copy link to ${name}`}
          >
            <IconLink className="h-5 w-5" />
          </button>
        </li>
      </ul>
      {copied && (
        <p className="mt-2 text-xs font-medium text-mint-deep" aria-live="polite">
          Link copied — go make a match!
        </p>
      )}
    </div>
  );
}
