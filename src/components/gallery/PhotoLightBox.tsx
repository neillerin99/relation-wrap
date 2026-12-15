import { useCallback } from "react";
import { Dialog as DialogPrimitive } from "radix-ui";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Photo } from "@/types/memory";

interface PhotoLightboxProps {
    photos: Photo[];
    index: number | null;
    title: string;
    onIndexChange: (index: number) => void;
    onClose: () => void;
}

const SWIPE_THRESHOLD = 60;

export function PhotoLightbox({ photos, index, title, onIndexChange, onClose }: PhotoLightboxProps) {
    const open = index !== null;
    const total = photos.length;

    const go = useCallback(
        (delta: number) => {
            if (index === null) return;
            onIndexChange((index + delta + total) % total);
        },
        [index, total, onIndexChange],
    );

    const photo = index !== null ? photos[index] : null;

    return (
        <DialogPrimitive.Root open={open} onOpenChange={(o) => !o && onClose()}>
            <AnimatePresence>
                {open && photo && (
                    <DialogPrimitive.Portal forceMount>
                        <DialogPrimitive.Overlay asChild forceMount>
                            <motion.div
                                className="fixed inset-0 z-50 bg-charcoal/90"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.25 }}
                            />
                        </DialogPrimitive.Overlay>
                        <DialogPrimitive.Content
                            asChild
                            forceMount
                            aria-describedby={undefined}
                            onKeyDown={(e) => {
                                if (e.key === "ArrowLeft") go(-1);
                                if (e.key === "ArrowRight") go(1);
                            }}
                        >
                            <motion.div
                                className="fixed inset-0 z-50 flex flex-col items-center justify-center px-4 py-16 outline-none sm:px-20"
                                initial={{ opacity: 0, scale: 0.97 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.97 }}
                                transition={{ duration: 0.25, ease: "easeOut" }}
                            >
                                <DialogPrimitive.Title className="sr-only">{title} photos</DialogPrimitive.Title>

                                <DialogPrimitive.Close
                                    aria-label="Close"
                                    className="absolute right-3 top-3 flex size-11 cursor-pointer items-center justify-center rounded-full text-ivory transition-colors hover:bg-ivory/15 focus-visible:outline-2 focus-visible:outline-ivory sm:right-6 sm:top-6"
                                >
                                    <X className="size-6" />
                                </DialogPrimitive.Close>

                                {total > 1 && (
                                    <>
                                        <button
                                            type="button"
                                            aria-label="Previous photo"
                                            onClick={() => go(-1)}
                                            className="absolute left-2 top-1/2 z-10 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-ivory transition-colors hover:bg-ivory/15 focus-visible:outline-2 focus-visible:outline-ivory sm:left-6"
                                        >
                                            <ChevronLeft className="size-7" />
                                        </button>
                                        <button
                                            type="button"
                                            aria-label="Next photo"
                                            onClick={() => go(1)}
                                            className="absolute right-2 top-1/2 z-10 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-ivory transition-colors hover:bg-ivory/15 focus-visible:outline-2 focus-visible:outline-ivory sm:right-6"
                                        >
                                            <ChevronRight className="size-7" />
                                        </button>
                                    </>
                                )}

                                <motion.img
                                    key={photo.id}
                                    src={photo.url}
                                    alt={photo.caption ?? title}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ duration: 0.25 }}
                                    drag={total > 1 ? "x" : false}
                                    dragConstraints={{ left: 0, right: 0 }}
                                    dragElastic={0.3}
                                    onDragEnd={(_, info) => {
                                        if (info.offset.x > SWIPE_THRESHOLD) go(-1);
                                        else if (info.offset.x < -SWIPE_THRESHOLD) go(1);
                                    }}
                                    className="max-h-[70vh] max-w-full rounded-sm object-contain shadow-2xl"
                                />

                                <div className="mt-5 text-center text-ivory">
                                    {photo.caption && (
                                        <p className="font-serif text-lg italic sm:text-xl">{photo.caption}</p>
                                    )}
                                    <p className="mt-1 text-sm tracking-widest text-blush" aria-live="polite">
                                        {(index ?? 0) + 1} of {total}
                                    </p>
                                </div>
                            </motion.div>
                        </DialogPrimitive.Content>
                    </DialogPrimitive.Portal>
                )}
            </AnimatePresence>
        </DialogPrimitive.Root>
    );
}
