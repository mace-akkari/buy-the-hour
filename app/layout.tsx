import type { Metadata } from "next";
import "./globals.css";
import { AppToaster } from "@/components/ui/Toaster";
import { Navbar, Footer } from "@/components/layout";

export const metadata: Metadata = {
  title: "Buy the hour",
  description: "Calculate what you actually earn by the hour",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="dark">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <AppToaster />
      </body>
    </html>
  );
}
