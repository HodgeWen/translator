export interface SiteRule {
  id: string;
  matches: (url: URL) => boolean;
  // 显式段落容器选择器：命中元素直接作为权威翻译单元（不受灰名单直接文本占比
  // 与行内子树节点上限约束），其严格后代不再被单独拆成翻译单元
  blockSelectors?: string[];
  // 排除这些选择器匹配的元素及其后代
  excludeSelectors?: string[];
  // 自定义排除逻辑：仅排除候选自身，后代候选仍独立判定（不同于 excludeSelectors 的祖先语义）
  shouldExclude?: (el: HTMLElement) => boolean;
}

import { githubRule } from './github';
import { twitterRule } from './twitter';
import { redditRule } from './reddit';
import { youtubeRule } from './youtube';
import { hackerNewsRule } from './hackernews';

export const siteRules: SiteRule[] = [
  githubRule,
  twitterRule,
  redditRule,
  youtubeRule,
  hackerNewsRule,
];

// 根据 URL 匹配活跃的网站规则
export function getActiveRules(urlStr: string): SiteRule[] {
  try {
    const url = new URL(urlStr);
    return siteRules.filter(rule => rule.matches(url));
  } catch {
    return [];
  }
}
