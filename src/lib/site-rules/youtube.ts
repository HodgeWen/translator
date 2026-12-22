import type { SiteRule } from './index';

// YouTube 站点规则：评论正文与视频简介使用自定义元素 yt-attributed-string（内部多为
// span / a / img 表情混合），显式声明为整段容器可避免拆句；同时排除顶栏、侧边栏、
// 频道名、时间、点赞数等非正文 UI。
export const youtubeRule: SiteRule = {
  id: 'youtube',
  matches: (url) =>
    url.hostname === 'youtube.com' ||
    url.hostname === 'www.youtube.com' ||
    url.hostname === 'm.youtube.com',
  blockSelectors: [
    'yt-attributed-string#content-text', // 评论正文
    'ytd-text-inline-expander yt-attributed-string', // 视频简介正文
  ],
  excludeSelectors: [
    '#masthead-container', // 顶部搜索与导航栏
    'ytd-mini-guide-renderer', // 左侧折叠导航
    'tp-yt-app-drawer', // 左侧展开抽屉导航
    '#author-text', // 评论作者名（旧版 DOM）
    '#header-author', // 评论作者名 / 发布时间外层（新版 ytd-comment-view-model）
    '#published-time-text', // 评论发布时间
    '#vote-count-middle', // 评论点赞数
    '#toolbar', // 评论点赞/回复操作栏
    'ytd-channel-name', // 频道名称
    '#metadata-line', // 播放量 / 发布时间元数据行
    'ytd-thumbnail-overlay-time-status-renderer', // 缩略图时长角标
    'ytd-menu-renderer', // 更多操作菜单
  ],
};
