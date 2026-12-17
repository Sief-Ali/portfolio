"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { CheckCircle2, ExternalLink, FileText, ShieldCheck, X } from "lucide-react";
import type { CertificateRecord } from "@/types/experience";

interface CertificateCardProps {
  cert: CertificateRecord;
}

export function CertificateCard({ cert }: CertificateCardProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastFocusedElementRef = useRef<HTMLElement | null>(null);

  const openModal = (event: React.MouseEvent<HTMLButtonElement>) => {
    lastFocusedElementRef.current = event.currentTarget;
    setModalOpen(true);
  };

  const closeModal = () => setModalOpen(false);

  useEffect(() => {
    if (!modalOpen) return;

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setModalOpen(false);
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusableElements = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (!firstElement || !lastElement) return;

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      lastFocusedElementRef.current?.focus();
    };
  }, [modalOpen]);

  return (
    <>
      <article className="flex flex-col justify-between rounded-xl border border-zinc-800 bg-zinc-900/60 p-6 transition-all hover:border-zinc-700">
        <div>
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-400 bg-emerald-950/40 border border-emerald-800/50 px-2 py-0.5 rounded-full font-medium">
              {cert.verificationUrl ? (
                <>
                  <CheckCircle2 aria-hidden="true" className="w-3 h-3" />
                  Verified Certificate
                </>
              ) : (
                <>
                  <FileText aria-hidden="true" className="w-3 h-3" />
                  Certificate Document
                </>
              )}
            </span>
            <span className="text-xs font-mono text-zinc-500">{cert.issueDate}</span>
          </div>

          <h3 className="text-lg font-semibold text-zinc-100">{cert.title}</h3>

          <p className="mt-1 text-xs text-zinc-400">
            <span className="text-zinc-300 font-medium">{cert.issuer}</span>
            {cert.collaborationWith && (
              <span className="block text-zinc-500 text-[11px] mt-0.5">
                In collaboration with {cert.collaborationWith}
              </span>
            )}
          </p>

          <p className="mt-3 text-xs leading-relaxed text-zinc-300">
            {cert.description}
          </p>

          <button
            type="button"
            onClick={openModal}
            aria-haspopup="dialog"
            aria-label={`View certificate image: ${cert.title}`}
            className="mt-4 relative block aspect-[16/11] w-full rounded-lg overflow-hidden border border-zinc-800 bg-zinc-950 group cursor-zoom-in hover:border-emerald-500/50 transition-colors text-left"
          >
            <Image
              src={cert.imagePath}
              alt=""
              fill
              className="object-contain p-2 transition-transform duration-300 group-hover:scale-[1.02]"
              sizes="(max-width: 768px) 100vw, 400px"
            />
            <span className="absolute inset-0 bg-zinc-950/0 group-hover:bg-zinc-950/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
              <span className="text-xs font-mono bg-zinc-900/90 text-zinc-200 border border-zinc-700 px-3 py-1 rounded shadow-lg">
                Open certificate preview
              </span>
            </span>
          </button>

          {cert.certificateId && (
            <div className="mt-3 pt-3 border-t border-zinc-800/70 text-[11px] font-mono space-y-1">
              <div className="flex items-center justify-between text-zinc-400">
                <span className="text-zinc-500">ID:</span>
                <span className="truncate max-w-[200px] text-zinc-300">{cert.certificateId}</span>
              </div>
            </div>
          )}
        </div>

        <div className="mt-4 pt-3 flex items-center justify-between text-xs">
          {cert.verificationUrl ? (
            <a
              href={cert.verificationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 transition-colors font-medium"
            >
              <ShieldCheck aria-hidden="true" className="w-3.5 h-3.5" />
              <span>Verify Official Record</span>
              <ExternalLink aria-hidden="true" className="w-3 h-3" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          ) : (
            <span className="text-zinc-500">No online verification link</span>
          )}
          <button
            type="button"
            onClick={openModal}
            aria-haspopup="dialog"
            className="text-zinc-400 hover:text-zinc-200 text-xs"
          >
            View Document
          </button>
        </div>
      </article>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <button
            type="button"
            aria-label="Close certificate preview"
            onClick={closeModal}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm cursor-default"
          />

          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-dialog-title"
            className="relative z-10 max-h-[calc(100vh-2rem)] max-w-4xl w-full overflow-y-auto bg-zinc-900 border border-zinc-800 rounded-xl shadow-2xl p-4"
            onKeyDown={(event) => {
              if (event.key === "Tab") {
                const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
                  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
                );
                if (focusable?.length === 1) event.preventDefault();
              }
            }}
          >
            <div className="flex items-center justify-between gap-4 pb-3 border-b border-zinc-800">
              <div>
                <h2 id="certificate-dialog-title" className="font-semibold text-sm text-zinc-100">
                  {cert.title}
                </h2>
                {cert.certificateId && (
                  <p className="text-xs text-zinc-400 font-mono mt-0.5">
                    ID: {cert.certificateId}
                  </p>
                )}
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeModal}
                className="p-2 rounded-md text-zinc-400 hover:text-white hover:bg-zinc-800"
                aria-label="Close certificate preview"
              >
                <X aria-hidden="true" className="w-5 h-5" />
              </button>
            </div>

            <div className="relative aspect-[16/11] w-full my-4 bg-zinc-950 rounded-lg overflow-hidden border border-zinc-800">
              <Image
                src={cert.imagePath}
                alt={`Full certificate: ${cert.title}`}
                fill
                className="object-contain"
                sizes="(max-width: 1200px) 100vw, 900px"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs text-zinc-400">
              <span>{cert.issuer} • {cert.issueDate}</span>
              {cert.verificationUrl && (
                <a
                  href={cert.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-emerald-400 hover:text-emerald-300"
                >
                  <span>Open Verification Portal</span>
                  <ExternalLink aria-hidden="true" className="w-3.5 h-3.5" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
