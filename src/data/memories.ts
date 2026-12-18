import type { Memory } from "../types/memory";

export const coverPhoto = {
    url: "https://res.cloudinary.com/atpxjetd/image/upload/v1796882207/hero.jpg",
    alt: "A couple walking hand in hand through a golden meadow",
};

export const memories: Memory[] = [
    {
        id: "new-year",
        date: "2026-01-01",
        title: "2026 Starts!",
        description:
            "So gratefult to have completed 2025 with you my lovey! Thankful to have you by my side, and I'm excited to start 2026 with you!",
        photos: [
            { id: "nw-1", url: "https://res.cloudinary.com/atpxjetd/image/upload/v1797494581/IMG-20251231-WA0034.jpg", caption: "The chef posing on the food!" },
            { id: "nw-2", url: "https://res.cloudinary.com/atpxjetd/image/upload/v1797494580/IMG-20251231-WA0033.jpg", caption: "First pic of you for 2026 my love!" },
            { id: "nw-3", url: "https://res.cloudinary.com/atpxjetd/image/upload/v1797494854/IMG-20251231-WA0022.jpg", caption: "Check out all these food!" },
        ],
    },
    {
        id: "first-adventure",
        date: "2025-05-03",
        title: "Our First Adventure",
        description:
            "A last-minute road trip with no real plan. We chased the coast, got happily lost on a country road, and ate the best sandwiches of our lives on a pier at sunset.",
        location: "The Coast Road",
        photos: [
            { id: "ad-1", url: "https://res.cloudinary.com/atpxjetd/image/upload/v1796882207/hero.jpg", caption: "Sunrise from the cliffs" },
            { id: "ad-2", url: "https://res.cloudinary.com/atpxjetd/image/upload/v1796882207/hero.jpg", caption: "Our trusty little car" },
            { id: "ad-3", url: "https://res.cloudinary.com/atpxjetd/image/upload/v1796882207/hero.jpg", caption: "Feet over the water" },
            { id: "ad-4", url: "https://res.cloudinary.com/atpxjetd/image/upload/v1796882207/hero.jpg", caption: "The trail we took by mistake" },
        ],
    },
    {
        id: "celebration",
        date: "2025-08-21",
        title: "A Special Celebration",
        description:
            "Candles, a tiny cake, and a kitchen-floor dance to our song. The best celebrations are the quiet ones, with just the two of us.",
        location: "Home",
        photos: [
            { id: "ce-1", url: "https://res.cloudinary.com/atpxjetd/image/upload/v1796882207/hero.jpg", caption: "Dinner for two" },
        ],
    },
    {
        id: "little-moments",
        date: "2025-11-09",
        title: "Little Moments Together",
        description:
            "Sunday-morning tea, cooking too much pasta, sharing one umbrella, leaving notes for each other. It's the small things that fill up a life, and we're collecting every one.",
        location: "Everywhere, really",
        photos: [
            { id: "lm-1", url: "https://res.cloudinary.com/atpxjetd/image/upload/v1796882207/hero.jpg", caption: "Slow mornings" },
            { id: "lm-2", url: "https://res.cloudinary.com/atpxjetd/image/upload/v1796882207/hero.jpg", caption: "Cooking together" },
            { id: "lm-3", url: "https://res.cloudinary.com/atpxjetd/image/upload/v1796882207/hero.jpg", caption: "Notes and polaroids" },
            { id: "lm-4", url: "https://res.cloudinary.com/atpxjetd/image/upload/v1796882207/hero.jpg", caption: "One umbrella, two of us" },
            { id: "lm-5", url: "https://res.cloudinary.com/atpxjetd/image/upload/v1796882207/hero.jpg", caption: "Flowers again" },
            { id: "lm-6", url: "https://res.cloudinary.com/atpxjetd/image/upload/v1796882207/hero.jpg", caption: "Our favourite pier" },
            { id: "lm-7", url: "https://res.cloudinary.com/atpxjetd/image/upload/v1796882207/hero.jpg", caption: "Dancing in the living room" },
        ],
    },
];
