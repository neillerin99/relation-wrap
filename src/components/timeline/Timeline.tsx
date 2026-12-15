import type { Memory } from "../../types/memory";
import { TimelineEvent } from "./TimelineEvent";

export function Timeline({ memories }: { memories: Memory[] }) {
    return (
        <section id="timeline" aria-labelledby="timeline-heading" className="scroll-mt-8 px-5 py-24 sm:px-8">
            <div className="mx-auto max-w-6xl">
                <div className="mb-20 text-center">
                    <p className="font-serif text-lg italic text-brown-deep">Our timeline</p>
                    <h2 id="timeline-heading" className="mt-2 text-4xl text-charcoal sm:text-5xl">
                        The moments we keep
                    </h2>
                </div>

                <div className="relative">
                    <div
                        aria-hidden="true"
                        className="absolute bottom-0 left-4 top-0 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-rose/70 to-transparent md:left-1/2"
                    />
                    <div className="space-y-24 md:space-y-32">
                        {memories.map((memory, i) => (
                            <TimelineEvent key={memory.id} memory={memory} side={i % 2 === 0 ? "left" : "right"} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
