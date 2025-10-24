import type { Meta, StoryObj } from "@storybook/react";
import { CurrencyInput } from "./CurrencyInput";
import React, { useState } from "react";

const meta: Meta<typeof CurrencyInput> = {
  title: "Components/Input/CurrencyInput",
  component: CurrencyInput,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "The Currency Input allows users to enter numeric values with automatic comma formatting and currency selection.",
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
    currency: {
      control: { type: "select" },
      options: ["KRW", "USD"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof CurrencyInput>;

export const Default: Story = {
  args: {
    label: "Currency Input",
    placeholder: "1000",
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="grid grid-cols-1 gap-4 w-[300px]">
      <CurrencyInput label="Default" variant="default" placeholder="1,000" />
      <CurrencyInput label="Hover" variant="hover" placeholder="1,000" />
      <CurrencyInput
        label="Disabled"
        variant="disabled"
        disabled
        placeholder="1,000"
      />
      <CurrencyInput label="Focus" variant="focus" placeholder="1,000" />
      <CurrencyInput label="Filled" variant="filled" value="1000000" />
      <CurrencyInput
        label="Invalid"
        variant="invalid"
        errorText="Please enter a valid amount"
        placeholder="1,000"
      />
    </div>
  ),
};

export const Playground: Story = {
  render: (args) => {
    const [amount, setAmount] = useState<string>(args.value || "");
    const [selectedCurrency, setSelectedCurrency] = useState<string>(
      args.currency || "KRW"
    );

    const handleValueChange = (value: string) => {
      setAmount(value);
    };

    const handleCurrencyChange = (currency: string) => {
      setSelectedCurrency(currency);
    };

    return (
      <div className="w-80">
        <CurrencyInput
          {...args}
          value={amount}
          currency={selectedCurrency}
          onValueChange={handleValueChange}
          onCurrencyChange={handleCurrencyChange}
        />
        <div className="mt-4 p-3 bg-gray-50 rounded text-sm">
          <div>
            <strong>Raw Value:</strong> {amount || "0"}
          </div>
          <div>
            <strong>Formatted:</strong>{" "}
            {amount ? parseInt(amount).toLocaleString() : "0"}
          </div>
          <div>
            <strong>Currency:</strong> {selectedCurrency}
          </div>
        </div>
      </div>
    );
  },
  args: {
    label: "Interactive Currency Input",
    placeholder: "Enter amount",
  },
};
