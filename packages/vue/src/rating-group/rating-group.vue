<script setup lang="ts">
import { RatingGroupBase } from "./rating-group.base";
import RatingGroupItem from "./rating-group-item.vue";
</script>

<template>
  <RatingGroupBase.Root>
    <slot />
    <RatingGroupBase.Context v-slot="api">
      <RatingGroupBase.Control>
        <RatingGroupItem v-for="item in api.items" :key="item" :index="item" />
        <RatingGroupBase.HiddenInput />
      </RatingGroupBase.Control>
    </RatingGroupBase.Context>
  </RatingGroupBase.Root>
</template>
