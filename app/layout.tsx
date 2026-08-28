import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://digitallifecoach.kr'),
  title: '김미진 | AI·디지털 교육 전문가',
  description: '공공기관·교육기관 맞춤형 AI 활용, 콘텐츠 제작, 디지털 미디어 리터러시 교육',
  openGraph: {
    title: '김미진 | AI·디지털 교육 전문가',
    description: 'AI를 배우는 시간을, 변화가 시작되는 경험으로. 기관 맞춤형 AI·디지털 교육',
    url: 'https://digitallifecoach.kr',
    siteName: '디지털라이프코칭센터',
    locale: 'ko_KR',
    type: 'website',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: '김미진 AI·디지털 교육 전문가' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: '김미진 | AI·디지털 교육 전문가',
    description: 'AI를 배우는 시간을, 변화가 시작되는 경험으로.',
    images: ['/og.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
