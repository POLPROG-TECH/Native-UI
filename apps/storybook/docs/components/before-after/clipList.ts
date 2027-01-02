export const CLIP_ID = {
  toast: 'toast',
  promise: 'promise',
  sheet: 'sheet',
  select: 'select',
  modal: 'modal',
  confetti: 'confetti',
  accordion: 'accordion',
  skeleton: 'skeleton',
  checks: 'checks',
  field: 'field',
  progress: 'progress',
  tooltip: 'tooltip',
  switch: 'switch',
  slider: 'slider',
  tabs: 'tabs',
  segmented: 'segmented',
  tabbar: 'tabbar',
  code: 'code',
  loading: 'loading',
  stepper: 'stepper',
  colors: 'colors',
  action: 'action',
  prompt: 'prompt',
  sliderRtl: 'slider-rtl',
  wrongCode: 'wrong-code',
  press: 'press',
  marquee: 'marquee',
} as const;

export type ClipId = (typeof CLIP_ID)[keyof typeof CLIP_ID];

/** Width of one side in the units of `height`. */
export const SIDE_WIDTH = 360;

/** Both versions lie in one file, so they never drift apart. */
export interface Clip {
  id: ClipId;
  /** Names of the components, the same in every language. */
  name: string;
  height: number;
  /** The component of today, where the reader can touch it. */
  story: string;
}

/** Opens the page in its full width: the same screen in both themes. */
export const LEAD_CLIP: Clip = {
  id: CLIP_ID.colors,
  name: "theme: 'lumen'",
  height: 560,
  story: './?path=/docs/theming--docs',
};

/** Pairs of the same height, so the two columns end on one line. */
export const CLIPS: ReadonlyArray<Clip> = [
  {
    id: CLIP_ID.toast,
    name: 'Toast',
    height: 420,
    story: './?path=/story/components-toast--stacking',
  },
  {
    id: CLIP_ID.accordion,
    name: 'Accordion',
    height: 420,
    story: './?path=/story/components-accordion--playground',
  },
  {
    id: CLIP_ID.sheet,
    name: 'BottomSheet',
    height: 560,
    story: './?path=/story/components-bottomsheet--playground',
  },
  {
    id: CLIP_ID.select,
    name: 'Select',
    height: 560,
    story: './?path=/story/components-select--playground',
  },
  {
    id: CLIP_ID.modal,
    name: 'Modal',
    height: 480,
    story: './?path=/story/components-modal--playground',
  },
  {
    id: CLIP_ID.confetti,
    name: 'ConfettiOverlay',
    height: 480,
    story: './?path=/story/components-confettioverlay--playground',
  },
  {
    id: CLIP_ID.action,
    name: 'ActionSheet',
    height: 480,
    story: './?path=/story/components-actionsheet--playground',
  },
  {
    id: CLIP_ID.prompt,
    name: 'InputPrompt',
    height: 480,
    story: './?path=/story/components-inputprompt--playground',
  },
  {
    id: CLIP_ID.promise,
    name: 'toast.promise',
    height: 260,
    story: './?path=/story/components-toast--promise-result',
  },
  {
    id: CLIP_ID.wrongCode,
    name: 'PinInput, error',
    height: 260,
    story: './?path=/story/components-pininput--invalid',
  },
  {
    id: CLIP_ID.checks,
    name: 'Checkbox, Radio',
    height: 240,
    story: './?path=/story/components-checkbox--playground',
  },
  {
    id: CLIP_ID.field,
    name: 'Input',
    height: 240,
    story: './?path=/story/components-input--error-state',
  },
  {
    id: CLIP_ID.progress,
    name: 'ProgressBar, PaginationDots',
    height: 220,
    story: './?path=/story/components-progressbar--playground',
  },
  {
    id: CLIP_ID.tooltip,
    name: 'Tooltip',
    height: 220,
    story: './?path=/story/components-tooltip--playground',
  },
  {
    id: CLIP_ID.switch,
    name: 'Switch',
    height: 200,
    story: './?path=/story/components-switch--playground',
  },
  {
    id: CLIP_ID.press,
    name: 'Button, Chip',
    height: 200,
    story: './?path=/story/components-button--playground',
  },
  {
    id: CLIP_ID.slider,
    name: 'Slider',
    height: 180,
    story: './?path=/story/components-slider--show-value',
  },
  {
    id: CLIP_ID.sliderRtl,
    name: 'Slider, RTL',
    height: 180,
    story: './?path=/story/components-slider--playground&globals=locale:ar',
  },
  {
    id: CLIP_ID.tabs,
    name: 'Tabs',
    height: 160,
    story: './?path=/story/components-tabs--playground',
  },
  {
    id: CLIP_ID.segmented,
    name: 'SegmentedControl',
    height: 160,
    story: './?path=/story/components-segmentedcontrol--playground',
  },
  {
    id: CLIP_ID.tabbar,
    name: 'BottomTabBar',
    height: 160,
    story: './?path=/story/components-bottomtabbar--playground',
  },
  {
    id: CLIP_ID.code,
    name: 'PinInput',
    height: 160,
    story: './?path=/story/components-pininput--playground',
  },
  {
    id: CLIP_ID.loading,
    name: 'Button',
    height: 140,
    story: './?path=/story/components-button--states',
  },
  {
    id: CLIP_ID.stepper,
    name: 'Stepper',
    height: 140,
    story: './?path=/story/components-stepper--playground',
  },
  {
    id: CLIP_ID.skeleton,
    name: 'Skeleton',
    height: 380,
    story: './?path=/story/components-skeleton--playground',
  },
  {
    id: CLIP_ID.marquee,
    name: 'MarqueeText',
    height: 120,
    story: './?path=/story/primitives-marqueetext--playground',
  },
];

const FILES = import.meta.glob<string>('./clips/*.mp4', {
  eager: true,
  import: 'default',
  query: '?url',
});

export function clipUrl(id: ClipId): string {
  const url = FILES[`./clips/${id}.mp4`];

  if (!url) {
    throw new Error(`No recording for "${id}"`);
  }

  return url;
}
