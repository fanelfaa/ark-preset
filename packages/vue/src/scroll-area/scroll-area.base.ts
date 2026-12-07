import { ScrollAreaRootProvider } from "@ark-ui/vue/scroll-area";
import ScrollAreaRoot from "./scroll-area-root.base.vue";
import ScrollAreaViewport from "./scroll-area-viewport.base.vue";
import ScrollAreaContent from "./scroll-area-content.base.vue";
import ScrollAreaScrollbar from "./scroll-area-scrollbar.base.vue";
import ScrollAreaThumb from "./scroll-area-thumb.base.vue";
import ScrollAreaCorner from "./scroll-area-corner.base.vue";

export const ScrollAreaBase = {
  Root: ScrollAreaRoot,
  RootProvider: ScrollAreaRootProvider,
  Viewport: ScrollAreaViewport,
  Content: ScrollAreaContent,
  Scrollbar: ScrollAreaScrollbar,
  Thumb: ScrollAreaThumb,
  Corner: ScrollAreaCorner,
};
