import type { Meta, StoryObj } from "@storybook/react";
import { TextFieldInput } from "./TextFieldInput";
import React, { useState } from "react";

const meta: Meta<typeof TextFieldInput> = {
  title: "Components/Input/TextFieldInput",
  component: TextFieldInput,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A basic input field for entering text. Supports both single-line and multi-line modes with multiple variants.",
      },
    },
  },
  argTypes: {
    variant: {
      control: { type: "select" },
      options: [
        "default",
        "hover",
        "disabled",
        "focus",
        "typing",
        "typed",
        "invalid",
      ],
    },
    multiline: {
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
    rows: {
      control: { type: "number" },
      if: { arg: "multiline", eq: true },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Default story
export const Default: Story = {
  args: {
    placeholder: "Placeholder",
    label: "Text Input",
    required: false,
    multiline: false,
  },
};

// All variants showcase (matching Figma design)
export const AllVariants: Story = {
  render: () => (
    <div className="flex gap-8 p-8 bg-white">
      {/* Single-line Column */}
      <div className="flex flex-col gap-6 w-60">
        <h3 className="text-body2-m text-label-secondary mb-2">Single-line</h3>

        <div className="flex flex-col gap-5">
          <div>
            <div className="text-caption text-label-helper mb-2">Default</div>
            <TextFieldInput placeholder="Placeholder" multiline={false} />
          </div>

          <div>
            <div className="text-caption text-label-helper mb-2">Hover</div>
            <TextFieldInput
              variant="hover"
              placeholder="Placeholder"
              multiline={false}
            />
          </div>

          <div>
            <div className="text-caption text-label-helper mb-2">Disabled</div>
            <TextFieldInput
              variant="disabled"
              placeholder="Placeholder"
              disabled={true}
              multiline={false}
            />
          </div>

          <div>
            <div className="text-caption text-label-helper mb-2">Focus</div>
            <TextFieldInput
              variant="focus"
              placeholder="Placeholder"
              multiline={false}
            />
          </div>

          <div>
            <div className="text-caption text-label-helper mb-2">Typing</div>
            <TextFieldInput variant="typing" value="Value" multiline={false} />
          </div>

          <div>
            <div className="text-caption text-label-helper mb-2">Typed</div>
            <TextFieldInput variant="typed" value="Value" multiline={false} />
          </div>

          <div>
            <div className="text-caption text-label-helper mb-2">Error</div>
            <TextFieldInput variant="invalid" value="Value" multiline={false} />
          </div>
        </div>
      </div>

      {/* Multi-line Column */}
      <div className="flex flex-col gap-6 w-60">
        <h3 className="text-body2-m text-label-secondary mb-2">Multi-line</h3>

        <div className="flex flex-col gap-5">
          <div>
            <div className="text-caption text-label-helper mb-2">Default</div>
            <TextFieldInput placeholder="Placeholder" multiline={true} />
          </div>

          <div>
            <div className="text-caption text-label-helper mb-2">Hover</div>
            <TextFieldInput
              variant="hover"
              placeholder="Placeholder"
              multiline={true}
            />
          </div>

          <div>
            <div className="text-caption text-label-helper mb-2">Focus</div>
            <TextFieldInput
              variant="focus"
              placeholder="Placeholder"
              multiline={true}
            />
          </div>

          <div>
            <div className="text-caption text-label-helper mb-2">Typing</div>
            <TextFieldInput variant="typing" value="Value" multiline={true} />
          </div>

          <div>
            <div className="text-caption text-label-helper mb-2">Typed</div>
            <TextFieldInput variant="typed" value="Value" multiline={true} />
          </div>
        </div>
      </div>
    </div>
  ),
};

// Interactive playground
export const Playground: Story = {
  args: {
    placeholder: "Enter your text here",
    label: "Text Input",
    helperText: "Enter any text you want",
    required: false,
    multiline: false,
  },
  render: (args) => {
    const [value, setValue] = useState("");

    return (
      <div className="w-80">
        <TextFieldInput
          {...args}
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
      </div>
    );
  },
};
