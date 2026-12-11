<script lang="ts">
  import { Menu, MenuTrigger, MenuContent, MenuItem } from "../../src/menu";

  let { hideIndicator = false }: { hideIndicator?: boolean } = $props();
</script>

<Menu>
  <MenuTrigger class="my-trigger" {hideIndicator}>Actions</MenuTrigger>
  <MenuContent>
    <MenuItem value="edit">Edit</MenuItem>
  </MenuContent>
</Menu>
