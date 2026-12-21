'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { 
  ZoomIn, 
  ZoomOut, 
  RotateCcw, 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Maximize2, 
  Move, 
  Eye
} from 'lucide-react';

export default function ProductImageMagnifier({ 
  images = [], 
  activeImage, 
  onSelectImage, 
  productName = 'Product', 
  purityBadge 
}) {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [panPosition, setPanPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  // In-place hover zoom state for the main card image
  const [isHovered, setIsHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  const gallery = images && images.length > 0 ? images : [activeImage];
  const currentImage = activeImage || gallery[0];

  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - left) / width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - top) / height) * 100));
    setMousePos({ x, y });
  };

  const openLightbox = (index) => {
    setLightboxIndex(index >= 0 ? index : gallery.indexOf(currentImage));
    setZoomLevel(1);
    setPanPosition({ x: 0, y: 0 });
    setIsLightboxOpen(true);
  };

  const closeLightbox = () => {
    setIsLightboxOpen(false);
    setZoomLevel(1);
    setPanPosition({ x: 0, y: 0 });
  };

  const handleZoomIn = () => {
    setZoomLevel((prev) => Math.min(prev + 0.5, 4));
  };

  const handleZoomOut = () => {
    setZoomLevel((prev) => {
      const next = Math.max(prev - 0.5, 1);
      if (next === 1) setPanPosition({ x: 0, y: 0 });
      return next;
    });
  };

  const handleResetZoom = () => {
    setZoomLevel(1);
    setPanPosition({ x: 0, y: 0 });
  };

  const handlePrevImage = useCallback(() => {
    setLightboxIndex((prev) => (prev > 0 ? prev - 1 : gallery.length - 1));
    setZoomLevel(1);
    setPanPosition({ x: 0, y: 0 });
  }, [gallery.length]);

  const handleNextImage = useCallback(() => {
    setLightboxIndex((prev) => (prev < gallery.length - 1 ? prev + 1 : 0));
    setZoomLevel(1);
    setPanPosition({ x: 0, y: 0 });
  }, [gallery.length]);

  // Pan / Drag handlers in Lightbox
  const handleMouseDown = (e) => {
    if (zoomLevel > 1) {
      setIsDragging(true);
      setDragStart({ x: e.clientX - panPosition.x, y: e.clientY - panPosition.y });
    }
  };

  const handleLightboxMouseMove = (e) => {
    if (isDragging && zoomLevel > 1) {
      setPanPosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Wheel zoom in lightbox
  const handleWheel = (e) => {
    e.preventDefault();
    if (e.deltaY < 0) {
      setZoomLevel((prev) => Math.min(prev + 0.25, 4));
    } else {
      setZoomLevel((prev) => {
        const next = Math.max(prev - 0.25, 1);
        if (next === 1) setPanPosition({ x: 0, y: 0 });
        return next;
      });
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isLightboxOpen) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') handlePrevImage();
      if (e.key === 'ArrowRight') handleNextImage();
      if (e.key === '+' || e.key === '=') handleZoomIn();
      if (e.key === '-') handleZoomOut();
      if (e.key === '0') handleResetZoom();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isLightboxOpen, handlePrevImage, handleNextImage]);

  return (
    <div className="w-full">
      {/* Main Interactive Product Image Container */}
      <div 
        className="relative w-full h-80 sm:h-96 rounded-2xl overflow-hidden shadow-inner bg-slate-900 group cursor-crosshair select-none border border-slate-200"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onMouseMove={handleMouseMove}
      >
        {/* Background Image with Dynamic CSS Zoom on Hover */}
        <div 
          className="relative w-full h-full transition-transform duration-150 ease-out"
          style={{
            transform: isHovered ? 'scale(2.2)' : 'scale(1)',
            transformOrigin: `${mousePos.x}% ${mousePos.y}%`
          }}
        >
          <Image 
            src={currentImage} 
            alt={productName} 
            fill 
            className="object-cover" 
            priority
          />
        </div>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />


        {/* Bottom Helper Bar */}
        <div className="absolute bottom-3 inset-x-3 flex items-center justify-between pointer-events-none z-10">
          <span className="bg-black/65 backdrop-blur-md text-white/90 text-[10px] font-bold px-2.5 py-1 rounded-md flex items-center gap-1.5 shadow-sm">
            <Eye className="w-3 h-3 text-emerald-400" />
            <span>Hover to magnify details</span>
          </span>

          {gallery.length > 1 && (
            <span className="bg-black/65 backdrop-blur-md text-white/90 text-[10px] font-bold px-2.5 py-1 rounded-md shadow-sm">
              {gallery.indexOf(currentImage) + 1} / {gallery.length} Photos
            </span>
          )}
        </div>
      </div>

      {/* Multi-photo Thumbnails Gallery */}
      {gallery.length > 1 && (
        <div className="mt-3.5">
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center justify-between">
            <span>Product Image Gallery ({gallery.length})</span>
            <span className="text-[10px] text-emerald-600 font-semibold normal-case">Click to switch</span>
          </p>
          <div className="flex items-center gap-2.5 overflow-x-auto pb-1.5 scrollbar-thin">
            {gallery.map((imgUrl, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => onSelectImage ? onSelectImage(imgUrl) : null}
                className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden shrink-0 border-2 transition-all duration-200 cursor-pointer ${
                  currentImage === imgUrl 
                    ? 'border-emerald-600 shadow-md ring-2 ring-emerald-400/40 scale-105' 
                    : 'border-slate-200 opacity-70 hover:opacity-100 hover:border-slate-300'
                }`}
              >
                <Image 
                  src={imgUrl} 
                  alt={`${productName} thumbnail ${idx + 1}`}
                  fill 
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* FULLSCREEN HIGH-RESOLUTION MAGNIFIER / LIGHTBOX MODAL */}
      {/* ========================================================================= */}
      {isLightboxOpen && (
        <div 
          className="fixed inset-0 z-[9999] bg-slate-950/95 backdrop-blur-xl flex flex-col select-none animate-fadeIn"
          onMouseUp={handleMouseUp}
        >
          {/* Lightbox Header Bar */}
          <div className="flex items-center justify-between px-4 sm:px-8 py-4 bg-slate-900/80 border-b border-slate-800 text-white z-50">
            <div className="flex items-center gap-3">
              <span className="bg-emerald-600 text-white text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md">
                High-Res Inspection
              </span>
              <h3 className="text-sm sm:text-base font-bold text-slate-100 truncate max-w-xs sm:max-w-md">
                {productName}
              </h3>
            </div>

            {/* Magnifier Controls */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              <div className="flex items-center bg-slate-800/90 rounded-xl p-1 border border-slate-700">
                <button
                  type="button"
                  onClick={handleZoomOut}
                  disabled={zoomLevel <= 1}
                  className="p-2 rounded-lg hover:bg-slate-700 text-slate-300 hover:text-white disabled:opacity-30 disabled:hover:bg-transparent transition-all cursor-pointer"
                  title="Zoom Out (-)"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <span className="text-xs font-mono font-bold px-2 text-emerald-400 min-w-[3.5rem] text-center">
                  {Math.round(zoomLevel * 100)}%
                </span>
                <button
                  type="button"
                  onClick={handleZoomIn}
                  disabled={zoomLevel >= 4}
                  className="p-2 rounded-lg hover:bg-slate-700 text-slate-300 hover:text-white disabled:opacity-30 disabled:hover:bg-transparent transition-all cursor-pointer"
                  title="Zoom In (+)"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleResetZoom}
                  className="p-2 rounded-lg hover:bg-slate-700 text-slate-300 hover:text-white transition-all ml-1 border-l border-slate-700/80 cursor-pointer"
                  title="Reset Zoom (0)"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>

              {/* Close Button */}
              <button
                type="button"
                onClick={closeLightbox}
                className="p-2.5 rounded-xl bg-slate-800 hover:bg-red-600/90 text-slate-300 hover:text-white border border-slate-700 transition-all cursor-pointer ml-2"
                title="Close (Esc)"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Lightbox Main Canvas / Viewport */}
          <div 
            className="relative flex-1 flex items-center justify-center overflow-hidden cursor-grab active:cursor-grabbing p-4 sm:p-8"
            onMouseDown={handleMouseDown}
            onMouseMove={handleLightboxMouseMove}
            onWheel={handleWheel}
          >
            {/* Previous Arrow Button */}
            {gallery.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrevImage();
                }}
                className="absolute left-4 sm:left-6 z-40 p-3 rounded-full bg-slate-900/80 hover:bg-emerald-600 text-white border border-slate-700 shadow-xl backdrop-blur transition-all hover:scale-110 cursor-pointer"
                title="Previous Image (Left Arrow)"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            )}

            {/* Next Arrow Button */}
            {gallery.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleNextImage();
                }}
                className="absolute right-4 sm:right-6 z-40 p-3 rounded-full bg-slate-900/80 hover:bg-emerald-600 text-white border border-slate-700 shadow-xl backdrop-blur transition-all hover:scale-110 cursor-pointer"
                title="Next Image (Right Arrow)"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            )}

            {/* Image Canvas with Dynamic Zoom & Pan */}
            <div 
              className="relative max-w-full max-h-full flex items-center justify-center transition-transform duration-75"
              style={{
                transform: `translate(${panPosition.x}px, ${panPosition.y}px) scale(${zoomLevel})`,
                cursor: zoomLevel > 1 ? (isDragging ? 'grabbing' : 'grab') : 'zoom-in'
              }}
              onClick={() => {
                if (zoomLevel === 1) handleZoomIn();
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                src={gallery[lightboxIndex]} 
                alt={`${productName} magnified inspection`}
                className="max-w-[85vw] max-h-[72vh] object-contain rounded-lg shadow-2xl pointer-events-none select-none"
                draggable={false}
              />
            </div>

            {/* Drag Hint Indicator when zoomed in */}
            {zoomLevel > 1 && (
              <div className="absolute bottom-24 left-1/2 -translate-x-1/2 bg-slate-900/90 text-emerald-400 text-xs font-semibold px-4 py-1.5 rounded-full border border-slate-700 shadow-lg backdrop-blur flex items-center gap-2 pointer-events-none z-30">
                <Move className="w-3.5 h-3.5" />
                <span>Drag to pan across details • Scroll wheel to zoom</span>
              </div>
            )}
          </div>

          {/* Lightbox Footer Bar: Thumbnails & Quick Switcher */}
          <div className="px-4 py-3 bg-slate-900/90 border-t border-slate-800 flex items-center justify-between gap-4 z-50">
            <div className="text-xs text-slate-400 font-medium">
              Photo <span className="text-white font-bold">{lightboxIndex + 1}</span> of <span className="text-white font-bold">{gallery.length}</span>
            </div>

            {/* Thumbnails row */}
            <div className="flex items-center gap-2 overflow-x-auto py-1 scrollbar-thin max-w-xl">
              {gallery.map((thumbUrl, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setLightboxIndex(idx);
                    setZoomLevel(1);
                    setPanPosition({ x: 0, y: 0 });
                  }}
                  className={`relative w-12 h-12 sm:w-14 sm:h-14 rounded-lg overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                    lightboxIndex === idx 
                      ? 'border-emerald-500 ring-2 ring-emerald-400/50 scale-105' 
                      : 'border-slate-700 opacity-60 hover:opacity-100 hover:border-slate-500'
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img 
                    src={thumbUrl} 
                    alt={`Thumbnail ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>

            <div className="hidden sm:flex items-center gap-3 text-[11px] text-slate-400">
              <span>Use <kbd className="bg-slate-800 text-slate-200 px-1.5 py-0.5 rounded border border-slate-700 font-mono">←</kbd> <kbd className="bg-slate-800 text-slate-200 px-1.5 py-0.5 rounded border border-slate-700 font-mono">→</kbd> keys</span>
              <span>•</span>
              <span><kbd className="bg-slate-800 text-slate-200 px-1.5 py-0.5 rounded border border-slate-700 font-mono">ESC</kbd> to close</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
