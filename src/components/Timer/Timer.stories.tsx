import type { Meta, StoryObj } from "@storybook/react";
import { Timer } from "./Timer";

const meta: Meta<typeof Timer> = {
  title: "Components/Timer",
  component: Timer,
  parameters: {
    layout: "centered",
  },
  argTypes: {
    initialTime: {
      control: { type: "number", min: 1, max: 300 },
    },
    size: {
      control: { type: "select" },
      options: ["sm", "md", "lg"],
    },
    autoStart: {
      control: { type: "boolean" },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Timer>;

// Basic Timer stories
export const Default: Story = {
  args: {
    initialTime: 20,
    size: "md",
    autoStart: false,
  },
};

export const TimeLimit10s: Story = {
  args: {
    initialTime: 10,
    size: "md",
    autoStart: true,
  },
};

export const TimeLimit20s: Story = {
  args: {
    initialTime: 20,
    size: "md",
    autoStart: true,
  },
};
