import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Skillmatch - Tinder x Upwork Marketplace",
  description: "Modern React Native marketplace app connecting clients with top freelance talent",
    generator: 'v0.app'
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>
        {children}
      </body>
    </html>
  );
}


import './globals.css'