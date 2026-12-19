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
        id: "visa-approved",
        date: "2026-01-06",
        title: "Visa Approved!",
        description:
            "My visa got approved! You messaged me, my love, while I was at work, and I honestly had such mixed emotions. I was overwhelmed with joy and happiness, but at the same time, I couldn't help but feel a little sad knowing that we'll be miles apart, with you in the Philippines and me here in Australia.",
        photos: [
            { id: "va-1", url: "https://res.cloudinary.com/atpxjetd/image/upload/v1797577678/Screenshot_From_2026-12-18_18-07-14.png", caption: "Bibi's message!" }
        ],
    },
    {
        id: "it-park",
        date: "2026-01-15",
        title: "Quick IT Park Date!",
        description:
            "You took your PTE exam on this day, my pinangga! Afterwards, we had a quick little date at IT Park with Tita. My love, IT Park will always be our Cebu HQ! ❤️",
        location: "Home",
        photos: [
            { id: "it-1", url: "https://res.cloudinary.com/atpxjetd/image/upload/v1797580806/IMG_2333.jpg", caption: "Quick dinner with Tita sa Sugbo Mercado pinangga! I think we ordered the steak?" },
            { id: "it-2", url: "https://res.cloudinary.com/atpxjetd/image/upload/v1797580807/IMG_2337.jpg", caption: "Quick pose for the mirror in Uniqlo lovey!" },
            { id: "it-3", url: "https://res.cloudinary.com/atpxjetd/image/upload/v1797580808/IMG_2336.jpg", caption: "Hugging what's mine." },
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
