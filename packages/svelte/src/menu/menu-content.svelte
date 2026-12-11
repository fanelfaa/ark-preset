<script lang="ts">
  import type { MenuContentProps } from "@ark-ui/svelte/menu";
  import { MenuBase } from "./menu.base";

  let { ref = $bindable(null), children, ...rest }: MenuContentProps = $props();
</script>

<MenuBase.Positioner>
  <MenuBase.Content bind:ref {...rest}>
    <MenuBase.Arrow />
    {@render children?.()}
  </MenuBase.Content>
</MenuBase.Positioner>
