export type DemoCategoryKey = 'basic' | 'form' | 'display' | 'navigation' | 'feedback' | 'status';

export interface DemoComponentMeta {
  id: string;
  name: string;
  title: string;
  tag: string;
  desc: string;
}

export interface DemoCategoryMeta {
  key: DemoCategoryKey;
  title: string;
  enTitle: string;
  desc: string;
  icon: string;
  pagePath: string;
  items: DemoComponentMeta[];
}

export type DemoCategoryGroup = DemoCategoryMeta;

export const DEMO_CATEGORIES: DemoCategoryMeta[] = [
  /* 1. 基础组件（9 套） */
  {
    key: 'basic',
    enTitle: 'Basic',
    title: '基础组件',
    desc: '按钮、图标、布局与基础交互',
    icon: 'layout-grid',
    pagePath: '/pages-demo/basic/index',
    items: [
      {
        id: 'config-provider',
        name: 'ConfigProvider',
        title: '全局配置',
        tag: 'm-config-provider',
        desc: '全局主题、Token 覆写与弹层主题穿透',
      },
      {
        id: 'text',
        name: 'Text',
        title: '文本',
        tag: 'm-text',
        desc: '语义色、格式化与复制交互',
      },
      {
        id: 'layout',
        name: 'Layout',
        title: '布局',
        tag: 'm-row / m-col',
        desc: '24 栅格、间距、偏移和弹性对齐',
      },
      {
        id: 'link',
        name: 'Link',
        title: '链接',
        tag: 'm-link',
        desc: '语义链接与原生路由跳转',
      },
      {
        id: 'button',
        name: 'Button',
        title: '按钮',
        tag: 'm-button',
        desc: '多种类型、主题、尺寸与状态交互',
      },
      {
        id: 'icon',
        name: 'Icon',
        title: '图标',
        tag: 'm-icon',
        desc: 'Lucide 按需裁剪字体图标引擎',
      },
      {
        id: 'divider',
        name: 'Divider',
        title: '分割线',
        tag: 'm-divider',
        desc: '极细实线、虚线与左中右文案对齐',
      },
      {
        id: 'loading',
        name: 'Loading',
        title: '加载',
        tag: 'm-loading',
        desc: '环形与极光双风格加载指示器',
      },
      {
        id: 'transition',
        name: 'Transition',
        title: '过渡动画',
        tag: 'm-transition',
        desc: '双帧挂载、九种标准过渡与退出卸载',
      },
    ],
  },

  /* 2. 表单组件（17 套） */
  {
    key: 'form',
    enTitle: 'Form',
    title: '表单组件',
    desc: '输入、选择器、日历与上传',
    icon: 'sliders-horizontal',
    pagePath: '/pages-demo/form/index',
    items: [
      {
        id: 'code-input',
        name: 'CodeInput',
        title: '验证码输入',
        tag: 'm-code-input',
        desc: '整段输入、掩码与虚拟键盘联动',
      },
      {
        id: 'keyboard',
        name: 'Keyboard',
        title: '键盘',
        tag: 'm-keyboard',
        desc: '数字、身份证与车牌号多模式键盘',
      },
      {
        id: 'slider',
        name: 'Slider',
        title: '滑动选择器',
        tag: 'm-slider',
        desc: '滑动条、步长与悬浮数值气泡',
      },
      {
        id: 'rate',
        name: 'Rate',
        title: '评分',
        tag: 'm-rate',
        desc: '星级评分、半星与只读禁用态',
      },
      {
        id: 'calendar',
        name: 'Calendar',
        title: '日历',
        tag: 'm-calendar',
        desc: '单选、多选、区间与日期角标',
      },
      {
        id: 'picker',
        name: 'Picker',
        title: '选择器',
        tag: 'm-picker',
        desc: '底部选择与受控值交互',
      },
      {
        id: 'date-time-picker',
        name: 'DateTimePicker',
        title: '时间选择器',
        tag: 'm-date-time-picker',
        desc: '底部选择与受控值交互',
      },
      {
        id: 'cascader',
        name: 'Cascader',
        title: '级联选择器',
        tag: 'm-cascader',
        desc: '底部选择与受控值交互',
      },
      {
        id: 'form',
        name: 'Form',
        title: '表单',
        tag: 'm-form',
        desc: '表单布局、必填与异步规则校验',
      },
      {
        id: 'switch',
        name: 'Switch',
        title: '开关',
        tag: 'm-switch',
        desc: '受控/非受控切换、三档尺寸与加载态',
      },
      {
        id: 'input',
        name: 'Input',
        title: '输入框',
        tag: 'm-input',
        desc: '前缀图标、清除、密码显隐与错误提示',
      },
      {
        id: 'textarea',
        name: 'Textarea',
        title: '多行文本',
        tag: 'm-textarea',
        desc: '字数统计、自适应高度与边框模式',
      },
      {
        id: 'search',
        name: 'Search',
        title: '搜索框',
        tag: 'm-search',
        desc: '胶囊/圆角搜索栏、一键清除与动作区',
      },
      {
        id: 'checkbox',
        name: 'Checkbox',
        title: '复选框',
        tag: 'm-checkbox',
        desc: '独立勾选或分组多选，支持方形与圆形',
      },
      {
        id: 'radio',
        name: 'Radio',
        title: '单选框',
        tag: 'm-radio',
        desc: '分组单选、对勾与按钮组形态',
      },
      {
        id: 'stepper',
        name: 'Stepper',
        title: '步进器',
        tag: 'm-stepper',
        desc: '步长增减、最值限制与禁用态',
      },
      {
        id: 'upload',
        name: 'Upload',
        title: '上传',
        tag: 'm-upload',
        desc: '多图网格、全屏预览、删除与状态遮罩',
      },
    ],
  },

  /* 3. 数据展示（14 套） */
  {
    key: 'display',
    enTitle: 'Display',
    title: '数据展示',
    desc: '列表、标签、图片与进度展示',
    icon: 'layers',
    pagePath: '/pages-demo/display/index',
    items: [
      {
        id: 'watermark',
        name: 'Watermark',
        title: '水印',
        tag: 'm-watermark',
        desc: '离屏绘制与无交互遮挡覆盖',
      },
      {
        id: 'album',
        name: 'Album',
        title: '相册',
        tag: 'm-album',
        desc: '自适应网格与高清图预览',
      },
      {
        id: 'scroll-list',
        name: 'ScrollList',
        title: '滚动列表',
        tag: 'm-scroll-list',
        desc: '纵向、横向滚动与联动进度指示条',
      },
      {
        id: 'paging-list',
        name: 'PagingList',
        title: '分页列表',
        tag: 'm-paging-list',
        desc: '三种布局、下拉刷新与二维分页控制器',
      },
      {
        id: 'count-down',
        name: 'CountDown',
        title: '倒计时',
        tag: 'm-count-down',
        desc: '动态计时、毫秒级与方块圆角风格',
      },
      {
        id: 'grid',
        name: 'Grid',
        title: '宫格',
        tag: 'm-grid',
        desc: '布局与交互展示',
      },
      {
        id: 'cell',
        name: 'Cell',
        title: '单元格',
        tag: 'm-cell',
        desc: '通栏或分组列表项、说明与箭头',
      },
      {
        id: 'tag',
        name: 'Tag',
        title: '标签',
        tag: 'm-tag',
        desc: '多主题、浅底/实心/描边与可关闭标签',
      },
      {
        id: 'badge',
        name: 'Badge',
        title: '徽标',
        tag: 'm-badge',
        desc: '小红点、数字角标与 99+ 封顶',
      },
      {
        id: 'avatar',
        name: 'Avatar',
        title: '头像',
        tag: 'm-avatar',
        desc: '圆形/圆角矩形、三档尺寸与头像组',
      },
      {
        id: 'image',
        name: 'Image',
        title: '图片',
        tag: 'm-image',
        desc: '渐进式加载、圆角与占位兜底',
      },
      {
        id: 'swiper',
        name: 'Swiper',
        title: '轮播图',
        tag: 'm-swiper',
        desc: '三套自定义指示器与露边卡片缩放',
      },
      {
        id: 'progress',
        name: 'Progress',
        title: '进度条',
        tag: 'm-progress',
        desc: '线形与环形双风格进度展示',
      },
      {
        id: 'collapse',
        name: 'Collapse',
        title: '折叠面板',
        tag: 'm-collapse',
        desc: '手风琴与多开折叠内容区',
      },
    ],
  },

  /* 4. 导航组件（11 套） */
  {
    key: 'navigation',
    enTitle: 'Navigation',
    title: '导航组件',
    desc: '顶栏、流程步骤、索引与底部导航',
    icon: 'compass',
    pagePath: '/pages-demo/navigation/index',
    items: [
      {
        id: 'fab',
        name: 'Fab',
        title: '悬浮按钮',
        tag: 'm-fab',
        desc: '视图层拖拽与贴边吸附菜单',
      },
      {
        id: 'dropdown-menu',
        name: 'DropdownMenu',
        title: '下拉菜单',
        tag: 'm-dropdown-menu',
        desc: '精准底边展开与自定义筛选',
      },
      {
        id: 'sticky',
        name: 'Sticky',
        title: '吸顶容器',
        tag: 'm-sticky',
        desc: '布局与交互展示',
      },
      {
        id: 'steps',
        name: 'Steps',
        title: '步骤条',
        tag: 'm-steps',
        desc: '导航与流程交互',
      },
      {
        id: 'side-bar',
        name: 'SideBar',
        title: '侧边栏',
        tag: 'm-side-bar',
        desc: '导航与流程交互',
      },
      {
        id: 'index-list',
        name: 'IndexList',
        title: '索引列表',
        tag: 'm-index-list',
        desc: '导航与流程交互',
      },
      {
        id: 'navbar',
        name: 'Navbar',
        title: '导航栏',
        tag: 'm-navbar',
        desc: '自适应状态栏与胶囊避让顶栏',
      },
      {
        id: 'tabbar',
        name: 'TabBar',
        title: '标签栏',
        tag: 'm-tabbar',
        desc: '交互标签栏、徽标与自定义主色',
      },
      {
        id: 'tabs',
        name: 'Tabs',
        title: '标签页',
        tag: 'm-tabs',
        desc: '横向滚动胶囊分类筛选条',
      },
      {
        id: 'segmented',
        name: 'Segmented',
        title: '分段器',
        tag: 'm-segmented',
        desc: '弹簧滑块分段控制器',
      },
      {
        id: 'back-top',
        name: 'BackTop',
        title: '回到顶部',
        tag: 'm-back-top',
        desc: '长列表悬浮一键返回顶部',
      },
    ],
  },

  /* 5. 反馈组件（14 套） */
  {
    key: 'feedback',
    enTitle: 'Feedback',
    title: '反馈组件',
    desc: '确认框、轻提示、弹出层、动作面板与通告',
    icon: 'message-circle',
    pagePath: '/pages-demo/feedback/index',
    items: [
      {
        id: 'share-sheet',
        name: 'ShareSheet',
        title: '分享面板',
        tag: 'm-share-sheet',
        desc: '多行分享菜单与原生转发',
      },
      {
        id: 'floating-panel',
        name: 'FloatingPanel',
        title: '浮动面板',
        tag: 'm-floating-panel',
        desc: '多档阻尼吸附与内容滚动',
      },
      {
        id: 'notify',
        name: 'Notify',
        title: '消息通知',
        tag: 'm-notify',
        desc: '顶部语义通知与命令调用',
      },
      {
        id: 'result',
        name: 'Result',
        title: '结果页',
        tag: 'm-result',
        desc: '流程终态与主次操作',
      },
      {
        id: 'popover',
        name: 'Popover',
        title: '弹出气泡',
        tag: 'm-popover',
        desc: '12 方位与双主题操作菜单',
      },
      {
        id: 'swipe-cell',
        name: 'SwipeCell',
        title: '滑动操作',
        tag: 'm-swipe-cell',
        desc: '双向滑动与异步关闭',
      },
      {
        id: 'overlay',
        name: 'Overlay',
        title: '遮罩层',
        tag: 'm-overlay',
        desc: '布局与交互展示',
      },
      {
        id: 'toast',
        name: 'Toast',
        title: '轻提示',
        tag: 'm-toast',
        desc: '顶部轻通知与居中强聚焦提示',
      },
      {
        id: 'popup',
        name: 'Popup',
        title: '弹出层',
        tag: 'm-popup',
        desc: '基于 root-portal 穿透底栏的弹层',
      },
      {
        id: 'page-sheet',
        name: 'PageSheet',
        title: '层叠页',
        tag: 'm-page-sheet',
        desc: '原生 page-container 跟手下拉抽屉',
      },
      {
        id: 'dialog',
        name: 'Dialog',
        title: '确认框',
        tag: 'm-dialog',
        desc: 'iOS 极简分割线确认框',
      },
      {
        id: 'action-sheet',
        name: 'ActionSheet',
        title: '动作面板',
        tag: 'm-action-sheet',
        desc: '底部上滑选项菜单、副标题与危险红项',
      },
      {
        id: 'privacy-popup',
        name: 'PrivacyPopup',
        title: '隐私授权',
        tag: 'm-privacy-popup',
        desc: '原生隐私保护授权弹窗',
      },
      {
        id: 'notice-bar',
        name: 'NoticeBar',
        title: '通告栏',
        tag: 'm-notice-bar',
        desc: '多主题通知提示、可关闭与跳转箭头',
      },
    ],
  },

  /* 6. 状态占位（3 套） */
  {
    key: 'status',
    enTitle: 'Status',
    title: '状态占位',
    desc: '骨架屏、空状态与加载更多',
    icon: 'inbox',
    pagePath: '/pages-demo/status/index',
    items: [
      {
        id: 'skeleton',
        name: 'Skeleton',
        title: '骨架屏',
        tag: 'm-skeleton',
        desc: '内容加载前的脉冲占位骨架',
      },
      {
        id: 'empty',
        name: 'Empty',
        title: '空状态',
        tag: 'm-empty',
        desc: '暂无数据与异常重试兜底视图',
      },
      {
        id: 'load-more',
        name: 'LoadMore',
        title: '加载更多',
        tag: 'm-load-more',
        desc: '列表底部加载、无更多与重试四态',
      },
    ],
  },
];

export const TOTAL_COMPONENT_COUNT = DEMO_CATEGORIES.reduce((sum, cat) => sum + cat.items.length, 0);

export function findCategory(key: string): DemoCategoryMeta | undefined {
  return DEMO_CATEGORIES.find((c) => c.key === key);
}

export function findCategoryGroup(key: string): DemoCategoryGroup | undefined {
  return DEMO_CATEGORIES.find((g) => g.key === key) || DEMO_CATEGORIES[0];
}

export function findComponentMeta(category: DemoCategoryKey, id: string): DemoComponentMeta | undefined {
  const group = DEMO_CATEGORIES.find((g) => g.key === category);
  return group?.items.find((i) => i.id === id) || group?.items[0];
}
