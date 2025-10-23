import type { Meta, StoryObj } from "@storybook/react";
import { Badge } from "./Badge";

const meta: Meta<typeof Badge> = {
  title: "Components/Badge",
  component: Badge,
  parameters: {
    layout: "centered",
  },
  argTypes: {
    variant: {
      control: { type: "select" },
      options: ["neutral", "blue", "red", "green", "gray", "purple"],
    },
    text: {
      control: { type: "text" },
    },
    onClick: {
      action: "clicked",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    text: "badge",
    variant: "neutral",
  },
};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Badge variant="neutral" text="neutral" />
      <Badge variant="blue" text="blue" />
      <Badge variant="red" text="red" />
      <Badge variant="green" text="green" />
      <Badge variant="gray" text="gray" />
      <Badge variant="purple" text="purple" />
    </div>
  ),
};

export const Playground: Story = {
  args: {
    text: "playground",
    variant: "neutral",
  },
};
