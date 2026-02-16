// app/layout.tsx
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import StoreProvider from './redux/provider';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Redux Toolkit Complete Example',
  description: 'A complete Redux implementation with counter and todos',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <StoreProvider>
          {children}
        </StoreProvider>
      </body>
    </html>
  );
}