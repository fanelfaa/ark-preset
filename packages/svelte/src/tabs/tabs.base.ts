import TabsRoot from "./tabs-root.base.svelte";
import TabsRootProvider from "./tabs-root-provider.base.svelte";
import TabsList from "./tabs-list.base.svelte";
import TabsTrigger from "./tabs-trigger.base.svelte";
import TabsContent from "./tabs-content.base.svelte";
import TabsIndicator from "./tabs-indicator.base.svelte";

export const TabsBase = {
  Root: TabsRoot,
  RootProvider: TabsRootProvider,
  List: TabsList,
  Trigger: TabsTrigger,
  Content: TabsContent,
  Indicator: TabsIndicator,
};
