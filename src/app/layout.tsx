import "./globals.css";
import "leaflet/dist/leaflet.css";

import { AppProvider } from "@/context/AppContext";
import Navbar from "@/components/layout/Navbar";
import { Test } from "@/app/Test";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-gray-50  text-gray-900">
          <Test></Test>
        <AppProvider>
          <Navbar />
          <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>  
        </AppProvider>
      </body>
    </html>
  );
}
