import Link from 'next/link';

export function Brand({ className = 'brand' }: { className?: string }) {
  return (
    <Link className={className} href="/" aria-label="디지털라이프코칭센터 홈"><span className="brand-en"><span>Digital Life Coaching</span><span className="brand-center">Center</span></span><span className="brand-ko">디지털라이프코칭센터</span></Link>
  );
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <Brand />
      <nav aria-label="주요 메뉴"><Link href="/#programs">프로그램</Link><Link href="/#cases">교육 사례</Link><Link href="/reviews" className="nav-keep">강의 후기</Link><Link href="/learn" className="nav-keep">AI 배움터</Link><Link href="/#about">강사 소개</Link><Link href="/#contact" className="nav-cta">강의 문의</Link></nav>
    </header>
  );
}
