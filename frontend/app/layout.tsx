import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Flowboard | Focused project planning',
  description: 'A simple, elegant Kanban board for focused project work.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
