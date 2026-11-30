import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'CutTrack — Food & Progress', description: 'A photo-first calorie and protein tracker built around your 100-day cut spreadsheet.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
