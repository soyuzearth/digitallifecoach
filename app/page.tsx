const programs = [
  { number: '01', title: '생성형 AI 실무 활용', lead: '반복 업무를 줄이고 결과물까지 완성하는 실습', description: 'ChatGPT와 다양한 생성형 AI 도구로 공고·자료 조사, 보고서와 홍보 문안 작성, 회의 정리, 자기소개서와 업무용 기획안을 직접 만들어봅니다.', meta: '2시간 특강 · 4~12시간 워크숍', tags: ['직장인', '공공기관', '청년'] },
  { number: '02', title: 'AI 콘텐츠 제작', lead: '기획부터 완성까지 경험하는 프로젝트 수업', description: 'AI 이미지, 숏폼, 홍보영상, 굿즈와 웹페이지를 직접 만들며 기관과 참여자의 이야기를 콘텐츠로 완성합니다.', meta: '4시간 원데이 · 다회차 프로젝트', tags: ['공공기관', '평생교육', '크리에이터'] },
  { number: '03', title: 'AI 창작·출판 프로젝트', lead: '나의 이야기를 책과 작품으로 만드는 과정', description: '동화책, 시화집, 북아트를 기획하고 AI로 글과 이미지를 제작해 전시, 인쇄와 POD 출판까지 연결합니다.', meta: '6~24시간 프로젝트', tags: ['도서관', '복지기관', '시민 작가'] },
  { number: '04', title: 'AI·미디어 리터러시', lead: '기술 활용과 비판적 사고를 함께 배우는 교육', description: '생성형 AI의 원리와 영향, 가짜뉴스와 팩트체크, 저작권과 디지털 시민성을 대상의 눈높이에 맞춰 다룹니다.', meta: '2시간 특강 · 학기형 과정', tags: ['청소년', '교사', '시민'] },
];

const cases = [
  { type: 'AI 실무 활용', title: '프롬프트 설계부터 보고서까지', result: '업무에 필요한 질문과 프롬프트를 설계하고, 자료 조사·보고서 작성과 AI 홍보 영상 제작 기획까지 연결', client: '고양산업진흥원 · 한국생산성본부 · 한국폴리텍대학' },
  { type: 'AI 콘텐츠', title: '브랜드 홍보영상 프로젝트', result: '기관의 목적과 메시지를 정리해 AI 이미지·영상 홍보 결과물 제작', client: '한국언론진흥재단 · 고양시청소년재단 · 구로여성인력개발센터 · 군포시미디어센터 · 가람도서관 외 다수' },
  { type: '청년 커리어', title: 'AI와 함께 쓰는 자기소개서', result: '경험 분석부터 직무 맞춤형 자기소개서와 지원 전략 완성', client: '하나금융그룹 · 인하대학교 · 대구경북첨단벤처기업연합회 외' },
  { type: 'AI 실무 활용', title: 'AI로 설계하는 디지털라이프', result: '퇴직 이후의 삶과 활동을 AI 도구로 구체화', client: '김포풍무도서관 · 용인시평생학습관 · 강남평생학습센터 외 다수' },
  { type: '교사·교육자 연수', title: '교육자를 위한 AI 리터러시', result: '수업 현장에 적용하는 AI 활용과 미디어 교육 사례', client: '서울시교육청 교육연수원 · 인천광역시교육청 · 경기도교육연수원 · 한국청소년활동진흥원 · 한국언론진흥재단 · 대전광역시교육청 외 다수' },
  { type: 'AI 창작·출판', title: '시민 작가 AI 동화책 제작', result: '스토리 기획부터 이미지 생성, 편집과 POD 출판까지', client: '용인수지도서관 · 강남시니어플라자 · 오송종합사회복지센터 · 서초구립종합사회복지관 · 수원호매실도서관 외 다수' },
];

const credentials = ['한국언론진흥재단 미디어교육사 1급', '서울시교육청 교육연수원 우수강사', '한국도서관협회 「길 위의 인문학」 강사', 'Prompt Engineering for ChatGPT 수료'];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="디지털라이프코칭센터 홈"><span className="brand-en"><span>Digital Life Coaching</span><span className="brand-center">Center</span></span><span className="brand-ko">디지털라이프코칭센터</span></a>
        <nav aria-label="주요 메뉴"><a href="#programs">프로그램</a><a href="#cases">교육 사례</a><a href="#about">강사 소개</a><a href="#contact" className="nav-cta">강의 문의</a></nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">APPLIED AI · DIGITAL LITERACY</p>
          <h1>AI 경험을<br /><em>설계합니다</em></h1>
          <p className="hero-description">기술을 이해로, 배움을 현장의<br />실행과 결과로 연결합니다.</p>
          <div className="hero-actions"><a href="https://slashpage.com/aistory" className="button button-primary curriculum-cta" target="_blank" rel="noopener noreferrer" aria-label="교육 커리큘럼 보기 (새 창)">교육 커리큘럼 보기 <span aria-hidden="true">↗</span></a><a href="#contact" className="button button-secondary">맞춤 교육 문의</a></div>
        </div>
        <aside className="profile-card" aria-label="강사 소개">
          <div className="profile-topline"><span>대표 강사</span><span className="status-dot">강의 문의 가능</span></div>
          <div className="profile-photo-wrap">
            <img className="profile-photo" src="/kim-mijin-profile-ivory.png" alt="김미진 디지털라이프코칭센터 대표 강사" />
          </div>
          <h2>김미진</h2><p>AI 활용·디지털 미디어 교육 전문가</p>
          <dl><div><dt>현재</dt><dd>디지털라이프코칭센터 대표</dd></div><div><dt>전문</dt><dd>AI 실무 · 업무 생산성 향상 · 콘텐츠 제작</dd></div><div><dt>저서</dt><dd>《인공지능 라이프 코칭》 외 2권</dd></div></dl>
        </aside>
      </section>

      <section className="trust-strip" aria-label="주요 경력">
        <div><strong>20년+</strong><span>개발 및 디지털 교육 현장 경험</span></div><div><strong>3권</strong><span>AI·디지털 교육 전문 저서</span></div><div><strong>다양한 세대</strong><span>청소년부터 시니어까지 맞춤 설계</span></div><div><strong>결과물 중심</strong><span>책·영상·굿즈·웹페이지 완성</span></div>
      </section>

      <section className="programs section" id="programs">
        <div className="section-heading"><div><p className="eyebrow">SIGNATURE PROGRAMS</p><h2>기관의 목적에 맞는<br />실전형 AI 교육</h2></div><div className="section-heading-side"><p>교육 대상과 목표, 운영 시간에 맞춰<br />특강부터 다회차 프로젝트까지 설계합니다.</p><div className="curriculum-callout"><p className="curriculum-hint">과정별 교육 내용과 운영 구성을 확인하세요</p><a className="curriculum-link" href="https://slashpage.com/aistory" target="_blank" rel="noopener noreferrer" aria-label="교육 커리큘럼 보기 (새 창)">교육 커리큘럼 보기 <span aria-hidden="true">↗</span></a></div></div></div>
        <div className="program-grid">{programs.map((program) => <article className="program-card" key={program.number}><div className="program-card-top"><span className="program-number">{program.number}</span><span className="program-meta">{program.meta}</span></div><h3>{program.title}</h3><strong>{program.lead}</strong><p>{program.description}</p><ul aria-label="추천 대상">{program.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul></article>)}</div>
      </section>

      <section className="method-section">
        <div className="section method-inner"><div className="method-intro"><p className="eyebrow light">TEACHING PRINCIPLES</p><h2>쉬운 이해에서<br />실제 실행까지</h2><p>기술을 설명하는 강의를 넘어, 참여자가 직접 해보고 자신만의 결과를 완성하도록 설계합니다.</p></div><ol className="method-list"><li><span>01</span><div><h3>대상의 언어로 설명합니다</h3><p>공공기관과 기업 실무에서 활용할 수 있도록 직장인의 업무 흐름과 익숙한 사례를 바탕으로 설명합니다.</p></div></li><li><span>02</span><div><h3>직접 만드는 과정으로 진행합니다</h3><p>듣고 끝나는 교육이 아니라 기획안, 보고서, 자기소개서, 홍보 영상과 같은 업무 결과물을 완성합니다.</p></div></li><li><span>03</span><div><h3>대상과 목적에 맞춰 난이도를 조정합니다</h3><p>청소년, 교사, 신중년과 시니어까지 디지털 경험을 살피고, 저작권·팩트체크·개인정보 보호도 함께 다룹니다.</p></div></li></ol></div>
      </section>

      <section className="section cases" id="cases">
        <div className="section-heading"><div><p className="eyebrow">PROJECT-BASED EDUCATION</p><h2>배움이 결과로 남는<br />대표 교육 사례</h2></div><p>현장의 요구와 참여자의 이야기를 반영해<br />매 과정에 맞는 경험을 디자인합니다.</p></div>
        <div className="case-grid">{cases.map((item, index) => <article className="case-card" key={item.title}><div className="case-index">0{index + 1}</div><p className="case-type">{item.type}</p><h3>{item.title}</h3><p className="case-result">{item.result}</p><p className="case-client">{item.client}</p></article>)}</div>
      </section>

      <section className="logo-band" aria-label="주요 출강 기관"><p>함께한 주요 기관</p><div><span>고양산업진흥원</span><span>서울특별시교육청 교육연수원</span><span>인천광역시교육청</span><span>경기도교육연수원</span><span>한국생산성본부</span><span>한국폴리텍대학</span><span>한국언론진흥재단</span><span>한국청소년활동진흥원</span><span>한국도서관협회</span><span>한국전파진흥원(RAPA)</span><span>한국문화예술교육진흥원</span><span>아산나눔재단</span><span>하나금융그룹</span><span>인하대학교</span><span>국민대학교</span><span>호남대학교</span><span>고양시청소년재단</span></div></section>

      <section className="section about" id="about">
        <div className="about-main"><p className="eyebrow">ABOUT THE INSTRUCTOR</p><h2>기술과 교육,<br /><em>두 현장을 이해하는 강사</em></h2><p className="about-lead">개발자로 시작해 디지털 리터러시 교육 연구와 현장 강의를 이어왔습니다. 기술의 원리를 이해하면서도 비전공자의 막막함을 알기에, 어렵지 않고 실제로 써먹을 수 있는 교육을 만듭니다.</p><div className="career-line"><div><strong>10년</strong><span>소프트웨어 개발 경험</span></div><div><strong>2018–현재</strong><span>디지털·미디어 교육 연구와 강의</span></div><div><strong>2023–현재</strong><span>디지털라이프코칭센터 대표</span></div></div></div>
        <aside className="credential-box"><h3>Credentials</h3><ul>{credentials.map((item) => <li key={item}>{item}</li>)}</ul><div className="books"><p>저서</p><strong>《인공지능 라이프 코칭》</strong><span>《챗GPT, 리터러시를 만나다》</span><span>《33개 웹&앱 활용한 스마트한 원격수업》</span></div></aside>
      </section>

      <section className="contact section" id="contact">
        <p className="eyebrow">EDUCATION INQUIRY</p><h2>우리 기관에 맞는<br />AI 교육을 함께 설계해보세요.</h2><p>대상, 인원, 희망 일정과 교육 목표를 알려주시면<br />목적에 맞는 프로그램을 제안드립니다.</p><div className="contact-actions"><a className="button contact-primary" href="mailto:soyuz.earth@gmail.com">이메일로 문의하기</a><a className="button contact-secondary" href="tel:01090832827">010-9083-2827</a></div><span className="contact-email">soyuz.earth@gmail.com</span>
      </section>

      <footer><div><a className="brand footer-brand" href="#top"><span className="brand-en"><span>Digital Life Coaching</span><span className="brand-center">Center</span></span><span className="brand-ko">디지털라이프코칭센터</span></a><p>AI를 삶과 일의 변화로 연결하는 교육 파트너</p></div><div className="footer-right"><p>김미진 · 디지털라이프코칭센터 대표</p><p>© 2026 Digital Life Coaching Center</p></div></footer>
    </main>
  );
}
