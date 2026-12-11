import { ScrollArea } from "@ark-ui/svelte/scroll-area";
import ScrollAreaRoot from "./scroll-area-root.base.svelte";
import ScrollAreaViewport from "./scroll-area-viewport.base.svelte";
import ScrollAreaContent from "./scroll-area-content.base.svelte";
import ScrollAreaScrollbar from "./scroll-area-scrollbar.base.svelte";
import ScrollAreaThumb from "./scroll-area-thumb.base.svelte";
import ScrollAreaCorner from "./scroll-area-corner.base.svelte";

export const ScrollAreaBase = {
  Root: ScrollAreaRoot,
  RootProvider: ScrollArea.RootProvider,
  Viewport: ScrollAreaViewport,
  Content: ScrollAreaContent,
  Scrollbar: ScrollAreaScrollbar,
  Thumb: ScrollAreaThumb,
  Corner: ScrollAreaCorner,
};
