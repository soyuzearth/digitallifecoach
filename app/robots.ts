import type { MetadataRoute } from 'next';
import { SITE_URL } from './lib/site';

// 검색엔진과 AI 수집 로봇에게 "모든 페이지를 읽어도 된다"고 알린다. (2026-12-07 사용자 결정: AI 로봇 허용)
// AI 로봇 이름은 '*'에 이미 포함되지만, 허용 의도를 분명히 하려고 따로 적는다.
const AI_BOTS = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'Yeti'];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/' },
      { userAgent: AI_BOTS, allow: '/' },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
