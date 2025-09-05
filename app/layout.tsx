import './globals.css';
import type { Metadata } from 'next';
import { Inter, Montserrat } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const montserrat = Montserrat({ subsets: ['latin'], variable: '--font-montserrat' });

export const metadata: Metadata = {
  title: 'WhisperCleaning - Servicii Profesionale de Curățenie',
  description: 'WhisperCleaning oferă servicii profesionale de curățenie pentru casă și birou. Echipă expertă, produse ecologice, rezultate garantate.',
  keywords: 'curățenie, servicii curățenie, curățenie profesională, curățenie casă, curățenie birou',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ro" className={`${inter.variable} ${montserrat.variable}`}>
      <body className="font-inter antialiased">{children}</body>
    </html>
  );
}