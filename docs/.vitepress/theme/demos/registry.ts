import type { Component } from 'vue';
import ButtonDemo from './basic/ButtonDemo.vue';
import ConfigProviderDemo from './basic/ConfigProviderDemo.vue';
import DividerDemo from './basic/DividerDemo.vue';
import IconDemo from './basic/IconDemo.vue';
import LayoutDemo from './basic/LayoutDemo.vue';
import LinkDemo from './basic/LinkDemo.vue';
import LoadingDemo from './basic/LoadingDemo.vue';
import TextDemo from './basic/TextDemo.vue';
import TransitionDemo from './basic/TransitionDemo.vue';
import DialogDemo from './feedback/DialogDemo.vue';
import SwitchDemo from './form/SwitchDemo.vue';
import SkeletonDemo from './status/SkeletonDemo.vue';
import EmptyDemo from './status/EmptyDemo.vue';
import LoadMoreDemo from './status/LoadMoreDemo.vue';
import FabDemo from './navigation/FabDemo.vue';
import DropdownMenuDemo from './navigation/DropdownMenuDemo.vue';
import StickyDemo from './navigation/StickyDemo.vue';
import StepsDemo from './navigation/StepsDemo.vue';
import SideBarDemo from './navigation/SideBarDemo.vue';
import IndexListDemo from './navigation/IndexListDemo.vue';
import NavbarDemo from './navigation/NavbarDemo.vue';
import TabBarDemo from './navigation/TabBarDemo.vue';
import TabsDemo from './navigation/TabsDemo.vue';
import SegmentedDemo from './navigation/SegmentedDemo.vue';
import BackTopDemo from './navigation/BackTopDemo.vue';

import WatermarkDemo from './display/WatermarkDemo.vue';
import AlbumDemo from './display/AlbumDemo.vue';
import ScrollListDemo from './display/ScrollListDemo.vue';
import PagingListDemo from './display/PagingListDemo.vue';
import CountDownDemo from './display/CountDownDemo.vue';
import GridDemo from './display/GridDemo.vue';
import CellDemo from './display/CellDemo.vue';

import TagDemo from './display/TagDemo.vue';
import BadgeDemo from './display/BadgeDemo.vue';
import AvatarDemo from './display/AvatarDemo.vue';
import ImageDemo from './display/ImageDemo.vue';
import SwiperDemo from './display/SwiperDemo.vue';
import ProgressDemo from './display/ProgressDemo.vue';
import CollapseDemo from './display/CollapseDemo.vue';

import CodeInputDemo from './form/CodeInputDemo.vue';
import KeyboardDemo from './form/KeyboardDemo.vue';
import SliderDemo from './form/SliderDemo.vue';
import RateDemo from './form/RateDemo.vue';
import CalendarDemo from './form/CalendarDemo.vue';
import PickerDemo from './form/PickerDemo.vue';
import DateTimePickerDemo from './form/DateTimePickerDemo.vue';
import CascaderDemo from './form/CascaderDemo.vue';
import FormDemo from './form/FormDemo.vue';
import InputDemo from './form/InputDemo.vue';
import TextareaDemo from './form/TextareaDemo.vue';
import SearchDemo from './form/SearchDemo.vue';
import CheckboxDemo from './form/CheckboxDemo.vue';
import RadioDemo from './form/RadioDemo.vue';
import StepperDemo from './form/StepperDemo.vue';
import UploadDemo from './form/UploadDemo.vue';

import ShareSheetDemo from './feedback/ShareSheetDemo.vue';
import FloatingPanelDemo from './feedback/FloatingPanelDemo.vue';
import NotifyDemo from './feedback/NotifyDemo.vue';
import ResultDemo from './feedback/ResultDemo.vue';
import PopoverDemo from './feedback/PopoverDemo.vue';
import SwipeCellDemo from './feedback/SwipeCellDemo.vue';
import OverlayDemo from './feedback/OverlayDemo.vue';
import ToastDemo from './feedback/ToastDemo.vue';
import PopupDemo from './feedback/PopupDemo.vue';
import PageSheetDemo from './feedback/PageSheetDemo.vue';
import ActionSheetDemo from './feedback/ActionSheetDemo.vue';
import PrivacyPopupDemo from './feedback/PrivacyPopupDemo.vue';
import NoticeBarDemo from './feedback/NoticeBarDemo.vue';

export const DEMO_REGISTRY: Record<string, Component> = {
  'config-provider': ConfigProviderDemo,
  text: TextDemo,
  layout: LayoutDemo,
  link: LinkDemo,
  button: ButtonDemo,
  icon: IconDemo,
  divider: DividerDemo,
  loading: LoadingDemo,
  transition: TransitionDemo,
  switch: SwitchDemo,
  dialog: DialogDemo,
  skeleton: SkeletonDemo,
  empty: EmptyDemo,
  'load-more': LoadMoreDemo,
  fab: FabDemo,
  'dropdown-menu': DropdownMenuDemo,
  sticky: StickyDemo,
  steps: StepsDemo,
  'side-bar': SideBarDemo,
  'index-list': IndexListDemo,
  navbar: NavbarDemo,
  tabbar: TabBarDemo,
  tabs: TabsDemo,
  segmented: SegmentedDemo,
  'back-top': BackTopDemo,
  watermark: WatermarkDemo,
  album: AlbumDemo,
  'scroll-list': ScrollListDemo,
  'paging-list': PagingListDemo,
  'count-down': CountDownDemo,
  grid: GridDemo,
  cell: CellDemo,
  tag: TagDemo,
  badge: BadgeDemo,
  avatar: AvatarDemo,
  image: ImageDemo,
  swiper: SwiperDemo,
  progress: ProgressDemo,
  collapse: CollapseDemo,
  'code-input': CodeInputDemo,
  keyboard: KeyboardDemo,
  slider: SliderDemo,
  rate: RateDemo,
  calendar: CalendarDemo,
  picker: PickerDemo,
  'date-time-picker': DateTimePickerDemo,
  cascader: CascaderDemo,
  form: FormDemo,
  input: InputDemo,
  textarea: TextareaDemo,
  search: SearchDemo,
  checkbox: CheckboxDemo,
  radio: RadioDemo,
  stepper: StepperDemo,
  upload: UploadDemo,
  'share-sheet': ShareSheetDemo,
  'floating-panel': FloatingPanelDemo,
  notify: NotifyDemo,
  result: ResultDemo,
  popover: PopoverDemo,
  'swipe-cell': SwipeCellDemo,
  overlay: OverlayDemo,
  toast: ToastDemo,
  popup: PopupDemo,
  'page-sheet': PageSheetDemo,
  'action-sheet': ActionSheetDemo,
  'privacy-popup': PrivacyPopupDemo,
  'notice-bar': NoticeBarDemo,
};
