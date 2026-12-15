import { useState } from "react";
import type { Photo } from "@/types/memory";
import { PhotoGrid } from "./PhotoGrid";
import { PhotoLightbox } from "./PhotoLightBox";

interface MemoryGalleryProps {
    photos: Photo[];
    title: string;
}

export function MemoryGallery({ photos, title }: MemoryGalleryProps) {
    const [active, setActive] = useState<number | null>(null);

    if (photos.length === 0) return null;

    return (
        <div>
            <PhotoGrid photos={photos} onOpen={setActive} />
            {photos.length > 6 && (
                <button
                    type="button"
                    onClick={() => setActive(0)}
                    className="mt-4 cursor-pointer font-serif text-base italic text-rose-deep underline-offset-4 transition-colors hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose"
                >
                    View all {photos.length} photos
                </button>
            )}
            <PhotoLightbox
                photos={photos}
                index={active}
                title={title}
                onIndexChange={setActive}
                onClose={() => setActive(null)}
            />
        </div>
    );
}
