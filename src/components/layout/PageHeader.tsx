import React from 'react';
import { Menu, Bell, Search } from 'lucide-react';
import SearchBar from '../ui/SearchBar';
import IconButton from '../ui/IconButton';

interface PageHeaderProps {
    title: string;
    onMenuClick: () => void;
    searchValue: string;
    onSearchChange: (value: string) => void;
    searchPlaceholder?: string;
    showMobileSearch: boolean;
    onToggleMobileSearch: () => void;
    rightActions?: React.ReactNode;
    selectedIntake?: string;
    onIntakeToggle?: () => void;
}

const PageHeader: React.FC<PageHeaderProps> = ({
    title,
    onMenuClick,
    searchValue,
    onSearchChange,
    searchPlaceholder = 'Search...',
    showMobileSearch,
    onToggleMobileSearch,
    rightActions,
    selectedIntake,
    onIntakeToggle,
}) => {
    return (
        <div className="mb-6 flex-shrink-0">
            {/* First Row: Menu Button, Logo/Title, Search, and Actions */}
            <div className="flex justify-between items-center mb-4">
                <div className="flex items-center flex-1">
                    {/* Mobile menu button */}
                    <IconButton
                        icon={Menu}
                        onClick={onMenuClick}
                        className="lg:hidden mr-3 sm:mr-4"
                        aria-label="Open menu"
                    />

                    {/* Mobile Logo and KASCO text */}
                    <div className="flex items-center lg:hidden">
                        <img src="./kdu.png" alt="KDU Logo" className="h-6 sm:h-8 mr-2 sm:mr-3" />
                        <span className="font-bold text-lg sm:text-xl text-neutral-800">KASCO</span>
                    </div>

                    {/* Desktop Search - Full width on desktop, hidden on mobile */}
                    <div className="hidden lg:block w-[60%] mr-4">
                        <SearchBar
                            value={searchValue}
                            onChange={onSearchChange}
                            placeholder={searchPlaceholder}
                        />
                    </div>
                </div>

                {/* Right side icons */}
                <div className="flex items-center space-x-1 sm:space-x-2">
                    {/* Mobile search icon only */}
                    <IconButton
                        icon={Search}
                        onClick={onToggleMobileSearch}
                        variant="ghost"
                        className="lg:hidden"
                        aria-label="Search"
                    />

                    <IconButton
                        icon={Bell}
                        variant="ghost"
                        aria-label="Notifications"
                    />
                </div>
            </div>

            {/* Mobile Search Box - Shows when search icon is clicked */}
            {showMobileSearch && (
                <div className="lg:hidden mt-4 mb-4">
                    <SearchBar
                        value={searchValue}
                        onChange={onSearchChange}
                        placeholder={`Search ${title.toLowerCase()}...`}
                        autoFocus
                    />
                </div>
            )}

            {/* Second Row: Title and Action Buttons */}
            <div className="flex flex-row justify-between items-center gap-4 mt-4">
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-neutral-800 flex-1 min-w-0 flex items-end gap-3">
                    {title}
                    {selectedIntake && (
                        <span
                            className="border-1 border-primary/30 select-none cursor-pointer inline-block px-3 py-1 rounded-xl bg-primary/10 text-primary text-sm font-semibold align-middle hover:bg-primary/20 transition-colors"
                            onClick={onIntakeToggle}
                            tabIndex={0}
                            role="button"
                            aria-label="Toggle intake filter"
                        >
                            Intake {selectedIntake}
                        </span>
                    )}
                </h2>
                {rightActions && (
                    <div className="flex flex-row items-center space-x-2 lg:space-x-3 flex-shrink-0">
                        {rightActions}
                    </div>
                )}
            </div>
        </div>
    );
};

export default PageHeader;
