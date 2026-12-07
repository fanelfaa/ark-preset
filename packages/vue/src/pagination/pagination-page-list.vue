<script setup lang="ts">
import { PaginationContext } from "@ark-ui/vue/pagination";
import { PaginationBase } from "./pagination.base";
</script>

<template>
  <PaginationContext v-slot="pagination">
    <template
      v-for="(page, index) in pagination.pages"
      :key="page.type === 'page' ? page.value : `ellipsis-${index}`"
    >
      <PaginationBase.Item v-if="page.type === 'page'" type="page" :value="page.value">
        {{ page.value }}
      </PaginationBase.Item>
      <PaginationBase.Ellipsis v-else :index="index">...</PaginationBase.Ellipsis>
    </template>
  </PaginationContext>
</template>
