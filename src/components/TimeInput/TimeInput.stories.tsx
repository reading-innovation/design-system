import type { Meta, StoryObj } from "@storybook/react";
import { TimeInput } from "./TimeInput";
import React, { useState } from "react";

const meta: Meta<typeof TimeInput> = {
  title: "Components/Input/TimeInput",
  component: TimeInput,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "The Time Input allows users to enter or select a specific time value in hours and minutes through a text field combined with a time picker.",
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
    use24Hour: {
      control: { type: "boolean" },
    },
    minTime: {
      control: { type: "text" },
    },
    maxTime: {
      control: { type: "text" },
    },
  },
};

export default meta;
type Story = StoryObj<typeof TimeInput>;

export const Default: Story = {
  args: {
    label: "Time Input",
    placeholder: "hh:mm",
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="grid grid-cols-1 gap-4 w-[400px]">
      <TimeInput label="Default" variant="default" placeholder="hh:mm" />
      <TimeInput label="Hover" variant="hover" placeholder="hh:mm" />
      <TimeInput label="Disabled" variant="disabled" disabled />
      <TimeInput label="Focus" variant="focus" placeholder="hh:mm" />
      <TimeInput label="Filled" variant="filled" value="14:30" />
      <TimeInput
        label="Invalid"
        variant="invalid"
        errorText="Invalid time format"
        placeholder="hh:mm"
      />
    </div>
  ),
};

export const Playground: Story = {
  render: (args) => {
    const [selectedTime, setSelectedTime] = useState<string>(
      (args.value as string) || ""
    );

    const handleTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setSelectedTime(e.target.value);
    };

    return (
      <div className="w-[153px]">
        <TimeInput {...args} value={selectedTime} onChange={handleTimeChange} />
        <div className="mt-4 p-3 bg-gray-50 rounded text-sm">
          <strong>Selected Time:</strong> {selectedTime || "None"}
        </div>
      </div>
    );
  },
  args: {
    label: "Interactive Time Input",
    placeholder: "hh:mm",
  },
};
