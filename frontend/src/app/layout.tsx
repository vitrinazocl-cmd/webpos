import type { Metadata } from 'next';
import './globals.css';
import Navbar from '../components/Navbar';

export const metadata: Metadata = {
  title: 'WebPos AI — Sistema POS & Data Lake Nacional de Consumo',
  description: 'Plataforma SaaS Cloud-Native para comercios de Chile y Latinoamérica. Punto de venta ultra rápido con Data Lake de consumo en tiempo real.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-slate-950 text-slate-100 flex flex-col antialiased selection:bg-cyan-500 selection:text-white">
        <Navbar />
        <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {children}
        </main>
        <footer className="border-t border-slate-900 bg-slate-950 text-slate-500 py-6 text-center text-xs">
          <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
            <div>
              © 2026 WebPos AI SpA — Todos los derechos reservados. Compatible SII Boleta Electrónica 39/41.
            </div>
            <div className="flex items-center space-x-4">
              <span>Ley 21.096 Protección de Datos Chile</span>
              <span>•</span>
              <span>Cifrado AES-256 / TLS 1.3</span>
              <span>•</span>
              <span className="text-cyan-400 font-semibold">Tier Unicornio LatAm</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
