import { Outfit } from 'next/font/google';
import './globals.css';

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
});

export const metadata = {
  title: 'Cross Road 3D — Web Game | Next.js, React Three Fiber & Framer Motion',
  description: 'An interactive 3D endless-runner web game with procedural terrain, vehicle & tree obstacles, synthesized Web Audio sound FX, and responsive Framer Motion UI controls.',
  keywords: ['Cross Road Game', '3D Web Game', 'Next.js', 'React Three Fiber', 'Three.js', 'Framer Motion', 'Tailwind CSS'],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${outfit.variable} antialiased h-full w-full overflow-hidden select-none`}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
      </head>
      <body className="h-full w-full overflow-hidden bg-slate-950 text-slate-100 font-sans">
        {children}
      </body>
    </html>
  );
}
