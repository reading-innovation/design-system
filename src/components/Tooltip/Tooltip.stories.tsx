import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Tooltip } from "./Tooltip";
import { Button } from "../Button/Button";

const meta: Meta<typeof Tooltip> = {
  title: "Components/Tooltip",
  component: Tooltip,
  parameters: {
    layout: "centered",
  },
  argTypes: {
    title: {
      control: { type: "text" },
    },
    body: {
      control: { type: "text" },
    },
    placement: {
      control: { type: "select" },
      options: ["top", "bottom", "left", "right"],
    },
    color: {
      control: { type: "select" },
      options: ["white", "blue"],
    },
    open: {
      control: { type: "boolean" },
    },
    disabled: {
      control: { type: "boolean" },
    },
    children: {
      table: {
        disable: true,
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "Help Title",
    body: "Detailed description goes here.",
    placement: "top",
    color: "white",
    children: <Button>Hover me</Button>,
  },
};

export const Playground: Story = {
  args: {
    title: "Title",
    body: "Body text",
    placement: "top",
    color: "white",
    open: true,
  },
  render: (args) => (
    <div className="flex items-center justify-center min-h-[300px] min-w-[600px] p-16 bg-yellow-300">
      <Tooltip
        title={args.title}
        body={args.body}
        placement={args.placement}
        color={args.color}
        open={args.open}
      >
        <Button variant="strong">Reference Button</Button>
      </Tooltip>
    </div>
  ),
};
