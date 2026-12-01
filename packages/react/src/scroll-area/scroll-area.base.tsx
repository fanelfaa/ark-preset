"use client";

import { scrollAreaVariants } from "@ark-preset/core";
import { ScrollArea as ArkScrollArea } from "@ark-ui/react/scroll-area";

const styles = scrollAreaVariants();

function ScrollAreaRoot({ className, ...props }: ArkScrollArea.RootProps) {
  return <ArkScrollArea.Root className={styles.root({ className })} {...props} />;
}

function ScrollAreaViewport({ className, ...props }: ArkScrollArea.ViewportProps) {
  return <ArkScrollArea.Viewport className={styles.viewport({ className })} {...props} />;
}

function ScrollAreaContent(props: ArkScrollArea.ContentProps) {
  return <ArkScrollArea.Content {...props} />;
}

export interface ScrollAreaScrollbarProps extends ArkScrollArea.ScrollbarProps {
  orientation?: "vertical" | "horizontal";
}

function ScrollAreaScrollbar({ className, orientation, ...props }: ScrollAreaScrollbarProps) {
  return (
    <ArkScrollArea.Scrollbar
      className={styles.scrollbar({ className, orientation })}
      orientation={orientation}
      {...props}
    />
  );
}

function ScrollAreaThumb({ className, ...props }: ArkScrollArea.ThumbProps) {
  return <ArkScrollArea.Thumb className={styles.thumb({ className })} {...props} />;
}

function ScrollAreaCorner({ className, ...props }: ArkScrollArea.CornerProps) {
  return <ArkScrollArea.Corner className={styles.corner({ className })} {...props} />;
}

export const ScrollArea = {
  Root: ScrollAreaRoot,
  RootProvider: ArkScrollArea.RootProvider,
  Viewport: ScrollAreaViewport,
  Content: ScrollAreaContent,
  Scrollbar: ScrollAreaScrollbar,
  Thumb: ScrollAreaThumb,
  Corner: ScrollAreaCorner,
};

export type { ScrollAreaRootProps } from "@ark-ui/react/scroll-area";
