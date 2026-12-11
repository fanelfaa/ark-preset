<script lang="ts">
  import { AspectRatio } from "@ark-preset/svelte";
</script>

<div class="w-full max-w-sm">
  <AspectRatio ratio={1 / 1}>
    <div class="flex size-full items-center justify-center rounded-md bg-muted text-sm text-muted-foreground">
      Square Content
    </div>
  </AspectRatio>
</div>
