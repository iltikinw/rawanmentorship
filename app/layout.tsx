import "./globals.css";

import { Averia_Serif_Libre, PT_Sans, Rubik, Young_Serif } from 'next/font/google';
import { Analytics } from "@vercel/analytics/react"

const averiaSansLibre = Averia_Serif_Libre({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-averia-serif-libre',
  weight: ['300', '400', '700']
});

const youngSerif = Young_Serif({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-young-serif',
  weight: ['400'],
  adjustFontFallback: true
});

const PTSans = PT_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-pt-sans',
  weight: ['400', '700']
});

const rubik = Rubik({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-rubik',
  weight: ['300', '400', '500', '600', '700', '800', '900']
});

export const metadata = {
  title: 'Rawan Mentorship',
  description: 'Rawan Mentorship aims to foster academic and professional excellence among Uyghur youth.'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head />
      <body className={`${averiaSansLibre.variable} ${PTSans.variable} ${rubik.variable} ${youngSerif.variable}`}>
        {children} 
        <Analytics/>
      </body>
    </html>
  );
}
