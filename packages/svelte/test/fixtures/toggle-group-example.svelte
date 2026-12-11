<script lang="ts">
  import { ToggleGroup, ToggleGroupItem } from "../../src/toggle-group";
</script>

<ToggleGroup defaultValue={["left"]} class="my-group">
  <ToggleGroupItem value="left">Left</ToggleGroupItem>
  <ToggleGroupItem value="right">Right</ToggleGroupItem>
</ToggleGroup>
