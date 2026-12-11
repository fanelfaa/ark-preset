<script setup lang="ts">
import { computed, ref } from "vue";
import { useForm } from "@tanstack/vue-form";
import { createListCollection as createSelectCollection } from "@ark-ui/vue/select";
import { createListCollection } from "@ark-ui/vue/combobox";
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
} from "@ark-preset/vue";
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
  ],
});

const countryQuery = ref("");
const countries = computed(() =>
  createListCollection({
    items: countryItems.filter((item) =>
      item.label.toLowerCase().includes(countryQuery.value.toLowerCase()),
    ),
  }),
);

// ── Form ──

const form = useForm({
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
});
</script>

<template>
  <form class="flex flex-col gap-5" @submit.prevent.stop="form.handleSubmit()">
    <!-- Name -->
    <form.Field name="name">
      <template #default="{ field }">
        <Input
          :name="field.name"
          :value="field.state.value"
          label="Name"
          placeholder="Enter your name"
          :error="fieldError(field)"
          @blur="field.handleBlur"
          @input="(e: Event) => field.handleChange((e.target as HTMLInputElement).value)"
        />
      </template>
    </form.Field>

    <!-- Email -->
    <form.Field name="email">
      <template #default="{ field }">
        <Input
          :name="field.name"
          :value="field.state.value"
          label="Email"
          placeholder="email@example.com"
          :error="fieldError(field)"
          @blur="field.handleBlur"
          @input="(e: Event) => field.handleChange((e.target as HTMLInputElement).value)"
        />
      </template>
    </form.Field>

    <!-- Age -->
    <form.Field name="age">
      <template #default="{ field }">
        <NumberInput
          :name="field.name"
          label="Age"
          :model-value="String(field.state.value)"
          :error="!!fieldError(field)"
          :min="0"
          :max="150"
          @value-change="(e) => field.handleChange(e.valueAsNumber)"
          @blur="field.handleBlur"
        />
      </template>
    </form.Field>

    <!-- Password -->
    <form.Field name="password">
      <template #default="{ field }">
        <PasswordInput
          :name="field.name"
          :value="field.state.value"
          label="Password"
          placeholder="Enter password"
          :error="!!fieldError(field)"
          @input="(e: Event) => field.handleChange((e.target as HTMLInputElement).value)"
          @blur="field.handleBlur"
        />
      </template>
    </form.Field>

    <!-- Role -->
    <form.Field name="role">
      <template #default="{ field }">
        <div class="not-prose flex flex-col gap-1">
          <Select
            :name="field.name"
            :collection="roles"
            :model-value="field.state.value ? [field.state.value] : []"
            :invalid="!!fieldError(field)"
            @value-change="
              (e) => {
                field.handleChange(e.value[0] ?? '');
                field.handleBlur();
              }
            "
            @open-change="(e) => !e.open && field.handleBlur()"
          >
            <SelectLabel>Role</SelectLabel>
            <SelectTrigger placeholder="Select a role" />
            <SelectContent>
              <SelectItem v-for="item in roles.items" :key="item.value" :item="item">
                {{ item.label }}
              </SelectItem>
            </SelectContent>
          </Select>
          <div v-if="fieldError(field)" class="text-destructive text-sm">
            {{ fieldError(field) }}
          </div>
        </div>
      </template>
    </form.Field>

    <!-- Country (Combobox) -->
    <form.Field name="country">
      <template #default="{ field }">
        <div class="not-prose flex flex-col gap-1">
          <Combobox
            :name="field.name"
            :collection="countries"
            :model-value="field.state.value ? [field.state.value] : []"
            @value-change="(e) => field.handleChange(e.value[0] ?? '')"
            @input-value-change="(e) => (countryQuery = e.inputValue)"
            @open-change="(e) => !e.open && field.handleBlur()"
          >
            <ComboboxLabel>Country</ComboboxLabel>
            <ComboboxInputTrigger placeholder="Search country..." />
            <ComboboxContent>
              <ComboboxItem v-for="item in countries.items" :key="item.value" :item="item">
                {{ item.label }}
              </ComboboxItem>
            </ComboboxContent>
          </Combobox>
        </div>
      </template>
    </form.Field>

    <!-- Plan (RadioGroup) -->
    <form.Field name="plan">
      <template #default="{ field }">
        <fieldset>
          <div class="not-prose flex flex-col gap-2">
            <legend :class="labelVariants()">Plan</legend>
            <RadioGroup
              :name="field.name"
              :model-value="field.state.value"
              @value-change="(e) => field.handleChange(e.value ?? '')"
              @blur="field.handleBlur"
            >
              <RadioGroupItem value="free">Free</RadioGroupItem>
              <RadioGroupItem value="pro">Pro</RadioGroupItem>
              <RadioGroupItem value="enterprise">Enterprise</RadioGroupItem>
            </RadioGroup>
          </div>
        </fieldset>
      </template>
    </form.Field>

    <!-- Priority (SegmentGroup) -->
    <form.Field name="priority">
      <template #default="{ field }">
        <fieldset>
          <div class="not-prose flex flex-col gap-2">
            <legend :class="labelVariants()">Priority</legend>
            <SegmentGroup
              :name="field.name"
              :model-value="field.state.value"
              @value-change="(e) => field.handleChange(e.value ?? '')"
              @blur="field.handleBlur"
            >
              <SegmentGroupItem value="low">Low</SegmentGroupItem>
              <SegmentGroupItem value="medium">Medium</SegmentGroupItem>
              <SegmentGroupItem value="high">High</SegmentGroupItem>
            </SegmentGroup>
          </div>
        </fieldset>
      </template>
    </form.Field>

    <!-- Rating -->
    <form.Field name="rating">
      <template #default="{ field }">
        <RatingGroup
          :name="field.name"
          :model-value="field.state.value"
          :count="5"
          @value-change="(e) => field.handleChange(e.value)"
          @blur="field.handleBlur"
        >
          <RatingGroupLabel>Rating</RatingGroupLabel>
        </RatingGroup>
      </template>
    </form.Field>

    <!-- Volume (Slider) -->
    <form.Field name="volume">
      <template #default="{ field }">
        <Slider
          :name="field.name"
          :model-value="[field.state.value]"
          :min="0"
          :max="100"
          :step="1"
          @value-change="(e) => field.handleChange(e.value[0])"
          @blur="field.handleBlur"
        >
          <SliderLabel>Volume: {{ field.state.value }}%</SliderLabel>
          <SliderControl>
            <SliderThumb :index="0" />
          </SliderControl>
        </Slider>
      </template>
    </form.Field>

    <!-- Start Date (DatePicker) -->
    <form.Field name="startDate">
      <template #default="{ field }">
        <DatePicker
          :name="field.name"
          label="Start Date"
          placeholder="Pick a date"
          :model-value="field.state.value ? [parseDate(field.state.value)] : []"
          :error="!!fieldError(field)"
          @value-change="(e) => field.handleChange(e.value[0] ? String(e.value[0]) : '')"
        />
      </template>
    </form.Field>

    <!-- Bio -->
    <form.Field name="bio">
      <template #default="{ field }">
        <Textarea
          :name="field.name"
          :value="field.state.value"
          label="Bio"
          placeholder="Tell us about yourself"
          :error="fieldError(field)"
          @blur="field.handleBlur"
          @input="(e: Event) => field.handleChange((e.target as HTMLTextAreaElement).value)"
        />
      </template>
    </form.Field>

    <!-- Skills (TagsInput) -->
    <form.Field name="skills">
      <template #default="{ field }">
        <div class="not-prose flex flex-col gap-1">
          <TagsInput
            :name="field.name"
            :model-value="field.state.value"
            label="Skills"
            @value-change="(e) => field.handleChange(e.value)"
          />
        </div>
      </template>
    </form.Field>

    <!-- Notifications (Switch) -->
    <form.Field name="notifications">
      <template #default="{ field }">
        <Switch
          :name="field.name"
          :checked="field.state.value"
          @checked-change="(e) => field.handleChange(!!e.checked)"
          @blur="field.handleBlur"
        >
          <SwitchLabel>Enable email notifications</SwitchLabel>
        </Switch>
      </template>
    </form.Field>

    <!-- Bold (Toggle) -->
    <form.Field name="bold">
      <template #default="{ field }">
        <Toggle
          :name="field.name"
          :pressed="field.state.value"
          @pressed-change="(pressed: boolean) => field.handleChange(!!pressed)"
          @blur="field.handleBlur"
        >
          Bold
        </Toggle>
      </template>
    </form.Field>

    <!-- Alignment (ToggleGroup) -->
    <form.Field name="alignment">
      <template #default="{ field }">
        <ToggleGroup
          :model-value="[field.state.value]"
          @value-change="(e) => field.handleChange(e.value[0] ?? 'left')"
          @blur="field.handleBlur"
        >
          <ToggleGroupItem value="left">Left</ToggleGroupItem>
          <ToggleGroupItem value="center">Center</ToggleGroupItem>
          <ToggleGroupItem value="right">Right</ToggleGroupItem>
        </ToggleGroup>
      </template>
    </form.Field>

    <!-- Accepted (Checkbox) -->
    <form.Field name="accepted">
      <template #default="{ field }">
        <div class="not-prose flex flex-col gap-1">
          <Checkbox
            :name="field.name"
            :checked="field.state.value"
            :invalid="!!fieldError(field)"
            @checked-change="(e) => field.handleChange(!!e.checked)"
            @blur="field.handleBlur"
          >
            <CheckboxLabel>I accept the terms and conditions</CheckboxLabel>
          </Checkbox>
          <div v-if="fieldError(field)" class="text-destructive text-sm">
            {{ fieldError(field) }}
          </div>
        </div>
      </template>
    </form.Field>

    <!-- Submit -->
    <form.Subscribe>
      <template #default="{ isSubmitting }">
        <Button type="submit" :disabled="isSubmitting">
          {{ isSubmitting ? "Submitting..." : "Submit" }}
        </Button>
      </template>
    </form.Subscribe>
  </form>
</template>
