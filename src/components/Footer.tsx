import React from 'react';

interface FooterProps {
    onDeveloperClick: () => void;
}

const Footer: React.FC<FooterProps> = ({ onDeveloperClick }) => {
    return (
        <footer className="bg-neutral-50 border-t border-neutral-200 px-2 sm:px-4 py-4 sm:py-5 flex flex-col lg:flex-row flex-shrink-0 lg:justify-end lg:items-center justify-center items-center">
            <div className="text-xs text-neutral-600 font-medium text-center lg:text-right mt-2 lg:mt-0">
                <button
                    onClick={onDeveloperClick}
                    className="text-primary hover:underline hover:text-primary-dark transition-colors cursor-pointer"
                >
                    Designed by Faculty&nbsp;
                </button>
                Of Computing | 2025 &copy;
            </div>
        </footer>
    );
};

export default Footer;
