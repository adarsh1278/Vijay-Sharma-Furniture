"use client";

import { useState, useTransition, useRef } from "react";
import { Loader2, Upload, X, CheckCircle2, AlertCircle, Volume2, Image as ImageIcon } from "lucide-react";
import { updateSettingAction } from "@/lib/actions/settings";

interface SettingsManagerProps {
  initialSettings: Record<string, string>;
  checks: Array<{ label: string; ok: boolean; hint: string }>;
  details: Array<{ label: string; value: string }>;
}

export function SettingsManager({ initialSettings, checks, details }: SettingsManagerProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isPending, startTransition] = useTransition();

  const [announcementText, setAnnouncementText] = useState(initialSettings.announcement_text ?? "Flat 10% discount");
  const [announcementActive, setAnnouncementActive] = useState(initialSettings.announcement_active === "true");
  const [announcementLink, setAnnouncementLink] = useState(initialSettings.announcement_link ?? "");

  const [salePosterUrl, setSalePosterUrl] = useState(initialSettings.sale_poster_url ?? "");
  const [salePosterActive, setSalePosterActive] = useState(initialSettings.sale_poster_active === "true");
  
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  async function handleFileUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const files = event.target.files;
    if (!files || files.length === 0) return;
    
    setUploading(true);
    setError(null);
    setSuccess(false);

    const body = new FormData();
    body.append("files", files[0]);

    try {
      const response = await fetch("/api/upload", { method: "POST", body });
      if (!response.ok) throw new Error("Upload failed");
      const data = await response.json();
      const uploadedUrl = data.images[0]?.url;
      if (uploadedUrl) {
        setSalePosterUrl(uploadedUrl);
      }
    } catch (err) {
      setError("Image upload failed. Try again.");
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }

  function handleSave() {
    setError(null);
    setSuccess(false);
    startTransition(async () => {
      try {
        await updateSettingAction("announcement_text", announcementText);
        await updateSettingAction("announcement_active", String(announcementActive));
        await updateSettingAction("announcement_link", announcementLink);
        await updateSettingAction("sale_poster_url", salePosterUrl);
        await updateSettingAction("sale_poster_active", String(salePosterActive));
        setSuccess(true);
      } catch (err) {
        setError("Failed to save settings. Please try again.");
      }
    });
  }

  return (
    <div className="grid lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-6">
        {/* Announcement Bar Settings */}
        <div className="rounded-xl border border-line bg-paper p-6 space-y-4 shadow-sm">
          <div className="flex items-center gap-2 border-b border-line pb-3">
            <Volume2 className="text-brass" size={20} />
            <h2 className="font-display text-xl font-600 text-ink">Announcement Bar</h2>
          </div>
          
          <div className="space-y-4">
            <div>
              <label htmlFor="announcementText" className="field-label">
                Announcement Text
              </label>
              <input
                id="announcementText"
                type="text"
                value={announcementText}
                onChange={(e) => setAnnouncementText(e.target.value)}
                className="field-input"
                placeholder="Flat 10% discount on all custom orders!"
              />
            </div>

            <div>
              <label htmlFor="announcementLink" className="field-label">
                Announcement Link (Optional)
              </label>
              <input
                id="announcementLink"
                type="text"
                value={announcementLink}
                onChange={(e) => setAnnouncementLink(e.target.value)}
                className="field-input"
                placeholder="e.g. /products or https://..."
              />
            </div>
            
            <label className="flex items-center gap-3 text-sm text-bark cursor-pointer">
              <input
                type="checkbox"
                checked={announcementActive}
                onChange={(e) => setAnnouncementActive(e.target.checked)}
                className="h-4 w-4 accent-ink"
              />
              Show Announcement Bar on top of the website
            </label>
          </div>
        </div>

        {/* Sale Poster Settings */}
        <div className="rounded-xl border border-line bg-paper p-6 space-y-4 shadow-sm">
          <div className="flex items-center gap-2 border-b border-line pb-3">
            <ImageIcon className="text-brass" size={20} />
            <h2 className="font-display text-xl font-600 text-ink">Sale Banner / Poster</h2>
          </div>
          
          <div className="space-y-4">
            <div>
              <p className="field-label">Banner Image</p>
              
              {salePosterUrl ? (
                <div className="relative aspect-[21/9] w-full max-w-lg overflow-hidden rounded-lg border border-line bg-mist group mt-2">
                  <img src={salePosterUrl} alt="Sale Poster" className="object-cover w-full h-full" />
                  <button
                    type="button"
                    onClick={() => setSalePosterUrl("")}
                    className="absolute top-2 right-2 flex h-8 w-8 items-center justify-center rounded-full bg-ink/80 text-paper opacity-0 group-hover:opacity-100 transition-opacity"
                    aria-label="Remove image"
                  >
                    <X size={16} />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploading}
                  className="w-full max-w-lg aspect-[21/9] rounded-lg border-2 border-dashed border-line flex flex-col items-center justify-center gap-2 text-slate hover:border-brass hover:text-brass transition-all duration-350 disabled:opacity-60 mt-2 bg-mist/35"
                >
                  {uploading ? (
                    <Loader2 size={24} className="animate-spin" />
                  ) : (
                    <Upload size={24} />
                  )}
                  <span className="text-sm font-medium">
                    {uploading ? "Uploading Banner..." : "Upload Sale Poster Image"}
                  </span>
                </button>
              )}
              
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleFileUpload}
              />
            </div>
            
            <label className="flex items-center gap-3 text-sm text-bark cursor-pointer">
              <input
                type="checkbox"
                checked={salePosterActive}
                disabled={!salePosterUrl}
                onChange={(e) => setSalePosterActive(e.target.checked)}
                className="h-4 w-4 accent-ink disabled:opacity-50"
              />
              Show Sale Poster Banner on Homepage (Requires an uploaded image)
            </label>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={handleSave}
            disabled={isPending || uploading}
            className="inline-flex items-center gap-2 rounded-lg bg-ink text-paper px-6 py-3 text-sm font-medium hover:bg-bark transition-colors disabled:opacity-60 shadow-sm"
          >
            {isPending ? <Loader2 size={16} className="animate-spin" /> : null}
            <span>Save Settings</span>
          </button>
          
          {success && (
            <p className="text-sm text-ok font-medium flex items-center gap-1">
              <CheckCircle2 size={16} />
              Settings saved successfully!
            </p>
          )}
          {error && <p className="text-sm text-danger font-medium">{error}</p>}
        </div>
      </div>

      <div className="space-y-6">
        {/* Connection status */}
        <div className="rounded-xl border border-line bg-paper p-6 shadow-sm">
          <h2 className="font-medium text-ink mb-4">Connections</h2>
          <div className="space-y-3">
            {checks.map((check) => (
              <div key={check.label} className="flex items-start gap-3">
                {check.ok ? (
                  <CheckCircle2 size={18} className="text-ok mt-0.5 shrink-0" />
                ) : (
                  <AlertCircle size={18} className="text-warn mt-0.5 shrink-0" />
                )}
                <div>
                  <p className="text-sm font-medium text-ink">{check.label}</p>
                  <p className="text-xs text-slate">
                    {check.ok ? "Configured" : `Set ${check.hint}`}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Environment details */}
        <div className="rounded-xl border border-line bg-paper p-6 shadow-sm">
          <h2 className="font-medium text-ink mb-4">Shop details</h2>
          <dl className="divide-y divide-line">
            {details.map((detail) => (
              <div key={detail.label} className="flex justify-between py-2.5">
                <dt className="text-sm text-slate">{detail.label}</dt>
                <dd className="text-sm font-medium text-ink text-right break-all max-w-[150px]">
                  {detail.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
