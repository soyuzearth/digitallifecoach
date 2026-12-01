// 네이버 블로그 RSS에서 새 강의 후기 후보를 data/reviews.json에 더한다.
// 이미 있는 항목은 건드리지 않는다. (손으로 고친 대상·주제·show 값을 지키기 위해)
// 사용법: node scripts/collect-reviews.mjs            (인터넷에서 읽기)
//         node scripts/collect-reviews.mjs blog.xml   (저장한 파일에서 읽기)
import { readFile, writeFile } from 'node:fs/promises';

const FEED_URL = 'https://rss.blog.naver.com/bingomijin.xml';
const OUTPUT = new URL('../data/reviews.json', import.meta.url);

const LECTURE_CATEGORIES = [
  'AI 동화책/시화집/굿즈',
  'AI 바이브코딩/업무 활용',
  'AI 미디어리터러시/AI 영상',
  '디지털리터러시/디지털코칭',
];

const TARGET_RULES = {
  staff: /교육청|교사|교원|연수|진흥원|공무원|직원/,
  univ: /대학|취업|청년|기업/,
  library: /도서관|평생학습|시니어|신중년/,
  youth: /청소년|초등|중등|고등|학생봉사/,
};

const TOPIC_RULES = {
  report: /보고서|업무 ?생산성/,
  vibe: /바이브 ?코딩/,
  agent: /에이전트|클로드 ?코드|코덱스/,
  resume: /자기소개서|자소서/,
  study: /학습 ?활용|학습 ?도구|학습법/,
  creative: /동화|시화|시쓰기|시와 |굿즈|북커버|북아트|뮤직비디오|영상|숏폼|영화/,
  media: /리터러시|저작권|팩트체크|가짜뉴스/,
};

function readTag(block, tag) {
  const match = block.match(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`));
  if (!match) return '';
  return match[1].replace(/^\s*<!\[CDATA\[/, '').replace(/\]\]>\s*$/, '').trim();
}

const matchRules = (rules, text) => Object.keys(rules).filter((key) => rules[key].test(text));

function toReview(block) {
  const title = readTag(block, 'title');
  const link = (readTag(block, 'guid') || readTag(block, 'link')).split('?')[0];
  const published = new Date(readTag(block, 'pubDate'));
  const isLectureCategory = LECTURE_CATEGORIES.includes(readTag(block, 'category'));
  const hasBracket = title.startsWith('[');

  if (!title || !link.startsWith('https://blog.naver.com/') || Number.isNaN(published.getTime())) return null;
  if (!isLectureCategory && !hasBracket) return null;

  const titleAndTags = `${title} ${readTag(block, 'tag')}`;
  const targets = matchRules(TARGET_RULES, title);
  const topics = matchRules(TOPIC_RULES, title);

  return {
    title,
    // 한국 시간 기준 날짜
    date: new Date(published.getTime() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10),
    link,
    targets: targets.length ? targets : matchRules(TARGET_RULES, titleAndTags),
    topics: topics.length ? topics : matchRules(TOPIC_RULES, titleAndTags),
    show: isLectureCategory && hasBracket,
  };
}

async function readFeed(path) {
  if (path) return readFile(path, 'utf8');
  const response = await fetch(FEED_URL, { signal: AbortSignal.timeout(30_000) });
  if (!response.ok) throw new Error(`RSS를 읽지 못했습니다: HTTP ${response.status}`);
  return response.text();
}

const xml = await readFeed(process.argv[2]);
const blocks = xml.match(/<item>[\s\S]*?<\/item>/g) ?? [];
if (blocks.length === 0) throw new Error('RSS에서 글을 하나도 찾지 못했습니다.');

const existing = await readFile(OUTPUT, 'utf8').then(JSON.parse, (error) => {
  if (error.code === 'ENOENT') return [];
  throw error;
});
const known = new Set(existing.map((review) => review.link));
const added = blocks.map(toReview).filter((review) => review && !known.has(review.link));

if (added.length > 0) {
  const merged = [...existing, ...added].sort((a, b) => b.date.localeCompare(a.date));
  await writeFile(OUTPUT, `${JSON.stringify(merged, null, 2)}\n`);
}
console.log(`RSS 글 ${blocks.length}개, 새 후보 ${added.length}개`);
