import { BLOG_URL, EMAIL, PHONE } from './contact';

// 사이트 대표 주소. 실제 사이트는 www 주소로 열린다.
export const SITE_URL = 'https://www.digitallifecoach.kr';
export const SITE_NAME = '디지털라이프코칭센터';

// 구조화 데이터(JSON-LD): 검색엔진과 AI가 읽는 "기계용 소개서".
// 화면에 이미 공개한 사실만 쓴다. 새 사실을 지어내지 않는다.
export const PERSON_ID = `${SITE_URL}/#person`;
export const ORG_ID = `${SITE_URL}/#organization`;

export const BOOKS = [
  { title: '인공지능 라이프 코칭', publisher: '커뮤니케이션북스', year: 2025, url: 'https://product.kyobobook.co.kr/detail/S000216515472' },
  { title: 'AI 시대 챗GPT 리터러시를 만나다', publisher: '광문각출판미디어', year: 2023, url: 'https://product.kyobobook.co.kr/detail/S000209669975' },
  { title: '스마트한 원격수업 (웹&앱 33 활용방법)', publisher: '성안당', year: 2021, url: 'https://product.kyobobook.co.kr/detail/S000000559958' },
];

export const siteGraph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: '김미진',
      jobTitle: 'AI·디지털 교육 전문가',
      description: '개발자로 시작해 디지털 리터러시 교육 연구와 현장 강의를 이어 온 AI 활용 강사. 디지털라이프코칭센터 대표.',
      url: `${SITE_URL}/#about`,
      image: `${SITE_URL}/kim-mijin-profile.jpg`,
      worksFor: { '@id': ORG_ID },
      knowsAbout: ['AI 활용 교육', 'AI 에이전트', '생성형 AI', '디지털 리터러시', '디지털 미디어 교육', '콘텐츠 제작'],
      sameAs: [BLOG_URL],
    },
    {
      '@type': 'EducationalOrganization',
      '@id': ORG_ID,
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/favicon.svg`,
      founder: { '@id': PERSON_ID },
      description: '공공기관·교육기관 맞춤형 AI 활용, 콘텐츠 제작, 디지털 미디어 리터러시 교육',
      email: EMAIL,
      telephone: PHONE,
      areaServed: 'KR',
      sameAs: [BLOG_URL],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      inLanguage: 'ko-KR',
      publisher: { '@id': ORG_ID },
    },
    ...BOOKS.map((book) => ({
      '@type': 'Book',
      name: book.title,
      author: { '@id': PERSON_ID },
      publisher: { '@type': 'Organization', name: book.publisher },
      datePublished: String(book.year),
      inLanguage: 'ko',
      url: book.url,
    })),
  ],
};

/** 구조화 데이터를 페이지에 넣는다. `<`를 바꿔 써서 스크립트가 중간에 끊기지 않게 한다. */
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}
