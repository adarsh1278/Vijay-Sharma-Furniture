import { getSettings } from "@/lib/actions/settings";
import { SettingsManager } from "@/components/admin/settings-manager";
import { publicConfig } from "@/lib/config";

export const dynamic = "force-dynamic";

function statusOf(value: string | undefined, placeholder: string): boolean {
  return Boolean(value && value !== placeholder);
}

export default async function AdminSettingsPage() {
  const initialSettings = await getSettings();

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
          Shop details, discount announcements, and sale banners can be managed here.
        </p>
      </div>

      <SettingsManager
        initialSettings={initialSettings}
        checks={checks}
        details={details}
      />
    </div>
  );
}
