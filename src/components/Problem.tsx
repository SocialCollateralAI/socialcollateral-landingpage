const Problem = () => {
    const problems = [
        {
            title: 'Bias dalam Keputusan',
            subtitle: 'Evaluasi subjektif seringkali mengaburkan penilaian risiko yang sebenarnya, menyebabkan keputusan yang tidak konsisten.',
            icon: '👁️',
            color: 'red', // Danger/Bias
        },
        {
            title: 'Data Tersembunyi',
            subtitle: 'Banyak perilaku peminjam yang tidak tercatat dalam sistem tradisional, menciptakan celah informasi yang berbahaya.',
            icon: '📊',
            color: 'yellow', // Warning/Hidden
        },
        {
            title: 'Koneksi Tak Terlihat',
            description: 'Hubungan antar anggota kelompok yang saling mempengaruhi sering terlewatkan, padahal kunci dari tanggung renteng.',
            subtitle: 'Hubungan kompleks antar anggota sering luput dari analisis manual.',
            icon: '🔗',
            color: 'green', // Opportunity/Network
        },
    ];

    const getColorStyles = (color: string) => {
        switch (color) {
            case 'red': return 'bg-red-500 text-white';
            case 'yellow': return 'bg-yellow-400 text-gray-900'; // Yellow usually needs dark text for contrast
            case 'green': return 'bg-green-500 text-white';
            default: return 'bg-gray-100 text-gray-900';
        }
    };

    return (
        <section id="problem" className="py-24 bg-white">
            <div className="max-w-6xl mx-auto px-6">
                {/* Header Section */}
                <div className="grid md:grid-cols-2 gap-8 mb-20">
                    {/* Left - Title */}
                    <div>
                        <div className="flex items-center gap-2 mb-6">
                            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                            </svg>
                            <span className="text-gray-500 text-base font-medium">The Blind Spot</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 leading-snug">
                            Mengapa Model Tradisional <span className="text-primary-600">Gagal?</span>
                        </h2>
                    </div>

                    {/* Right - Description */}
                    <div className="flex items-end">
                        <p className="text-gray-500 text-lg leading-relaxed md:text-right">
                            Pendekatan tanggung renteng tradisional tidak melihat gambaran utuh.
                            Bias manusia dan data perilaku yang tersembunyi menjadi titik buta yang kritis.
                        </p>
                    </div>
                </div>

                {/* Cards Grid - Note Style */}
                <div className="grid md:grid-cols-3 gap-8 md:gap-8 mt-4">
                    {problems.map((problem, index) => (
                        <div key={index} className="group relative">
                            {/* Sticky Card Layout */}
                            <div
                                className={`rounded-xl p-8 min-h-[280px] relative transition-transform duration-300 hover:-translate-y-2 shadow-sm ${getColorStyles(problem.color)}`}
                            >
                                {/* Paperclip Icon */}
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10 w-6 h-12 text-gray-700 opacity-60">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"></path>
                                    </svg>
                                </div>

                                {/* Content */}
                                <div className="mt-4 flex flex-col h-full justify-between relative z-10">
                                    <div>
                                        <h3 className={`text-xl font-semibold mb-3 tracking-tight ${problem.color === 'yellow' ? 'text-gray-900' : 'text-white'}`}>
                                            {problem.title}
                                        </h3>
                                        <p className={`text-base font-normal leading-relaxed ${problem.color === 'yellow' ? 'text-gray-800' : 'text-white/95'}`}>
                                            {problem.subtitle}
                                        </p>
                                    </div>

                                    {/* Footer / Hashtag-like element */}
                                    <div className={`mt-8 text-sm font-medium opacity-75 ${problem.color === 'yellow' ? 'text-gray-700' : 'text-white'}`}>
                                        @{index === 0 ? 'RISK_BIAS' : index === 1 ? 'HIDDEN_DATA' : 'MISSED_LINKS'}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Problem;
