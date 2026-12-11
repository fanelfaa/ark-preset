<script lang="ts">
  import type { SliderThumbProps } from "@ark-ui/svelte/slider";
  import { SliderBase } from "./slider.base";

  let { ref = $bindable(null), children, ...rest }: SliderThumbProps = $props();
</script>

<SliderBase.Thumb bind:ref {...rest}>
  {@render children?.()}
  <SliderBase.HiddenInput />
</SliderBase.Thumb>
