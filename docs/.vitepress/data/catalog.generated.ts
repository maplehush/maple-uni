/* eslint-disable */
// 本文件由 docs/scripts/sync-catalog.mjs 自动生成，请勿手动修改

export interface DocComponentItem {
  id: string;
  name: string;
  title: string;
  tag: string;
  desc: string;
  category: string;
  categoryTitle: string;
  link: string;
}

export interface DocCategoryGroup {
  key: string;
  title: string;
  desc: string;
  items: DocComponentItem[];
}

export const CATALOG_STATS = {
  version: "0.1.0",
  categoryCount: 6,
  docEntryCount: 68,
  componentDirCount: 80,
} as const;

export const DOC_CATEGORIES: DocCategoryGroup[] = [
  {
    "key": "basic",
    "title": "基础组件",
    "desc": "按钮、图标、布局与基础交互",
    "items": [
      {
        "id": "config-provider",
        "name": "ConfigProvider",
        "title": "全局配置",
        "tag": "m-config-provider",
        "desc": "全局主题、Token 覆写与弹层主题穿透",
        "category": "basic",
        "categoryTitle": "基础组件",
        "link": "/components/config-provider"
      },
      {
        "id": "text",
        "name": "Text",
        "title": "文本",
        "tag": "m-text",
        "desc": "语义色、格式化与复制交互",
        "category": "basic",
        "categoryTitle": "基础组件",
        "link": "/components/text"
      },
      {
        "id": "layout",
        "name": "Layout",
        "title": "布局",
        "tag": "m-row / m-col",
        "desc": "24 栅格、间距、偏移和弹性对齐",
        "category": "basic",
        "categoryTitle": "基础组件",
        "link": "/components/layout"
      },
      {
        "id": "link",
        "name": "Link",
        "title": "链接",
        "tag": "m-link",
        "desc": "语义链接与原生路由跳转",
        "category": "basic",
        "categoryTitle": "基础组件",
        "link": "/components/link"
      },
      {
        "id": "button",
        "name": "Button",
        "title": "按钮",
        "tag": "m-button",
        "desc": "多种类型、主题、尺寸与状态交互",
        "category": "basic",
        "categoryTitle": "基础组件",
        "link": "/components/button"
      },
      {
        "id": "icon",
        "name": "Icon",
        "title": "图标",
        "tag": "m-icon",
        "desc": "Lucide 按需裁剪字体图标引擎",
        "category": "basic",
        "categoryTitle": "基础组件",
        "link": "/components/icon"
      },
      {
        "id": "divider",
        "name": "Divider",
        "title": "分割线",
        "tag": "m-divider",
        "desc": "极细实线、虚线与左中右文案对齐",
        "category": "basic",
        "categoryTitle": "基础组件",
        "link": "/components/divider"
      },
      {
        "id": "loading",
        "name": "Loading",
        "title": "加载",
        "tag": "m-loading",
        "desc": "环形与极光双风格加载指示器",
        "category": "basic",
        "categoryTitle": "基础组件",
        "link": "/components/loading"
      },
      {
        "id": "transition",
        "name": "Transition",
        "title": "过渡动画",
        "tag": "m-transition",
        "desc": "双帧挂载、九种标准过渡与退出卸载",
        "category": "basic",
        "categoryTitle": "基础组件",
        "link": "/components/transition"
      }
    ]
  },
  {
    "key": "form",
    "title": "表单组件",
    "desc": "输入、选择器、日历与上传",
    "items": [
      {
        "id": "code-input",
        "name": "CodeInput",
        "title": "验证码输入",
        "tag": "m-code-input",
        "desc": "整段输入、掩码与虚拟键盘联动",
        "category": "form",
        "categoryTitle": "表单组件",
        "link": "/components/code-input"
      },
      {
        "id": "keyboard",
        "name": "Keyboard",
        "title": "键盘",
        "tag": "m-keyboard",
        "desc": "数字、身份证与车牌号多模式键盘",
        "category": "form",
        "categoryTitle": "表单组件",
        "link": "/components/keyboard"
      },
      {
        "id": "slider",
        "name": "Slider",
        "title": "滑动选择器",
        "tag": "m-slider",
        "desc": "滑动条、步长与悬浮数值气泡",
        "category": "form",
        "categoryTitle": "表单组件",
        "link": "/components/slider"
      },
      {
        "id": "rate",
        "name": "Rate",
        "title": "评分",
        "tag": "m-rate",
        "desc": "星级评分、半星与只读禁用态",
        "category": "form",
        "categoryTitle": "表单组件",
        "link": "/components/rate"
      },
      {
        "id": "calendar",
        "name": "Calendar",
        "title": "日历",
        "tag": "m-calendar",
        "desc": "单选、多选、区间与日期角标",
        "category": "form",
        "categoryTitle": "表单组件",
        "link": "/components/calendar"
      },
      {
        "id": "picker",
        "name": "Picker",
        "title": "选择器",
        "tag": "m-picker",
        "desc": "底部选择与受控值交互",
        "category": "form",
        "categoryTitle": "表单组件",
        "link": "/components/picker"
      },
      {
        "id": "date-time-picker",
        "name": "DateTimePicker",
        "title": "时间选择器",
        "tag": "m-date-time-picker",
        "desc": "底部选择与受控值交互",
        "category": "form",
        "categoryTitle": "表单组件",
        "link": "/components/date-time-picker"
      },
      {
        "id": "cascader",
        "name": "Cascader",
        "title": "级联选择器",
        "tag": "m-cascader",
        "desc": "底部选择与受控值交互",
        "category": "form",
        "categoryTitle": "表单组件",
        "link": "/components/cascader"
      },
      {
        "id": "form",
        "name": "Form",
        "title": "表单",
        "tag": "m-form",
        "desc": "表单布局、必填与异步规则校验",
        "category": "form",
        "categoryTitle": "表单组件",
        "link": "/components/form"
      },
      {
        "id": "switch",
        "name": "Switch",
        "title": "开关",
        "tag": "m-switch",
        "desc": "受控/非受控切换、三档尺寸与加载态",
        "category": "form",
        "categoryTitle": "表单组件",
        "link": "/components/switch"
      },
      {
        "id": "input",
        "name": "Input",
        "title": "输入框",
        "tag": "m-input",
        "desc": "前缀图标、清除、密码显隐与错误提示",
        "category": "form",
        "categoryTitle": "表单组件",
        "link": "/components/input"
      },
      {
        "id": "textarea",
        "name": "Textarea",
        "title": "多行文本",
        "tag": "m-textarea",
        "desc": "字数统计、自适应高度与边框模式",
        "category": "form",
        "categoryTitle": "表单组件",
        "link": "/components/textarea"
      },
      {
        "id": "search",
        "name": "Search",
        "title": "搜索框",
        "tag": "m-search",
        "desc": "胶囊/圆角搜索栏、一键清除与动作区",
        "category": "form",
        "categoryTitle": "表单组件",
        "link": "/components/search"
      },
      {
        "id": "checkbox",
        "name": "Checkbox",
        "title": "复选框",
        "tag": "m-checkbox",
        "desc": "独立勾选或分组多选，支持方形与圆形",
        "category": "form",
        "categoryTitle": "表单组件",
        "link": "/components/checkbox"
      },
      {
        "id": "radio",
        "name": "Radio",
        "title": "单选框",
        "tag": "m-radio",
        "desc": "分组单选、对勾与按钮组形态",
        "category": "form",
        "categoryTitle": "表单组件",
        "link": "/components/radio"
      },
      {
        "id": "stepper",
        "name": "Stepper",
        "title": "步进器",
        "tag": "m-stepper",
        "desc": "步长增减、最值限制与禁用态",
        "category": "form",
        "categoryTitle": "表单组件",
        "link": "/components/stepper"
      },
      {
        "id": "upload",
        "name": "Upload",
        "title": "上传",
        "tag": "m-upload",
        "desc": "多图网格、全屏预览、删除与状态遮罩",
        "category": "form",
        "categoryTitle": "表单组件",
        "link": "/components/upload"
      }
    ]
  },
  {
    "key": "display",
    "title": "数据展示",
    "desc": "列表、标签、图片与进度展示",
    "items": [
      {
        "id": "watermark",
        "name": "Watermark",
        "title": "水印",
        "tag": "m-watermark",
        "desc": "离屏绘制与无交互遮挡覆盖",
        "category": "display",
        "categoryTitle": "数据展示",
        "link": "/components/watermark"
      },
      {
        "id": "album",
        "name": "Album",
        "title": "相册",
        "tag": "m-album",
        "desc": "自适应网格与高清图预览",
        "category": "display",
        "categoryTitle": "数据展示",
        "link": "/components/album"
      },
      {
        "id": "scroll-list",
        "name": "ScrollList",
        "title": "滚动列表",
        "tag": "m-scroll-list",
        "desc": "纵向、横向滚动与联动进度指示条",
        "category": "display",
        "categoryTitle": "数据展示",
        "link": "/components/scroll-list"
      },
      {
        "id": "paging-list",
        "name": "PagingList",
        "title": "分页列表",
        "tag": "m-paging-list",
        "desc": "三种布局、下拉刷新与二维分页控制器",
        "category": "display",
        "categoryTitle": "数据展示",
        "link": "/components/paging-list"
      },
      {
        "id": "count-down",
        "name": "CountDown",
        "title": "倒计时",
        "tag": "m-count-down",
        "desc": "动态计时、毫秒级与方块圆角风格",
        "category": "display",
        "categoryTitle": "数据展示",
        "link": "/components/count-down"
      },
      {
        "id": "grid",
        "name": "Grid",
        "title": "宫格",
        "tag": "m-grid",
        "desc": "布局与交互展示",
        "category": "display",
        "categoryTitle": "数据展示",
        "link": "/components/grid"
      },
      {
        "id": "cell",
        "name": "Cell",
        "title": "单元格",
        "tag": "m-cell",
        "desc": "通栏或分组列表项、说明与箭头",
        "category": "display",
        "categoryTitle": "数据展示",
        "link": "/components/cell"
      },
      {
        "id": "tag",
        "name": "Tag",
        "title": "标签",
        "tag": "m-tag",
        "desc": "多主题、浅底/实心/描边与可关闭标签",
        "category": "display",
        "categoryTitle": "数据展示",
        "link": "/components/tag"
      },
      {
        "id": "badge",
        "name": "Badge",
        "title": "徽标",
        "tag": "m-badge",
        "desc": "小红点、数字角标与 99+ 封顶",
        "category": "display",
        "categoryTitle": "数据展示",
        "link": "/components/badge"
      },
      {
        "id": "avatar",
        "name": "Avatar",
        "title": "头像",
        "tag": "m-avatar",
        "desc": "圆形/圆角矩形、三档尺寸与头像组",
        "category": "display",
        "categoryTitle": "数据展示",
        "link": "/components/avatar"
      },
      {
        "id": "image",
        "name": "Image",
        "title": "图片",
        "tag": "m-image",
        "desc": "渐进式加载、圆角与占位兜底",
        "category": "display",
        "categoryTitle": "数据展示",
        "link": "/components/image"
      },
      {
        "id": "swiper",
        "name": "Swiper",
        "title": "轮播图",
        "tag": "m-swiper",
        "desc": "三套自定义指示器与露边卡片缩放",
        "category": "display",
        "categoryTitle": "数据展示",
        "link": "/components/swiper"
      },
      {
        "id": "progress",
        "name": "Progress",
        "title": "进度条",
        "tag": "m-progress",
        "desc": "线形与环形双风格进度展示",
        "category": "display",
        "categoryTitle": "数据展示",
        "link": "/components/progress"
      },
      {
        "id": "collapse",
        "name": "Collapse",
        "title": "折叠面板",
        "tag": "m-collapse",
        "desc": "手风琴与多开折叠内容区",
        "category": "display",
        "categoryTitle": "数据展示",
        "link": "/components/collapse"
      }
    ]
  },
  {
    "key": "navigation",
    "title": "导航组件",
    "desc": "顶栏、流程步骤、索引与底部导航",
    "items": [
      {
        "id": "fab",
        "name": "Fab",
        "title": "悬浮按钮",
        "tag": "m-fab",
        "desc": "视图层拖拽与贴边吸附菜单",
        "category": "navigation",
        "categoryTitle": "导航组件",
        "link": "/components/fab"
      },
      {
        "id": "dropdown-menu",
        "name": "DropdownMenu",
        "title": "下拉菜单",
        "tag": "m-dropdown-menu",
        "desc": "精准底边展开与自定义筛选",
        "category": "navigation",
        "categoryTitle": "导航组件",
        "link": "/components/dropdown-menu"
      },
      {
        "id": "sticky",
        "name": "Sticky",
        "title": "吸顶容器",
        "tag": "m-sticky",
        "desc": "布局与交互展示",
        "category": "navigation",
        "categoryTitle": "导航组件",
        "link": "/components/sticky"
      },
      {
        "id": "steps",
        "name": "Steps",
        "title": "步骤条",
        "tag": "m-steps",
        "desc": "导航与流程交互",
        "category": "navigation",
        "categoryTitle": "导航组件",
        "link": "/components/steps"
      },
      {
        "id": "side-bar",
        "name": "SideBar",
        "title": "侧边栏",
        "tag": "m-side-bar",
        "desc": "导航与流程交互",
        "category": "navigation",
        "categoryTitle": "导航组件",
        "link": "/components/side-bar"
      },
      {
        "id": "index-list",
        "name": "IndexList",
        "title": "索引列表",
        "tag": "m-index-list",
        "desc": "导航与流程交互",
        "category": "navigation",
        "categoryTitle": "导航组件",
        "link": "/components/index-list"
      },
      {
        "id": "navbar",
        "name": "Navbar",
        "title": "导航栏",
        "tag": "m-navbar",
        "desc": "自适应状态栏与胶囊避让顶栏",
        "category": "navigation",
        "categoryTitle": "导航组件",
        "link": "/components/navbar"
      },
      {
        "id": "tabbar",
        "name": "TabBar",
        "title": "标签栏",
        "tag": "m-tabbar",
        "desc": "交互标签栏、徽标与自定义主色",
        "category": "navigation",
        "categoryTitle": "导航组件",
        "link": "/components/tabbar"
      },
      {
        "id": "tabs",
        "name": "Tabs",
        "title": "标签页",
        "tag": "m-tabs",
        "desc": "横向滚动胶囊分类筛选条",
        "category": "navigation",
        "categoryTitle": "导航组件",
        "link": "/components/tabs"
      },
      {
        "id": "segmented",
        "name": "Segmented",
        "title": "分段器",
        "tag": "m-segmented",
        "desc": "弹簧滑块分段控制器",
        "category": "navigation",
        "categoryTitle": "导航组件",
        "link": "/components/segmented"
      },
      {
        "id": "back-top",
        "name": "BackTop",
        "title": "回到顶部",
        "tag": "m-back-top",
        "desc": "长列表悬浮一键返回顶部",
        "category": "navigation",
        "categoryTitle": "导航组件",
        "link": "/components/back-top"
      }
    ]
  },
  {
    "key": "feedback",
    "title": "反馈组件",
    "desc": "确认框、轻提示、弹出层、动作面板与通告",
    "items": [
      {
        "id": "share-sheet",
        "name": "ShareSheet",
        "title": "分享面板",
        "tag": "m-share-sheet",
        "desc": "多行分享菜单与原生转发",
        "category": "feedback",
        "categoryTitle": "反馈组件",
        "link": "/components/share-sheet"
      },
      {
        "id": "floating-panel",
        "name": "FloatingPanel",
        "title": "浮动面板",
        "tag": "m-floating-panel",
        "desc": "多档阻尼吸附与内容滚动",
        "category": "feedback",
        "categoryTitle": "反馈组件",
        "link": "/components/floating-panel"
      },
      {
        "id": "notify",
        "name": "Notify",
        "title": "消息通知",
        "tag": "m-notify",
        "desc": "顶部语义通知与命令调用",
        "category": "feedback",
        "categoryTitle": "反馈组件",
        "link": "/components/notify"
      },
      {
        "id": "result",
        "name": "Result",
        "title": "结果页",
        "tag": "m-result",
        "desc": "流程终态与主次操作",
        "category": "feedback",
        "categoryTitle": "反馈组件",
        "link": "/components/result"
      },
      {
        "id": "popover",
        "name": "Popover",
        "title": "弹出气泡",
        "tag": "m-popover",
        "desc": "12 方位与双主题操作菜单",
        "category": "feedback",
        "categoryTitle": "反馈组件",
        "link": "/components/popover"
      },
      {
        "id": "swipe-cell",
        "name": "SwipeCell",
        "title": "滑动操作",
        "tag": "m-swipe-cell",
        "desc": "双向滑动与异步关闭",
        "category": "feedback",
        "categoryTitle": "反馈组件",
        "link": "/components/swipe-cell"
      },
      {
        "id": "overlay",
        "name": "Overlay",
        "title": "遮罩层",
        "tag": "m-overlay",
        "desc": "布局与交互展示",
        "category": "feedback",
        "categoryTitle": "反馈组件",
        "link": "/components/overlay"
      },
      {
        "id": "toast",
        "name": "Toast",
        "title": "轻提示",
        "tag": "m-toast",
        "desc": "顶部轻通知与居中强聚焦提示",
        "category": "feedback",
        "categoryTitle": "反馈组件",
        "link": "/components/toast"
      },
      {
        "id": "popup",
        "name": "Popup",
        "title": "弹出层",
        "tag": "m-popup",
        "desc": "基于 root-portal 穿透底栏的弹层",
        "category": "feedback",
        "categoryTitle": "反馈组件",
        "link": "/components/popup"
      },
      {
        "id": "page-sheet",
        "name": "PageSheet",
        "title": "层叠页",
        "tag": "m-page-sheet",
        "desc": "原生 page-container 跟手下拉抽屉",
        "category": "feedback",
        "categoryTitle": "反馈组件",
        "link": "/components/page-sheet"
      },
      {
        "id": "dialog",
        "name": "Dialog",
        "title": "确认框",
        "tag": "m-dialog",
        "desc": "iOS 极简分割线确认框",
        "category": "feedback",
        "categoryTitle": "反馈组件",
        "link": "/components/dialog"
      },
      {
        "id": "action-sheet",
        "name": "ActionSheet",
        "title": "动作面板",
        "tag": "m-action-sheet",
        "desc": "底部上滑选项菜单、副标题与危险红项",
        "category": "feedback",
        "categoryTitle": "反馈组件",
        "link": "/components/action-sheet"
      },
      {
        "id": "privacy-popup",
        "name": "PrivacyPopup",
        "title": "隐私授权",
        "tag": "m-privacy-popup",
        "desc": "原生隐私保护授权弹窗",
        "category": "feedback",
        "categoryTitle": "反馈组件",
        "link": "/components/privacy-popup"
      },
      {
        "id": "notice-bar",
        "name": "NoticeBar",
        "title": "通告栏",
        "tag": "m-notice-bar",
        "desc": "多主题通知提示、可关闭与跳转箭头",
        "category": "feedback",
        "categoryTitle": "反馈组件",
        "link": "/components/notice-bar"
      }
    ]
  },
  {
    "key": "status",
    "title": "状态占位",
    "desc": "骨架屏、空状态与加载更多",
    "items": [
      {
        "id": "skeleton",
        "name": "Skeleton",
        "title": "骨架屏",
        "tag": "m-skeleton",
        "desc": "内容加载前的脉冲占位骨架",
        "category": "status",
        "categoryTitle": "状态占位",
        "link": "/components/skeleton"
      },
      {
        "id": "empty",
        "name": "Empty",
        "title": "空状态",
        "tag": "m-empty",
        "desc": "暂无数据与异常重试兜底视图",
        "category": "status",
        "categoryTitle": "状态占位",
        "link": "/components/empty"
      },
      {
        "id": "load-more",
        "name": "LoadMore",
        "title": "加载更多",
        "tag": "m-load-more",
        "desc": "列表底部加载、无更多与重试四态",
        "category": "status",
        "categoryTitle": "状态占位",
        "link": "/components/load-more"
      }
    ]
  }
];

export const DOC_COMPONENTS: DocComponentItem[] = [
  {
    "id": "config-provider",
    "name": "ConfigProvider",
    "title": "全局配置",
    "tag": "m-config-provider",
    "desc": "全局主题、Token 覆写与弹层主题穿透",
    "category": "basic",
    "categoryTitle": "基础组件",
    "link": "/components/config-provider"
  },
  {
    "id": "text",
    "name": "Text",
    "title": "文本",
    "tag": "m-text",
    "desc": "语义色、格式化与复制交互",
    "category": "basic",
    "categoryTitle": "基础组件",
    "link": "/components/text"
  },
  {
    "id": "layout",
    "name": "Layout",
    "title": "布局",
    "tag": "m-row / m-col",
    "desc": "24 栅格、间距、偏移和弹性对齐",
    "category": "basic",
    "categoryTitle": "基础组件",
    "link": "/components/layout"
  },
  {
    "id": "link",
    "name": "Link",
    "title": "链接",
    "tag": "m-link",
    "desc": "语义链接与原生路由跳转",
    "category": "basic",
    "categoryTitle": "基础组件",
    "link": "/components/link"
  },
  {
    "id": "button",
    "name": "Button",
    "title": "按钮",
    "tag": "m-button",
    "desc": "多种类型、主题、尺寸与状态交互",
    "category": "basic",
    "categoryTitle": "基础组件",
    "link": "/components/button"
  },
  {
    "id": "icon",
    "name": "Icon",
    "title": "图标",
    "tag": "m-icon",
    "desc": "Lucide 按需裁剪字体图标引擎",
    "category": "basic",
    "categoryTitle": "基础组件",
    "link": "/components/icon"
  },
  {
    "id": "divider",
    "name": "Divider",
    "title": "分割线",
    "tag": "m-divider",
    "desc": "极细实线、虚线与左中右文案对齐",
    "category": "basic",
    "categoryTitle": "基础组件",
    "link": "/components/divider"
  },
  {
    "id": "loading",
    "name": "Loading",
    "title": "加载",
    "tag": "m-loading",
    "desc": "环形与极光双风格加载指示器",
    "category": "basic",
    "categoryTitle": "基础组件",
    "link": "/components/loading"
  },
  {
    "id": "transition",
    "name": "Transition",
    "title": "过渡动画",
    "tag": "m-transition",
    "desc": "双帧挂载、九种标准过渡与退出卸载",
    "category": "basic",
    "categoryTitle": "基础组件",
    "link": "/components/transition"
  },
  {
    "id": "code-input",
    "name": "CodeInput",
    "title": "验证码输入",
    "tag": "m-code-input",
    "desc": "整段输入、掩码与虚拟键盘联动",
    "category": "form",
    "categoryTitle": "表单组件",
    "link": "/components/code-input"
  },
  {
    "id": "keyboard",
    "name": "Keyboard",
    "title": "键盘",
    "tag": "m-keyboard",
    "desc": "数字、身份证与车牌号多模式键盘",
    "category": "form",
    "categoryTitle": "表单组件",
    "link": "/components/keyboard"
  },
  {
    "id": "slider",
    "name": "Slider",
    "title": "滑动选择器",
    "tag": "m-slider",
    "desc": "滑动条、步长与悬浮数值气泡",
    "category": "form",
    "categoryTitle": "表单组件",
    "link": "/components/slider"
  },
  {
    "id": "rate",
    "name": "Rate",
    "title": "评分",
    "tag": "m-rate",
    "desc": "星级评分、半星与只读禁用态",
    "category": "form",
    "categoryTitle": "表单组件",
    "link": "/components/rate"
  },
  {
    "id": "calendar",
    "name": "Calendar",
    "title": "日历",
    "tag": "m-calendar",
    "desc": "单选、多选、区间与日期角标",
    "category": "form",
    "categoryTitle": "表单组件",
    "link": "/components/calendar"
  },
  {
    "id": "picker",
    "name": "Picker",
    "title": "选择器",
    "tag": "m-picker",
    "desc": "底部选择与受控值交互",
    "category": "form",
    "categoryTitle": "表单组件",
    "link": "/components/picker"
  },
  {
    "id": "date-time-picker",
    "name": "DateTimePicker",
    "title": "时间选择器",
    "tag": "m-date-time-picker",
    "desc": "底部选择与受控值交互",
    "category": "form",
    "categoryTitle": "表单组件",
    "link": "/components/date-time-picker"
  },
  {
    "id": "cascader",
    "name": "Cascader",
    "title": "级联选择器",
    "tag": "m-cascader",
    "desc": "底部选择与受控值交互",
    "category": "form",
    "categoryTitle": "表单组件",
    "link": "/components/cascader"
  },
  {
    "id": "form",
    "name": "Form",
    "title": "表单",
    "tag": "m-form",
    "desc": "表单布局、必填与异步规则校验",
    "category": "form",
    "categoryTitle": "表单组件",
    "link": "/components/form"
  },
  {
    "id": "switch",
    "name": "Switch",
    "title": "开关",
    "tag": "m-switch",
    "desc": "受控/非受控切换、三档尺寸与加载态",
    "category": "form",
    "categoryTitle": "表单组件",
    "link": "/components/switch"
  },
  {
    "id": "input",
    "name": "Input",
    "title": "输入框",
    "tag": "m-input",
    "desc": "前缀图标、清除、密码显隐与错误提示",
    "category": "form",
    "categoryTitle": "表单组件",
    "link": "/components/input"
  },
  {
    "id": "textarea",
    "name": "Textarea",
    "title": "多行文本",
    "tag": "m-textarea",
    "desc": "字数统计、自适应高度与边框模式",
    "category": "form",
    "categoryTitle": "表单组件",
    "link": "/components/textarea"
  },
  {
    "id": "search",
    "name": "Search",
    "title": "搜索框",
    "tag": "m-search",
    "desc": "胶囊/圆角搜索栏、一键清除与动作区",
    "category": "form",
    "categoryTitle": "表单组件",
    "link": "/components/search"
  },
  {
    "id": "checkbox",
    "name": "Checkbox",
    "title": "复选框",
    "tag": "m-checkbox",
    "desc": "独立勾选或分组多选，支持方形与圆形",
    "category": "form",
    "categoryTitle": "表单组件",
    "link": "/components/checkbox"
  },
  {
    "id": "radio",
    "name": "Radio",
    "title": "单选框",
    "tag": "m-radio",
    "desc": "分组单选、对勾与按钮组形态",
    "category": "form",
    "categoryTitle": "表单组件",
    "link": "/components/radio"
  },
  {
    "id": "stepper",
    "name": "Stepper",
    "title": "步进器",
    "tag": "m-stepper",
    "desc": "步长增减、最值限制与禁用态",
    "category": "form",
    "categoryTitle": "表单组件",
    "link": "/components/stepper"
  },
  {
    "id": "upload",
    "name": "Upload",
    "title": "上传",
    "tag": "m-upload",
    "desc": "多图网格、全屏预览、删除与状态遮罩",
    "category": "form",
    "categoryTitle": "表单组件",
    "link": "/components/upload"
  },
  {
    "id": "watermark",
    "name": "Watermark",
    "title": "水印",
    "tag": "m-watermark",
    "desc": "离屏绘制与无交互遮挡覆盖",
    "category": "display",
    "categoryTitle": "数据展示",
    "link": "/components/watermark"
  },
  {
    "id": "album",
    "name": "Album",
    "title": "相册",
    "tag": "m-album",
    "desc": "自适应网格与高清图预览",
    "category": "display",
    "categoryTitle": "数据展示",
    "link": "/components/album"
  },
  {
    "id": "scroll-list",
    "name": "ScrollList",
    "title": "滚动列表",
    "tag": "m-scroll-list",
    "desc": "纵向、横向滚动与联动进度指示条",
    "category": "display",
    "categoryTitle": "数据展示",
    "link": "/components/scroll-list"
  },
  {
    "id": "paging-list",
    "name": "PagingList",
    "title": "分页列表",
    "tag": "m-paging-list",
    "desc": "三种布局、下拉刷新与二维分页控制器",
    "category": "display",
    "categoryTitle": "数据展示",
    "link": "/components/paging-list"
  },
  {
    "id": "count-down",
    "name": "CountDown",
    "title": "倒计时",
    "tag": "m-count-down",
    "desc": "动态计时、毫秒级与方块圆角风格",
    "category": "display",
    "categoryTitle": "数据展示",
    "link": "/components/count-down"
  },
  {
    "id": "grid",
    "name": "Grid",
    "title": "宫格",
    "tag": "m-grid",
    "desc": "布局与交互展示",
    "category": "display",
    "categoryTitle": "数据展示",
    "link": "/components/grid"
  },
  {
    "id": "cell",
    "name": "Cell",
    "title": "单元格",
    "tag": "m-cell",
    "desc": "通栏或分组列表项、说明与箭头",
    "category": "display",
    "categoryTitle": "数据展示",
    "link": "/components/cell"
  },
  {
    "id": "tag",
    "name": "Tag",
    "title": "标签",
    "tag": "m-tag",
    "desc": "多主题、浅底/实心/描边与可关闭标签",
    "category": "display",
    "categoryTitle": "数据展示",
    "link": "/components/tag"
  },
  {
    "id": "badge",
    "name": "Badge",
    "title": "徽标",
    "tag": "m-badge",
    "desc": "小红点、数字角标与 99+ 封顶",
    "category": "display",
    "categoryTitle": "数据展示",
    "link": "/components/badge"
  },
  {
    "id": "avatar",
    "name": "Avatar",
    "title": "头像",
    "tag": "m-avatar",
    "desc": "圆形/圆角矩形、三档尺寸与头像组",
    "category": "display",
    "categoryTitle": "数据展示",
    "link": "/components/avatar"
  },
  {
    "id": "image",
    "name": "Image",
    "title": "图片",
    "tag": "m-image",
    "desc": "渐进式加载、圆角与占位兜底",
    "category": "display",
    "categoryTitle": "数据展示",
    "link": "/components/image"
  },
  {
    "id": "swiper",
    "name": "Swiper",
    "title": "轮播图",
    "tag": "m-swiper",
    "desc": "三套自定义指示器与露边卡片缩放",
    "category": "display",
    "categoryTitle": "数据展示",
    "link": "/components/swiper"
  },
  {
    "id": "progress",
    "name": "Progress",
    "title": "进度条",
    "tag": "m-progress",
    "desc": "线形与环形双风格进度展示",
    "category": "display",
    "categoryTitle": "数据展示",
    "link": "/components/progress"
  },
  {
    "id": "collapse",
    "name": "Collapse",
    "title": "折叠面板",
    "tag": "m-collapse",
    "desc": "手风琴与多开折叠内容区",
    "category": "display",
    "categoryTitle": "数据展示",
    "link": "/components/collapse"
  },
  {
    "id": "fab",
    "name": "Fab",
    "title": "悬浮按钮",
    "tag": "m-fab",
    "desc": "视图层拖拽与贴边吸附菜单",
    "category": "navigation",
    "categoryTitle": "导航组件",
    "link": "/components/fab"
  },
  {
    "id": "dropdown-menu",
    "name": "DropdownMenu",
    "title": "下拉菜单",
    "tag": "m-dropdown-menu",
    "desc": "精准底边展开与自定义筛选",
    "category": "navigation",
    "categoryTitle": "导航组件",
    "link": "/components/dropdown-menu"
  },
  {
    "id": "sticky",
    "name": "Sticky",
    "title": "吸顶容器",
    "tag": "m-sticky",
    "desc": "布局与交互展示",
    "category": "navigation",
    "categoryTitle": "导航组件",
    "link": "/components/sticky"
  },
  {
    "id": "steps",
    "name": "Steps",
    "title": "步骤条",
    "tag": "m-steps",
    "desc": "导航与流程交互",
    "category": "navigation",
    "categoryTitle": "导航组件",
    "link": "/components/steps"
  },
  {
    "id": "side-bar",
    "name": "SideBar",
    "title": "侧边栏",
    "tag": "m-side-bar",
    "desc": "导航与流程交互",
    "category": "navigation",
    "categoryTitle": "导航组件",
    "link": "/components/side-bar"
  },
  {
    "id": "index-list",
    "name": "IndexList",
    "title": "索引列表",
    "tag": "m-index-list",
    "desc": "导航与流程交互",
    "category": "navigation",
    "categoryTitle": "导航组件",
    "link": "/components/index-list"
  },
  {
    "id": "navbar",
    "name": "Navbar",
    "title": "导航栏",
    "tag": "m-navbar",
    "desc": "自适应状态栏与胶囊避让顶栏",
    "category": "navigation",
    "categoryTitle": "导航组件",
    "link": "/components/navbar"
  },
  {
    "id": "tabbar",
    "name": "TabBar",
    "title": "标签栏",
    "tag": "m-tabbar",
    "desc": "交互标签栏、徽标与自定义主色",
    "category": "navigation",
    "categoryTitle": "导航组件",
    "link": "/components/tabbar"
  },
  {
    "id": "tabs",
    "name": "Tabs",
    "title": "标签页",
    "tag": "m-tabs",
    "desc": "横向滚动胶囊分类筛选条",
    "category": "navigation",
    "categoryTitle": "导航组件",
    "link": "/components/tabs"
  },
  {
    "id": "segmented",
    "name": "Segmented",
    "title": "分段器",
    "tag": "m-segmented",
    "desc": "弹簧滑块分段控制器",
    "category": "navigation",
    "categoryTitle": "导航组件",
    "link": "/components/segmented"
  },
  {
    "id": "back-top",
    "name": "BackTop",
    "title": "回到顶部",
    "tag": "m-back-top",
    "desc": "长列表悬浮一键返回顶部",
    "category": "navigation",
    "categoryTitle": "导航组件",
    "link": "/components/back-top"
  },
  {
    "id": "share-sheet",
    "name": "ShareSheet",
    "title": "分享面板",
    "tag": "m-share-sheet",
    "desc": "多行分享菜单与原生转发",
    "category": "feedback",
    "categoryTitle": "反馈组件",
    "link": "/components/share-sheet"
  },
  {
    "id": "floating-panel",
    "name": "FloatingPanel",
    "title": "浮动面板",
    "tag": "m-floating-panel",
    "desc": "多档阻尼吸附与内容滚动",
    "category": "feedback",
    "categoryTitle": "反馈组件",
    "link": "/components/floating-panel"
  },
  {
    "id": "notify",
    "name": "Notify",
    "title": "消息通知",
    "tag": "m-notify",
    "desc": "顶部语义通知与命令调用",
    "category": "feedback",
    "categoryTitle": "反馈组件",
    "link": "/components/notify"
  },
  {
    "id": "result",
    "name": "Result",
    "title": "结果页",
    "tag": "m-result",
    "desc": "流程终态与主次操作",
    "category": "feedback",
    "categoryTitle": "反馈组件",
    "link": "/components/result"
  },
  {
    "id": "popover",
    "name": "Popover",
    "title": "弹出气泡",
    "tag": "m-popover",
    "desc": "12 方位与双主题操作菜单",
    "category": "feedback",
    "categoryTitle": "反馈组件",
    "link": "/components/popover"
  },
  {
    "id": "swipe-cell",
    "name": "SwipeCell",
    "title": "滑动操作",
    "tag": "m-swipe-cell",
    "desc": "双向滑动与异步关闭",
    "category": "feedback",
    "categoryTitle": "反馈组件",
    "link": "/components/swipe-cell"
  },
  {
    "id": "overlay",
    "name": "Overlay",
    "title": "遮罩层",
    "tag": "m-overlay",
    "desc": "布局与交互展示",
    "category": "feedback",
    "categoryTitle": "反馈组件",
    "link": "/components/overlay"
  },
  {
    "id": "toast",
    "name": "Toast",
    "title": "轻提示",
    "tag": "m-toast",
    "desc": "顶部轻通知与居中强聚焦提示",
    "category": "feedback",
    "categoryTitle": "反馈组件",
    "link": "/components/toast"
  },
  {
    "id": "popup",
    "name": "Popup",
    "title": "弹出层",
    "tag": "m-popup",
    "desc": "基于 root-portal 穿透底栏的弹层",
    "category": "feedback",
    "categoryTitle": "反馈组件",
    "link": "/components/popup"
  },
  {
    "id": "page-sheet",
    "name": "PageSheet",
    "title": "层叠页",
    "tag": "m-page-sheet",
    "desc": "原生 page-container 跟手下拉抽屉",
    "category": "feedback",
    "categoryTitle": "反馈组件",
    "link": "/components/page-sheet"
  },
  {
    "id": "dialog",
    "name": "Dialog",
    "title": "确认框",
    "tag": "m-dialog",
    "desc": "iOS 极简分割线确认框",
    "category": "feedback",
    "categoryTitle": "反馈组件",
    "link": "/components/dialog"
  },
  {
    "id": "action-sheet",
    "name": "ActionSheet",
    "title": "动作面板",
    "tag": "m-action-sheet",
    "desc": "底部上滑选项菜单、副标题与危险红项",
    "category": "feedback",
    "categoryTitle": "反馈组件",
    "link": "/components/action-sheet"
  },
  {
    "id": "privacy-popup",
    "name": "PrivacyPopup",
    "title": "隐私授权",
    "tag": "m-privacy-popup",
    "desc": "原生隐私保护授权弹窗",
    "category": "feedback",
    "categoryTitle": "反馈组件",
    "link": "/components/privacy-popup"
  },
  {
    "id": "notice-bar",
    "name": "NoticeBar",
    "title": "通告栏",
    "tag": "m-notice-bar",
    "desc": "多主题通知提示、可关闭与跳转箭头",
    "category": "feedback",
    "categoryTitle": "反馈组件",
    "link": "/components/notice-bar"
  },
  {
    "id": "skeleton",
    "name": "Skeleton",
    "title": "骨架屏",
    "tag": "m-skeleton",
    "desc": "内容加载前的脉冲占位骨架",
    "category": "status",
    "categoryTitle": "状态占位",
    "link": "/components/skeleton"
  },
  {
    "id": "empty",
    "name": "Empty",
    "title": "空状态",
    "tag": "m-empty",
    "desc": "暂无数据与异常重试兜底视图",
    "category": "status",
    "categoryTitle": "状态占位",
    "link": "/components/empty"
  },
  {
    "id": "load-more",
    "name": "LoadMore",
    "title": "加载更多",
    "tag": "m-load-more",
    "desc": "列表底部加载、无更多与重试四态",
    "category": "status",
    "categoryTitle": "状态占位",
    "link": "/components/load-more"
  }
];
