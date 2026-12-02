import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "./globals.css";
import Providers from "@/components/Providers";

export const metadata: Metadata = {
  title: "Younis — UI/UX Designer",
  description:
    "Younis Ibrahim — UI/UX designer who builds what he designs. Websites, menus and digital identities.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="antialiased">
      <body className="grain font-sans">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
