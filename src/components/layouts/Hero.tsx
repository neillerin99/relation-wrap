import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

interface HeroSectionProps {
    coverUrl: string;
    coverAlt: string;
}

export function HeroSection({ coverUrl, coverAlt }: HeroSectionProps) {
    return (
        <section className="relative flex min-h-dvh items-center px-5 py-20 sm:px-8">
            <div className="mx-auto grid w-full max-w-6xl items-center gap-12 md:grid-cols-2 md:gap-16">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, ease: "easeOut" }}
                    className="order-2 text-center md:order-1 md:text-left"
                >
                    <p className="text-xs font-medium uppercase tracking-[0.35em] text-rose-deep">A year to remember</p>
                    <h1 className="mt-6 text-5xl leading-[1.1] text-charcoal sm:text-6xl lg:text-7xl">
                        Every moment, <span className="italic text-rose-deep">a story of us.</span>
                    </h1>
                    <p className="mx-auto mt-6 max-w-md font-serif text-xl italic text-brown-deep md:mx-0">
                        A little collection of our favourite memories.
                    </p>
                </motion.div>
                <motion.figure
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.1, ease: "easeOut", delay: 0.15 }}
                    className="relative order-1 mx-auto w-full max-w-sm md:order-2 md:max-w-md"
                >
                    <div
                        className="absolute inset-0 scale-[1.05] rounded-t-full rounded-b-sm bg-blush"
                        aria-hidden="true"
                    />
                    <img
                        src={coverUrl}
                        alt={coverAlt}
                        fetchPriority="high"
                        className="relative aspect-[4/5] w-full rounded-t-full rounded-b-sm object-cover"
                    />
                </motion.figure>
            </div>

            <a
                href="#timeline"
                aria-label="Scroll to the timeline"
                className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 text-brown-deep transition-colors hover:text-rose-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose"
            >
                <span className="font-serif text-sm italic">scroll to explore</span>
                <motion.span
                    aria-hidden="true"
                    animate={{ y: [0, 6, 0] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                >
                    <ChevronDown className="size-5" />
                </motion.span>
            </a>
        </section>
    );
}
