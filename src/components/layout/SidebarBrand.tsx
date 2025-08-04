import React from 'react';

interface SidebarBrandProps {
    isMinimized: boolean;
}

const SidebarBrand: React.FC<SidebarBrandProps> = ({ isMinimized }) => {
    return (
        <div
            className={`flex items-center transition-all duration-500 ease-in-out ${isMinimized ? "px-2 justify-center" : "px-6"
                } mb-10`}
        >
            <img
                src="./kdu.png"
                alt="Kasco Logo"
                className={`transition-all duration-500 ease-in-out ${isMinimized ? "h-8" : "h-10 mr-4"
                    }`}
            />
            <span
                className={`font-bold text-3xl text-neutral-800 transition-all duration-500 ease-in-out ${isMinimized
                    ? "opacity-0 scale-95 w-0 overflow-hidden"
                    : "opacity-100 scale-100 w-auto"
                    }`}
            >
                Kasco
            </span>
        </div>
    );
};

export default SidebarBrand;
