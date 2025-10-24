import type { Meta, StoryObj } from "@storybook/react";
import { Toast, ToastProvider } from "./Toast";
import { Button } from "../Button/Button";

const meta: Meta<typeof Toast> = {
  title: "Components/Toast",
  component: Toast,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `\n## Toast Component\n\nA notification component aligned with Figma design.\nTwo modes are supported: **Text only** and **Text + Button**.`,
      },
    },
  },
  decorators: [
    (Story) => (
      <ToastProvider>
        <Story />
      </ToastProvider>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const TextOnly: Story = {
  args: {
    title: "Added to your wishlist",
    variant: "success",
    dismissible: true,
  },
  parameters: {
    docs: {
      description: {
        story: "Basic toast with text only.",
      },
    },
  },
};

export const TextWithButton: Story = {
  render: () => (
    <div className="w-full max-w-md">
      <Toast
        title="Added to your wishlist"
        variant="success"
        actionText="Action"
        onClickAction={() => {}}
        width={380}
        height={52}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "Toast that includes action text (button-like).",
      },
    },
  },
};

// Playground story for interactive testing
export const Playground: Story = {
  args: {
    title: "Added to your wishlist",
    variant: "success",
    dismissible: true,
    actionText: "Action",
    onClickAction: () => {},
    width: 380,
    height: 52,
  },
};
