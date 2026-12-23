import React, { useState, useRef, useEffect, useMemo } from 'react';
import {
  X,
  Upload,
  Camera,
  CameraOff,
  ShieldCheck,
  Sparkles,
  RotateCcw,
  Info,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

/**
 * Stylized vector jewellery overlays for the honest Try-On prototype.
 * Clearly disclosed as manual positioning preview — NOT automated face tracking.
 */
function JewelleryOverlaySVG({ type, style }) {
  const isDiamond = style === 'diamond';

  if (type === 'earring') {
    return (
      <svg viewBox="0 0 260 120" className="tryon-earring-svg" aria-hidden="true">
        {[46, 214].map((cx) =>
          isDiamond ? (
            <g key={cx}>
              <circle cx={cx} cy="24" r="7" fill="#F7F8FC" stroke="#DCE7FF" strokeWidth="1.5" />
              <path
                d={`M${cx} 33 L${cx + 9} 56 L${cx} 74 L${cx - 9} 56 Z`}
                fill="rgba(220,231,255,0.82)"
                stroke="#FFFFFF"
                strokeWidth="1.2"
              />
              <circle cx={cx} cy="82" r="4.5" fill="#F7F8FC" />
            </g>
          ) : style === 'chandbali' ? (
            <g key={cx}>
              <circle cx={cx} cy="22" r="7" fill="#C6A15B" stroke="#490F20" strokeWidth="1" />
              <path
                d={`M${cx - 18} 48 A20 20 0 1 0 ${cx + 18} 48 A14 14 0 1 1 ${cx - 18} 48 Z`}
                fill="#C6A15B"
                stroke="#2B0915"
                strokeWidth="1"
              />
              <circle cx={cx} cy="72" r="3" fill="#FAF5EB" />
              <circle cx={cx - 10} cy="69" r="2.5" fill="#FAF5EB" />
              <circle cx={cx + 10} cy="69" r="2.5" fill="#FAF5EB" />
            </g>
          ) : (
            <g key={cx}>
              <circle cx={cx} cy="20" r="8" fill="#C6A15B" stroke="#7A1C35" strokeWidth="1.5" />
              <path
                d={`M${cx - 18} 60 Q${cx - 18} 32 ${cx} 32 Q${cx + 18} 32 ${cx + 18} 60 Z`}
                fill="#C6A15B"
                stroke="#38221D"
                strokeWidth="1"
              />
              {[-12, -6, 0, 6, 12].map((dx) => (
                <circle key={dx} cx={cx + dx} cy="65" r="2.4" fill="#FAF5EB" />
              ))}
            </g>
          )
        )}
      </svg>
    );
  }

  // Necklace Overlay
  if (isDiamond) {
    return (
      <svg viewBox="0 0 320 140" className="tryon-necklace-svg" aria-hidden="true">
        <path
          d="M40 20 Q160 120 280 20"
          fill="none"
          stroke="#DCE7FF"
          strokeWidth="6"
          strokeLinecap="round"
        />
        {[70, 95, 120, 145, 160, 175, 200, 225, 250].map((x, idx) => {
          const dist = Math.abs(idx - 4);
          const y = 92 - dist * dist * 2.8;
          return (
            <polygon
              key={x}
              points={`${x},${y - 8} ${x + 6},${y + 3} ${x},${y + 15} ${x - 6},${y + 3}`}
              fill="#F7F8FC"
              stroke="#94B0EA"
              strokeWidth="1"
            />
          );
        })}
      </svg>
    );
  }

  // Temple / Haram / Kasula Gold Overlay
  return (
    <svg viewBox="0 0 320 175" className="tryon-necklace-svg" aria-hidden="true">
      <path
        d="M46 18 Q160 155 274 18"
        fill="none"
        stroke="#C6A15B"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path
        d="M54 24 Q160 146 266 24"
        fill="none"
        stroke="#2B0915"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />
      {[78, 102, 126, 160, 194, 218, 242].map((x, idx) => {
        const isCenter = idx === 3;
        const dist = Math.abs(idx - 3);
        const y = 112 - dist * dist * 5.2;
        return (
          <g key={x}>
            <circle
              cx={x}
              cy={isCenter ? y + 10 : y}
              r={isCenter ? 19 : 9.5}
              fill="#C6A15B"
              stroke="#38221D"
              strokeWidth="1.2"
            />
            <circle
              cx={x}
              cy={isCenter ? y + 10 : y}
              r={isCenter ? 7 : 3}
              fill="#6E142F"
            />
          </g>
        );
      })}
      {[-12, -4, 4, 12].map((dx) => (
        <circle key={dx} cx={160 + dx} cy="146" r="3" fill="#FAF5EB" />
      ))}
    </svg>
  );
}

export default function VirtualTryOnModal() {
  const { isTryOnOpen, setIsTryOnOpen, products, tryOnPresetId } = useStore();

  const tryOnProducts = useMemo(
    () => products.filter((p) => p.tryOnType === 'necklace' || p.tryOnType === 'earring'),
    [products]
  );

  const [photoUrl, setPhotoUrl] = useState(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState('');
  const [selectedNecklaceId, setSelectedNecklaceId] = useState('niv-gld-001');
  const [selectedEarringId, setSelectedEarringId] = useState('niv-gld-006');
  const [showNecklace, setShowNecklace] = useState(true);
  const [showEarring, setShowEarring] = useState(true);
  const [scale, setScale] = useState(1);
  const [offsetY, setOffsetY] = useState(0);

  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const fileInputRef = useRef(null);

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  };

  useEffect(() => {
    if (!isTryOnOpen) {
      stopCamera();
      return;
    }
    if (tryOnPresetId) {
      const preset = products.find((p) => p.id === tryOnPresetId);
      if (preset?.tryOnType === 'necklace') {
        setSelectedNecklaceId(preset.id);
        setShowNecklace(true);
      } else if (preset?.tryOnType === 'earring') {
        setSelectedEarringId(preset.id);
        setShowEarring(true);
      }
    }
  }, [isTryOnOpen, tryOnPresetId, products]);

  useEffect(() => () => stopCamera(), []);

  if (!isTryOnOpen) return null;

  const necklaces = tryOnProducts.filter((p) => p.tryOnType === 'necklace');
  const earrings = tryOnProducts.filter((p) => p.tryOnType === 'earring');
  const activeNecklace = necklaces.find((p) => p.id === selectedNecklaceId) || necklaces[0];
  const activeEarring = earrings.find((p) => p.id === selectedEarringId) || earrings[0];

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    stopCamera();
    setCameraError('');
    const reader = new FileReader();
    reader.onload = () => setPhotoUrl(reader.result);
    reader.readAsDataURL(file);
  };

  const handleStartCamera = async () => {
    setCameraError('');
    setPhotoUrl(null);
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setCameraError('Camera access is not supported in this browser. Please upload a photo instead.');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
      streamRef.current = stream;
      setCameraActive(true);
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      }, 60);
    } catch {
      setCameraError('Camera permission was declined or unavailable. You can upload a photo locally instead.');
    }
  };

  const handleReset = () => {
    stopCamera();
    setPhotoUrl(null);
    setCameraError('');
    setScale(1);
    setOffsetY(0);
  };

  return (
    <div className="modal-backdrop" onClick={() => setIsTryOnOpen(false)}>
      <div
        className="tryon-modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Virtual Try-On Prototype"
      >
        <button
          className="modal-close-btn"
          onClick={() => setIsTryOnOpen(false)}
          aria-label="Close virtual try-on"
        >
          <X size={21} />
        </button>

        <div className="tryon-grid">
          {/* Preview Canvas Column */}
          <div className="tryon-stage-wrap">
            <div className="tryon-stage">
              {cameraActive ? (
                <video ref={videoRef} autoPlay playsInline muted className="tryon-media" />
              ) : photoUrl ? (
                <img src={photoUrl} alt="Uploaded portrait preview" className="tryon-media" />
              ) : (
                <div className="tryon-placeholder-silhouette">
                  <div className="silhouette-outline" aria-hidden="true">
                    <svg viewBox="0 0 220 260" width="210" height="250" fill="none">
                      <ellipse cx="110" cy="82" rx="46" ry="56" stroke="rgba(198,161,91,0.4)" strokeWidth="1.2" />
                      <path
                        d="M78 130 C78 160, 72 172, 22 200 L22 256 L198 256 L198 200 C148 172, 142 160, 142 130"
                        stroke="rgba(198,161,91,0.35)"
                        strokeWidth="1.2"
                      />
                    </svg>
                  </div>
                  <p>Upload a portrait or enable camera permission to preview stylized overlays</p>
                </div>
              )}

              {/* Stylized Manual Positioning Overlays */}
              <div
                className="tryon-overlay-layer"
                style={{
                  transform: `translate(-50%, ${offsetY}px) scale(${scale})`,
                }}
              >
                {showEarring && activeEarring && (
                  <JewelleryOverlaySVG type="earring" style={activeEarring.tryOnStyle} />
                )}
                {showNecklace && activeNecklace && (
                  <JewelleryOverlaySVG type="necklace" style={activeNecklace.tryOnStyle} />
                )}
              </div>

              <span className="tryon-badge-float">PROTOTYPE OVERLAY · NO FACE TRACKING</span>
            </div>

            {cameraError && <p className="tryon-error">{cameraError}</p>}

            <div className="tryon-source-controls">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="sr-only"
              />
              <button
                className="btn btn-gold btn-sm"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload size={14} />
                Upload Photo
              </button>
              {cameraActive ? (
                <button className="btn btn-outline-gold btn-sm" onClick={stopCamera}>
                  <CameraOff size={14} />
                  Stop Camera
                </button>
              ) : (
                <button className="btn btn-outline-gold btn-sm" onClick={handleStartCamera}>
                  <Camera size={14} />
                  Use Camera
                </button>
              )}
              <button className="btn btn-outline-gold btn-sm" onClick={handleReset}>
                <RotateCcw size={14} />
                Reset
              </button>
            </div>
          </div>

          {/* Selection & Privacy Column */}
          <div className="tryon-controls">
            <div className="eyebrow eyebrow-left">Interactive Prototype</div>
            <h2>Virtual Try-On Studio</h2>
            <p className="tryon-lead">
              Preview stylized necklace and earring silhouettes over your photo or camera feed with
              manual alignment sliders.
            </p>

            {/* Privacy Notice */}
            <div className="tryon-privacy-box">
              <ShieldCheck size={16} />
              <div>
                <strong>Privacy First — Stays on Your Device</strong>
                <p>
                  Uploaded photos and camera video are processed strictly inside your browser.
                  Nothing is uploaded, stored, or sent to any server or AWS bucket.
                </p>
              </div>
            </div>

            {/* Necklace Selector */}
            <div className="tryon-selector">
              <div className="selector-head">
                <label className="checkbox-inline">
                  <input
                    type="checkbox"
                    checked={showNecklace}
                    onChange={(e) => setShowNecklace(e.target.checked)}
                  />
                  <span>Necklace Overlay</span>
                </label>
              </div>
              <div className="selector-pills">
                {necklaces.map((n) => (
                  <button
                    key={n.id}
                    className={`tryon-pill ${selectedNecklaceId === n.id ? 'active' : ''}`}
                    onClick={() => {
                      setSelectedNecklaceId(n.id);
                      setShowNecklace(true);
                    }}
                  >
                    <Sparkles size={11} />
                    {n.name.split(' ').slice(0, 2).join(' ')}
                  </button>
                ))}
              </div>
            </div>

            {/* Earring Selector */}
            <div className="tryon-selector">
              <div className="selector-head">
                <label className="checkbox-inline">
                  <input
                    type="checkbox"
                    checked={showEarring}
                    onChange={(e) => setShowEarring(e.target.checked)}
                  />
                  <span>Earring Overlay</span>
                </label>
              </div>
              <div className="selector-pills">
                {earrings.map((e) => (
                  <button
                    key={e.id}
                    className={`tryon-pill ${selectedEarringId === e.id ? 'active' : ''}`}
                    onClick={() => {
                      setSelectedEarringId(e.id);
                      setShowEarring(true);
                    }}
                  >
                    <Sparkles size={11} />
                    {e.name.split(' ').slice(0, 2).join(' ')}
                  </button>
                ))}
              </div>
            </div>

            {/* Manual Alignment Sliders */}
            <div className="tryon-sliders">
              <label>
                <span>Size Adjustment ({Math.round(scale * 100)}%)</span>
                <input
                  type="range"
                  min="0.6"
                  max="1.45"
                  step="0.05"
                  value={scale}
                  onChange={(e) => setScale(parseFloat(e.target.value))}
                />
              </label>
              <label>
                <span>Vertical Position ({offsetY}px)</span>
                <input
                  type="range"
                  min="-60"
                  max="70"
                  step="2"
                  value={offsetY}
                  onChange={(e) => setOffsetY(parseInt(e.target.value, 10))}
                />
              </label>
            </div>

            {/* Honest Scope Note */}
            <div className="tryon-scope-note">
              <Info size={14} />
              <span>
                <strong>Prototype Limitation:</strong> Automated ML face/neck landmark tracking,
                realistic depth occlusion, and metallic lighting calibration are planned future
                enhancements — not implemented in this version.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
