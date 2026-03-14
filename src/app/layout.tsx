import type { Metadata } from "next";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import NextTopLoader from "nextjs-toploader";
import { Toaster } from "sonner";
import "../styles/tailwind.css";
import "../styles/fonts.css";
import "../styles/theme.css";
import "../styles/index.css";

export const metadata: Metadata = {
  title: "Mimi's Braiding - Salon Website",
  description: "Expert hair braiding and salon services.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen bg-white">
        <NextTopLoader color="#D4AF37" showSpinner={false} />
        <Toaster richColors position="top-center" />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
