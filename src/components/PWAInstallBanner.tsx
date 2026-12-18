import React, { useState } from 'react';
import { Download, Smartphone, WifiOff, X } from 'lucide-react';
import { useOnlineStatus, usePWAInstall } from '../utils/pwa';
import { Medium } from '../types';

export const PWAInstallButton: React.FC<{ medium: Medium }> = ({ medium }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      await install();
    } else {
      setShowGuide(true);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className="min-h-[40px] inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-600 text-white text-xs sm:text-sm font-semibold hover:bg-emerald-700 transition-tactile whitespace-nowrap shrink-0"
      >
        <Download className="w-4 h-4" />
        <span>
          {isInstallable
            ? medium === 'hi'
              ? 'ऐप इंस्टॉल करें'
              : 'Install Android App'
            : medium === 'hi'
            ? 'मोबाइल ऐप इंस्टॉल करें'
            : 'Install App'}
        </span>
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/50 backdrop-blur-xs p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-2xl p-6 space-y-4 border border-slate-200">
            <div className="w-10 h-1.5 bg-slate-200 rounded-full mx-auto sm:hidden" />
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <Smartphone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    {medium === 'hi' ? 'Sharma Classes ऐप इंस्टॉल करें' : 'Install Sharma Classes for 10th Class'}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {isIOS ? 'iPhone / iPad Safari' : 'Android Chrome / Desktop Browser'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {isIOS ? (
              <ol className="space-y-2.5 text-sm text-slate-700 list-decimal list-inside">
                <li>
                  {medium === 'hi'
                    ? 'Safari में नीचे दिए गए Share बटन पर टैप करें।'
                    : 'Tap the Share button in the Safari bottom toolbar.'}
                </li>
                <li>
                  {medium === 'hi'
                    ? 'नीचे स्क्रॉल करें और "Add to Home Screen" चुनें।'
                    : 'Scroll down and tap "Add to Home Screen".'}
                </li>
                <li>
                  {medium === 'hi'
                    ? 'ऊपर दाईं ओर "Add" दबाएँ — ऐप होम स्क्रीन पर तैयार है।'
                    : 'Tap "Add" — Sharma 10th launches full-screen like a native app.'}
                </li>
              </ol>
            ) : (
              <ol className="space-y-2.5 text-sm text-slate-700 list-decimal list-inside">
                <li>
                  {medium === 'hi'
                    ? 'Android Chrome में दाईं ओर ऊपर 3-डॉट मेनू (⋮) खोलें।'
                    : 'Open the Chrome menu (⋮) in the top-right corner on Android.'}
                </li>
                <li>
                  {medium === 'hi'
                    ? '"Add to Home screen" या "Install app" विकल्प पर टैप करें।'
                    : 'Tap "Install app" or "Add to Home screen".'}
                </li>
                <li>
                  {medium === 'hi'
                    ? 'इंस्टॉल होने के बाद आप ऑफलाइन भी सभी अध्याय और सूत्र पढ़ सकते हैं।'
                    : 'Once installed, launch directly from your home screen with offline reading support.'}
                </li>
              </ol>
            )}

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="w-full min-h-[44px] rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-tactile"
            >
              {medium === 'hi' ? 'समझ गया' : 'Got It'}
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export const OfflineIndicator: React.FC<{ medium: Medium }> = ({ medium }) => {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div className="fixed bottom-20 md:bottom-5 left-4 z-50 flex items-center gap-2 rounded-xl bg-amber-600 px-3.5 py-2 text-xs font-semibold text-white shadow-lg">
      <WifiOff className="w-4 h-4 shrink-0" />
      <span>
        {medium === 'hi'
          ? 'ऑफलाइन मोड — कैश की गई अध्ययन सामग्री उपलब्ध है'
          : 'Offline Mode — Cached study notes & tests remain available'}
      </span>
    </div>
  );
};
