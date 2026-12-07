import type { MetadataRoute } from 'next';
import { UPDATED_AT } from './lib/learn';
import { SITE_URL } from './lib/site';

// 검색엔진에 알려 줄 페이지 목록. 새 페이지를 만들면 여기에 더한다.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/` },
    { url: `${SITE_URL}/reviews` },
    { url: `${SITE_URL}/learn`, lastModified: UPDATED_AT },
    { url: `${SITE_URL}/learn/ai-agent`, lastModified: UPDATED_AT },
  ];
}
