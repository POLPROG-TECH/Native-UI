import type { ComponentRef } from 'react';
import type {
  LayoutChangeEvent,
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
} from 'react-native';
import { createRowGeometry, scrollTargetFor, type RevealTarget } from './rowGeometry';

type ScrollViewRef = ComponentRef<typeof ScrollView>;

export interface TabRowOptions extends RevealTarget {
  isAnimated: boolean;
}

/** A row the user is dragging or has scrolled away is left alone until the selection changes. */
export class TabRowScroller {
  private readonly geometry = createRowGeometry();
  private scrollView: ScrollViewRef | null = null;
  private isDragging = false;
  private isFollowing = true;

  constructor(private options: TabRowOptions) {}

  readonly attach = (scrollView: ScrollViewRef | null): void => {
    this.scrollView = scrollView;
  };

  readonly scrollProps = {
    onLayout: (event: LayoutChangeEvent) => {
      this.geometry.viewportWidth = event.nativeEvent.layout.width;
      this.reveal(false);
    },
    onContentSizeChange: (width: number) => {
      this.geometry.contentWidth = width;
      this.reveal(false);
    },
    onScroll: (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      this.geometry.reportedX = event.nativeEvent.contentOffset.x;
    },
    onScrollBeginDrag: () => {
      this.isDragging = true;
      this.isFollowing = false;
    },
    onScrollEndDrag: () => {
      this.isDragging = false;
      this.reveal(this.options.isAnimated);
    },
  };

  readonly handleTabLayout = (value: string, event: LayoutChangeEvent): void => {
    const { x, width } = event.nativeEvent.layout;

    this.geometry.spans.set(value, { x, width });
    this.reveal(false);
  };

  configure(options: TabRowOptions): void {
    this.options = options;
  }

  follow(): void {
    this.isFollowing = true;
    this.reveal(this.options.isAnimated);
  }

  private reveal(animated: boolean): void {
    if (this.isDragging || !this.isFollowing) {
      return;
    }

    const x = scrollTargetFor(this.geometry, this.options);

    if (x === null) {
      return;
    }

    /* An animated scroll reports its own way there; a jump may not. */
    if (!animated) {
      this.geometry.reportedX = x;
    }

    this.scrollView?.scrollTo({ x, animated });
  }
}
