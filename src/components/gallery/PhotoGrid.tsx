import { motion } from "framer-motion";
import type { Photo } from "@/types/memory";
import { cn } from "@/lib/utils";

interface PhotoGridProps {
    photos: Photo[];
    onOpen: (index: number) => void;
}

interface TileProps {
    photo: Photo;
    index: number;
    onOpen: (index: number) => void;
    className?: string;
    overlay?: string;
    eager?: boolean;
}

function PhotoTile({ photo, index, onOpen, className, overlay }: TileProps) {
    return (
        <button
            type="button"
            onClick={() => onOpen(index)}
            aria-label={`Open photo: ${photo.caption ?? `photo ${index + 1}`}`}
            className={cn(
                "group relative block h-full w-full cursor-pointer overflow-hidden rounded-sm bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose",
                className,
            )}
        >
            <motion.img
                src={photo.url}
                alt={photo.caption ?? ""}
                loading="lazy"
                whileHover={{ scale: 1.04 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="h-full w-full object-cover"
            />
            {overlay && (
                <span className="absolute inset-0 flex items-center justify-center bg-charcoal/55 font-serif text-3xl italic text-ivory">
                    {overlay}
                </span>
            )}
        </button>
    );
}

export function PhotoGrid({ photos, onOpen }: PhotoGridProps) {
    const count = photos.length;

    if (count === 1) {
        return (
            <div className="aspect-[4/3] w-full">
                <PhotoTile photo={photos[0]} index={0} onOpen={onOpen} />
            </div>
        );
    }

    if (count === 2) {
        return (
            <div className="grid grid-cols-2 gap-3">
                <div className="aspect-[3/4]">
                    <PhotoTile photo={photos[0]} index={0} onOpen={onOpen} />
                </div>
                <div className="mt-8 aspect-[3/4]">
                    <PhotoTile photo={photos[1]} index={1} onOpen={onOpen} />
                </div>
            </div>
        );
    }

    if (count === 3) {
        return (
            <div className="grid aspect-[4/3] grid-cols-2 grid-rows-2 gap-3">
                <div className="row-span-2">
                    <PhotoTile photo={photos[0]} index={0} onOpen={onOpen} />
                </div>
                <PhotoTile photo={photos[1]} index={1} onOpen={onOpen} />
                <PhotoTile photo={photos[2]} index={2} onOpen={onOpen} />
            </div>
        );
    }

    if (count === 4) {
        return (
            <div className="grid grid-cols-2 gap-3">
                {photos.map((p, i) => (
                    <div key={p.id} className={i % 3 === 0 ? "aspect-[4/5]" : "aspect-square"}>
                        <PhotoTile photo={p} index={i} onOpen={onOpen} />
                    </div>
                ))}
            </div>
        );
    }

    if (count === 5) {
        return (
            <div className="grid grid-cols-3 gap-3">
                <div className="col-span-2 aspect-[4/3]">
                    <PhotoTile photo={photos[0]} index={0} onOpen={onOpen} />
                </div>
                <div className="aspect-[3/4] sm:aspect-auto">
                    <PhotoTile photo={photos[1]} index={1} onOpen={onOpen} />
                </div>
                {photos.slice(2).map((p, i) => (
                    <div key={p.id} className="aspect-square">
                        <PhotoTile photo={p} index={i + 2} onOpen={onOpen} />
                    </div>
                ))}
            </div>
        );
    }

    // 6+ photos: preview grid; the last tile hints at the remainder.
    const preview = photos.slice(0, 6);
    const remaining = count - 6;
    return (
        <div className="grid grid-cols-3 gap-3">
            {preview.map((p, i) => (
                <div key={p.id} className={i % 4 === 0 ? "aspect-[3/4]" : "aspect-square"}>
                    <PhotoTile
                        photo={p}
                        index={i}
                        onOpen={onOpen}
                        overlay={i === 5 && remaining > 0 ? `+${remaining}` : undefined}
                    />
                </div>
            ))}
        </div>
    );
}
