import Image from 'next/image';

// 표지와 판매 페이지는 교보문고 기준. 표지를 바꾸려면 public/books의 파일을 바꾼다.
const books = [
  { title: '인공지능 라이프 코칭', role: '단독 저서', publisher: '커뮤니케이션북스', year: 2025, cover: '/books/life-coaching.jpg', height: 672, href: 'https://product.kyobobook.co.kr/detail/S000216515472' },
  { title: 'AI 시대 챗GPT 리터러시를 만나다', role: '공저', publisher: '광문각출판미디어', year: 2023, cover: '/books/chatgpt-literacy.jpg', height: 613, href: 'https://product.kyobobook.co.kr/detail/S000209669975' },
  { title: '스마트한 원격수업 (웹&앱 33 활용방법)', role: '공저', publisher: '성안당', year: 2021, cover: '/books/smart-remote-class.jpg', height: 619, href: 'https://product.kyobobook.co.kr/detail/S000000559958' },
];

export function BooksSection() {
  return (
    <section className="section books-section" aria-labelledby="books-title">
      <p className="eyebrow">PUBLICATIONS</p>
      <h2 id="books-title">저서로 증명하는 전문성</h2>
      <ul className="book-list">
        {books.map((book) => (
          <li key={book.title}>
            <a href={book.href} target="_blank" rel="noopener noreferrer" aria-label={`${book.title} 교보문고에서 보기 (새 창)`}>
              <Image src={book.cover} alt="" width={458} height={book.height} sizes="240px" />
              <strong>{book.title}</strong>
            </a>
            <span>{book.year} · {book.publisher}{book.role === '공저' && ' · 공저'}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
