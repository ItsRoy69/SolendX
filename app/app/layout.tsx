import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Navbar } from "@/app/components/layout/Navbar";
import { ModalProvider } from "@/app/components/providers/ModalProvider";
import AppWalletProvider from "@/app/components/providers/AppWalletProvider";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "SolendX ",
  description: "Liquidity, Yield, Leverage.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        suppressHydrationWarning
        className={`${inter.variable} font-sans antialiased min-h-screen bg-background text-foreground`}
      >
        <AppWalletProvider>
          <ModalProvider>
            <Navbar />
            <main className="container mx-auto px-4 md:px-6 py-6 fade-in duration-500">
              {children}
            </main>
          </ModalProvider>
        </AppWalletProvider>
      </body>
    </html>
  );
}
