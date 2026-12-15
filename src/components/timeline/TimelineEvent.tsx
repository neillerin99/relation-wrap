import { motion } from "framer-motion";
import type { Memory } from "../../types/memory";
import { cn } from "@/lib/utils";
import { MemoryGallery } from "@/components/gallery/MemoryGallery";
import { EventHeader } from "./EventHeader";
import { EventDescription } from "./EventDescription";
import { TimelineMarker } from "./TimelineMarker";

interface TimelineEventProps {
    memory: Memory;
    side: "left" | "right";
}

export function TimelineEvent({ memory, side }: TimelineEventProps) {
    const isRight = side === "right";

    return (
        <motion.article
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative pl-12 md:grid md:grid-cols-2 md:gap-x-20 md:pl-0"
        >
            <TimelineMarker className="absolute left-4 top-3 -translate-x-1/2 md:left-1/2" />
            <span
                aria-hidden="true"
                className={cn(
                    "absolute top-[1.2rem] hidden h-px w-14 bg-rose/60 md:block",
                    isRight ? "left-1/2" : "right-1/2",
                )}
            />

            <div className={cn("space-y-7", isRight && "md:col-start-2")}>
                <div className="space-y-4">
                    <EventHeader date={memory.date} title={memory.title} location={memory.location} />
                    <EventDescription>{memory.description}</EventDescription>
                </div>
                <MemoryGallery photos={memory.photos} title={memory.title} />
            </div>
        </motion.article>
    );
}
