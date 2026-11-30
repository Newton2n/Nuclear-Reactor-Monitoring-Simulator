import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Reactor Monitor — Educational OOP Simulator',
  description:
    'Educational full-stack OOP simulator built with Next.js, TypeScript, and Python FastAPI.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
