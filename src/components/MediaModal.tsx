"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Pause, Play, X } from "lucide-react";
import { type MediaItem } from "@/data/portfolio";

export function MediaModal({
  item,
  collection,
  onClose,
  onNavigate,
}: {
  item: MediaItem | null;
  collection: MediaItem[];
  onClose: () => void;
  onNavigate: (next: MediaItem) => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(14);
  const pressedOutsideRef = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (item && !dialog.open) {
      dialog.showModal();
    } else if (!item && dialog.open) {
      dialog.close();
    }
  }, [item]);

  const handleSelectItem = (next: MediaItem) => {
    setProgress(10);
    setPlaying(true);
    onNavigate(next);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const onCloseEvent = () => {
      dialog.returnValue = "";
      onClose();
    };
    dialog.addEventListener("close", onCloseEvent);

    const hasNativeClosedBy = "closedBy" in HTMLDialogElement.prototype;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    const onPointerDown = (e: PointerEvent) => {
      if (hasNativeClosedBy) return;
      pressedOutsideRef.current = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (hasNativeClosedBy) return;
      if (pressedOutsideRef.current && isOutside(e)) dialog.close();
      pressedOutsideRef.current = false;
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);
    return () => {
      dialog.removeEventListener("close", onCloseEvent);
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, [onClose]);

  useEffect(() => {
    if (!item || item.videoUrl || !playing) return;
    const id = window.setInterval(() => {
      setProgress((p) => (p >= 100 ? 0 : p + 0.65));
    }, 80);
    return () => window.clearInterval(id);
  }, [item, playing]);

  const currentIndex = item ? collection.findIndex((x) => x.id === item.id) : -1;
  const canNavigate = collection.length > 1 && currentIndex >= 0;

  const goPrev = () => {
    if (!canNavigate) return;
    handleSelectItem(collection[(currentIndex - 1 + collection.length) % collection.length]);
  };
  const goNext = () => {
    if (!canNavigate) return;
    handleSelectItem(collection[(currentIndex + 1) % collection.length]);
  };

  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" && canNavigate) goPrev();
      if (e.key === "ArrowRight" && canNavigate) goNext();
      if (e.code === "Space" && !item.videoUrl) {
        e.preventDefault();
        setPlaying((p) => !p);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "any" } as Record<string, string>)}
      aria-labelledby="media-modal-title"
      className="w-[min(1040px,94vw)] overflow-hidden rounded-xl bg-[#141413] text-[#F4F4F0] shadow-[0_32px_90px_rgba(0,0,0,0.65)]"
    >
      {item && (
        <div className="grid max-h-[90dvh] grid-cols-1 overflow-y-auto lg:grid-cols-12">
          <div className="relative flex min-h-[280px] flex-col justify-between bg-black lg:col-span-7">
            <div className="relative aspect-[16/10] w-full flex-1 overflow-hidden lg:aspect-auto lg:min-h-[460px]">
              {item.videoUrl ? (
                <video
                  src={item.videoUrl}
                  poster={item.image}
                  controls
                  autoPlay
                  playsInline
                  className="h-full w-full bg-black object-contain"
                />
              ) : (
                <>
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 1024px) 95vw, 60vw"
                    className={`object-cover ${playing ? "ken-burns-active" : ""}`}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/30" />
                </>
              )}

              {!item.videoUrl && (
                <div className="absolute inset-x-5 bottom-5 flex flex-col gap-2.5">
                  <div className="flex items-center justify-between text-xs font-medium text-white/90">
                    <button
                      type="button"
                      onClick={() => setPlaying((p) => !p)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1.5 backdrop-blur-sm hover:bg-white/25"
                    >
                      {playing ? (
                        <>
                          <Pause className="h-3.5 w-3.5" />
                          <span>Pause preview</span>
                        </>
                      ) : (
                        <>
                          <Play className="h-3.5 w-3.5 fill-current" />
                          <span>Play preview</span>
                        </>
                      )}
                    </button>
                    <span>{item.duration}</span>
                  </div>
                  <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/25">
                    <div
                      className="h-full bg-white transition-[width] duration-75"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col justify-between bg-[#F4F4F0] p-6 text-[#141413] sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-start justify-between gap-4">
                <span className="text-xs font-semibold text-[#706D67]">
                  {item.category} · {item.client}
                </span>
                <button
                  type="button"
                  onClick={() => dialogRef.current?.close()}
                  aria-label="Close preview"
                  autoFocus
                  className="-mr-1 -mt-1 rounded-full p-2 text-[#141413]/70 hover:bg-black/10 hover:text-[#141413]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <h1
                id="media-modal-title"
                className="mt-3 text-2xl font-extrabold leading-tight tracking-[-0.025em] sm:text-3xl"
              >
                {item.title}
              </h1>

              <p className="mt-3 text-sm leading-relaxed text-[#4A4844]">
                {item.description}
              </p>

              <dl className="mt-6 space-y-3 border-t border-[#141413]/12 pt-5 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-[#706D67]">Role</dt>
                  <dd className="text-right font-semibold text-[#141413]">{item.role}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#706D67]">Results</dt>
                  <dd className="text-right font-semibold text-[#141413]">{item.metrics}</dd>
                </div>
                {item.turnaround && (
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#706D67]">Turnaround</dt>
                    <dd className="text-right font-semibold text-[#141413]">{item.turnaround}</dd>
                  </div>
                )}
              </dl>

              <div className="mt-5 flex flex-wrap gap-2">
                {item.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-[#141413]/12 bg-white px-3 py-1 text-xs font-medium text-[#2E2C29]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {canNavigate && (
              <div className="mt-8 flex items-center justify-between border-t border-[#141413]/12 pt-4 text-xs font-semibold">
                <button
                  type="button"
                  onClick={goPrev}
                  className="inline-flex items-center gap-1 text-[#141413] hover:opacity-65"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Previous</span>
                </button>
                <span className="text-[#706D67] tabular-nums">
                  {currentIndex + 1} / {collection.length}
                </span>
                <button
                  type="button"
                  onClick={goNext}
                  className="inline-flex items-center gap-1 text-[#141413] hover:opacity-65"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
