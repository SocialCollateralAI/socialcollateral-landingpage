const Hero = () => {
    return (
        <section id="home" className="relative min-h-screen flex items-end overflow-hidden bg-gray-50">
            {/* Background Image Placeholder */}
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: 'url(/hero-background.jpg)',
                }}
            />

            {/* Content - Bottom Left */}
            <div className="relative z-10 w-full pb-20 pt-32 px-6 md:px-12 lg:px-20">
                <div className="max-w-3xl">
                    {/* Headline - Smaller size */}
                    <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-gray-900 mb-6 leading-snug tracking-tight">
                        <span className="text-primary-600">We Make The Invisible,</span> Visible.
                    </h1>

                    {/* Sub-headline - Smaller size */}
                    <p className="text-base md:text-lg text-gray-500 mb-10 leading-relaxed max-w-xl">
                        Mengubah Modal Sosial Menjadi Skor Kredit. Visualisasi risiko pembiayaan kelompok dengan analisis jaringan sosial berbasis AI.
                    </p>

                    {/* CTA Button */}
                    <a
                        href="https://app.social-collateral.id"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block px-6 py-3 bg-primary-600 text-white rounded-full text-sm font-medium hover:bg-primary-500 transition-all duration-300"
                    >
                        Launch App
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Hero;
