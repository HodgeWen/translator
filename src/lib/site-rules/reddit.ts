import type { SiteRule } from './index';

// Reddit 站点规则（覆盖新版 Shreddit Web Components 与 old.reddit.com）：
// 排除评论头、用户名、投票操作栏、广告与侧栏等 UI 噪音，保留帖子标题与正文/评论段落。
export const redditRule: SiteRule = {
  id: 'reddit',
  matches: (url) =>
    url.hostname === 'reddit.com' ||
    url.hostname === 'www.reddit.com' ||
    url.hostname === 'old.reddit.com',
  excludeSelectors: [
    // 新版 Shreddit 评论头 / 作者信息 / 操作栏 / 侧栏 / 广告
    '[slot="commentMeta"]',
    '[slot="credit-bar"]',
    'shreddit-comment-action-row',
    'shreddit-post-overflow-menu',
    'shreddit-ad-post',
    'reddit-sidebar-nav',
    'community-highlight-carousel',
    'aside',
    // old.reddit.com 评论元信息 / 操作按钮 / 投票分值 / 侧栏
    '.tagline',
    '.flat-list.buttons',
    '.score',
    '.side',
  ],
};
