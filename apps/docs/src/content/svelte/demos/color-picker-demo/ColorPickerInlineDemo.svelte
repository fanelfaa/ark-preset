<script lang="ts">
  import { ColorPicker } from "@ark-preset/svelte";
  import { parseColor } from "@ark-ui/svelte/color-picker";

  const defaultValue = parseColor("#eb5e41");
</script>

<div>
  <ColorPicker
    inline
    label="Inline Color Picker"
    {defaultValue}
    presets={["#ff0000", "#00ff00", "#0000ff"]}
  />
</div>
