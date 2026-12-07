<script setup lang="ts">
import { MenuTrigger, MenuContent, MenuItem, Menu } from "@ark-preset/vue";

const menuItems = [
  { value: "edit", label: "Edit" },
  { value: "duplicate", label: "Duplicate" },
  { value: "delete", label: "Delete" },
];
</script>

<template>
  <div>
    <Menu>
      <MenuTrigger>Actions</MenuTrigger>
      <MenuContent>
        <MenuItem v-for="item in menuItems" :key="item.value" :value="item.value">
          {{ item.label }}
        </MenuItem>
      </MenuContent>
    </Menu>
  </div>
</template>
