import type { Meta, StoryObj } from "@storybook/react";
import { Chip, InputChip, type ChipProps, type InputChipProps } from "./Chip";

const meta: Meta<typeof Chip> = {
  title: "Components/Chip",
  component: Chip,
  parameters: {
    layout: "centered",
  },
  argTypes: {
    variant: {
      control: { type: "select" },
      options: ["default", "hover", "selected"],
    },
    leadingIconVisible: {
      control: { type: "boolean" },
    },
    trailingIconVisible: {
      control: { type: "boolean" },
    },
    text: {
      control: { type: "text" },
    },
    onPressTrailIcon: { action: "trail icon pressed" },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Chip
export const ChipVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <div className="flex gap-4 items-center">
        <Chip variant="default" text="Default" leadingIconVisible />
        <Chip variant="hover" text="Hover" leadingIconVisible />
        <Chip variant="selected" text="Selected" leadingIconVisible />
      </div>
    </div>
  ),
};

// Input Chip
export const InputChipVariants: Story = {
  render: () => (
    <div className="flex gap-4 items-center">
      <InputChip
        variant="green"
        text="Green"
        leadingIconVisible
        trailingIconVisible
        onRemove={() => console.log("Green chip removed")}
      />
      <InputChip
        variant="blue"
        text="Blue"
        leadingIconVisible
        trailingIconVisible
        onRemove={() => console.log("Blue chip removed")}
      />
      <InputChip
        variant="gray"
        text="Gray"
        leadingIconVisible
        trailingIconVisible
        onRemove={() => console.log("Gray chip removed")}
      />
    </div>
  ),
};

// Chip Playground
export const ChipPlayground: Story = {
  args: {
    text: "Chip Label",
    variant: "default",
    leadingIconVisible: true,
    trailingIconVisible: true,
    onPressTrailIcon: () => console.log("Trail icon pressed!"),
  },
  render: (args: ChipProps) => (
    <div className="p-6">
      <h3 className="text-lg font-semibold mb-4 text-neutral-900">
        Chip Playground
      </h3>
      <Chip {...args} />
    </div>
  ),
};

// Input Chip Playground
export const InputChipPlayground: StoryObj<Meta<typeof InputChip>> = {
  args: {
    text: "Input Chip Label",
    variant: "blue",
    leadingIconVisible: true,
    trailingIconVisible: true,
    onRemove: () => console.log("Chip removed!"),
    onPressTrailIcon: () => console.log("Trail icon pressed!"),
  },
  render: (args: InputChipProps) => (
    <div className="p-6">
      <h3 className="text-lg font-semibold mb-4 text-neutral-900">
        Input Chip Playground
      </h3>
      <InputChip {...args} />
    </div>
  ),
  argTypes: {
    variant: {
      control: { type: "select" },
      options: ["green", "blue", "gray"],
    },
    leadingIconVisible: {
      control: { type: "boolean" },
    },
    trailingIconVisible: {
      control: { type: "boolean" },
    },
    text: {
      control: { type: "text" },
    },
    onRemove: { action: "chip removed" },
    onPressTrailIcon: { action: "trail icon pressed" },
  },
};
