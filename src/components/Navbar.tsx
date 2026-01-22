import { useState, useEffect } from 'react';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const menuItems = [
        { label: 'Home', href: '#home' },
        { label: 'The Problem', href: '#problem' },
        { label: 'Our Solution', href: '#solution' },
        { label: 'Features', href: '#features' },
        { label: 'How It Works', href: '#how-it-works' },
    ];

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass-dark py-3' : 'py-5 bg-transparent'
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
                {/* Logo */}
                <a href="#home" className="flex items-center gap-2">
                    <span className="text-lg font-semibold text-gray-900">
                        Social<span className="text-primary-600">Collateral</span>
                    </span>
                </a>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    {menuItems.map((item) => (
                        <a
                            key={item.label}
                            href={item.href}
                            className="text-gray-500 hover:text-gray-900 transition-colors text-base font-medium"
                        >
                            {item.label}
                        </a>
                    ))}
                </div>

                {/* CTA Button */}
                <div className="hidden md:flex items-center gap-4">
                    <a
                        href="https://app.social-collateral.id"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-6 py-2.5 bg-primary-600 text-white rounded-full text-base font-medium hover:bg-primary-500 transition-all duration-300"
                    >
                        Launch App
                    </a>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-gray-900 p-2"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        {isMobileMenuOpen ? (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        ) : (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        )}
                    </svg>
                </button>
            </div>

            {/* Mobile Menu */}
            <div
                className={`md:hidden glass-dark mt-2 mx-4 rounded-2xl overflow-hidden transition-all duration-300 ${isMobileMenuOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'
                    }`}
            >
                <div className="p-4 space-y-3">
                    {menuItems.map((item) => (
                        <a
                            key={item.label}
                            href={item.href}
                            className="block text-gray-500 hover:text-gray-900 transition-colors py-2 px-4 rounded-lg hover:bg-gray-100 text-base"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            {item.label}
                        </a>
                    ))}
                    <a
                        href="https://app.social-collateral.id"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block text-center px-6 py-3 bg-primary-600 text-white rounded-full text-base font-medium mt-4"
                    >
                        Launch App
                    </a>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
