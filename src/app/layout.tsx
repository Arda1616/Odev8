import type { Metadata } from "next";
import Link from "next/link";
import { ToastProvider } from "@/components/Toast";
import "./globals.css";

export const metadata: Metadata = { title: "Mini CRM", description: "Müşteri ilişkileri yönetimi" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body className="min-h-screen bg-slate-50 text-slate-800 antialiased">
        <header className="border-b border-slate-200 bg-white">
          <nav className="mx-auto flex max-w-6xl items-center gap-5 px-4 py-4 text-sm font-medium">
            <span className="text-lg font-bold text-indigo-600">Mini CRM</span>
            <Link href="/" className="hover:text-indigo-600">Özet</Link>
            <Link href="/customers" className="hover:text-indigo-600">Müşteriler</Link>
          </nav>
        </header>
        <ToastProvider>
          <main className="mx-auto max-w-6xl px-4 py-6">{children}</main>
        </ToastProvider>
      </body>
    </html>
  );
}
