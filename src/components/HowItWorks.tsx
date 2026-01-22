import { useState } from 'react';
import step1 from '../assets/step1.png';
import step2 from '../assets/step2.png';
import step3 from '../assets/step3.png';
import step4 from '../assets/step4.png';
import { Reveal } from './Reveal';

const HowItWorks = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const steps = [
        {
            title: 'Pilih Wilayah',
            description: 'Mulai analisis dengan memilih Kota atau Kabupaten spesifik untuk memfilter area administratif yang relevan.',
            image: step1, // Green
            color: 'green'
        },
        {
            title: 'Pilih Desa',
            description: 'Perdalam analisis dengan memilih Desa target untuk mengakses data peminjam tingkat lokal secara spesifik.',
            image: step2, // Yellow
            color: 'yellow'
        },
        {
            title: 'Visualisasi Graph',
            description: 'Grafik jaringan interaktif akan muncul otomatis berdasarkan lokasi yang dipilih, memvisualisasikan struktur komunitas.',
            image: step3, // Red
            color: 'red'
        },
        {
            title: 'Analisis Detail',
            description: 'Klik pada node untuk membuka modal detail yang berisi 4 tab komprehensif untuk penilaian risiko mendalam.',
            image: step4, // Purple
            color: 'primary'
        }
    ];

    const nextStep = () => {
        setCurrentIndex((prev) => (prev + 1) % steps.length);
    };

    const prevStep = () => {
        setCurrentIndex((prev) => (prev - 1 + steps.length) % steps.length);
    };

    const getColorStyles = (color: string) => {
        switch (color) {
            case 'green': return { text: 'text-green-600', bg: 'bg-green-600', ring: 'ring-green-100', border: 'border-green-200' };
            case 'yellow': return { text: 'text-yellow-600', bg: 'bg-yellow-500', ring: 'ring-yellow-100', border: 'border-yellow-200' };
            case 'red': return { text: 'text-red-500', bg: 'bg-red-500', ring: 'ring-red-100', border: 'border-red-200' };
            case 'primary': return { text: 'text-primary-600', bg: 'bg-primary-600', ring: 'ring-primary-100', border: 'border-primary-200' };
            default: return { text: 'text-primary-600', bg: 'bg-primary-600', ring: 'ring-primary-100', border: 'border-primary-200' };
        }
    };

    const styles = getColorStyles(steps[currentIndex].color);

    return (
        <section id="how-it-works" className="py-24 bg-white overflow-hidden">
            <div className="max-w-6xl mx-auto px-6">
                <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6">
                    {/* Navigation - Left for Desktop */}
                    <div className="hidden md:flex items-center gap-4">
                        <button
                            onClick={prevStep}
                            className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 bg-white border-2 shadow-sm hover:shadow-md hover:-translate-y-0.5 ${styles.border} ${styles.text} hover:bg-gray-50`}
                            aria-label="Previous step"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                            </svg>
                        </button>
                        <button
                            onClick={nextStep}
                            className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 bg-white border-2 shadow-sm hover:shadow-md hover:-translate-y-0.5 ${styles.border} ${styles.text} hover:bg-gray-50`}
                            aria-label="Next step"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                            </svg>
                        </button>
                    </div>

                    <div className="text-right">
                        <Reveal width="100%">
                            <h2 className="text-4xl md:text-5xl font-semibold mb-4 text-gray-900 tracking-tight">
                                How It <span className="text-primary-600">Works</span>
                            </h2>
                        </Reveal>
                        {/* <p className="text-gray-500 text-lg max-w-xl ml-auto leading-relaxed">
                            Sederhanakan proses analisis kredit Anda dalam empat langkah mudah.
                        </p> */}
                    </div>
                </div>

                <div className="relative">
                    <Reveal width="100%" delay={0.2}>
                        {/* Minimalist Split Card */}
                        <div className={`group relative rounded-3xl md:rounded-[2.5rem] bg-white border-2 overflow-hidden flex flex-col md:flex-row transition-all duration-500 shadow-xl shadow-gray-100/50 ${styles.border}`}>

                            {/* Left Content */}
                            <div className="w-full md:w-[45%] p-8 md:p-14 flex flex-col justify-center relative z-10 order-2 md:order-1">
                                <div className="space-y-8">
                                    {/* Animated Step Indicator */}
                                    <div className="flex items-center gap-4">
                                        <div className={`h-px w-12 ${styles.bg}`}></div>
                                        <span className={`text-sm font-semibold tracking-wider uppercase ${styles.text}`}>
                                            Step 0{currentIndex + 1}
                                        </span>
                                    </div>

                                    <div className="space-y-4">
                                        <h3
                                            key={`title-${currentIndex}`}
                                            className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight animate-slide-up"
                                        >
                                            {steps[currentIndex].title}
                                        </h3>
                                        <p
                                            key={`desc-${currentIndex}`}
                                            className="text-gray-500 text-lg leading-relaxed animate-fade-in delay-75"
                                        >
                                            {steps[currentIndex].description}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Right Image - Edge to Edge */}
                            <div className="w-full md:w-[55%] relative h-[250px] md:h-auto min-h-[250px] md:min-h-[550px] overflow-hidden flex items-center justify-center bg-gray-100/50 order-1 md:order-2">
                                <img
                                    key={currentIndex}
                                    src={steps[currentIndex].image}
                                    alt={steps[currentIndex].title}
                                    className="w-full h-full object-contain p-6 transform transition-transform duration-500 hover:scale-105"
                                />
                            </div>
                        </div>

                        {/* Mobile Navigation (dots only) */}
                        <div className="flex md:hidden justify-center gap-3 mt-8">
                            {steps.map((_, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setCurrentIndex(idx)}
                                    className={`h-2 rounded-full transition-all duration-300 ${idx === currentIndex
                                        ? `w-8 ${styles.bg}`
                                        : 'w-2 bg-gray-200'
                                        }`}
                                />
                            ))}
                        </div>
                    </Reveal>
                </div>
            </div>

            <style>{`
                @keyframes fade-in {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes slide-up {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in { animation: fade-in 0.5s ease-out forwards; }
                .animate-slide-up { animation: slide-up 0.5s ease-out forwards; }
            `}</style>
        </section>
    );
};

export default HowItWorks;
