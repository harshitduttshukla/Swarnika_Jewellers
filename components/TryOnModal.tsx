'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Camera, X, Sparkles, SlidersHorizontal, AlertCircle } from 'lucide-react';
import type { Product } from '@/lib/types';

interface TryOnModalProps {
  open: boolean;
  onClose: () => void;
  product?: Product;
}

export function TryOnModal({ open, onClose, product }: TryOnModalProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [cameraState, setCameraState] = useState<'idle' | 'active' | 'denied'>('idle');
  const [overlayScale, setOverlayScale] = useState(1);
  const [overlayY, setOverlayY] = useState(55);

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
  };

  useEffect(() => {
    if (!open) {
      stopCamera();
      setCameraState('idle');
    }
  }, [open]);

  const startCamera = async () => {
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setCameraState('denied');
        return;
      }
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user' },
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setCameraState('active');
    } catch {
      setCameraState('denied');
    }
  };

  if (!open) return null;

  const previewImg = product?.images[0] || '/images/prod-temple-necklace.jpg';
  const pieceTitle = product?.name || 'Lakshmi Temple Necklace';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-ink/70 backdrop-blur-sm" onClick={onClose} />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="tryon-title"
        className="relative z-10 w-full max-w-2xl rounded-2xl bg-cream border border-gold shadow-2xl overflow-hidden"
      >
        <div className="px-6 py-4 bg-maroon text-cream flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-gold-light" />
            <div>
              <h2 id="tryon-title" className="font-serif text-2xl font-medium leading-none">
                Swarnika Virtual Try-On Studio
              </h2>
              <p className="text-[13px] text-gold-light mt-1">
                AR Preview Beta • Face &amp; Neck Auto-Tracking Coming Soon
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/10"
            aria-label="Close virtual try-on"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
          {/* Camera / Model Preview Canvas */}
          <div className="md:col-span-7 relative aspect-[3/4] rounded-xl overflow-hidden bg-maroon-dark border border-gold/40 flex items-center justify-center">
            {cameraState === 'active' ? (
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover scale-x-[-1]"
              />
            ) : (
              <Image
                src="/images/hero-bridal.jpg"
                alt="Virtual try-on preview silhouette"
                fill
                sizes="400px"
                className="object-cover object-top opacity-80"
              />
            )}

            <div
              style={{
                top: `${overlayY}%`,
                transform: `translate(-50%, -50%) scale(${overlayScale})`,
              }}
              className="absolute left-1/2 w-36 h-36 rounded-full overflow-hidden border-2 border-gold shadow-2xl pointer-events-none bg-cream/10 backdrop-blur-[1px]"
            >
              <Image
                src={previewImg}
                alt={`Try on overlay for ${pieceTitle}`}
                fill
                sizes="150px"
                className="object-cover opacity-90"
              />
            </div>

            {cameraState === 'idle' && (
              <div className="absolute inset-x-4 bottom-4 bg-ink/85 backdrop-blur-sm text-cream p-3.5 rounded-xl text-center space-y-2 border border-gold/40">
                <p className="text-[13px]">Enable your front camera to preview scale &amp; drape live.</p>
                <button
                  type="button"
                  onClick={startCamera}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gold hover:bg-[#9A7733] text-ink text-[13px] uppercase tracking-[0.12em] font-medium transition-colors"
                >
                  <Camera className="w-4 h-4" />
                  <span>Allow Camera Preview</span>
                </button>
              </div>
            )}

            {cameraState === 'denied' && (
              <div className="absolute inset-x-4 bottom-4 bg-ink/90 text-cream p-3 rounded-xl flex items-start gap-2 text-[13px] border border-gold/40">
                <AlertCircle className="w-4 h-4 text-gold-light shrink-0 mt-0.5" />
                <span>
                  Camera unavailable or permission declined. Showing interactive studio drape preview instead.
                </span>
              </div>
            )}
          </div>

          {/* Controls & Info */}
          <div className="md:col-span-5 space-y-4">
            <div>
              <span className="text-[13px] uppercase tracking-[0.12em] text-maroon font-medium">
                Selected Design
              </span>
              <h3 className="font-serif text-2xl font-medium text-ink mt-0.5">
                {pieceTitle}
              </h3>
              {product && (
                <p className="text-[13px] text-muted mt-0.5">
                  {product.purity} {product.metal} • {product.netWeight} g
                </p>
              )}
            </div>

            <div className="space-y-3 p-3.5 rounded-xl bg-sand border border-gold/40">
              <p className="text-[13px] font-medium text-ink flex items-center gap-1.5">
                <SlidersHorizontal className="w-4 h-4 text-maroon" />
                <span>Adjust Drape Position &amp; Scale</span>
              </p>
              <div>
                <label htmlFor="tryon-pos" className="text-[13px] text-muted block mb-1">
                  Vertical Position
                </label>
                <input
                  id="tryon-pos"
                  type="range"
                  min={20}
                  max={80}
                  value={overlayY}
                  onChange={(e) => setOverlayY(Number(e.target.value))}
                  className="w-full swarnika-range"
                />
              </div>
              <div>
                <label htmlFor="tryon-scale" className="text-[13px] text-muted block mb-1">
                  Zoom / Scale
                </label>
                <input
                  id="tryon-scale"
                  type="range"
                  min={0.6}
                  max={1.5}
                  step={0.05}
                  value={overlayScale}
                  onChange={(e) => setOverlayScale(Number(e.target.value))}
                  className="w-full swarnika-range"
                />
              </div>
            </div>

            <div className="text-[13px] text-ink bg-sand border border-gold/40 p-3 rounded-xl">
              <strong className="text-maroon">AR Integration Ready:</strong> Real-time 3D neck/ear
              landmark tracking (WebXR / MediaPipe) is coming soon. Want to feel the actual weight?
            </div>

            <Link
              href="/try-at-home"
              onClick={onClose}
              className="block w-full py-3 rounded-full bg-maroon hover:bg-maroon-dark text-cream text-center text-[13px] uppercase tracking-[0.12em] font-medium transition-colors"
            >
              Book Free Try at Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
