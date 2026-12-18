import React, { useState } from 'react';
import { Medium, VisualAsset } from '../types';
import { Maximize2, Minimize2, RotateCcw, Image as ImageIcon } from 'lucide-react';

interface InteractiveDiagramProps {
  visual: VisualAsset;
  medium: Medium;
}

export const InteractiveDiagramPanel: React.FC<InteractiveDiagramProps> = ({ visual, medium }) => {
  if (visual.kind === 'interactive_trig') {
    return <TrigLab medium={medium} title={visual.title[medium]} caption={visual.caption[medium]} />;
  }
  if (visual.kind === 'interactive_ohms') {
    return <OhmsLawLab medium={medium} title={visual.title[medium]} caption={visual.caption[medium]} />;
  }
  if (visual.kind === 'interactive_optics') {
    return <ConcaveMirrorLab medium={medium} title={visual.title[medium]} caption={visual.caption[medium]} />;
  }
  return <EducationalImageCard visual={visual} medium={medium} />;
};

const EducationalImageCard: React.FC<{ visual: VisualAsset; medium: Medium }> = ({ visual, medium }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  return (
    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
      <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-slate-100">
        <div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900">{visual.title[medium]}</h3>
          <p className="text-xs sm:text-sm text-slate-600 mt-0.5">{visual.caption[medium]}</p>
        </div>
        {visual.imageUrl && !imgFailed && (
          <button
            type="button"
            onClick={() => setZoomed((z) => !z)}
            className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 transition-tactile shrink-0"
            aria-label={zoomed ? 'Exit zoom' : 'Zoom diagram'}
          >
            {zoomed ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        )}
      </div>

      <div className={`bg-white flex items-center justify-center p-4 ${zoomed ? 'min-h-[420px]' : ''}`}>
        {visual.imageUrl && !imgFailed ? (
          <img
            src={visual.imageUrl}
            alt={visual.title[medium]}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className={`w-full rounded-xl object-contain transition-transform duration-200 ${
              zoomed ? 'max-h-[560px]' : 'max-h-[360px]'
            }`}
          />
        ) : (
          <div className="w-full h-56 rounded-xl bg-gradient-to-br from-blue-50 via-emerald-50 to-orange-50 border border-slate-200 flex flex-col items-center justify-center gap-2 p-6 text-center">
            <ImageIcon className="w-8 h-8 text-blue-600" />
            <p className="text-sm font-semibold text-slate-800">{visual.title[medium]}</p>
            <p className="text-xs text-slate-500 max-w-md">{visual.caption[medium]}</p>
          </div>
        )}
      </div>

      {visual.callouts && visual.callouts.length > 0 && (
        <div className="px-5 py-4 bg-slate-50 border-t border-slate-100">
          <p className="text-xs font-semibold text-slate-500 mb-2">
            {medium === 'hi' ? 'चित्र के मुख्य बिंदु' : 'Key Labelled Takeaways'}
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {visual.callouts.map((c, idx) => (
              <li key={idx} className="text-xs sm:text-sm text-slate-700 leading-relaxed flex items-start gap-2">
                <span className="font-math font-semibold text-blue-600 tabular-nums">{idx + 1}.</span>
                <span>{c[medium]}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

// 1. Interactive Right-Triangle Trigonometry Explorer
const TrigLab: React.FC<{ medium: Medium; title: string; caption: string }> = ({ medium, title, caption }) => {
  const [angleDeg, setAngleDeg] = useState(30);
  const rad = (angleDeg * Math.PI) / 180;
  const sinV = Math.sin(rad);
  const cosV = Math.cos(rad);
  const tanV = Math.tan(rad);
  const hyp = 180;
  const basePx = cosV * hyp;
  const perpPx = sinV * hyp;
  const ox = 70;
  const oy = 215;

  return (
    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900">{title}</h3>
          <p className="text-xs sm:text-sm text-slate-600 mt-0.5">{caption}</p>
        </div>
        <button
          type="button"
          onClick={() => setAngleDeg(30)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          {medium === 'hi' ? 'रीसेट (30°)' : 'Reset (30°)'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-5 items-center">
        <div className="lg:col-span-7 bg-slate-50 rounded-xl border border-slate-200 p-3">
          <svg viewBox="0 0 340 250" className="w-full h-56 sm:h-64" role="img" aria-label="Right triangle diagram">
            <defs>
              <pattern id="trigGrid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e2e8f0" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="340" height="250" fill="url(#trigGrid)" />
            {/* Triangle Fill */}
            <polygon
              points={`${ox},${oy} ${ox + basePx},${oy} ${ox + basePx},${oy - perpPx}`}
              fill="#dbeafe"
              fillOpacity="0.55"
            />
            {/* Base */}
            <line x1={ox} y1={oy} x2={ox + basePx} y2={oy} stroke="#059669" strokeWidth="3.5" />
            {/* Perpendicular */}
            <line x1={ox + basePx} y1={oy} x2={ox + basePx} y2={oy - perpPx} stroke="#ea580c" strokeWidth="3.5" />
            {/* Hypotenuse */}
            <line x1={ox} y1={oy} x2={ox + basePx} y2={oy - perpPx} stroke="#2563eb" strokeWidth="3.5" />
            {/* Right Angle Box */}
            <rect x={ox + basePx - 14} y={oy - 14} width="14" height="14" fill="none" stroke="#475569" strokeWidth="1.5" />
            {/* Labels */}
            <text x={ox + basePx / 2} y={oy + 18} textAnchor="middle" className="fill-emerald-700 text-xs font-semibold">
              {medium === 'hi' ? 'आधार' : 'Base'} = {cosV.toFixed(2)}
            </text>
            <text x={ox + basePx + 10} y={oy - perpPx / 2} className="fill-orange-600 text-xs font-semibold">
              {medium === 'hi' ? 'लंब' : 'Perp'} = {sinV.toFixed(2)}
            </text>
            <text x={ox + basePx / 2 - 22} y={oy - perpPx / 2 - 8} className="fill-blue-700 text-xs font-semibold">
              H = 1.00
            </text>
            <text x={ox + 26} y={oy - 8} className="fill-slate-900 text-xs font-bold">
              θ = {angleDeg}°
            </text>
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div>
            <div className="flex items-center justify-between text-sm font-semibold text-slate-800 mb-2">
              <label htmlFor="trig-angle-slider">
                {medium === 'hi' ? 'कोण θ का मान चुनें' : 'Adjust Angle θ'}
              </label>
              <span className="font-math text-blue-700 tabular-nums">{angleDeg}°</span>
            </div>
            <input
              id="trig-angle-slider"
              type="range"
              min={10}
              max={80}
              step={1}
              value={angleDeg}
              onChange={(e) => setAngleDeg(Number(e.target.value))}
              className="w-full accent-blue-600 h-2 bg-slate-200 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between gap-2 mt-2">
              {[30, 45, 60].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setAngleDeg(preset)}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-semibold border transition-tactile ${
                    angleDeg === preset
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {preset}°
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-100">
            <div className="p-3 rounded-xl bg-orange-50">
              <div className="text-xs text-orange-700 font-medium">sin {angleDeg}° = P/H</div>
              <div className="text-lg font-bold font-math text-slate-900 tabular-nums">{sinV.toFixed(3)}</div>
            </div>
            <div className="p-3 rounded-xl bg-emerald-50">
              <div className="text-xs text-emerald-700 font-medium">cos {angleDeg}° = B/H</div>
              <div className="text-lg font-bold font-math text-slate-900 tabular-nums">{cosV.toFixed(3)}</div>
            </div>
            <div className="p-3 rounded-xl bg-blue-50">
              <div className="text-xs text-blue-700 font-medium">tan {angleDeg}° = P/B</div>
              <div className="text-lg font-bold font-math text-slate-900 tabular-nums">{tanV.toFixed(3)}</div>
            </div>
            <div className="p-3 rounded-xl bg-violet-50">
              <div className="text-xs text-violet-700 font-medium">sin²θ + cos²θ</div>
              <div className="text-lg font-bold font-math text-slate-900 tabular-nums">
                {(sinV * sinV + cosV * cosV).toFixed(3)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// 2. Interactive Ohm's Law & Circuit Lab
const OhmsLawLab: React.FC<{ medium: Medium; title: string; caption: string }> = ({ medium, title, caption }) => {
  const [voltage, setVoltage] = useState(12);
  const [resistance, setResistance] = useState(4);
  const current = voltage / resistance;
  const power = voltage * current;
  const brightness = Math.min(1, power / 100);

  return (
    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900">{title}</h3>
          <p className="text-xs sm:text-sm text-slate-600 mt-0.5">{caption}</p>
        </div>
        <button
          type="button"
          onClick={() => {
            setVoltage(12);
            setResistance(4);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          {medium === 'hi' ? 'रीसेट' : 'Reset'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-5 items-center">
        <div className="lg:col-span-7 bg-slate-50 rounded-xl border border-slate-200 p-4">
          <svg viewBox="0 0 360 220" className="w-full h-52 sm:h-60" role="img" aria-label="Electric circuit diagram">
            {/* Wire loop */}
            <rect x="45" y="45" width="270" height="130" rx="14" fill="none" stroke="#2563eb" strokeWidth="3.5" />
            {/* Battery on left */}
            <rect x="28" y="84" width="34" height="52" fill="#f8fafc" />
            <line x1="33" y1="98" x2="57" y2="98" stroke="#0f172a" strokeWidth="4" />
            <line x1="39" y1="112" x2="51" y2="112" stroke="#0f172a" strokeWidth="2.5" />
            <text x="12" y="102" className="fill-red-600 text-xs font-bold">+</text>
            <text x="14" y="120" className="fill-slate-600 text-xs font-bold">−</text>
            <text x="45" y="152" textAnchor="middle" className="fill-blue-700 text-xs font-bold font-math">{voltage} V</text>

            {/* Resistor on top */}
            <rect x="135" y="32" width="90" height="26" fill="#f8fafc" />
            <polyline
              points="135,45 145,35 157,55 169,35 181,55 193,35 205,55 215,45 225,45"
              fill="none"
              stroke="#ea580c"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <text x="180" y="24" textAnchor="middle" className="fill-orange-700 text-xs font-bold font-math">
              R = {resistance} Ω
            </text>

            {/* Bulb on right */}
            <circle
              cx="315"
              cy="110"
              r="24"
              fill="#fef08a"
              fillOpacity={0.18 + brightness * 0.82}
              stroke="#d97706"
              strokeWidth="2.5"
            />
            <text x="315" y="114" textAnchor="middle" className="fill-amber-900 text-[11px] font-bold font-math">
              {power.toFixed(0)}W
            </text>

            {/* Ammeter on bottom */}
            <circle cx="180" cy="175" r="22" fill="#ffffff" stroke="#059669" strokeWidth="3" />
            <text x="180" y="179" textAnchor="middle" className="fill-emerald-700 text-xs font-bold font-math">
              {current.toFixed(1)}A
            </text>
            <text x="180" y="210" textAnchor="middle" className="fill-slate-600 text-[11px] font-medium">
              {medium === 'hi' ? 'एमीटर (I = V / R)' : 'Ammeter (I = V / R)'}
            </text>
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div>
            <div className="flex justify-between text-sm font-semibold text-slate-800 mb-1.5">
              <label htmlFor="ohms-v">{medium === 'hi' ? 'विभवांतर (Voltage V)' : 'Battery Voltage (V)'}</label>
              <span className="font-math text-blue-700 tabular-nums">{voltage} V</span>
            </div>
            <input
              id="ohms-v"
              type="range"
              min={2}
              max={24}
              step={1}
              value={voltage}
              onChange={(e) => setVoltage(Number(e.target.value))}
              className="w-full accent-blue-600 h-2 bg-slate-200 rounded-lg cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-sm font-semibold text-slate-800 mb-1.5">
              <label htmlFor="ohms-r">{medium === 'hi' ? 'प्रतिरोध (Resistance R)' : 'Resistor (R)'}</label>
              <span className="font-math text-orange-700 tabular-nums">{resistance} Ω</span>
            </div>
            <input
              id="ohms-r"
              type="range"
              min={1}
              max={20}
              step={1}
              value={resistance}
              onChange={(e) => setResistance(Number(e.target.value))}
              className="w-full accent-orange-600 h-2 bg-slate-200 rounded-lg cursor-pointer"
            />
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-100">
            <div className="p-3 rounded-xl bg-emerald-50">
              <div className="text-xs text-emerald-700 font-medium">I = V / R</div>
              <div className="text-lg font-bold font-math text-slate-900 tabular-nums">{current.toFixed(2)} A</div>
            </div>
            <div className="p-3 rounded-xl bg-amber-50">
              <div className="text-xs text-amber-800 font-medium">P = V × I</div>
              <div className="text-lg font-bold font-math text-slate-900 tabular-nums">{power.toFixed(1)} W</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// 3. Interactive Concave Mirror Ray Optics Lab
const ConcaveMirrorLab: React.FC<{ medium: Medium; title: string; caption: string }> = ({ medium, title, caption }) => {
  const f = -15; // Concave mirror focal length = -15 cm, C = -30 cm
  const [uMag, setUMag] = useState(40); // distance in front of mirror (cm)
  const u = -uMag;
  const isAtFocus = uMag === 15;
  const v = isAtFocus ? null : (f * u) / (u - f);
  const m = v !== null ? -v / u : null;

  const poleX = 270;
  const axisY = 120;
  const scale = 4.2; // 1 cm = 4.2 px
  const objX = poleX + u * scale;
  const fX = poleX + f * scale;
  const cX = poleX + 2 * f * scale;
  const imgX = v !== null ? Math.max(25, Math.min(345, poleX + v * scale)) : null;
  const imgH = m !== null ? Math.max(-68, Math.min(68, m * 36)) : 0;

  let regionLabel =
    uMag > 30
      ? medium === 'hi'
        ? 'वक्रता केंद्र C के परे → वास्तविक, उल्टा, छोटा (F व C के बीच)'
        : 'Beyond C → Real, Inverted & Diminished (Between F & C)'
      : uMag === 30
      ? medium === 'hi'
        ? 'C पर → वास्तविक, उल्टा, समान आकार (C पर)'
        : 'At C → Real, Inverted & Same Size (At C)'
      : uMag > 15
      ? medium === 'hi'
        ? 'C और F के बीच → वास्तविक, उल्टा, बड़ा (C के परे)'
        : 'Between C & F → Real, Inverted & Enlarged (Beyond C)'
      : uMag === 15
      ? medium === 'hi'
        ? 'फोकस F पर → अनंत पर अत्यधिक बड़ा प्रतिबिंब'
        : 'At Focus F → Image formed at Infinity'
      : medium === 'hi'
      ? 'F और P के बीच → आभासी, सीधा व बड़ा (दर्पण के पीछे)'
      : 'Between F & P → Virtual, Erect & Enlarged (Behind Mirror)';

  return (
    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100">
        <h3 className="text-base sm:text-lg font-bold text-slate-900">{title}</h3>
        <p className="text-xs sm:text-sm text-slate-600 mt-0.5">{caption}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-5 items-center">
        <div className="lg:col-span-7 bg-slate-50 rounded-xl border border-slate-200 p-3">
          <svg viewBox="0 0 360 220" className="w-full h-52 sm:h-60" role="img" aria-label="Concave mirror ray diagram">
            {/* Principal Axis */}
            <line x1="15" y1={axisY} x2="350" y2={axisY} stroke="#64748b" strokeWidth="1.5" strokeDasharray="4 4" />
            {/* Concave Mirror Arc */}
            <path d="M 262 38 Q 278 120 262 202" fill="none" stroke="#2563eb" strokeWidth="4" />
            {/* Points P, F, C */}
            <circle cx={poleX} cy={axisY} r="3.5" fill="#0f172a" />
            <text x={poleX + 5} y={axisY + 14} className="fill-slate-800 text-[11px] font-bold">P</text>
            <circle cx={fX} cy={axisY} r="3.5" fill="#ea580c" />
            <text x={fX - 4} y={axisY + 15} className="fill-orange-700 text-[11px] font-bold">F</text>
            <circle cx={cX} cy={axisY} r="3.5" fill="#7c3aed" />
            <text x={cX - 4} y={axisY + 15} className="fill-violet-700 text-[11px] font-bold">C</text>

            {/* Object Arrow (Emerald) */}
            <line x1={objX} y1={axisY} x2={objX} y2={axisY - 36} stroke="#059669" strokeWidth="3.5" />
            <polygon points={`${objX},${axisY - 42} ${objX - 5},${axisY - 32} ${objX + 5},${axisY - 32}`} fill="#059669" />
            <text x={objX} y={axisY - 46} textAnchor="middle" className="fill-emerald-700 text-[10px] font-bold">
              {medium === 'hi' ? 'बिंब' : 'Obj'}
            </text>

            {/* Ray 1: Parallel to axis -> reflects through F */}
            <line x1={objX} y1={axisY - 36} x2={poleX - 3} y2={axisY - 36} stroke="#f59e0b" strokeWidth="2" />
            {imgX !== null && (
              <line
                x1={poleX - 3}
                y1={axisY - 36}
                x2={imgX}
                y2={axisY - imgH}
                stroke="#f59e0b"
                strokeWidth="1.8"
                strokeDasharray={v! > 0 ? '4 3' : undefined}
              />
            )}

            {/* Image Arrow (Blue/Purple) */}
            {imgX !== null && (
              <>
                <line
                  x1={imgX}
                  y1={axisY}
                  x2={imgX}
                  y2={axisY - imgH}
                  stroke={v! > 0 ? '#7c3aed' : '#dc2626'}
                  strokeWidth="3"
                  strokeDasharray={v! > 0 ? '4 2' : undefined}
                />
                <text
                  x={imgX}
                  y={imgH < 0 ? axisY - imgH + 14 : axisY - imgH - 8}
                  textAnchor="middle"
                  className={`text-[10px] font-bold ${v! > 0 ? 'fill-violet-700' : 'fill-red-600'}`}
                >
                  {medium === 'hi' ? 'प्रतिबिंब' : 'Image'}
                </text>
              </>
            )}
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div>
            <div className="flex justify-between text-sm font-semibold text-slate-800 mb-1.5">
              <label htmlFor="mirror-u">{medium === 'hi' ? 'बिंब दूरी |u| (f = −15 cm)' : 'Object Distance |u| (f = −15 cm)'}</label>
              <span className="font-math text-emerald-700 tabular-nums">u = −{uMag} cm</span>
            </div>
            <input
              id="mirror-u"
              type="range"
              min={8}
              max={50}
              step={1}
              value={uMag}
              onChange={(e) => setUMag(Number(e.target.value))}
              className="w-full accent-emerald-600 h-2 bg-slate-200 rounded-lg cursor-pointer"
            />
          </div>

          <div className="p-3.5 rounded-xl bg-blue-50 border border-blue-100 text-xs sm:text-sm font-medium text-blue-900">
            {regionLabel}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-xs text-slate-500">Image Position (v)</div>
              <div className="text-base font-bold font-math text-slate-900 tabular-nums">
                {v === null ? '∞' : `${v.toFixed(1)} cm`}
              </div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-xs text-slate-500">Magnification (m)</div>
              <div className="text-base font-bold font-math text-slate-900 tabular-nums">
                {m === null ? '∞' : `${m.toFixed(2)}×`}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
