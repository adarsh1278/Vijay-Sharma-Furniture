import { CheckCircle2, AlertCircle } from "lucide-react";
import { publicConfig } from "@/lib/config";

export const dynamic = "force-dynamic";

function statusOf(value: string | undefined, placeholder: string): boolean {
  return Boolean(value && value !== placeholder);
}

export default function AdminSettingsPage() {
  const checks = [
    {
      label: "MongoDB connection",
      ok: statusOf(process.env.MONGODB_URI, ""),
      hint: "MONGODB_URI in your .env file"
    },
    {
      label: "Cloudinary account",
      ok: statusOf(process.env.CLOUDINARY_API_SECRET, ""),
      hint: "CLOUDINARY_* values in your .env file"
    },
    {
      label: "Owner login",
      ok: statusOf(process.env.ADMIN_PASSWORD, "change_this_strong_password"),
      hint: "ADMIN_EMAIL and ADMIN_PASSWORD in your .env file"
    },
    {
      label: "Session secret",
      ok: statusOf(process.env.AUTH_SECRET, "replace_with_a_long_random_string_at_least_32_characters"),
      hint: "AUTH_SECRET in your .env file"
    }
  ];

  const details = [
    { label: "Shop name", value: publicConfig.shopName },
    { label: "WhatsApp number", value: publicConfig.whatsappNumber },
    { label: "Phone shown", value: publicConfig.phoneDisplay },
    { label: "Email", value: publicConfig.email },
    { label: "Address", value: publicConfig.address }
  ];

  return (
    <div className="admin-shell py-10">
      <div className="mb-8">
        <h1 className="font-display text-3xl text-ink">Settings</h1>
        <p className="mt-1 text-sm text-slate">
          Shop details and integrations are configured in your .env file and shown here.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="rounded-xl border border-line bg-paper p-6">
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
                  <p className="text-xs text-slate">{check.ok ? "Configured" : `Set ${check.hint}`}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-line bg-paper p-6">
          <h2 className="font-medium text-ink mb-4">Shop details</h2>
          <dl className="divide-y divide-line">
            {details.map((detail) => (
              <div key={detail.label} className="flex justify-between py-2.5">
                <dt className="text-sm text-slate">{detail.label}</dt>
                <dd className="text-sm font-medium text-ink text-right">{detail.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-xs text-slate">
            To change these, edit the NEXT_PUBLIC values in your .env file and restart the app.
          </p>
        </div>
      </div>
    </div>
  );
}
