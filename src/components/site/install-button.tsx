"use client";

import { useEffect, useState } from "react";
import { Download, X, Smartphone, Monitor, Info } from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{
    outcome: "accepted" | "dismissed";
    platform: string;
  }>;
  prompt(): Promise<void>;
}

export function InstallAppButton({ className = "" }: { className?: string }) {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    // Detect iOS devices
    const ua = window.navigator.userAgent.toLowerCase();
    const isIosDevice = /iphone|ipad|ipod/.test(ua);
    setIsIOS(isIosDevice);

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      console.log(`User install outcome: ${outcome}`);
      setDeferredPrompt(null);
    } else {
      setShowModal(true);
    }
  };

  return (
    <>
      <button
        onClick={handleInstallClick}
        className={className}
        title="Download / Install Web App"
      >
        <Download size={14} />
        <span>Install App</span>
      </button>

      {/* Helper Guide Modal for manual PWA installs */}
      {showModal && (
        <div className="fixed inset-0 bg-ink/50 backdrop-blur-sm z-[999] flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="w-full max-w-md rounded-2xl border border-line bg-paper p-6 relative shadow-2xl animate-in zoom-in-95 duration-200 text-ink">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 p-1 rounded-full text-slate hover:bg-mist hover:text-ink transition-colors cursor-pointer"
              aria-label="Close dialog"
            >
              <X size={20} />
            </button>

            <div className="flex items-center gap-3 border-b border-line pb-4 mb-4">
              <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-sand text-brass">
                <Smartphone size={20} />
              </div>
              <div>
                <h3 className="font-display text-xl font-600">Install Web App</h3>
                <p className="text-xs text-slate">Add VS Furniture to your home screen</p>
              </div>
            </div>

            <div className="space-y-4 text-sm leading-relaxed">
              {isIOS ? (
                <div className="space-y-3">
                  <p className="font-medium text-brass flex items-center gap-1.5">
                    <Info size={16} />
                    Instructions for Safari (iPhone / iPad):
                  </p>
                  <ol className="list-decimal pl-5 space-y-2 text-bark">
                    <li>Tap the **Share** button <span className="px-1.5 py-0.5 bg-sand rounded text-xs">⎙</span> at the bottom of Safari.</li>
                    <li>Scroll down and select **Add to Home Screen** from the action sheet list.</li>
                    <li>Name it **VS Furniture** and tap **Add** in the top right.</li>
                  </ol>
                </div>
              ) : (
                <div className="space-y-3">
                  <p className="font-medium text-brass flex items-center gap-1.5">
                    <Monitor size={16} />
                    Instructions for Desktop & Android:
                  </p>
                  <ol className="list-decimal pl-5 space-y-2 text-bark">
                    <li>Click the browser menu button (three dots <span className="font-bold font-mono">:</span> in Chrome/Edge).</li>
                    <li>Select **Install App**, **Save App**, or **Add to Home Screen**.</li>
                    <li>Follow the browser prompts to finalize installation.</li>
                  </ol>
                </div>
              )}

              <div className="bg-sand/40 border border-line/50 rounded-xl p-3 text-xs text-slate mt-2">
                Installing lets you access the shop quickly with a launch icon from your application drawer, without browser URL bars.
              </div>
            </div>

            <button
              onClick={() => setShowModal(false)}
              className="w-full mt-6 inline-flex items-center justify-center rounded-lg bg-ink text-paper py-3 text-sm font-semibold hover:bg-bark transition-colors cursor-pointer shadow-sm"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </>
  );
}
