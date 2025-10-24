import type { Meta, StoryObj } from "@storybook/react";
import { PasswordInput } from "./PasswordInput";
import React, { useState } from "react";

const meta: Meta<typeof PasswordInput> = {
  title: "Components/Input/PasswordInput",
  component: PasswordInput,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A secure password input field with show/hide functionality and multiple variants.",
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
    visible: {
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
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Default story
export const Default: Story = {
  args: {
    placeholder: "Enter password",
    label: "Password",
    required: false,
  },
};

// All variants showcase (matching Figma design)
export const AllVariants: Story = {
  render: () => (
    <div className="flex gap-8 p-8 bg-white">
      {/* Password Visible Column */}
      <div className="flex flex-col gap-6 w-60">
        <h3 className="text-body2-m text-label-secondary mb-2">
          password: visible
        </h3>

        <div className="flex flex-col gap-5">
          <div>
            <div className="text-caption text-label-helper mb-2">Default</div>
            <PasswordInput placeholder="Enter password" visible={true} />
          </div>

          <div>
            <div className="text-caption text-label-helper mb-2">Hover</div>
            <PasswordInput
              variant="hover"
              placeholder="Enter password"
              visible={true}
            />
          </div>

          <div>
            <div className="text-caption text-label-helper mb-2">Disabled</div>
            <PasswordInput
              variant="disabled"
              placeholder="Disabled"
              disabled={true}
              visible={true}
            />
          </div>

          <div>
            <div className="text-caption text-label-helper mb-2">Focus</div>
            <PasswordInput
              variant="focus"
              placeholder="Enter password"
              visible={true}
            />
          </div>

          <div>
            <div className="text-caption text-label-helper mb-2">Typing</div>
            <PasswordInput variant="typing" value="value" visible={true} />
          </div>

          <div>
            <div className="text-caption text-label-helper mb-2">Typed</div>
            <PasswordInput variant="typed" value="value" visible={true} />
          </div>

          <div>
            <div className="text-caption text-label-helper mb-2">Invalid</div>
            <PasswordInput variant="invalid" value="value" visible={true} />
          </div>
        </div>
      </div>

      {/* Password Invisible Column */}
      <div className="flex flex-col gap-6 w-60">
        <h3 className="text-body2-m text-label-secondary mb-2">
          password: invisible
        </h3>

        <div className="flex flex-col gap-5">
          <div>
            <div className="text-caption text-label-helper mb-2">Default</div>
            <PasswordInput placeholder="Enter password" visible={false} />
          </div>

          <div>
            <div className="text-caption text-label-helper mb-2">Hover</div>
            <PasswordInput
              variant="hover"
              placeholder="Enter password"
              visible={false}
            />
          </div>

          <div>
            <div className="text-caption text-label-helper mb-2">Disabled</div>
            <PasswordInput
              variant="disabled"
              placeholder="Disabled"
              disabled={true}
              visible={false}
            />
          </div>

          <div>
            <div className="text-caption text-label-helper mb-2">Focus</div>
            <PasswordInput
              variant="focus"
              placeholder="Enter password"
              visible={false}
            />
          </div>

          <div>
            <div className="text-caption text-label-helper mb-2">Typing</div>
            <PasswordInput variant="typing" value="••••••••" visible={false} />
          </div>

          <div>
            <div className="text-caption text-label-helper mb-2">Typed</div>
            <PasswordInput variant="typed" value="••••••••" visible={false} />
          </div>

          <div>
            <div className="text-caption text-label-helper mb-2">Invalid</div>
            <PasswordInput variant="invalid" value="••••••••" visible={false} />
          </div>
        </div>
      </div>
    </div>
  ),
};

// Interactive playground
export const Playground: Story = {
  args: {
    placeholder: "Enter password",
    label: "Password",
    helperText: "Password must be at least 8 characters",
    required: true,
  },
  render: (args) => {
    const [value, setValue] = useState("");
    const [visible, setVisible] = useState(false);

    return (
      <div className="w-80">
        <PasswordInput
          {...args}
          value={value}
          visible={visible}
          required={args.required}
          onChange={(e) => setValue(e.target.value)}
          onVisibilityToggle={setVisible}
        />
      </div>
    );
  },
};
