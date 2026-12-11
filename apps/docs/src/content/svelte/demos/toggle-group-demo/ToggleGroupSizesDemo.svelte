<script lang="ts">
  import { ToggleGroup, ToggleGroupItem } from "@ark-preset/svelte";

  const sizes = ["sm", "md", "lg"] as const;
  const label = { sm: "Sm", md: "Md", lg: "Lg" };
</script>

<div class="flex flex-col gap-6">
  {#each sizes as size (size)}
    <ToggleGroup defaultValue={[size]}>
      {#each sizes as value (value)}
        <ToggleGroupItem {size} {value}>{label[size]}</ToggleGroupItem>
      {/each}
    </ToggleGroup>
  {/each}
</div>
