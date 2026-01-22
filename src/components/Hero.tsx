import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <section id="home" className="relative min-h-screen flex items-end overflow-hidden bg-gray-50">
            {/* Background Image Placeholder */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.5 }}
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: 'url(/hero-background.jpg)',
                }}
            />

            {/* Content - Bottom Left */}
            <div className="relative z-10 w-full pb-20 pt-32 px-6 md:px-12 lg:px-20">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="max-w-3xl"
                >
                    {/* Headline - Smaller size */}
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="text-3xl md:text-4xl lg:text-5xl font-semibold text-gray-900 mb-6 leading-snug tracking-tight"
                    >
                        <span className="text-primary-600">We Make The Invisible,</span> Visible.
                    </motion.h1>

                    {/* Sub-headline - Smaller size */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                        className="text-base md:text-lg text-gray-500 mb-10 leading-relaxed max-w-xl"
                    >
                        Mengubah Modal Sosial Menjadi Skor Kredit. Visualisasi risiko pembiayaan kelompok dengan analisis jaringan sosial berbasis AI.
                    </motion.p>

                    {/* CTA Button */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.8 }}
                    >
                        <a
                            href="https://app.social-collateral.id"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block px-6 py-3 bg-primary-600 text-white rounded-full text-sm font-medium hover:bg-primary-500 transition-all duration-300 transform hover:scale-105"
                        >
                            Launch App
                        </a>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
