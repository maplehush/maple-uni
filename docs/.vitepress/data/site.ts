export const SITE_CONFIG = {
  name: 'maple-uni',
  title: 'maple-uni · Uni-app Vue 3 小程序组件库',
  description: '面向微信与支付宝小程序的 Vue 3 + TypeScript + Sass 现代化组件库',
  base: typeof process !== 'undefined' ? process.env.DOCS_BASE || '/ui/uni/' : import.meta.env.BASE_URL,
  /** 源码仓库地址（可按需替换为正式地址） */
  githubUrl: 'https://github.com/maplehush/maple-uni',
  /** 姊妹站链接（可选） */
  weappDocsUrl: 'https://static.maplehush.cn/ui/weapp/',
} as const;
