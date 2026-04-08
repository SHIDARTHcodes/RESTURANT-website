import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Deepak Hotel - Premium Hotel in Kaphlikhan Town, Uttarakhand",
  description: "Experience luxury and comfort at Deepak Hotel, located in the beautiful Kaphlikhan Town, Uttarakhand. Premium accommodations with stunning mountain views.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
