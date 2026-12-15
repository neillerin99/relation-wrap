import { HeroSection } from "../components/layouts/Hero";
import { coverPhoto } from "../data/memories";

export default function Home() {
    return (
        <>
            <HeroSection coverUrl={coverPhoto.url} coverAlt={coverPhoto.alt} />
        </>
    )
}