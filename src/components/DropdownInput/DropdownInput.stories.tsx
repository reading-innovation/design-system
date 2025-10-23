import type { Meta, StoryObj } from "@storybook/react";
import { DropdownInput } from "./DropdownInput";
import React, { useState } from "react";

const sampleOptions = [
  { value: "option1", label: "Option 1" },
  { value: "option2", label: "Option 2" },
  { value: "option3", label: "Option 3" },
  { value: "option4", label: "Option 4", disabled: true },
  { value: "option5", label: "Option 5" },
];

const meta: Meta<typeof DropdownInput> = {
  title: "Components/Input/DropdownInput",
  component: DropdownInput,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "The Dropdown Input allows users to select a single option from a list of predefined choices through a dropdown interface.",
      },
    },
  },
  argTypes: {
    variant: {
      control: { type: "select" },
      options: ["default", "hover", "disabled", "focus", "filled", "invalid"],
    },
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
    placeholder: {
      control: { type: "text" },
    },
    value: {
      control: { type: "text" },
    },
  },
};

export default meta;
type Story = StoryObj<typeof DropdownInput>;

export const Default: Story = {
  args: {
    label: "Dropdown Input",
    placeholder: "Filter",
    options: sampleOptions,
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="grid grid-cols-1 gap-4 w-[300px]">
      <DropdownInput
        label="Default"
        variant="default"
        placeholder="Filter"
        options={sampleOptions}
      />
      <DropdownInput
        label="Hover"
        variant="hover"
        placeholder="Filter"
        options={sampleOptions}
      />
      <DropdownInput
        label="Disabled"
        variant="disabled"
        disabled
        options={sampleOptions}
      />
      <DropdownInput
        label="Focus"
        variant="focus"
        placeholder="Filter"
        options={sampleOptions}
      />
      <DropdownInput
        label="Filled"
        variant="filled"
        value="option2"
        options={sampleOptions}
      />
      <DropdownInput
        label="Invalid"
        variant="invalid"
        errorText="Please select a valid option"
        placeholder="Filter"
        options={sampleOptions}
      />
    </div>
  ),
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
        <DropdownInput
          {...args}
          value={selectedValue}
          onChange={handleChange}
          options={sampleOptions}
        />
        <div className="mt-4 p-3 bg-gray-50 rounded text-sm">
          <strong>Selected Value:</strong> {selectedValue || "None"}
        </div>
      </div>
    );
  },
  args: {
    label: "Interactive Dropdown Input",
    placeholder: "Filter",
  },
};
