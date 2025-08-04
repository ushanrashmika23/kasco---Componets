import React from 'react';
import type { LucideIcon } from 'lucide-react';

interface SidebarItemProps {
    icon: LucideIcon;
    label: string;
    isActive: boolean;
    isMinimized: boolean;
    onClick: () => void;
}

const SidebarItem: React.FC<SidebarItemProps> = ({
    icon: Icon,
    label,
    isActive,
    isMinimized,
    onClick,
}) => {
    return (
        <li>
            <button
                className={`flex items-center w-full transition-all duration-500 ease-in-out ${isMinimized ? "px-2 py-3 justify-center" : "px-4 py-3"
                    } text-left rounded-lg cursor-pointer border border-transparent ${isActive
                        ? "bg-primary text-white shadow-sm"
                        : "hover:bg-primary/10 hover:border-primary/20 text-neutral-700 hover:text-primary"
                    }`}
                onClick={onClick}
                title={isMinimized ? label : ""}
            >
                <Icon className={`transition-all duration-500 ease-in-out ${isMinimized ? "" : "mr-3"}`} size={20} />
                <span 
                    className={`transition-all duration-500 ease-in-out ${
                        isMinimized 
                            ? "opacity-0 scale-95 w-0 overflow-hidden" 
                            : "opacity-100 scale-100 w-auto"
                    }`}
                >
                    {label}
                </span>
            </button>
        </li>
    );
};

export default SidebarItem;
