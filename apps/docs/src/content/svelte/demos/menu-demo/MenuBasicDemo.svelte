<script lang="ts">
  import { MenuTrigger, MenuContent, MenuItem, Menu } from "@ark-preset/svelte";

  const menuItems = [
    { value: "edit", label: "Edit" },
    { value: "duplicate", label: "Duplicate" },
    { value: "delete", label: "Delete" },
  ];
</script>

<div>
  <Menu>
    <MenuTrigger>Actions</MenuTrigger>
    <MenuContent>
      {#each menuItems as item (item.value)}
        <MenuItem value={item.value}>{item.label}</MenuItem>
      {/each}
    </MenuContent>
  </Menu>
</div>
