import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '你好 | 欢迎',
  description: '一个用中文问候的网页体验'
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-Hans">
      <body>{children}</body>
    </html>
  );
}
