import { motion } from "framer-motion";
import { Heart } from "lucide-react";

export function ClosingSection() {
    return (
        <section className="bg-blush/50 px-5 py-28 sm:px-8">
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="mx-auto max-w-2xl text-center"
            >
                <Heart className="mx-auto size-6 fill-rose text-rose" aria-hidden="true" />
                <h2 className="mt-6 text-4xl leading-tight text-charcoal sm:text-5xl">And this is only the beginning.</h2>
                <p className="mt-6 font-serif text-xl italic leading-relaxed text-brown-deep">
                    The pages ahead are still blank, waiting for new adventures, quiet mornings, and all the little
                    moments we haven't lived yet. Our story is still being written.
                </p>
            </motion.div>
        </section>
    );
}
