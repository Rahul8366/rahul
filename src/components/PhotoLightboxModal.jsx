import React, { useEffect, useRef, useState } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from 'lucide-react';

export default function PhotoLightboxModal({
  isOpen,
  onClose,
  photos = [],
  activeIndex = 0,
  onSelectIndex,
  language = 'kn',
  candidateName = 'Rahul Suresh Balabatti',
}) {
  const [isZoomed, setIsZoomed] = useState(false);
  const touchStartX = useRef(null);

  useEffect(() => {
    if (!isOpen) {
      setIsZoomed(false);
      return;
    }

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && photos.length > 1) {
        onSelectIndex((activeIndex - 1 + photos.length) % photos.length);
      }
      if (e.key === 'ArrowRight' && photos.length > 1) {
        onSelectIndex((activeIndex + 1) % photos.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, activeIndex, photos.length, onClose, onSelectIndex]);

  if (!isOpen || !photos.length) return null;

  const current = photos[activeIndex] || photos[0];

  const handlePrev = (e) => {
    e?.stopPropagation();
    setIsZoomed(false);
    onSelectIndex((activeIndex - 1 + photos.length) % photos.length);
  };

  const handleNext = (e) => {
    e?.stopPropagation();
    setIsZoomed(false);
    onSelectIndex((activeIndex + 1) % photos.length);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null || photos.length <= 1) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(diff) > 45) {
      if (diff > 0) handlePrev();
      else handleNext();
    }
    touchStartX.current = null;
  };

  const titleText =
    language === 'en'
      ? current.titleEn || `Photo ${activeIndex + 1}`
      : current.titleKn || `ಭಾವಚಿತ್ರ ${activeIndex + 1}`;

  return (
    <div
      onClick={onClose}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="fixed inset-0 z-50 bg-black/92 backdrop-blur-xl flex flex-col justify-between p-3 sm:p-6 animate-fadeIn select-none"
    >
      {/* Top Toolbar */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex items-center justify-between max-w-4xl w-full mx-auto text-[#f6e8b1]"
      >
        <div className="flex items-center gap-2.5">
          <span className="px-3 py-1 rounded-full text-xs font-bold font-mono bg-[#08172c] border border-[#d4af37]/50">
            {activeIndex + 1} / {photos.length}
          </span>
          <span className="text-xs sm:text-sm font-semibold truncate max-w-[180px] sm:max-w-xs">
            {titleText}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsZoomed((z) => !z)}
            className="p-2.5 rounded-full bg-[#08172c]/90 border border-[#d4af37]/50 text-[#f6e8b1] hover:bg-[#0d2444] transition-colors cursor-pointer"
            title={isZoomed ? 'Zoom Out' : 'Zoom In'}
          >
            {isZoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={onClose}
            className="p-2.5 rounded-full bg-[#08172c]/90 border border-[#d4af37]/50 text-[#f6e8b1] hover:bg-red-950/60 transition-colors cursor-pointer"
            title="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main HD Image Viewport */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex-1 flex items-center justify-center my-3 max-w-4xl w-full mx-auto overflow-hidden"
      >
        {photos.length > 1 && (
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous Photo"
            className="absolute left-1 sm:left-3 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#061426]/85 border border-[#d4af37]/60 text-[#f6e8b1] flex items-center justify-center hover:scale-110 transition-all shadow-xl cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}

        <div className="w-full h-full max-h-[72vh] flex items-center justify-center overflow-auto rounded-2xl">
          <img
            src={current.url}
            alt={candidateName}
            onClick={() => setIsZoomed((z) => !z)}
            style={{
              transform: `scale(${isZoomed ? 1.6 : 1})`,
            }}
            className="max-h-[70vh] w-auto max-w-full object-contain rounded-2xl border-2 border-[#d4af37]/60 shadow-2xl transition-transform duration-300 cursor-zoom-in"
          />
        </div>

        {photos.length > 1 && (
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next Photo"
            className="absolute right-1 sm:right-3 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#061426]/85 border border-[#d4af37]/60 text-[#f6e8b1] flex items-center justify-center hover:scale-110 transition-all shadow-xl cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Bottom Thumbnail Strip */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex flex-col items-center gap-2"
      >
        <div className="flex items-center justify-center gap-3 p-1.5 rounded-full bg-[#08172c]/90 border border-[#d4af37]/40 shadow-xl">
          {photos.map((p, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={p.id || idx}
                type="button"
                onClick={() => {
                  setIsZoomed(false);
                  onSelectIndex(idx);
                }}
                className={`w-12 h-12 rounded-full overflow-hidden transition-all cursor-pointer ${
                  active
                    ? 'ring-2 ring-[#d4af37] ring-offset-2 ring-offset-[#08172c] scale-110 border border-white'
                    : 'opacity-55 hover:opacity-100 border border-[#d4af37]/30'
                }`}
              >
                <img
                  src={p.url}
                  alt=""
                  style={{ objectPosition: `${p.positionX ?? 50}% ${p.positionY ?? 15}%` }}
                  className="w-full h-full object-cover"
                />
              </button>
            );
          })}
        </div>

        <p className="text-[11px] text-slate-400">
          {language === 'hi'
            ? 'स्वाइप करें या ज़ूम करने के लिए फ़ोटो पर टैप करें'
            : language === 'en'
            ? 'Swipe to switch • Tap photo to zoom'
            : 'ಫೋಟೋ ಬದಲಾಯಿಸಲು ಸ್ವೈಪ್ ಮಾಡಿ • ಜೂಮ್ ಮಾಡಲು ಒತ್ತಿ'}
        </p>
      </div>
    </div>
  );
}
