<script lang="ts">
  import { Switch } from "@ark-ui/svelte/switch";
  import SwitchControl from "./switch-control.base.svelte";
  import SwitchThumb from "./switch-thumb.base.svelte";
</script>

<SwitchControl>
  <SwitchThumb />
</SwitchControl>
<Switch.HiddenInput />
