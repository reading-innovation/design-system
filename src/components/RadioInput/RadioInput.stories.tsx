import type { Meta, StoryObj } from "@storybook/react";
import { RadioInput } from "./RadioInput";
import React, { useState } from "react";

const sampleOptions = [
  { value: "option1", label: "label" },
  { value: "option2", label: "label" },
  { value: "option3", label: "label" },
];

const meta: Meta<typeof RadioInput> = {
  title: "Components/Input/RadioInput",
  component: RadioInput,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "The Radio Input allows users to select a single option from a list of mutually exclusive choices.",
      },
    },
  },
  argTypes: {
    disabled: {
      control: { type: "boolean" },
    },
    required: {
      control: { type: "boolean" },
    },
    label: {
      control: { type: "text" },
    },
    helperText: {
      control: { type: "text" },
    },
    errorText: {
      control: { type: "text" },
    },
    value: {
      control: { type: "text" },
    },
    name: {
      control: { type: "text" },
    },
  },
};

export default meta;
type Story = StoryObj<typeof RadioInput>;

export const Default: Story = {
  args: {
    label: "Radio Input",
    options: sampleOptions,
    name: "default-radio",
  },
};

export const Playground: Story = {
  render: (args) => {
    const [selectedValue, setSelectedValue] = useState<string>(
      args.value || ""
    );

    const handleChange = (value: string) => {
      setSelectedValue(value);
    };

    return (
      <div className="w-60">
        <RadioInput
          {...args}
          value={selectedValue}
          onChange={handleChange}
          options={sampleOptions}
          name="playground-radio"
        />
        <div className="mt-4 p-3 bg-gray-50 rounded text-sm">
          <strong>Selected Value:</strong> {selectedValue || "None"}
        </div>
      </div>
    );
  },
  args: {
    label: "Interactive Radio Input",
  },
};
