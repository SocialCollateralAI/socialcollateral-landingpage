const Footer = () => {
    return (
        <footer className="py-10 border-t border-gray-100 bg-primary-600">
            <div className="max-w-6xl mx-auto px-6">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    {/* Logo */}
                    <span className="text-base font-medium text-white">
                        Social<span className="text-white font-bold">Collateral</span>
                    </span>

                    {/* Copyright */}
                    <p className="text-white/80 text-base">
                        © 2026 SocialCollateral AI. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
