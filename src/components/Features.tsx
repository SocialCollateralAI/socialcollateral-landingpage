import { Reveal } from './Reveal';

const Features = () => {
    const features = [
        {
            title: 'Macro Scope',
            description: 'Deteksi dini risiko kesehatan satu kelompok secara keseluruhan.',
        },
        {
            title: 'Micro Scope',
            description: 'Temukan siapa Influencer dan siapa Benalu dalam setiap kelompok.',
        },
        {
            title: 'Narrative Scope',
            description: 'AI menerjemahkan data kompleks menjadi narasi yang mudah dipahami.',
        },
    ];

    return (
        <section id="features" className="py-24 bg-white">
            <div className="max-w-6xl mx-auto px-6">

                {/* Header Section */}
                <Reveal width="100%">
                    <div className="grid md:grid-cols-2 gap-8 mb-16">
                        {/* Left - Title */}
                        <div>
                            <div className="flex items-center gap-2 mb-6">
                                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                                </svg>
                                <span className="text-gray-500 text-base font-medium">Tiga Lensa AI</span>
                            </div>
                            <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 leading-snug">
                                Analisis dari <span className="text-primary-600">Tiga</span> Perspektif
                            </h2>
                        </div>

                        {/* Right - Description */}
                        <div className="flex items-end">
                            <p className="text-gray-500 text-lg leading-relaxed md:text-right">
                                Memahami risiko kredit kelompok dari sudut pandang makro, mikro, dan naratif.
                            </p>
                        </div>
                    </div>
                </Reveal>

                {/* Features - Simple Grid with Dividers */}
                <div className="grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-200">
                    {features.map((feature, index) => (
                        <Reveal key={index} width="100%" delay={index * 0.2}>
                            <div
                                className="py-8 md:py-0 md:px-8 first:pt-0 first:md:pl-0 last:pb-0 last:md:pr-0"
                            >
                                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                                <p className="text-gray-500 text-base leading-relaxed">{feature.description}</p>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
