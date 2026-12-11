<script lang="ts">
  import { ColorPicker } from "@ark-preset/svelte";
  import { parseColor } from "@ark-ui/svelte/color-picker";

  let color = $state(parseColor("#eb5e41"));
</script>

<div>
  <ColorPicker bind:value={color} label="Color" presets={["#ff0000", "#00ff00", "#0000ff"]} />
  <p class="text-sm text-muted-foreground mt-3">
    Current color: <span class="font-mono text-foreground">{color.toString()}</span>
  </p>
</div>
