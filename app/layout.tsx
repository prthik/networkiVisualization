import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Studio Atlas | Hollywood Connections",
  description: "Explore Hollywood collaborators and the projects that connect them.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}

