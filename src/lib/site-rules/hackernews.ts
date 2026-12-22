import type { SiteRule } from './index';

// Hacker News 站点规则：HN 大量使用 table/td 布局，而 TD 属于白名单标签，
// 需排除序号、作者、分数、时间、域名后缀与页眉页脚等元数据单元格。
export const hackerNewsRule: SiteRule = {
  id: 'hackernews',
  matches: (url) => url.hostname === 'news.ycombinator.com',
  // 标题链接单独作为翻译单元（TD 直接文本占比为 0 会被子节点夺权抑制），
  // 避免整格翻译时把标题后的域名后缀 (example.com) 一并翻进去。
  blockSelectors: ['.titleline > a'],
  excludeSelectors: [
    '.pagetop', // 顶部导航栏
    'td:has(> .pagetop)', // 导航栏外层单元格（TD 是白名单标签，只排除内部 span 拦不住父级）
    '.subtext', // 分数 / 作者 / 时间 / 评论数元数据行
    '.comhead', // 评论作者 / 时间 / 折叠链接头
    'div:has(> .comhead)', // 评论头外层 div（无 class，inline-only 会被当作段落收录）
    '.sitebit', // 标题后的来源域名括号
    '.votelinks', // 投票箭头列
    '.rank', // 序号列
    '.reply', // 评论底部 reply 链接
    '.yclinks', // 页脚链接
    'td:has(.yclinks)', // 页脚外层单元格兜底
  ],
};
