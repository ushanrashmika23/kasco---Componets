import React from 'react';
import { X } from 'lucide-react';

interface BottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
  showCloseButton?: boolean;
}

const BottomSheet: React.FC<BottomSheetProps> = ({
  isOpen,
  onClose,
  children,
  title,
  showCloseButton = true,
}) => {
  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/50 z-50"
        onClick={onClose}
      />

      {/* Bottom Sheet */}
      <div className="fixed inset-x-0 bottom-0 z-50 transform translate-y-0 transition-transform duration-300 ease-in-out animate-in slide-in-from-bottom">
        <div className="bg-white rounded-t-3xl shadow-2xl border-t border-neutral-200 max-h-[80vh] overflow-hidden">
          {/* Handle bar */}
          <div className="flex justify-center pt-3 pb-2">
            <div className="w-12 h-1 bg-neutral-300 rounded-full"></div>
          </div>

          {/* Header with optional title and close button */}
          {(title || showCloseButton) && (
            <div className="flex items-center justify-between px-6 pb-4">
              {title && (
                <h3 className="text-lg font-semibold text-neutral-800">{title}</h3>
              )}
              {showCloseButton && (
                <button
                  className="p-2 rounded-full hover:bg-neutral-100 transition-colors"
                  onClick={onClose}
                  aria-label="Close"
                >
                  <X size={20} className="text-neutral-600" />
                </button>
              )}
            </div>
          )}

          {/* Content */}
          <div className="max-h-[70vh] overflow-y-auto">
            {children}
          </div>

          {/* Safe area for mobile */}
          <div className="h-8"></div>
        </div>
      </div>
    </>
  );
};

export default BottomSheet;
