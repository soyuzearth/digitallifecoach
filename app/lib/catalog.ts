import labels from '../../data/labels.json';
import reviewData from '../../data/reviews.json';

export type TargetKey = keyof typeof labels.targets;
export type TopicKey = keyof typeof labels.topics;

export const targetLabels: Record<string, string> = labels.targets;
export const topicLabels: Record<string, string> = labels.topics;

// show가 true인 글만 화면에 나간다.
export const reviews = reviewData.filter((review) => review.show).sort((a, b) => b.date.localeCompare(a.date));

type Course = {
  title: string;
  tagline?: string; // 첫 화면 대상별 카드에서 과정 이름 아래에 나오는 부제
  topic: TopicKey;
  isNew?: boolean;
  summary?: string;
  learn?: string[];
  output?: string;
  tools?: string;
  who: string; // 안내에 보여주는 수강 대상
  posts?: string[]; // 블로그 글 번호. 공개(show: true)한 글만 링크로 나간다.
  postTitles?: Record<string, string>; // 교육 안내의 링크 글자를 블로그 제목과 다르게 쓸 때만 넣는다. (글 번호: 글자)
};

// 안내글은 블로그 후기, 기존 홈페이지, 커리큘럼 페이지(slashpage.com/aistory)에 적힌 내용만 쓴다.
// 근거가 없는 항목(시간, 금액, 실적 등)은 비워 둔다.
const report: Course = {
  title: '프롬프트 설계부터 보고서, 웹사이트, 영상까지',
  tagline: '보고서 한 편이 PPT, 발표 영상, 웹페이지로! 제미나이 하나로 끝까지',
  who: '공공기관 직원, 직장인, 청년',
  topic: 'report',
  summary: '자료 조사부터 보고서, 홍보물까지 제미나이 하나로 끝내는 실무 교육',
  learn: ['보고서, PPT, 발표 영상, 웹페이지까지 제미나이 100% 활용하기', '업무용 프롬프트 대화법 실습', '자료 조사부터 보고서·기획안 작성까지', '홍보 문안, 카드뉴스, AI 이미지·홍보 영상 기획'],
  output: '보고서, 발표 슬라이드(PPT), AI 내레이션 발표 영상, 웹 대시보드',
  tools: '제미나이, 챗GPT',
  posts: ['224514009852', '224413861897'],
  postTitles: { '224514009852': '제미나이 100% 활용, 구글 워크스페이스 연동과 문서, PPT 발표, 영상, 대시보드 원스톱 제작기' },
};
const vibe: Course = {
  title: 'AI 바이브코딩',
  who: '청소년, 대학생, 직원·교원 연수, 신중년·시니어',
  topic: 'vibe',
  summary: '코드를 직접 짜는 대신 원하는 것을 말로 설명해 만드는 실습입니다.',
  learn: ['만들고 싶은 것을 AI에게 설명하기', '생성형 AI로 웹사이트와 게임 만들기', '교사 연수에서는 수업에 쓸 AI 도구 만들기'],
  output: '웹페이지, 게임, 수업용 도구',
  tools: '제미나이, 구글 AI 스튜디오',
  posts: ['224417836012', '224395148172', '224323455152'],
};
// 새 과정: 후기가 없다. 안내 내용은 강사가 요청해 넣은 제안안이다.
const agent: Course = {
  title: '코딩 몰라도 시작하는 AI 에이전트 업무 자동화 (클로드 코드·챗GPT 코덱스 기초)',
  who: '공공기관 직원·교원',
  topic: 'agent',
  isNew: true,
  summary: '코딩을 몰라도 AI에게 일을 맡겨 반복 업무를 줄이는 방법을 배웁니다.',
  learn: ['AI 에이전트(시키면 여러 단계를 알아서 처리하는 AI) 이해하기', '클로드 코드와 챗GPT 코덱스 기초 사용법', '파일 정리, 자료 요약, 보고서 초안 등 업무 자동화 실습', '개인정보·보안 주의사항과 결과 확인하기'],
  output: '내 업무에 쓸 작은 자동화 1개',
  tools: '클로드 코드, 챗GPT 코덱스',
};
const resume: Course = {
  title: 'AI와 자기소개서 쓰기',
  who: '대학생, 취업을 준비하는 청년',
  topic: 'resume',
  summary: 'AI가 써 준 글을 그대로 내지 않고, 내 경험이 담긴 글로 완성하는 취업 특강입니다.',
  learn: ['내 경험 먼저 정리하기', '챗GPT 프로젝트와 메타 프롬프트 활용', '직무 맞춤형 자기소개서와 지원 전략', '자기소개서부터 면접 준비까지 AI 활용법'],
  output: '직무 맞춤형 자기소개서',
  tools: '챗GPT',
  posts: ['224463626307', '224438124841', '224027856755'],
};
const study: Course = {
  title: '대학생·청소년 AI 학습법',
  who: '대학생, 청소년',
  topic: 'study',
  summary: 'AI를 많이 쓰는 것에서 잘 쓰는 것으로 넘어가는 학습 교육입니다.',
  learn: ['원하는 목표를 AI에게 효과적으로 전달하기', '챗GPT 프로젝트, 클로드·제미나이 스킬 활용', '나만의 AI 학습 도구 만들기'],
  output: '나만의 AI 학습 도구',
  tools: '챗GPT, 클로드, 제미나이',
  posts: ['224473463941', '224466141513'],
};
const poem: Course = {
  title: 'AI 시화집',
  who: '도서관·평생학습관 이용자, 신중년·시니어',
  topic: 'creative',
  summary: '한 편의 시와 그림으로 부담 없이 참여하는 창작 수업입니다.',
  learn: ['AI와 함께 시 쓰기', 'AI로 시화 그리기', '작품을 인쇄물로 완성하고 전시하기'],
  output: '시화 캔버스 액자, 엽서, 시화집',
  posts: ['224487240461', '224248154563'],
};
const storybook: Course = {
  title: 'AI 동화책',
  who: '도서관·평생학습관 이용자, 신중년·시니어',
  topic: 'creative',
  summary: 'AI 초보자도 실물 책 한 권을 완성하는 과정입니다.',
  learn: ['챗GPT(또는 클로드)로 이야기 쓰기', '미드저니로 삽화 만들기', '캔바로 편집하기', 'AI 저작권 안내', '인쇄와 POD(주문하면 찍는 방식) 출판 안내'],
  output: '동화책(실물 도서)',
  tools: '챗GPT, 미드저니, 캔바',
  posts: ['224344329805', '224200310830', '224050490146'],
};
const oneDay: Course = {
  title: 'AI 아트 원데이 클래스',
  who: '도서관·평생학습관, 학교',
  topic: 'creative',
  summary: '하루 수업으로 나만의 작품을 만드는 체험 수업입니다.',
  learn: ['새해 다짐을 AI와 계획하고 그림으로 표현하기', '책 제목을 뽑아 나만의 북커버 만들기', 'AI 그림으로 슈링클스 굿즈 만들기'],
  output: '주제에 따라 북커버, 미니 엽서, 슈링클스 굿즈',
  tools: '미드저니 등 생성형 AI',
  posts: ['224477328264', '224337373608'],
};
const musicVideo: Course = {
  title: '초등 AI 뮤직비디오',
  who: '초등학생',
  topic: 'creative',
  summary: '목표를 정하고 기획부터 완성까지 AI와 함께하는 초등 프로그램입니다.',
  learn: ['AI 뮤직비디오 기획하기', '손글씨 활동', '팀을 이뤄 협업해 완성하기'],
  output: 'AI 뮤직비디오',
  posts: ['224482824911'],
};

const mediaLiteracy: Course = {
  title: '미디어 리터러시',
  who: '초·중·고 학생, 교사, 도서관·평생학습관 이용자(신중년·시니어 포함)',
  topic: 'media',
  summary: '기술 활용과 비판적 사고를 함께 배우는 교육입니다.',
  learn: ['생성형 AI의 원리와 영향', '가짜뉴스와 팩트체크', '저작권과 디지털 시민성', '청소년을 위한 비판적 미디어 읽기'],
  posts: ['224116995594', '224278063573', '224344164553'],
};

const aiLiteracy: Course = {
  title: 'AI 리터러시',
  who: '중·고등학생',
  topic: 'media',
  summary: '지속가능발전목표(SDGs)를 이해하고 AI로 콘텐츠를 만드는 교육입니다.',
  learn: ['지속가능발전목표(SDGs)의 이해', 'AI 시대 미디어 바로 읽기', 'AI 프롬프트의 이해', 'AI 콘텐츠 제작'],
  posts: ['223889862327', '223855281075'],
};

export const audiences: { key: TargetKey; courses: Course[] }[] = [
  { key: 'staff', courses: [report, vibe, agent, mediaLiteracy] },
  { key: 'univ', courses: [resume, study, vibe] },
  { key: 'library', courses: [poem, storybook, oneDay, vibe, mediaLiteracy] },
  { key: 'youth', courses: [vibe, study, musicVideo, mediaLiteracy, aiLiteracy] },
];

type Review = (typeof reviews)[number];
const hasTopic = (review: Review, ...topics: TopicKey[]) => topics.some((topic) => review.topics.includes(topic));

// 첫 화면의 프로그램 4개. 새로 수집한 글도 주제나 제목 낱말로 자동으로 들어온다.
export const programs: { key: string; title: string; courses: Course[]; match: (review: Review) => boolean }[] = [
  { key: 'work', title: '생성형 AI 실무 활용', courses: [report, vibe, agent, resume, study], match: (review) => hasTopic(review, 'report', 'vibe', 'agent', 'resume', 'study') },
  { key: 'content', title: 'AI 콘텐츠 제작', courses: [vibe, musicVideo, oneDay], match: (review) => hasTopic(review, 'vibe') || (!hasTopic(review, 'report') && /영상|숏폼|영화|뮤직비디오|굿즈/.test(review.title)) },
  { key: 'publish', title: 'AI 창작·출판 프로젝트', courses: [storybook, poem, oneDay], match: (review) => /동화|시화|시쓰기|시와 |북아트|북커버/.test(review.title) },
  { key: 'literacy', title: 'AI·미디어 리터러시', courses: [mediaLiteracy, aiLiteracy], match: (review) => hasTopic(review, 'media') },
];

// 대상과 주제를 함께 담아, 하나를 바꿔도 다른 선택이 유지되게 한다.
export function reviewsHref(target?: string, program?: string) {
  const query = new URLSearchParams();
  if (target) query.set('target', target);
  if (program) query.set('program', program);
  return query.size ? `/reviews?${query}` : '/reviews';
}

export function coursePosts(course: Course) {
  return (course.posts ?? []).flatMap((id) => reviews.filter((review) => review.link.endsWith(`/${id}`)).map((review) => ({ ...review, title: course.postTitles?.[id] ?? review.title })));
}
