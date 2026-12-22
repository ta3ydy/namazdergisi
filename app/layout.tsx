import type { Metadata } from 'next';
import { Bricolage_Grotesque, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const bricolage = Bricolage_Grotesque({
  subsets: ['latin', 'latin-ext'],
  weight: ['600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Huzur Vakti Dergisi — Namazı Keşfediyoruz!',
  description:
    '5. Sınıf Din Kültürü ve Ahlak Bilgisi 2. Ünite (Namaz) performans görevi için hazırlanmış renkli, eğlenceli ve etkileşimli dijital dergi.',
  openGraph: {
    title: 'Huzur Vakti Dergisi — Namazı Keşfediyoruz!',
    description:
      'Hazırlayan: Barış Toprak Paksoy • 5/F • No: 941. Namazın 12 şartı, faydaları, röportaj, şiir, çizim alanı ve eğlenceli oyunlar.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Huzur Vakti Dergisi — Namazı Keşfediyoruz!',
    description:
      '5. Sınıf Din Kültürü ve Ahlak Bilgisi 2. Ünite performans görevi dijital dergisi.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={`${bricolage.variable} ${jakarta.variable}`}>
      <body
        suppressHydrationWarning
        className="font-sans antialiased bg-[#F6FAFB] text-slate-800 selection:bg-amber-200 selection:text-slate-900"
      >
        {children}
      </body>
    </html>
  );
}
