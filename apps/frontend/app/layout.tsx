import './globals.css';
import { ReactNode } from 'react';
import QueryProvider from '../src/providers/QueryProvider';
import Link from 'next/link';

export const metadata = {
  title: 'MyMovieApp',
  description: 'Search movies and save favorites'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <QueryProvider>
          <header className="site-header">
            <div className="site-header-inner">
              <div className="flex items-center gap-4">
                <Link href="/" className="site-logo">
                  MyMovieApp
                </Link>
                <nav className="site-nav" aria-label="Main navigation">
                  <Link href="/search" className="nav-link">Search</Link>
                  <Link href="/favorites" className="nav-link">Favorites</Link>
                </nav>
              </div>

              <div className="flex items-center gap-2">
                <Link href="/search" className="btn-primary">
                  Search movies
                </Link>
              </div>
            </div>
          </header>

          <main className="main-content container">
            {children}
          </main>
        </QueryProvider>
      </body>
    </html>
  );
}
