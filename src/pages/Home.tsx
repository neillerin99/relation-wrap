import { Timeline } from "@/components/timeline/Timeline";
import { HeroSection } from "../components/layouts/Hero";
import { coverPhoto, memories } from "../data/memories";
import { ClosingSection } from "@/components/layouts/ClosingSection";

export default function Home() {
    return (
        <>
            <HeroSection coverUrl={coverPhoto.url} coverAlt={coverPhoto.alt} />
            <Timeline memories={memories} />
            <ClosingSection />
        </>
    )
}