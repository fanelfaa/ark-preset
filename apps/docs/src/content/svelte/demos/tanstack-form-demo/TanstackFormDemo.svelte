<script lang="ts">
  import { createForm } from "@tanstack/svelte-form";
  import { createListCollection as createSelectCollection } from "@ark-ui/svelte/select";
  import { createListCollection } from "@ark-ui/svelte/combobox";
  import { parseDate } from "@internationalized/date";
  import { z } from "zod";

  import {
    Input,
    Button,
    Textarea,
    NumberInput,
    Select,
    SelectLabel,
    SelectTrigger,
    SelectContent,
    SelectItem,
    Checkbox,
    CheckboxLabel,
    Switch,
    SwitchLabel,
    Slider,
    SliderLabel,
    SliderControl,
    SliderThumb,
    RatingGroup,
    RatingGroupLabel,
    Combobox,
    ComboboxLabel,
    ComboboxInputTrigger,
    ComboboxContent,
    ComboboxItem,
    TagsInput,
    RadioGroup,
    RadioGroupItem,
    SegmentGroup,
    SegmentGroupItem,
    Toggle,
    ToggleGroup,
    ToggleGroupItem,
    PasswordInput,
    DatePicker,
  } from "@ark-preset/svelte";
  import { labelVariants } from "@ark-preset/core";

  // ── Zod schema ──

  const formSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().min(1, "Email is required").email("Invalid email format"),
    age: z.number().min(13, "Must be at least 13 years old"),
    role: z.string().min(1, "Please select a role"),
    country: z.string(),
    bio: z.string().max(200, "Bio must be under 200 characters"),
    plan: z.string(),
    rating: z.number(),
    priority: z.string(),
    volume: z.number(),
    notifications: z.boolean(),
    skills: z.array(z.string()).max(10, "Maximum 10 skills allowed"),
    password: z
      .string()
      .refine((v) => v.length === 0 || v.length >= 6, "Password must be at least 6 characters"),
    accepted: z.boolean().refine((v) => v, { message: "You must accept the terms" }),
    startDate: z.string().min(1, "Start date is required"),
    bold: z.boolean(),
    alignment: z.string(),
  });

  // ── Field helper ──

  function fieldError(field: { state: { meta: { errors: unknown[] } } }): string | undefined {
    const err = field.state.meta.errors[0];
    if (!err) return undefined;
    if (typeof err === "string") return err;
    return (err as { message?: string }).message;
  }

  // ── Data ──

  const countryItems = [
    { label: "Indonesia", value: "id" },
    { label: "Malaysia", value: "my" },
    { label: "Singapore", value: "sg" },
    { label: "Thailand", value: "th" },
    { label: "Vietnam", value: "vn" },
    { label: "Japan", value: "jp" },
    { label: "South Korea", value: "kr" },
    { label: "United States", value: "us" },
    { label: "United Kingdom", value: "gb" },
    { label: "Australia", value: "au" },
  ];

  const roles = createSelectCollection({
    items: [
      { label: "Developer", value: "developer" },
      { label: "Designer", value: "designer" },
      { label: "Product Manager", value: "pm" },
      { label: "QA Engineer", value: "qa" },
      { label: "Data Analyst", value: "analyst" },
      { label: "DevOps Engineer", value: "devops" },
      { label: "Tech Lead", value: "tech-lead" },
      { label: "Engineering Manager", value: "eng-manager" },
      { label: "CTO", value: "cto" },
      { label: "VP of Engineering", value: "vp-eng" },
    ],
  });

  let countryQuery = $state("");
  const countries = $derived(
    createListCollection({
      items: countryItems.filter((item) =>
        item.label.toLowerCase().includes(countryQuery.toLowerCase()),
      ),
    }),
  );

  // ── Form ──

  const form = createForm(() => ({
    defaultValues: {
      name: "",
      email: "",
      age: 0,
      role: "",
      country: "",
      bio: "",
      plan: "free",
      rating: 0,
      priority: "medium",
      volume: 50,
      notifications: false,
      skills: [] as string[],
      password: "",
      accepted: false,
      startDate: "2026-06-01",
      bold: false,
      alignment: "left",
    },
    validators: {
      onBlur: formSchema,
      onSubmit: formSchema,
    },
    onSubmit: async ({ value }) => {
      alert(JSON.stringify(value, null, 2));
    },
  }));
</script>

<form
  onsubmit={(e) => {
    e.preventDefault();
    e.stopPropagation();
    form.handleSubmit();
  }}
  class="flex flex-col gap-5"
>
  <!-- Name -->
  <form.Field name="name">
    {#snippet children(field)}
      <Input
        name={field.name}
        value={field.state.value}
        label="Name"
        placeholder="Enter your name"
        error={fieldError(field)}
        onblur={field.handleBlur}
        oninput={(e) => field.handleChange(e.currentTarget.value)}
      />
    {/snippet}
  </form.Field>

  <!-- Email -->
  <form.Field name="email">
    {#snippet children(field)}
      <Input
        name={field.name}
        value={field.state.value}
        label="Email"
        placeholder="email@example.com"
        error={fieldError(field)}
        onblur={field.handleBlur}
        oninput={(e) => field.handleChange(e.currentTarget.value)}
      />
    {/snippet}
  </form.Field>

  <!-- Age -->
  <form.Field name="age">
    {#snippet children(field)}
      <NumberInput
        name={field.name}
        label="Age"
        value={String(field.state.value)}
        error={!!fieldError(field)}
        min={0}
        max={150}
        onValueChange={(e) => field.handleChange(e.valueAsNumber)}
        onblur={field.handleBlur}
      />
    {/snippet}
  </form.Field>

  <!-- Password -->
  <form.Field name="password">
    {#snippet children(field)}
      <PasswordInput
        name={field.name}
        value={field.state.value}
        label="Password"
        placeholder="Enter password"
        error={!!fieldError(field)}
        oninput={(e) => field.handleChange(e.currentTarget.value)}
        onblur={field.handleBlur}
      />
    {/snippet}
  </form.Field>

  <!-- Role -->
  <form.Field name="role">
    {#snippet children(field)}
      <div class="not-prose flex flex-col gap-1">
        <Select
          name={field.name}
          collection={roles}
          value={field.state.value ? [field.state.value] : []}
          invalid={!!fieldError(field)}
          onValueChange={(e) => {
            field.handleChange(e.value[0] ?? "");
            field.handleBlur();
          }}
          onOpenChange={(details) => {
            if (!details.open) field.handleBlur();
          }}
        >
          <SelectLabel>Role</SelectLabel>
          <SelectTrigger placeholder="Select a role" />
          <SelectContent>
            {#each roles.items as item (item.value)}
              <SelectItem {item}>{item.label}</SelectItem>
            {/each}
          </SelectContent>
        </Select>
        {#if fieldError(field)}
          <div class="text-destructive text-sm">{fieldError(field)}</div>
        {/if}
      </div>
    {/snippet}
  </form.Field>

  <!-- Country (Combobox) -->
  <form.Field name="country">
    {#snippet children(field)}
      <div class="not-prose flex flex-col gap-1">
        <Combobox
          name={field.name}
          collection={countries}
          value={field.state.value ? [field.state.value] : []}
          onValueChange={(e) => field.handleChange(e.value[0] ?? "")}
          onInputValueChange={(e) => (countryQuery = e.inputValue)}
          onOpenChange={(details) => {
            if (!details.open) field.handleBlur();
          }}
        >
          <ComboboxLabel>Country</ComboboxLabel>
          <ComboboxInputTrigger placeholder="Search country..." />
          <ComboboxContent>
            {#each countries.items as item (item.value)}
              <ComboboxItem {item}>{item.label}</ComboboxItem>
            {/each}
          </ComboboxContent>
        </Combobox>
      </div>
    {/snippet}
  </form.Field>

  <!-- Plan (RadioGroup) -->
  <form.Field name="plan">
    {#snippet children(field)}
      <fieldset>
        <div class="not-prose flex flex-col gap-2">
          <legend class={labelVariants()}>Plan</legend>
          <RadioGroup
            name={field.name}
            value={field.state.value}
            onValueChange={(e) => field.handleChange(e.value ?? "")}
            onblur={field.handleBlur}
          >
            <RadioGroupItem value="free">Free</RadioGroupItem>
            <RadioGroupItem value="pro">Pro</RadioGroupItem>
            <RadioGroupItem value="enterprise">Enterprise</RadioGroupItem>
          </RadioGroup>
        </div>
      </fieldset>
    {/snippet}
  </form.Field>

  <!-- Priority (SegmentGroup) -->
  <form.Field name="priority">
    {#snippet children(field)}
      <fieldset>
        <div class="not-prose flex flex-col gap-2">
          <legend class={labelVariants()}>Priority</legend>
          <SegmentGroup
            name={field.name}
            value={field.state.value}
            onValueChange={(e) => field.handleChange(e.value ?? "")}
            onblur={field.handleBlur}
          >
            <SegmentGroupItem value="low">Low</SegmentGroupItem>
            <SegmentGroupItem value="medium">Medium</SegmentGroupItem>
            <SegmentGroupItem value="high">High</SegmentGroupItem>
          </SegmentGroup>
        </div>
      </fieldset>
    {/snippet}
  </form.Field>

  <!-- Rating -->
  <form.Field name="rating">
    {#snippet children(field)}
      <RatingGroup
        name={field.name}
        value={field.state.value}
        count={5}
        onValueChange={(e) => field.handleChange(e.value)}
        onblur={field.handleBlur}
      >
        <RatingGroupLabel>Rating</RatingGroupLabel>
      </RatingGroup>
    {/snippet}
  </form.Field>

  <!-- Volume (Slider) -->
  <form.Field name="volume">
    {#snippet children(field)}
      <Slider
        name={field.name}
        value={[field.state.value]}
        min={0}
        max={100}
        step={1}
        onValueChange={(e) => field.handleChange(e.value[0])}
        onblur={field.handleBlur}
      >
        <SliderLabel>Volume: {field.state.value}%</SliderLabel>
        <SliderControl>
          <SliderThumb index={0} />
        </SliderControl>
      </Slider>
    {/snippet}
  </form.Field>

  <!-- Start Date (DatePicker) -->
  <form.Field name="startDate">
    {#snippet children(field)}
      <DatePicker
        name={field.name}
        label="Start Date"
        placeholder="Pick a date"
        value={field.state.value ? [parseDate(field.state.value)] : []}
        error={!!fieldError(field)}
        onValueChange={(e) => field.handleChange(e.value[0] ? String(e.value[0]) : "")}
      />
    {/snippet}
  </form.Field>

  <!-- Bio -->
  <form.Field name="bio">
    {#snippet children(field)}
      <Textarea
        name={field.name}
        value={field.state.value}
        label="Bio"
        placeholder="Tell us about yourself"
        error={fieldError(field)}
        onblur={field.handleBlur}
        oninput={(e) => field.handleChange(e.currentTarget.value)}
      />
    {/snippet}
  </form.Field>

  <!-- Skills (TagsInput) -->
  <form.Field name="skills">
    {#snippet children(field)}
      <div class="not-prose flex flex-col gap-1">
        <TagsInput
          name={field.name}
          value={field.state.value}
          label="Skills"
          onValueChange={(e) => field.handleChange(e.value)}
        />
      </div>
    {/snippet}
  </form.Field>

  <!-- Notifications (Switch) -->
  <form.Field name="notifications">
    {#snippet children(field)}
      <Switch
        name={field.name}
        checked={field.state.value}
        onCheckedChange={(e) => field.handleChange(!!e.checked)}
        onblur={field.handleBlur}
      >
        <SwitchLabel>Enable email notifications</SwitchLabel>
      </Switch>
    {/snippet}
  </form.Field>

  <!-- Bold (Toggle) -->
  <form.Field name="bold">
    {#snippet children(field)}
      <Toggle
        name={field.name}
        pressed={field.state.value}
        onPressedChange={(pressed) => field.handleChange(!!pressed)}
        onblur={field.handleBlur}
      >
        Bold
      </Toggle>
    {/snippet}
  </form.Field>

  <!-- Alignment (ToggleGroup) -->
  <form.Field name="alignment">
    {#snippet children(field)}
      <ToggleGroup
        value={[field.state.value]}
        onValueChange={(e) => field.handleChange(e.value[0] ?? "left")}
        onblur={field.handleBlur}
      >
        <ToggleGroupItem value="left">Left</ToggleGroupItem>
        <ToggleGroupItem value="center">Center</ToggleGroupItem>
        <ToggleGroupItem value="right">Right</ToggleGroupItem>
      </ToggleGroup>
    {/snippet}
  </form.Field>

  <!-- Accepted (Checkbox) -->
  <form.Field name="accepted">
    {#snippet children(field)}
      <div class="not-prose flex flex-col gap-1">
        <Checkbox
          name={field.name}
          checked={field.state.value}
          invalid={!!fieldError(field)}
          onCheckedChange={(e) => field.handleChange(!!e.checked)}
          onblur={field.handleBlur}
        >
          <CheckboxLabel>I accept the terms and conditions</CheckboxLabel>
        </Checkbox>
        {#if fieldError(field)}
          <div class="text-destructive text-sm">{fieldError(field)}</div>
        {/if}
      </div>
    {/snippet}
  </form.Field>

  <!-- Submit -->
  <form.Subscribe selector={(state) => ({ isSubmitting: state.isSubmitting })}>
    {#snippet children(state)}
      <Button type="submit" disabled={state.isSubmitting}>
        {state.isSubmitting ? "Submitting..." : "Submit"}
      </Button>
    {/snippet}
  </form.Subscribe>
</form>
