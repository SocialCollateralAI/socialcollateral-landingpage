import { useState } from 'react';
import showcaseImg from '../assets/showcase.png';
import { Reveal } from './Reveal';

const Solution = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const benefits = [
        {
            title: 'Visualisasi Koneksi',
            description: 'Lihat siapa terhubung dengan siapa dalam kelompok. Ukur kekuatan dan kualitas hubungan antar anggota secara visual.'
        },
        {
            title: 'Identifikasi Risiko',
            description: 'Deteksi anggota berisiko tinggi sebelum masalah muncul. Warna node menunjukkan status kesehatan finansial setiap anggota.'
        },
        {
            title: 'Temukan Tokoh Kunci',
            description: 'Identifikasi influencer positif yang menjaga kestabilan kelompok dan dapat menjadi mitra strategis untuk pertumbuhan.'
        },
        {
            title: 'Keputusan Berbasis Data',
            description: 'Buat keputusan kredit yang objektif dan terukur berdasarkan analisis jaringan, bukan asumsi atau intuisi semata.'
        },
    ];

    return (
        <section id="solution" className="py-24 bg-white overflow-hidden">
            <div className="max-w-6xl mx-auto px-6">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Left - Showcase Image with Decorative Circles */}
                    <div className="relative flex items-center justify-center min-h-[450px]">
                        <Reveal width="100%">
                            <div className="relative w-full h-full flex items-center justify-center">
                                {/* Top circle - Green */}
                                <div
                                    className="absolute w-44 h-44 md:w-56 md:h-56 rounded-full bg-green-500"
                                    style={{ top: '8%', left: '50%', transform: 'translateX(-50%)' }}
                                />

                                {/* Bottom left circle - Red (same size, closer) */}
                                <div
                                    className="absolute w-44 h-44 md:w-56 md:h-56 rounded-full bg-red-500"
                                    style={{ bottom: '10%', left: '10%' }}
                                />

                                {/* Bottom right circle - Yellow (same size, closer) */}
                                <div
                                    className="absolute w-44 h-44 md:w-56 md:h-56 rounded-full bg-yellow-400"
                                    style={{ bottom: '10%', right: '10%' }}
                                />

                                {/* Showcase Image - On top, no shadow */}
                                <div className="relative z-10">
                                    <img
                                        src={showcaseImg}
                                        alt="Jaringan Amanah Visualization"
                                        className="w-full max-w-md md:max-w-lg rounded-2xl"
                                    />
                                </div>
                            </div>
                        </Reveal>
                    </div>

                    {/* Right - Title & Accordion */}
                    <div className="flex flex-col justify-center">
                        <Reveal width="100%" delay={0.2}>
                            {/* Title Section */}
                            <div className="mb-12 md:text-left">
                                <div className="flex items-center gap-2 mb-4 md:justify-start">
                                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                                    </svg>
                                    <span className="text-gray-500 text-base font-medium">Our Solution</span>
                                </div>
                                <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 leading-snug">
                                    Memperkenalkan <span className="text-primary-600 block mt-2">Jaringan Amanah</span>
                                </h2>
                            </div>

                            {/* Accordion FAQ Style */}
                            <div className="space-y-0">
                                {benefits.map((item, index) => (
                                    <div key={index} className="border-b border-gray-200">
                                        <button
                                            onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                            className="w-full py-5 flex items-center justify-between text-left hover:text-primary-600 transition-colors"
                                        >
                                            <span className="text-lg font-semibold text-gray-900">
                                                {item.title}
                                            </span>
                                            <svg
                                                className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${openIndex === index ? 'rotate-180' : ''}`}
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
                                            </svg>
                                        </button>
                                        <div
                                            className={`overflow-hidden transition-all duration-300 ${openIndex === index ? 'max-h-40 pb-5' : 'max-h-0'
                                                }`}
                                        >
                                            <p className="text-gray-500 text-base leading-relaxed">
                                                {item.description}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Reveal>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Solution;
