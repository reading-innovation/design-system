import type { Meta, StoryObj } from "@storybook/react";
import { DateInput } from "./DateInput";
import React, { useState } from "react";

const meta: Meta<typeof DateInput> = {
  title: "Components/Input/DateInput",
  component: DateInput,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "The Date Input allows users to enter or select dates through a text field combined with a calendar picker. Supports both single date and date range selection.",
      },
    },
  },
  argTypes: {
    variant: {
      control: { type: "select" },
      options: ["default", "hover", "disabled", "focus", "filled", "error"],
    },
    range: {
      control: { type: "boolean" },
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
    startDate: {
      control: { type: "text" },
      if: { arg: "range", eq: true },
    },
    endDate: {
      control: { type: "text" },
      if: { arg: "range", eq: true },
    },
    minDate: {
      control: { type: "text" },
    },
    maxDate: {
      control: { type: "text" },
    },
  },
};

export default meta;
type Story = StoryObj<typeof DateInput>;

export const Default: Story = {
  args: {
    label: "Date Input",
    placeholder: "Select a date",
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-4 w-[800px]">
      <DateInput label="Default" variant="default" placeholder="yyyy/mm/dd" />
      <DateInput
        label="Default Range"
        variant="default"
        range={true}
        placeholder="yy/mm/dd - yy/mm/dd"
      />
      <DateInput label="Hover" variant="hover" placeholder="yyyy/mm/dd" />
      <DateInput
        label="Hover Range"
        variant="hover"
        range={true}
        placeholder="yy/mm/dd - yy/mm/dd"
      />
      <DateInput label="Disabled" variant="disabled" disabled />
      <DateInput
        label="Disabled Range"
        variant="disabled"
        range={true}
        disabled
      />
      <DateInput label="Focus" variant="focus" placeholder="yyyy/mm/dd" />
      <DateInput
        label="Focus Range"
        variant="focus"
        range={true}
        placeholder="yy/mm/dd - yy/mm/dd"
      />
      <DateInput label="Filled" variant="filled" value="2024-01-15" />
      <DateInput
        label="Filled Range"
        variant="filled"
        range={true}
        startDate="2024-01-01"
        endDate="2024-01-15"
      />
      <DateInput
        label="Error"
        variant="error"
        errorText="Invalid date"
        placeholder="yyyy/mm/dd"
      />
      <DateInput
        label="Error Range"
        variant="error"
        range={true}
        errorText="Invalid date range"
        placeholder="yy/mm/dd - yy/mm/dd"
      />
    </div>
  ),
};

export const WithDateConstraints: Story = {
  render: (args) => {
    const [value, setValue] = useState(args.value || "");

    return (
      <div className="w-80">
        <DateInput
          {...args}
          value={value}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setValue(e.target.value)
          }
        />
        <div className="mt-4 p-3 bg-gray-50 rounded text-sm">
          <strong>Selected Date:</strong> {value || "None"}
        </div>
      </div>
    );
  },
  args: {
    label: "Date Selection (2024-01-01 ~ 2024-12-31)",
    placeholder: "yyyy/mm/dd",
    minDate: "2024-01-01",
    maxDate: "2024-12-31",
  },
};

export const RangeWithConstraints: Story = {
  render: (args) => {
    const [startDate, setStartDate] = useState(args.startDate || "");
    const [endDate, setEndDate] = useState(args.endDate || "");

    return (
      <div className="w-80">
        <DateInput
          {...args}
          startDate={startDate}
          endDate={endDate}
          onStartDateChange={(date: string) => setStartDate(date)}
          onEndDateChange={(date: string) => setEndDate(date)}
        />
        <div className="mt-4 p-3 bg-gray-50 rounded text-sm">
          <strong>Selected Date Range:</strong>{" "}
          {startDate && endDate
            ? `${startDate} ~ ${endDate}`
            : startDate
            ? `${startDate} ~ Select End Date`
            : "None"}
        </div>
      </div>
    );
  },
  args: {
    label: "Date Range Selection (2024-01-01 ~ 2024-12-31)",
    range: true,
    placeholder: "yy/mm/dd - yy/mm/dd",
    minDate: "2024-01-01",
    maxDate: "2024-12-31",
  },
};

export const Playground: Story = {
  render: (args) => {
    const [value, setValue] = useState(args.value || "");
    const [startDate, setStartDate] = useState(args.startDate || "");
    const [endDate, setEndDate] = useState(args.endDate || "");

    return (
      <div className="w-80">
        <DateInput
          {...args}
          value={args.range ? undefined : value}
          startDate={args.range ? startDate : undefined}
          endDate={args.range ? endDate : undefined}
          onChange={
            args.range
              ? undefined
              : (e: React.ChangeEvent<HTMLInputElement>) =>
                  setValue(e.target.value)
          }
          onStartDateChange={
            args.range ? (date: string) => setStartDate(date) : undefined
          }
          onEndDateChange={
            args.range ? (date: string) => setEndDate(date) : undefined
          }
        />
        <div className="mt-4 p-3 bg-gray-50 rounded text-sm">
          <strong>Current value:</strong>{" "}
          {args.range
            ? `Start: ${startDate || "None"}, End: ${endDate || "None"}`
            : value || "None"}
        </div>
      </div>
    );
  },
  args: {
    label: "Interactive Date Input",
    range: false,
  },
};
