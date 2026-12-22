import type { Metadata, Viewport } from "next";
import "@fontsource-variable/geist";
import "./globals.css";

const title = "Younis — UI/UX Designer";
const description = "Younis Ibrahim, a UI/UX designer in Cairo who takes websites, stores and menus from first sketch to live code.";

export const metadata: Metadata = {
  metadataBase: new URL("https://younis.website"),
  title,
  description,
  openGraph: { title, description, url: "/", type: "website", images: [{ url: "/og.jpg", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
};
export const viewport: Viewport = { themeColor: "#030408" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
