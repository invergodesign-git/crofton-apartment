import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Crofton Place Apartments | Houston Apartment Rentals",
  description: "Crofton Place Apartments offers apartment rentals in Houston, TX at 9555 Crofton St with floor plan models, leasing assistance, move-in information, gallery, amenities, FAQs, and map directions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-[family-name:var(--font-body)] antialiased grain" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
