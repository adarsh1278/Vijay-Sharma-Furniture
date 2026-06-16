import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { getSettings } from "@/lib/actions/settings";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings();

  return (
    <>
      <SiteHeader
        announcementText={settings.announcement_text}
        announcementActive={settings.announcement_active === "true"}
        announcementLink={settings.announcement_link}
      />
      <main>{children}</main>
      <SiteFooter />
    </>
  );
}
