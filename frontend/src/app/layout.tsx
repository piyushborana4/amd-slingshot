import type { Metadata } from 'next';
import { Inter, Manrope } from 'next/font/google';
import './globals.css';

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
});

export const metadata: Metadata = {
  title: 'NutriMind AI - Smart Food & Health Assistant',
  description: 'AI-powered health assistant to help you make better eating decisions.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${manrope.variable} bg-[#10141a] text-[#dfe2eb] min-h-screen selection:bg-[#39FF14] selection:text-[#053900]`}>
        <div className="flex flex-col min-h-screen">
          <header className="sticky top-0 z-50 w-full bg-[#181c22]/80 backdrop-blur-md ghost-border">
            <div className="container mx-auto flex h-16 items-center px-6 justify-between">
              <div className="flex items-center gap-2 font-bold text-xl tracking-tight text-[#39FF14]">
                <div className="w-6 h-6 rounded flex items-center justify-center bg-[#39FF14] text-[#053900] font-black text-sm">N</div>
                NutriMind <span className="font-light text-[#baccb0]">AI</span>
              </div>
              <nav className="hidden md:flex gap-6 text-label-md uppercase">
                <a href="/dashboard" className="transition-premium hover:text-[#39FF14]">Dashboard</a>
                <a href="/scanner" className="transition-premium hover:text-[#39FF14]">Scanner</a>
                <a href="/insights" className="transition-premium hover:text-[#39FF14]">Insights</a>
                <a href="/emergency" className="transition-premium hover:text-[#39FF14]">Emergency</a>
                <a href="/gamification" className="transition-premium hover:text-[#39FF14]">Ranks</a>
                <a href="/profile" className="transition-premium hover:text-[#39FF14]">Profile</a>
              </nav>
              <div>
                <button className="btn-primary px-5 py-2 rounded-lg text-label-md uppercase tracking-wider">
                  Sign In
                </button>
              </div>
            </div>
          </header>
          <main className="flex-1 container mx-auto px-4 py-12">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
